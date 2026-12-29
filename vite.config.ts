import { defineConfig, loadEnv, Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

const GEMINI_MODELS = ['gemini-3.5-flash-lite', 'gemini-3.1-flash-lite', 'gemini-flash-lite-latest'];

interface ChatTurn {
  role: 'user' | 'assistant';
  content: string;
}

const cleanKey = (raw?: string): string =>
  (raw || '').trim().replace(/^['"]|['"]$/g, '').trim();

// Strictly alternates user/model and guarantees first turn is always "user" (required by Gemini API)
const buildGeminiContents = (history: ChatTurn[], message: string) => {
  const alternating: Array<{ role: 'user' | 'model'; parts: Array<{ text: string }> }> = [];

  for (const turn of history.slice(-10)) {
    const text = String(turn?.content || '').trim().slice(0, 1400);
    if (!text) continue;
    const role: 'user' | 'model' = turn.role === 'assistant' ? 'model' : 'user';
    if (alternating.length === 0 && role === 'model') continue; // Must start with user turn
    if (alternating.length > 0 && alternating[alternating.length - 1].role === role) {
      alternating[alternating.length - 1].parts[0].text += `\n${text}`;
    } else {
      alternating.push({ role, parts: [{ text }] });
    }
  }

  // Ensure the final user message doesn't collide with a trailing user turn
  const finalText = message.trim().slice(0, 1500);
  if (alternating.length > 0 && alternating[alternating.length - 1].role === 'user') {
    alternating[alternating.length - 1].parts[0].text += `\n${finalText}`;
  } else {
    alternating.push({ role: 'user', parts: [{ text: finalText }] });
  }

  return alternating;
};

// Local Vite dev middleware for /api/chat — mirrors Vercel api/chat.ts so GEMINI_API_KEY stays hidden server-side!
const localGeminiApiPlugin = (mode: string): Plugin => {
  const env = loadEnv(mode, process.cwd(), '');

  return {
    name: 'local-gemini-api-proxy',
    configureServer(server) {
      server.middlewares.use('/api/chat', (req, res, next) => {
        const apiKey = cleanKey(env.GEMINI_API_KEY || env.VITE_GEMINI_API_KEY || process.env.GEMINI_API_KEY);

        if (req.method === 'GET') {
          res.statusCode = 200;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ configured: apiKey.length > 10 }));
          return;
        }

        if (req.method !== 'POST') {
          next();
          return;
        }

        let rawBody = '';
        req.on('data', (chunk) => {
          rawBody += chunk;
        });

        req.on('end', async () => {
          res.setHeader('Content-Type', 'application/json');

          if (apiKey.length <= 10) {
            res.statusCode = 503;
            res.end(JSON.stringify({ error: 'GEMINI_API_KEY is missing in .env. Add it and restart npm run dev.' }));
            return;
          }

          try {
            const parsed = JSON.parse(rawBody || '{}') as {
              message?: string;
              systemInstruction?: string;
              history?: ChatTurn[];
            };

            const message = (parsed.message || '').trim();
            if (!message) {
              res.statusCode = 400;
              res.end(JSON.stringify({ error: 'Message is required.' }));
              return;
            }

            const contents = buildGeminiContents(Array.isArray(parsed.history) ? parsed.history : [], message);
            const payload = {
              ...(parsed.systemInstruction
                ? { systemInstruction: { parts: [{ text: parsed.systemInstruction }] } }
                : {}),
              contents,
              generationConfig: {
                temperature: 0.72,
                topP: 0.92,
                maxOutputTokens: 512,
              },
            };

            let lastError = 'Unknown Gemini API error';
            for (const model of GEMINI_MODELS) {
              try {
                const geminiRes = await fetch(
                  `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`,
                  {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload),
                  }
                );

                const data = (await geminiRes.json()) as {
                  candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
                  error?: { message?: string };
                };

                if (!geminiRes.ok) {
                  lastError = `${model}: HTTP ${geminiRes.status} — ${data?.error?.message || 'Request failed'}`;
                  continue;
                }

                const text = data?.candidates?.[0]?.content?.parts
                  ?.map((p) => p.text || '')
                  .join('')
                  .trim();

                if (text) {
                  res.statusCode = 200;
                  res.end(JSON.stringify({ reply: text, model }));
                  return;
                }
                lastError = `${model}: Empty response`;
              } catch (err) {
                lastError = `${model}: ${err instanceof Error ? err.message : 'Network error'}`;
              }
            }

            res.statusCode = 502;
            res.end(JSON.stringify({ error: lastError }));
          } catch {
            res.statusCode = 400;
            res.end(JSON.stringify({ error: 'Invalid JSON request body.' }));
          }
        });
      });
    },
  };
};

export default defineConfig(({ mode }) => ({
  plugins: [react(), localGeminiApiPlugin(mode)],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 3000,
    open: false,
  },
}));
