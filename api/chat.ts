// Vercel Serverless Function — keeps GEMINI_API_KEY 100% secret on the server in production.
// Add GEMINI_API_KEY in Vercel Dashboard -> Settings -> Environment Variables.

interface IncomingMessage {
  role: 'user' | 'assistant';
  content: string;
}

interface VercelReq {
  method?: string;
  body?: {
    message?: string;
    systemInstruction?: string;
    history?: IncomingMessage[];
  };
}

interface VercelRes {
  status: (code: number) => VercelRes;
  json: (data: unknown) => void;
  setHeader: (name: string, value: string) => void;
}

const GEMINI_MODELS = ['gemini-3.5-flash-lite', 'gemini-3.1-flash-lite', 'gemini-flash-lite-latest'];

const cleanKey = (raw?: string): string =>
  (raw || '').trim().replace(/^['"]|['"]$/g, '').trim();

const buildGeminiContents = (history: IncomingMessage[], message: string) => {
  const alternating: Array<{ role: 'user' | 'model'; parts: Array<{ text: string }> }> = [];

  for (const turn of history.slice(-10)) {
    const text = String(turn?.content || '').trim().slice(0, 1400);
    if (!text) continue;
    const role: 'user' | 'model' = turn.role === 'assistant' ? 'model' : 'user';
    if (alternating.length === 0 && role === 'model') continue; // Gemini requires user turn first
    if (alternating.length > 0 && alternating[alternating.length - 1].role === role) {
      alternating[alternating.length - 1].parts[0].text += `\n${text}`;
    } else {
      alternating.push({ role, parts: [{ text }] });
    }
  }

  const finalText = message.trim().slice(0, 1500);
  if (alternating.length > 0 && alternating[alternating.length - 1].role === 'user') {
    alternating[alternating.length - 1].parts[0].text += `\n${finalText}`;
  } else {
    alternating.push({ role: 'user', parts: [{ text: finalText }] });
  }

  return alternating;
};

export default async function handler(req: VercelReq, res: VercelRes) {
  const apiKey = cleanKey(process.env.GEMINI_API_KEY || process.env.VITE_GEMINI_API_KEY);

  if (req.method === 'GET') {
    res.status(200).json({ configured: apiKey.length > 10 });
    return;
  }

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'GET, POST');
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  if (apiKey.length <= 10) {
    res.status(503).json({ error: 'GEMINI_API_KEY is not configured on the server.' });
    return;
  }

  const message = (req.body?.message || '').trim();
  const systemInstruction = (req.body?.systemInstruction || '').trim();
  const history = Array.isArray(req.body?.history) ? req.body!.history : [];

  if (!message) {
    res.status(400).json({ error: 'Message is required.' });
    return;
  }

  const payload = {
    ...(systemInstruction ? { systemInstruction: { parts: [{ text: systemInstruction }] } } : {}),
    contents: buildGeminiContents(history, message),
    generationConfig: {
      temperature: 0.72,
      topP: 0.92,
      maxOutputTokens: 512,
    },
  };

  let lastError = 'Unable to reach Gemini API right now.';
  for (const model of GEMINI_MODELS) {
    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        }
      );

      const data = (await response.json()) as {
        candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
        error?: { message?: string };
      };

      if (!response.ok) {
        lastError = `${model}: HTTP ${response.status} — ${data?.error?.message || 'Request failed'}`;
        continue;
      }

      const text = data?.candidates?.[0]?.content?.parts
        ?.map((p) => p.text || '')
        .join('')
        .trim();

      if (text) {
        res.status(200).json({ reply: text, model });
        return;
      }
      lastError = `${model}: Empty response`;
    } catch (err) {
      lastError = `${model}: ${err instanceof Error ? err.message : 'Network error'}`;
    }
  }

  res.status(502).json({ error: lastError });
}
