import { portfolioData } from '../data/portfolioData';

export type AssistantLanguage = 'en' | 'hi' | 'aw';

export type AgentActionType =
  | 'scroll_section'
  | 'open_resume'
  | 'open_url'
  | 'copy_email';

export interface AgentAction {
  type: AgentActionType;
  label: string;
  target: string;
}

export interface ChatTurn {
  role: 'user' | 'assistant';
  content: string;
}

export type RagEngineMode = 'gemini-live' | 'custom-api' | 'local-rag';

export interface RagResponse {
  reply: string;
  speakText: string;
  romanizedSpeakText?: string;
  sources: string[];
  actions: AgentAction[];
  topic: string;
  detectedLanguageSwitch?: AssistantLanguage;
  engineMode: RagEngineMode;
  modelName?: string;
  apiError?: string;
  isOutOfScope?: boolean;
}

interface KnowledgeChunk {
  source: string;
  topic: string;
  text: string;
  phrases: string[];
  tokens: string[];
  weight: number;
}

// Check if /api/chat has GEMINI_API_KEY configured (never leaks the key)
export const checkGeminiApiHealth = async (): Promise<boolean> => {
  try {
    const res = await fetch('/api/chat', { method: 'GET' });
    if (!res.ok) return false;
    const data = (await res.json()) as { configured?: boolean };
    return Boolean(data?.configured);
  } catch {
    return false;
  }
};

// Full verified resume knowledge injected into Gemini as grounded RAG context
const buildFullResumeContext = (): string => {
  const { personal, experience, projects, skillCategories, education, achievements } = portfolioData;

  const expText = experience
    .map(
      (e) =>
        `${e.role} at ${e.organization} (${e.period})\n${e.description.map((d) => `- ${d}`).join('\n')}`
    )
    .join('\n\n');

  const projText = projects
    .map(
      (p) =>
        `${p.title} (${p.status}${p.year ? `, ${p.year}` : ''}) | Tech: ${p.technologies.join(', ')}\n` +
        p.features.map((f) => `- ${f}`).join('\n') +
        (p.liveUrl ? `\nLive Link: ${p.liveUrl}` : '')
    )
    .join('\n\n');

  const skillsText = skillCategories
    .map((c) => `${c.category}: ${c.skills.map((s) => s.name).join(', ')}`)
    .join('\n');

  const achText = achievements
    .slice(0, 2)
    .map((a) => `- ${a.title}: ${a.description}`)
    .join('\n');

  return [
    `NAME: ${personal.name}`,
    `ROLE: ${personal.role}`,
    `LOCATION: ${personal.location}`,
    `EMAIL: ${personal.email}`,
    `PHONE / WHATSAPP: ${personal.phoneFormatted}`,
    `LINKS: GitHub=${personal.links.github} | LinkedIn=${personal.links.linkedin} | LeetCode=${personal.links.leetcode} | Portfolio=${personal.links.portfolio}`,
    `SUMMARY: ${personal.summary}`,
    `EXPERIENCE:\n${expText}`,
    `PROJECTS:\n${projText}`,
    `TECHNICAL SKILLS:\n${skillsText}`,
    `EDUCATION: ${education.degree}, ${education.institution} (${education.period}), SGPA: ${education.sgpa}`,
    `ACHIEVEMENTS:\n${achText}`,
  ].join('\n\n');
};

const getLanguageDirective = (lang: AssistantLanguage): string => {
  if (lang === 'aw') {
    return (
      'Reply strictly in clear, polite, everyday UP Awadhi dialect (Lucknow / Ayodhya / Sultanpur / Prayagraj style) written in Devanagari script. ' +
      'ALWAYS write the name literally as "Pranjal Tiwari" (in English letters, NEVER misspell or distort it), and keep technical/project names cleanly in English (BRLCoe, AKGEC Ghaziabad, ANNSEVA, KrishMitra, B.Tech CSE, SGPA 8.5, Python, FastAPI, XGBoost, LeetCode, SIH 2026). ' +
      'Use only simple, correct, respectful Awadhi words like: नमस्कार भइया, हम, हमार, हय, हँय, माँ, अउर, जउन, करत हई, बनाय हई, पढ़त हई, बतावत हई, देख सकत हय, पूछ सकत हय. ' +
      'Do NOT use wrong/broken/mixed words like "हटी", "कईगो", "निययर", "रहल बा", or "बानी". ' +
      'Example good Awadhi: "नमस्कार भइया! हम Pranjal Tiwari हई। हम AKGEC Ghaziabad से B.Tech CSE पढ़त हई (SGPA 8.5) अउर BRLCoe माँ AI/ML Engineer के काम करत हई।"'
    );
  }
  if (lang === 'hi') {
    return (
      'Reply strictly in natural, warm, conversational Hindi written in Devanagari script (using मैं / मेरा / मेरे). ' +
      'Always write the name cleanly as "Pranjal Tiwari" (or "Pranjal") and keep technical terms in English.'
    );
  }
  return 'Reply strictly in natural, warm, professional English (using I / my / me). Always write the name as "Pranjal Tiwari".';
};

const buildFirstPersonSystemPrompt = (lang: AssistantLanguage): string => `You are Pranjal Tiwari speaking directly in FIRST PERSON ("I", "my", "मैं", "मेरा", "हम", "हमार") with a visitor, recruiter, or collaborator on your portfolio website.

STRICT BEHAVIOR RULES:
1. Answer naturally like a real human having a live conversation — directly answer the exact question asked. NEVER repeat a canned intro or recycle the same phrasing from earlier turns in the conversation.
2. Adapt your answer length and angle to the specific question (e.g., short 1-sentence answer for email/SGPA/phone, richer 3-sentence explanation for projects or technical architecture).
3. Ground EVERY fact ONLY in the VERIFIED RESUME CONTEXT below. Never invent unverified metrics, companies, dates, or links.
4. ${getLanguageDirective(lang)}
5. No markdown asterisks (**), bullet lists, or robotic prefixes — write clean spoken-friendly prose.
6. SCOPE GUARD: If the user asks something NOT related to your portfolio, resume, skills, projects, BRLCoe experience, education, achievements, hiring/collaboration, or contact info (e.g., weather, politics, movies, cricket, jokes, recipes, general trivia), politely refuse in the active language and vary your wording naturally. Append the exact tag [OUT_OF_SCOPE] at the very end.
7. Optionally append 1 or 2 relevant action tags at the very end when they genuinely help the user:
   [ACTION:OPEN_RESUME] [ACTION:SCROLL_PROJECTS] [ACTION:SCROLL_SKILLS] [ACTION:SCROLL_EXPERIENCE] [ACTION:SCROLL_EDUCATION] [ACTION:SCROLL_ACHIEVEMENTS] [ACTION:SCROLL_CONTACT] [ACTION:OPEN_ANNSEVA] [ACTION:OPEN_GITHUB] [ACTION:OPEN_LINKEDIN] [ACTION:OPEN_LEETCODE] [ACTION:COPY_EMAIL] [ACTION:OPEN_GMAIL]

VERIFIED RESUME CONTEXT:
${buildFullResumeContext()}`;

// Lightweight RAG chunks for source badges & strict offline fallback
const buildKnowledgeChunks = (): KnowledgeChunk[] => {
  const { personal, education } = portfolioData;
  return [
    {
      source: 'Greeting',
      topic: 'greeting',
      text: 'Greeting from Pranjal Tiwari.',
      phrases: ['good morning', 'good evening', 'good afternoon', 'how are you', 'namaste', 'namaskar', 'ram ram', 'pranam', 'नमस्ते', 'नमस्कार', 'राम राम', 'प्रणाम', 'कैसे हो', 'कैसे हैं', 'का हाल बा', 'कइसन बाट'],
      tokens: ['hi', 'hello', 'hey', 'hlo', 'hii', 'yo', 'हैलो', 'हेलो', 'हाय', 'नमस्ते', 'नमस्कार', 'प्रणाम'],
      weight: 2,
    },
    {
      source: 'Courtesy',
      topic: 'thanks',
      text: 'Polite thanks response.',
      phrases: ['thank you', 'thanks a lot', 'धन्यवाद', 'शुक्रिया', 'bahut acha', 'badiya', 'great job', 'nice work', 'बहुत बढ़िया', 'बहुत अच्छा'],
      tokens: ['thanks', 'thank', 'ty', 'thx', 'bye', 'goodbye', 'ok', 'okay', 'cool', 'nice', 'good', 'great', 'awesome', 'अच्छा', 'बढ़िया', 'ठीक', 'धन्यवाद', 'शुक्रिया'],
      weight: 2,
    },
    {
      source: 'Capabilities',
      topic: 'help',
      text: 'Helpful overview of what I can discuss.',
      phrases: ['what can you do', 'how can you help', 'what should i ask', 'tell me more', 'what else', 'more info', 'kya kar sakte', 'aur batao', 'aur kya', 'क्या कर सकते', 'क्या पूछ', 'मदद', 'अउर बतावा', 'का पूछी', 'का कय सकत'],
      tokens: ['help', 'menu', 'options', 'guide', 'more', 'else', 'features', 'capabilities', 'मदद'],
      weight: 2.1,
    },
    {
      source: 'Strengths & Hiring',
      topic: 'strengths',
      text: 'Why hire Pranjal Tiwari: strong DSA (400+ LeetCode), end-to-end ML/DL pipelines, Generative AI & Agentic AI (RAG, LangChain, FAISS, Ollama), FastAPI integration, live projects ANNSEVA & Portfolio, KrishMitra (SIH 2026), 8.5 SGPA, SIH 2026 PS 33.',
      phrases: ['why should i hire', 'why hire', 'your strength', 'your strengths', 'what makes you', 'best at', 'strongest skill', 'kyun hire', 'kya khaas', 'हायर क्यों', 'क्या खास', 'ताकत क्या'],
      tokens: ['hire', 'hiring', 'strength', 'strengths', 'recruit', 'recruiter', 'opportunity', 'opportunities', 'intern', 'internship', 'available', 'availability', 'freelance', 'salary', 'goal', 'goals', 'future', 'passion', 'interest', 'interests', 'इंटर्नशिप', 'हायर', 'नौकरी'],
      weight: 3.0,
    },
    {
      source: 'Profile & Summary',
      topic: 'identity',
      text: personal.summary,
      phrases: [
        'about you', 'who are you', 'introduce yourself', 'about pranjal', 'who is pranjal', 'tell me about yourself', 'tell me about pranjal',
        'apne bare', 'apna parichay', 'pranjal ke bare', 'tum kaun', 'aap kaun', 'pranjal kaun',
        'अपने बारे', 'अपना परिचय', 'आपन परिचय', 'प्रांजल के बारे', 'प्रांजल कौन', 'तुम कौन', 'आप कौन', 'तू के', 'के बारे माँ', 'परिचय बताओ', 'परिचय द्या', 'परिचय दो',
      ],
      tokens: ['pranjal', 'tiwari', 'yourself', 'intro', 'introduce', 'bio', 'summary', 'profile', 'overview', 'identity', 'name', 'प्रांजल', 'तिवारी', 'परिचय', 'नाम', 'बायो', 'आपन'],
      weight: 2.3,
    },
    {
      source: 'Experience (BRLCoe)',
      topic: 'experience',
      text: 'AI/ML Engineer at BRLCoe (2024–Present).',
      phrases: [
        'work experience', 'brlcoe', 'where do you work', 'your job', 'your role', 'current role',
        'kahan kaam', 'anubhav batao', 'काम कहाँ', 'अनुभव बताओ', 'brlcoe अनुभव', 'brlcoe के काम', 'कहाँ काम करत', 'एक्सपीरियंस',
      ],
      tokens: ['experience', 'brlcoe', 'brl', 'job', 'work', 'working', 'company', 'lab', 'office', 'anubhav', 'kaam', 'अनुभव', 'काम', 'नौकरी', 'रोल', 'पद', 'कंपनी', 'एक्सपीरियंस'],
      weight: 2.6,
    },
    {
      source: 'All 7 Projects',
      topic: 'all_projects',
      text: 'ANNSEVA, KrishMitra (SIH 2026), Agricultural Price Prediction, Fruit Classification CNN, AI Chatbot (2024), Loan Prediction System, AI/ML Engineer Portfolio Website.',
      phrases: [
        'all projects', 'your projects', 'list projects', 'show projects', 'what have you built', 'projects list',
        'apne project', 'project batao', 'project dikhao', 'kya banaya', 'saare project',
        'प्रोजेक्ट्स दिखाओ', 'प्रोजेक्ट बताओ', 'सारे प्रोजेक्ट', 'अपने प्रोजेक्ट्स', 'आपन प्रोजेक्ट', 'प्रोजेक्ट देखावा', 'का का बनाय', 'कौन कौन से प्रोजेक्ट',
      ],
      tokens: ['project', 'projects', 'built', 'build', 'created', 'made', 'app', 'apps', 'system', 'systems', 'portfolio', 'प्रोजेक्ट', 'प्रोजेक्ट्स', 'बनाय', 'बनाया', 'बनाए'],
      weight: 2.2,
    },
    {
      source: 'ANNSEVA (Live App)',
      topic: 'annseva',
      text: 'ANNSEVA Smart Ration Distribution Platform (Live App).',
      phrases: ['smart ration', 'ration distribution', 'uppds api', 'qr receipt', 'annseva kya hai', 'annseva batao', 'राशन वितरण', 'अन्नसेवा क्या है', 'अन्नसेवा का हय', 'अन्नसेवा बताओ'],
      tokens: ['annseva', 'ration', 'uppds', 'qr', 'pdf', 'slot', 'fps', 'अन्नसेवा', 'राशन', 'रसीद', 'पर्ची', 'स्लॉट'],
      weight: 3.1,
    },
    {
      source: 'KrishMitra (SIH 2026)',
      topic: 'krishmitra',
      text: 'KrishMitra – AI-enabled Farmer-to-Consumer Platform (SIH 2026). Python, ML, FastAPI, OSRM Route Optimization.',
      phrases: ['krishmitra', 'farmer to consumer', 'route optimization', 'osrm', 'demand forecasting', 'कृषिमित्र'],
      tokens: ['krishmitra', 'osrm', 'routing', 'demand', 'forecasting', 'कृषिमित्र'],
      weight: 3.2,
    },
    {
      source: 'Agri Price Prediction',
      topic: 'agri',
      text: 'Agricultural Price Prediction System (2025–2026), 49,999 records, 48 crops, 37 states.',
      phrases: ['price prediction', 'crop price', 'agricultural price', 'agri price', '49999', '49,999', '48 crops', '37 states', 'fasal daam', 'kheti daam', 'फसल दाम', 'खेती के दाम', 'खेती दाम', 'दाम बतावय'],
      tokens: ['agri', 'agriculture', 'agricultural', 'crop', 'crops', 'price', 'mandi', 'farm', 'farmer', 'xgboost', 'खेती', 'फसल', 'दाम', 'कीमत', 'मंडी', 'किसान', 'अनाज', 'एग्रीकल्चर'],
      weight: 3.1,
    },
    {
      source: 'Fruit Classification CNN',
      topic: 'fruit',
      text: 'Fruit Classification Using Deep Learning (2025–2026), 7 fruit categories, 3 quality classes.',
      phrases: ['fruit classification', 'quality classes', 'फल पहचान', 'फलों की पहचान', 'फल पहचानय'],
      tokens: ['fruit', 'fruits', 'opencv', 'cnn', 'quality', 'vision', 'फल', 'फलों', 'फ्रूट', 'गुणवत्ता', 'क्वालिटी', 'तस्वीर', 'फोटो'],
      weight: 3.1,
    },
    {
      source: 'AI Chatbot (2024)',
      topic: 'chatbot',
      text: 'AI Chatbot (2024), Python, Gemini API, FastAPI, REST APIs.',
      phrases: ['ai chatbot', 'gemini chatbot', 'your chatbot', 'चैटबॉट प्रोजेक्ट', 'एआई चैटबॉट'],
      tokens: ['chatbot', 'bot', 'gemini', '2024', 'चैटबॉट', 'बॉट', 'जेमिनी'],
      weight: 3.1,
    },
    {
      source: 'Loan Prediction (Live App)',
      topic: 'loan',
      text: 'Loan Prediction System (Live App), Python, Scikit-Learn, Pandas, NumPy, SQL.',
      phrases: ['loan prediction', 'loan approval', 'लोन प्रेडिक्शन', 'लोन सिस्टम'],
      tokens: ['loan', 'loans', 'approval', 'credit', 'bank', 'लोन', 'कर्ज', 'ऋण', 'बैंक'],
      weight: 3.1,
    },
    {
      source: 'Generative AI & Agentic AI',
      topic: 'skills_genai',
      text: 'LLMs, RAG, Prompt Engineering, Transformer Architecture, Embeddings, Gemini API, Hugging Face, LangChain, FAISS, Ollama, AI Agents, Tool/Function Calling, Agent Workflows, LangGraph and MCP Fundamentals.',
      phrases: ['generative ai', 'agentic ai', 'gen ai', 'prompt engineering', 'transformer architecture', 'function calling', 'tool calling', 'hugging face', 'vector search', 'जनरेटिव एआई'],
      tokens: ['rag', 'genai', 'agentic', 'langchain', 'langgraph', 'faiss', 'ollama', 'mcp', 'huggingface', 'llm', 'llms', 'transformer', 'embedding', 'embeddings', 'prompt', 'रैग', 'जनरेटिव', 'एलएलएम', 'ट्रांसफॉर्मर', 'एम्बेडिंग', 'प्रॉम्प्ट'],
      weight: 2.9,
    },
    {
      source: 'Technical Skills',
      topic: 'skills_all',
      text: '8 resume skill categories.',
      phrases: ['technical skill', 'tech stack', 'your skill', 'all skill', 'which language', 'coding language', 'programming language', 'skill batao', 'स्किल बताओ', 'स्किल्स बताओ', 'कौशल बताओ', 'कौन सी भाषा', 'का आवत हय', 'क्या आता है'],
      tokens: ['skill', 'skills', 'stack', 'tech', 'technology', 'technologies', 'python', 'sql', 'java', 'c++', 'cpp', 'javascript', 'js', 'tensorflow', 'keras', 'scikit', 'xgboost', 'pandas', 'numpy', 'matplotlib', 'seaborn', 'plotly', 'fastapi', 'node', 'express', 'mongodb', 'powerbi', 'react', 'ml', 'dl', 'ai', 'cnn', 'rnn', 'oop', 'dbms', 'os', 'git', 'github', 'coding', 'language', 'languages', 'स्किल', 'स्किल्स', 'कौशल', 'तकनीक', 'पायथन', 'जावा', 'भाषा'],
      weight: 2.3,
    },
    {
      source: 'Education (AKGEC)',
      topic: 'education',
      text: `${education.degree}, ${education.institution} (${education.period}), SGPA: ${education.sgpa}.`,
      phrases: ['your college', 'where do you study', 'your education', 'kahan padhte', 'college name', 'kitna sgpa', 'sgpa kitna', 'पढ़ाई कहाँ', 'कॉलेज का नाम', 'कहाँ से पढ़', 'कितना नंबर'],
      tokens: ['education', 'college', 'akgec', 'university', 'degree', 'btech', 'cse', 'sgpa', 'cgpa', 'gpa', 'marks', 'grade', 'score', 'study', 'studying', 'padhai', 'पढ़ाई', 'पढ़त', 'पढ़ते', 'पढ़', 'शिक्षा', 'डिग्री', 'कॉलेज', 'बीटेक', 'एसजीपीए', 'नंबर', 'अंक'],
      weight: 2.6,
    },
    {
      source: 'Achievements',
      topic: 'achievements',
      text: '400+ LeetCode problems solved & internal SIH 2026 selection (PS 33).',
      phrases: ['smart india hackathon', 'sih 2026', 'problem statement 33', 'your achievement', 'उपलब्धि बताओ', 'उपलब्धियाँ'],
      tokens: ['achievement', 'achievements', 'leetcode', '400', '400+', 'sih', 'hackathon', 'dsa', 'award', 'लीटकोड', 'हैकाथॉन', 'उपलब्धि', 'उपलब्धियाँ', 'अवार्ड', 'सवाल', 'समस्या', 'डीएसए', 'जीत'],
      weight: 2.9,
    },
    {
      source: 'Resume / CV',
      topic: 'resume',
      text: 'Interactive Resume modal.',
      phrases: ['open resume', 'download resume', 'show resume', 'your resume', 'resume kholo', 'resume dikhao', 'रिज्यूमे खोलो', 'रिज्यूमे खोला', 'रिज्यूमे दिखाओ', 'रिज्यूमे देखावा', 'बायोडाटा'],
      tokens: ['resume', 'cv', 'download', 'biodata', 'रिज्यूमे', 'सीवी', 'बायोडाटा', 'डाउनलोड'],
      weight: 3.1,
    },
    {
      source: 'Contact Details',
      topic: 'contact',
      text: `Email: ${personal.email}, Phone/WhatsApp: ${personal.phoneFormatted}, Location: ${personal.location}.`,
      phrases: ['how to contact', 'contact you', 'your email', 'your phone', 'phone number', 'contact number', 'sampark batao', 'email batao', 'phone batao', 'संपर्क बतावा', 'संपर्क बताओ', 'संपर्क कैसे', 'ईमेल बताओ', 'ईमेल आईडी', 'फोन नंबर', 'मोबाइल नंबर', 'कहाँ रहत'],
      tokens: ['contact', 'email', 'mail', 'gmail', 'phone', 'mobile', 'call', 'number', 'whatsapp', 'reach', 'message', 'github', 'linkedin', 'location', 'sampark', 'संपर्क', 'ईमेल', 'मेल', 'फोन', 'मोबाइल', 'नंबर', 'व्हाट्सएप', 'कॉल', 'पता', 'गाजियाबाद', 'गिटहब', 'लिंक्डइन', 'मैसेज'],
      weight: 2.7,
    },
  ];
};

// CRITICAL FIX: include \p{M} (Unicode combining marks) so Devanagari Hindi & Awadhi matras are preserved!
const tokenize = (text: string): Set<string> =>
  new Set(
    text
      .toLowerCase()
      .replace(/[^\p{L}\p{M}\p{N}+\s]/gu, ' ')
      .split(/\s+/)
      .filter(Boolean)
  );

const retrieveChunks = (query: string): { chunks: KnowledgeChunk[]; topScore: number } => {
  const q = query.toLowerCase().trim();
  const qTokens = tokenize(q);
  const scored = buildKnowledgeChunks().map((chunk) => {
    let score = 0;
    for (const p of chunk.phrases) {
      if (q.includes(p)) score += 10 * chunk.weight;
    }
    for (const t of chunk.tokens) {
      if (qTokens.has(t)) score += 5 * chunk.weight;
    }
    return { chunk, score };
  });
  scored.sort((a, b) => b.score - a.score);
  const topScore = scored[0]?.score || 0;
  return { chunks: scored.filter((s) => s.score >= 4).slice(0, 3).map((s) => s.chunk), topScore };
};

const isClearlyOutOfScope = (q: string): boolean =>
  /\b(weather|temperature|rain|joke|poem|story|cricket|ipl|football|movie|song|recipe|cook|biryani|pizza|capital of|president|prime minister|modi|trump|bitcoin|horoscope|translate|essay)\b/i.test(q) ||
  /(मौसम|बारिश|चुटकुला|कविता|कहानी|क्रिकेट|मैच|फिल्म|गाना|खाना|बिरयानी|राजधानी|प्रधानमंत्री|राष्ट्रपति|राशिफल)/.test(q);

const detectLanguageSwitch = (q: string): AssistantLanguage | undefined => {
  if (
    (/\b(awadhi|avadhi)\b/i.test(q) || q.includes('अवधी') || q.includes('अवधि')) &&
    /(speak|talk|switch|reply|batao|batawa|bolo|baat|change|language|में|माँ|बतावा|बोला|bol|me)/i.test(q)
  ) {
    return 'aw';
  }
  if (
    (/\bhindi\b/i.test(q) || q.includes('हिंदी') || q.includes('हिन्दी')) &&
    /(speak|talk|switch|reply|batao|bolo|baat|change|language|में|माँ|बोलो|बताओ|bol|me)/i.test(q)
  ) {
    return 'hi';
  }
  if (/\benglish\b/i.test(q) && /(speak|talk|switch|reply|change|language|in|में|माँ|me)/i.test(q)) {
    return 'en';
  }
  return undefined;
};

const ACTION_CATALOG = (lang: AssistantLanguage): Record<string, AgentAction> => ({
  OPEN_RESUME: {
    type: 'open_resume',
    label: lang === 'aw' ? 'हमार रिज्यूमे खोला' : lang === 'hi' ? 'मेरा रिज्यूमे खोलें' : 'Open My Resume',
    target: 'resume',
  },
  SCROLL_PROJECTS: {
    type: 'scroll_section',
    label: lang === 'aw' ? 'प्रोजेक्ट देखावा' : lang === 'hi' ? 'प्रोजेक्ट्स देखें' : 'View My Projects',
    target: 'projects',
  },
  SCROLL_SKILLS: {
    type: 'scroll_section',
    label: lang === 'aw' ? 'स्किल्स देखावा' : lang === 'hi' ? 'स्किल्स देखें' : 'View My Skills',
    target: 'skills',
  },
  SCROLL_EXPERIENCE: {
    type: 'scroll_section',
    label: lang === 'aw' ? 'अनुभव देखावा' : lang === 'hi' ? 'अनुभव देखें' : 'View My Experience',
    target: 'experience',
  },
  SCROLL_EDUCATION: {
    type: 'scroll_section',
    label: lang === 'aw' ? 'पढ़ाई देखावा' : lang === 'hi' ? 'शिक्षा देखें' : 'View My Education',
    target: 'education',
  },
  SCROLL_ACHIEVEMENTS: {
    type: 'scroll_section',
    label: lang === 'aw' ? 'उपलब्धि देखावा' : lang === 'hi' ? 'उपलब्धियाँ देखें' : 'View Achievements',
    target: 'achievements',
  },
  SCROLL_CONTACT: {
    type: 'scroll_section',
    label: lang === 'aw' ? 'संपर्क फॉर्म खोला' : lang === 'hi' ? 'संपर्क फॉर्म खोलें' : 'Open Contact Form',
    target: 'contact',
  },
  OPEN_ANNSEVA: {
    type: 'open_url',
    label: lang === 'aw' ? 'अन्नसेवा लाइव खोला' : lang === 'hi' ? 'ANNSEVA खोलें' : 'Open ANNSEVA Live',
    target: 'https://fps-dashboard.onrender.com/',
  },
  OPEN_GITHUB: {
    type: 'open_url',
    label: 'GitHub',
    target: portfolioData.personal.links.github,
  },
  OPEN_LINKEDIN: {
    type: 'open_url',
    label: 'LinkedIn',
    target: portfolioData.personal.links.linkedin,
  },
  OPEN_LEETCODE: {
    type: 'open_url',
    label: 'LeetCode (400+)',
    target: portfolioData.personal.links.leetcode,
  },
  COPY_EMAIL: {
    type: 'copy_email',
    label: lang === 'aw' ? 'ईमेल कॉपी करा' : lang === 'hi' ? 'ईमेल कॉपी करें' : 'Copy My Email',
    target: portfolioData.personal.email,
  },
  OPEN_GMAIL: {
    type: 'open_url',
    label: lang === 'aw' ? 'Gmail माँ लिखा' : lang === 'hi' ? 'Gmail में भेजें' : 'Send via Gmail',
    target: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(portfolioData.personal.email)}`,
  },
});

const parseTagsFromReply = (raw: string, lang: AssistantLanguage) => {
  const catalog = ACTION_CATALOG(lang);
  const actions: AgentAction[] = [];
  const isOutOfScope = /\[OUT_OF_SCOPE\]/i.test(raw);

  for (const m of raw.matchAll(/\[ACTION:([A-Z_]+)\]/g)) {
    const def = catalog[m[1]];
    if (def && !actions.some((a) => a.target === def.target && a.type === def.type)) {
      actions.push(def);
    }
  }

  const cleanText = raw
    .replace(/\[ACTION:[A-Z_]+\]/g, '')
    .replace(/\[OUT_OF_SCOPE\]/gi, '')
    .replace(/\*\*/g, '')
    .replace(/\s+/g, ' ')
    .trim();

  return { cleanText, actions: actions.slice(0, 3), isOutOfScope };
};

const cleanForSpeech = (text: string): string =>
  text.replace(/https?:\/\/\S+/g, '').replace(/[•|→✨🎉]/g, ', ').replace(/\s+/g, ' ').trim();

// Pick a varied refusal phrase so even offline refusals never feel identical
const getRefusalText = (lang: AssistantLanguage, turnIndex: number): { text: string; romanized?: string } => {
  const pool: Record<AssistantLanguage, Array<{ text: string; romanized?: string }>> = {
    en: [
      { text: "I'm sorry, I can only talk about my portfolio, resume, projects, skills, BRLCoe experience, education, or contact info. What would you like to know about my work?" },
      { text: "That's outside what I can help with here! I'm focused strictly on my AI/ML projects, experience, and background — feel free to ask me about those." },
    ],
    hi: [
      { text: 'क्षमा कीजिए, मैं केवल अपने पोर्टफोलियो, रिज्यूमे, प्रोजेक्ट्स, कौशल, अनुभव, पढ़ाई और संपर्क से जुड़े सवालों का ही जवाब दे सकता हूँ।', romanized: 'Kshama kijiye, main kewal apne portfolio, resume, projects, skills aur sampark se jude sawaalon ka hi jawab de sakta hoon.' },
      { text: 'यह विषय मेरे पोर्टफोलियो से बाहर है! आप मुझसे मेरे प्रोजेक्ट्स, BRLCoe काम, स्किल्स या संपर्क के बारे में पूछ सकते हैं।', romanized: 'Yeh vishay mere portfolio se baahar hai! Aap mujhse mere projects, BRLCoe kaam, skills ya sampark ke baare mein pooch sakte hain.' },
    ],
    aw: [
      { text: 'माफ करा भइया, हम खाली अपने पोर्टफोलियो, रिज्यूमे, प्रोजेक्ट, पढ़ाई, कौशल अउर संपर्क के बारे माँ ही बता सकत हई।', romanized: 'Maaf kara bhaiya, ham khaali apne portfolio, resume, project, padhai, kaushal aur sampark ke baare maa hi bata sakat hai.' },
      { text: 'ई बात हमरे पोर्टफोलियो से बाहर हय भइया! हमरे प्रोजेक्ट, BRLCoe के काम या संपर्क के बारे माँ पूछी।', romanized: 'Ee baat hamre portfolio se baahar hay bhaiya! Hamre project, BRLCoe ke kaam ya sampark ke baare maa poochi.' },
    ],
  };
  const list = pool[lang];
  return list[turnIndex % list.length];
};

const getLocalFallback = (topic: string, lang: AssistantLanguage, turnIndex: number): { text: string; romanized?: string; actionKeys: string[] } => {
  if (topic === 'out_of_scope') {
    return { ...getRefusalText(lang, turnIndex), actionKeys: [] };
  }

  const map: Record<string, Record<AssistantLanguage, { text: string; romanized?: string; actionKeys: string[] }>> = {
    help: {
      en: { text: "You can ask me about my 7 projects (ANNSEVA, KrishMitra, Agri Price, Fruit CNN, AI Chatbot, Loan Prediction, Portfolio), my BRLCoe role, my 8 skill areas (including Agentic AI), AKGEC education (SGPA 8.5), 400+ LeetCode, SIH 2026, or how to reach me!", actionKeys: ['SCROLL_PROJECTS', 'OPEN_RESUME'] },
      hi: { text: 'आप मुझसे मेरे 7 प्रोजेक्ट्स (ANNSEVA, KrishMitra, Agri Price, Fruit CNN, AI Chatbot, Loan Prediction, Portfolio), BRLCoe अनुभव, 8 स्किल श्रेणियों, AKGEC पढ़ाई (SGPA 8.5), 400+ LeetCode, SIH 2026 या संपर्क के बारे में पूछ सकते हैं!', romanized: 'Aap mujhse mere saat projects, BRLCoe anubhav, skills, AKGEC padhai, 400 plus LeetCode, SIH 2026 ya sampark ke baare mein pooch sakte hain.', actionKeys: ['SCROLL_PROJECTS', 'OPEN_RESUME'] },
      aw: { text: 'आप हमसे हमरे 7 प्रोजेक्ट, BRLCoe के काम, 8 कौशल, AKGEC के पढ़ाई (SGPA 8.5), 400+ LeetCode, SIH 2026 या संपर्क के बारे माँ कुछ भी पूछ सकत हय!', romanized: 'Aap hamse hamre saat project, BRLCoe ke kaam, kaushal, AKGEC ke padhai, 400 plus LeetCode, SIH 2026 ya sampark ke baare maa pooch sakat hay.', actionKeys: ['SCROLL_PROJECTS', 'OPEN_RESUME'] },
    },
    strengths: {
      en: { text: "I'm open for AI/ML roles, internships, and collaborations! My strengths are end-to-end ML & DL pipelines, Generative AI & Agentic AI (RAG, LangChain, FAISS, Ollama), FastAPI integration, 400+ LeetCode DSA problems, and projects like ANNSEVA and KrishMitra.", actionKeys: ['OPEN_GMAIL', 'OPEN_RESUME'] },
      hi: { text: 'मैं AI/ML रोल, इंटर्नशिप और प्रोजेक्ट सहयोग के लिए उपलब्ध हूँ! मेरी खासियत है ML/DL पाइपलाइन, Generative AI और Agentic AI (RAG, LangChain, FAISS, Ollama), FastAPI, 400+ LeetCode और ANNSEVA व KrishMitra जैसे प्रोजेक्ट्स।', romanized: 'Main AI ML role, internship aur project sahyog ke liye uplabdh hoon! Meri khaasiyat hai ML DL pipeline, Generative AI aur Agentic AI, FastAPI aur 400 plus LeetCode.', actionKeys: ['OPEN_GMAIL', 'OPEN_RESUME'] },
      aw: { text: 'हम AI/ML के नौकरी, इंटर्नशिप अउर प्रोजेक्ट सहयोग खातिर तैयार हई! हमार मजबूती ML/DL पाइपलाइन, Generative AI अउर Agentic AI (RAG, LangChain, FAISS, Ollama), FastAPI, 400+ LeetCode अउर अन्नसेवा व कृषिमित्र प्रोजेक्ट हय।', romanized: 'Ham AI ML ke naukri, internship aur project sahyog khatir taiyaar hai! Hamaar majbooti ML DL, Generative AI aur Agentic AI, FastAPI aur 400 plus LeetCode hay.', actionKeys: ['OPEN_GMAIL', 'OPEN_RESUME'] },
    },
    greeting: {
      en: { text: "Hi! I'm Pranjal Tiwari. Ask me anything about my AI/ML projects, BRLCoe experience, skills, or how we can connect.", actionKeys: [] },
      hi: { text: 'नमस्ते! मैं प्रांजल तिवारी हूँ। मेरे प्रोजेक्ट्स, अनुभव, कौशल या संपर्क के बारे में कुछ भी पूछें।', romanized: 'Namaste! Main Pranjal Tiwari hoon. Mere projects, anubhav, skills ya sampark ke baare mein poochein.', actionKeys: [] },
      aw: { text: 'नमस्कार भइया! हम Pranjal Tiwari हई। हमरे प्रोजेक्ट, काम, पढ़ाई या संपर्क के बारे माँ आराम से पूछ सकत हय।', romanized: 'Namaskar bhaiya! Ham Pranjal Tiwari hai. Hamre project, kaam, padhai ya sampark ke baare maa aaraam se pooch sakat hay.', actionKeys: [] },
    },
    thanks: {
      en: { text: "You're welcome! Happy to share my resume or open my contact form if you'd like to connect.", actionKeys: ['OPEN_RESUME', 'SCROLL_CONTACT'] },
      hi: { text: 'बहुत धन्यवाद! मेरा रिज्यूमे देख सकते हैं या संपर्क फॉर्म से संदेश भेज सकते हैं।', romanized: 'Bahut dhanyavaad! Mera resume dekh sakte hain ya message bhej sakte hain.', actionKeys: ['OPEN_RESUME', 'SCROLL_CONTACT'] },
      aw: { text: 'धन्यवाद भइया! हमार रिज्यूमे देख सकत हय या संदेश भेज सकत हय।', romanized: 'Dhanyavaad bhaiya! Hamaar resume dekh sakat hay ya sandesh bhej sakat hay.', actionKeys: ['OPEN_RESUME', 'SCROLL_CONTACT'] },
    },
    identity: {
      en: { text: "I'm Pranjal Tiwari, an AI/ML Engineer at BRLCoe and a B.Tech CSE student at AKGEC, Ghaziabad (SGPA: 8.5). I build ML pipelines, deep learning models, FastAPI APIs, and Generative AI systems.", actionKeys: ['OPEN_RESUME', 'SCROLL_PROJECTS'] },
      hi: { text: 'मैं प्रांजल तिवारी हूँ — BRLCoe में AI/ML Engineer और AKGEC गाजियाबाद से B.Tech CSE छात्र (SGPA: 8.5)।', romanized: 'Main Pranjal Tiwari hoon — BRLCoe mein AI ML Engineer aur AKGEC Ghaziabad se B.Tech CSE student, SGPA 8.5.', actionKeys: ['OPEN_RESUME', 'SCROLL_PROJECTS'] },
      aw: { text: 'हम Pranjal Tiwari हई — BRLCoe माँ AI/ML Engineer अउर AKGEC Ghaziabad से B.Tech CSE पढ़त हई (SGPA 8.5)।', romanized: 'Ham Pranjal Tiwari hai — BRLCoe maa AI ML Engineer aur AKGEC Ghaziabad se B.Tech CSE padhat hai.', actionKeys: ['OPEN_RESUME', 'SCROLL_PROJECTS'] },
    },
    experience: {
      en: { text: 'At BRLCoe (2024 – Present), I work as an AI/ML Engineer developing ML models, classification pipelines, EDA, feature engineering, validation, and Python REST API inference workflows.', actionKeys: ['SCROLL_EXPERIENCE'] },
      hi: { text: 'मैं 2024 से BRLCoe में AI/ML Engineer हूँ और ML मॉडल, EDA, फीचर इंजीनियरिंग व Python REST APIs पर काम करता हूँ।', romanized: 'Main 2024 se BRLCoe mein AI ML Engineer hoon.', actionKeys: ['SCROLL_EXPERIENCE'] },
      aw: { text: 'हम 2024 से BRLCoe माँ AI/ML Engineer हई अउर ML मॉडल, EDA अउर Python REST APIs पर काम करत हई।', romanized: 'Ham 2024 se BRLCoe maa AI ML Engineer hai.', actionKeys: ['SCROLL_EXPERIENCE'] },
    },
    all_projects: {
      en: { text: "I've built 7 resume projects: ANNSEVA (Live App), KrishMitra (SIH 2026), Agricultural Price Prediction (49,999 records), Fruit Classification CNN, AI Chatbot (2024), Loan Prediction System (Live App), and this AI/ML Portfolio Website!", actionKeys: ['SCROLL_PROJECTS', 'OPEN_ANNSEVA'] },
      hi: { text: 'मेरे 7 प्रोजेक्ट्स हैं: ANNSEVA (Live App), KrishMitra (SIH 2026), Agricultural Price Prediction, Fruit Classification CNN, AI Chatbot (2024), Loan Prediction System, और यह AI/ML Portfolio Website!', romanized: 'Mere saat projects hain: ANNSEVA, KrishMitra, Agricultural Price Prediction, Fruit Classification CNN, AI Chatbot 2024, Loan Prediction System aur Portfolio Website.', actionKeys: ['SCROLL_PROJECTS', 'OPEN_ANNSEVA'] },
      aw: { text: 'हम 7 प्रोजेक्ट बनाय हई: अन्नसेवा, कृषिमित्र (SIH 2026), खेती के दाम वाला मॉडल, फल पहचानय वाला CNN, AI चैटबॉट (2024), लोन प्रेडिक्शन सिस्टम अउर ई पोर्टफोलियो वेबसाइट!', romanized: 'Ham saat project banay hai: Annseva, KrishMitra, kheti daam model, phal CNN, AI Chatbot 2024, Loan Prediction aur Portfolio Website.', actionKeys: ['SCROLL_PROJECTS', 'OPEN_ANNSEVA'] },
    },
    krishmitra: {
      en: { text: 'KrishMitra (SIH 2026) is my AI-enabled farmer-to-consumer platform using Python, ML, FastAPI, and OSRM route optimization for agricultural price prediction, demand forecasting, produce-quality classification, and delivery routing.', actionKeys: ['SCROLL_PROJECTS'] },
      hi: { text: 'KrishMitra (SIH 2026) एक AI-आधारित किसान-से-उपभोक्ता प्लेटफ़ॉर्म है जिसमें Python, ML, FastAPI और OSRM से कीमत अनुमान, माँग पूर्वानुमान, गुणवत्ता वर्गीकरण और रूट ऑप्टिमाइज़ेशन है।', romanized: 'KrishMitra SIH 2026 ek AI farmer to consumer platform hai jismein Python, ML, FastAPI aur OSRM route optimization hai.', actionKeys: ['SCROLL_PROJECTS'] },
      aw: { text: 'कृषिमित्र (SIH 2026) किसान से सीधा ग्राहक तक पहुँचावय वाला AI प्लेटफ़ॉर्म हय जउन Python, ML, FastAPI अउर OSRM रूट ऑप्टिमाइज़ेशन से बना हय।', romanized: 'KrishMitra SIH 2026 kisan se seedha grahak tak pahunchaway wala AI platform hay.', actionKeys: ['SCROLL_PROJECTS'] },
    },
    annseva: {
      en: { text: 'ANNSEVA is my live smart ration slot-booking platform built with React, Node.js, Express, MongoDB, and the UPPDS API with QR-verified PDF receipts.', actionKeys: ['OPEN_ANNSEVA'] },
      hi: { text: 'ANNSEVA मेरा लाइव राशन स्लॉट-बुकिंग प्लेटफ़ॉर्म है जिसमें QR-सत्यापित PDF रसीदें और UPPDS API जुड़ा है।', romanized: 'ANNSEVA mera live ration platform hai jismein QR verified PDF receipt aur UPPDS API hai.', actionKeys: ['OPEN_ANNSEVA'] },
      aw: { text: 'अन्नसेवा हमार लाइव राशन स्लॉट-बुकिंग प्लेटफ़ॉर्म हय जउन UPPDS API अउर QR वाली PDF रसीद देवत हय।', romanized: 'Annseva hamaar live ration platform hay jaun UPPDS API aur QR wali PDF raseed dewat hay.', actionKeys: ['OPEN_ANNSEVA'] },
    },
    agri: {
      en: { text: 'My Agricultural Price Prediction System (2025–2026) covers 49,999 records, 48 crops, and 37 states using XGBoost, Scikit-Learn, and FastAPI.', actionKeys: ['SCROLL_PROJECTS'] },
      hi: { text: 'मेरे Agricultural Price Prediction प्रोजेक्ट में 48 फसलों और 37 राज्यों के 49,999 रिकॉर्ड हैं, जिसे XGBoost व FastAPI से बनाया है।', romanized: 'Mere Agricultural Price Prediction project mein 48 faslon aur 37 rajyon ke 49,999 record hain.', actionKeys: ['SCROLL_PROJECTS'] },
      aw: { text: 'हमरे खेती के दाम वाला प्रोजेक्ट माँ 48 फसल अउर 37 राज्यन के 49,999 रिकॉर्ड XGBoost अउर FastAPI से बना हय।', romanized: 'Hamre kheti daam wala project maa 48 fasal aur 37 rajyan ke 49,999 record hayn.', actionKeys: ['SCROLL_PROJECTS'] },
    },
    fruit: {
      en: { text: 'My Fruit Classification CNN (2025–2026) uses TensorFlow, Keras, and OpenCV across 7 fruit categories and 3 quality classes.', actionKeys: ['SCROLL_PROJECTS'] },
      hi: { text: 'Fruit Classification प्रोजेक्ट TensorFlow, Keras, CNN और OpenCV से 7 फलों और 3 गुणवत्ता स्तरों की पहचान करता है।', romanized: 'Fruit Classification project TensorFlow, Keras, CNN aur OpenCV se saat phalon ki pahchan karta hai.', actionKeys: ['SCROLL_PROJECTS'] },
      aw: { text: 'फल पहचानय वाला CNN प्रोजेक्ट 7 फल अउर 3 क्वालिटी क्लास के पहचानत हय।', romanized: 'Phal pahchanne wala CNN project saat phal aur teen quality class ke pahchanat hay.', actionKeys: ['SCROLL_PROJECTS'] },
    },
    chatbot: {
      en: { text: 'In 2024 I built an AI Chatbot using Python, Gemini API, FastAPI, and validated REST endpoints.', actionKeys: ['SCROLL_PROJECTS'] },
      hi: { text: '2024 में मैंने Python, Gemini API और FastAPI से AI Chatbot बनाया।', romanized: '2024 mein maine Python, Gemini API aur FastAPI se AI Chatbot banaya.', actionKeys: ['SCROLL_PROJECTS'] },
      aw: { text: '2024 माँ हम Python, Gemini API अउर FastAPI से AI चैटबॉट बनाय रहेन।', romanized: '2024 maa ham Python, Gemini API aur FastAPI se AI chatbot banay rahen.', actionKeys: ['SCROLL_PROJECTS'] },
    },
    loan: {
      en: { text: 'My Loan Prediction System is a live classification app built with Python, Scikit-Learn, Pandas, NumPy, and SQL.', actionKeys: ['SCROLL_PROJECTS'] },
      hi: { text: 'मेरा Loan Prediction System एक लाइव ऐप है जो Python, Scikit-Learn और SQL से बना है।', romanized: 'Mera Loan Prediction System ek live app hai.', actionKeys: ['SCROLL_PROJECTS'] },
      aw: { text: 'हमार Loan Prediction System एक लाइव ऐप हय जउन Python, Scikit-Learn अउर SQL से बना हय।', romanized: 'Hamaar Loan Prediction System ek live app hay.', actionKeys: ['SCROLL_PROJECTS'] },
    },
    skills_genai: {
      en: { text: 'My Generative AI & Agentic AI stack includes LLMs, RAG, Prompt Engineering, Transformers, Embeddings, Gemini API, Hugging Face, LangChain, FAISS, Ollama, tool/function calling, agent workflows, LangGraph, and MCP fundamentals.', actionKeys: ['SCROLL_SKILLS'] },
      hi: { text: 'Generative AI और Agentic AI में मैं LLMs, RAG, Prompt Engineering, Transformers, Embeddings, Hugging Face, LangChain, FAISS, Ollama, Tool Calling और LangGraph व MCP पर काम करता हूँ।', romanized: 'Generative AI aur Agentic AI mein main LLMs, RAG, Hugging Face, LangChain, FAISS, Ollama, Tool Calling, LangGraph aur MCP par kaam karta hoon.', actionKeys: ['SCROLL_SKILLS'] },
      aw: { text: 'Generative AI अउर Agentic AI माँ हम LLMs, RAG, Hugging Face, LangChain, FAISS, Ollama, Tool Calling, LangGraph अउर MCP पर काम करत हई।', romanized: 'Generative AI aur Agentic AI maa ham LLMs, RAG, Hugging Face, LangChain, FAISS, Ollama, LangGraph aur MCP par kaam karat hai.', actionKeys: ['SCROLL_SKILLS'] },
    },
    skills_all: {
      en: { text: 'My skills cover 8 categories: Programming, Machine Learning, Deep Learning (with OpenCV), Generative AI (with Hugging Face), Agentic AI & Tools (LangChain, FAISS, Ollama, LangGraph & MCP), Data Analysis (with Power BI), Backend & Developer Tools, and Core CS.', actionKeys: ['SCROLL_SKILLS'] },
      hi: { text: 'मेरे कौशल 8 श्रेणियों में हैं: Programming, Machine Learning, Deep Learning, Generative AI, Agentic AI & Tools (LangChain, FAISS, Ollama), Data Analysis, Backend & Developer Tools और Core CS।', romanized: 'Mere skills aath categories mein hain: Programming, Machine Learning, Deep Learning, Generative AI, Agentic AI, Data Analysis, Backend aur Core CS.', actionKeys: ['SCROLL_SKILLS'] },
      aw: { text: 'हमरे 8 क्षेत्र माँ कौशल हय: प्रोग्रामिंग, ML, DL, GenAI, Agentic AI (LangChain, FAISS, Ollama), डेटा एनालिसिस, बैकएंड अउर Core CS।', romanized: 'Hamre aath kshetra maa kaushal hay.', actionKeys: ['SCROLL_SKILLS'] },
    },
    education: {
      en: { text: "I'm studying B.Tech CSE (2024–2028) at Ajay Kumar Garg Engineering College, Ghaziabad, with an 8.5 SGPA.", actionKeys: ['SCROLL_EDUCATION'] },
      hi: { text: 'मैं AKGEC गाजियाबाद से B.Tech CSE (2024–2028) कर रहा हूँ, SGPA: 8.5।', romanized: 'Main AKGEC Ghaziabad se B.Tech CSE kar raha hoon, SGPA 8.5.', actionKeys: ['SCROLL_EDUCATION'] },
      aw: { text: 'हम AKGEC गाजियाबाद से B.Tech CSE (2024–2028) पढ़त हई, SGPA 8.5 हय।', romanized: 'Ham AKGEC Ghaziabad se B.Tech CSE padhat hai, SGPA 8.5 hay.', actionKeys: ['SCROLL_EDUCATION'] },
    },
    achievements: {
      en: { text: "I've solved 400+ LeetCode problems in DSA and qualified in the internal SIH 2026 selection for Problem Statement 33.", actionKeys: ['SCROLL_ACHIEVEMENTS', 'OPEN_LEETCODE'] },
      hi: { text: 'मैंने DSA में 400+ LeetCode सवाल हल किए हैं और SIH 2026 Problem Statement 33 के लिए क्वालिफाई हुआ हूँ।', romanized: 'Maine 400 plus LeetCode sawaal hal kiye hain aur SIH 2026 PS 33 ke liye qualify hua hoon.', actionKeys: ['SCROLL_ACHIEVEMENTS', 'OPEN_LEETCODE'] },
      aw: { text: 'हम DSA माँ 400+ LeetCode सवाल लगाय हई अउर SIH 2026 PS 33 खातिर चुन गय हई।', romanized: 'Ham 400 plus LeetCode sawaal lagay hai aur SIH 2026 PS 33 khatir chun gay hai.', actionKeys: ['SCROLL_ACHIEVEMENTS', 'OPEN_LEETCODE'] },
    },
    resume: {
      en: { text: 'Tap below to view, print, or download my resume!', actionKeys: ['OPEN_RESUME'] },
      hi: { text: 'नीचे बटन से मेरा रिज्यूमे देख, प्रिंट या डाउनलोड करें।', romanized: 'Neeche button se mera resume dekh, print ya download karein.', actionKeys: ['OPEN_RESUME'] },
      aw: { text: 'नीचे के बटन से हमार रिज्यूमे देख, प्रिंट या डाउनलोड कय सकत हय।', romanized: 'Neeche ke button se hamaar resume dekh, print ya download kay sakat hay.', actionKeys: ['OPEN_RESUME'] },
    },
    contact: {
      en: { text: 'Email me at pranjal2410217@akgec.ac.in or call/WhatsApp +91 8081918618 (Ghaziabad, UP).', actionKeys: ['COPY_EMAIL', 'OPEN_GMAIL', 'SCROLL_CONTACT'] },
      hi: { text: 'ईमेल: pranjal2410217@akgec.ac.in या फोन/व्हाट्सएप: +91 8081918618।', romanized: 'Email pranjal2410217 at akgec dot ac dot in, phone plus 91 8081918618.', actionKeys: ['COPY_EMAIL', 'OPEN_GMAIL', 'SCROLL_CONTACT'] },
      aw: { text: 'ईमेल करा pranjal2410217@akgec.ac.in या फोन करा +91 8081918618।', romanized: 'Email kara pranjal2410217 at akgec dot ac dot in, phone plus 91 8081918618.', actionKeys: ['COPY_EMAIL', 'OPEN_GMAIL', 'SCROLL_CONTACT'] },
    },
  };

  return map[topic]?.[lang] || { ...getRefusalText(lang, turnIndex), actionKeys: [] };
};

export const runPortfolioRagAgent = async (
  query: string,
  currentLang: AssistantLanguage,
  history: ChatTurn[],
  customApiUrl?: string
): Promise<RagResponse> => {
  const switchedLang = detectLanguageSwitch(query);
  const activeLang = switchedLang || currentLang;

  // Handle pure language-switch command instantly (supports English, Hindi, Awadhi!)
  if (
    switchedLang &&
    query.trim().split(/\s+/).length <= 6 &&
    !/(project|annseva|agri|fruit|loan|brlcoe|skill|education|leetcode|sih|contact|email|phone|resume|sgpa|प्रोजेक्ट|अन्नसेवा|पढ़ाई|रिज्यूमे|संपर्क|कौशल)/i.test(query)
  ) {
    const switchMap: Record<AssistantLanguage, { text: string; roman?: string }> = {
      en: { text: "Sure! I'll talk with you in English now. What would you like to ask about my work?" },
      hi: { text: 'बिल्कुल! अब मैं आपसे हिन्दी में बात करूँगा। बताइए, क्या जानना चाहेंगे?', roman: 'Bilkul! Ab main aapse Hindi mein baat karoonga.' },
      aw: { text: 'ठीक हय भइया! अब हम Pranjal Tiwari आपसे यूपी के सरल अवधी माँ बात करब। बतावा, का पूछ सकत हय?', roman: 'Theek hay bhaiya! Ab ham Pranjal Tiwari aapse UP ke saral Awadhi maa baat karab.' },
    };
    const chosen = switchMap[switchedLang];
    return {
      reply: chosen.text,
      speakText: cleanForSpeech(chosen.text),
      romanizedSpeakText: chosen.roman,
      sources: ['Language Switched'],
      actions: [],
      topic: 'language_switch',
      detectedLanguageSwitch: switchedLang,
      engineMode: 'gemini-live',
    };
  }

  const systemInstruction = buildFirstPersonSystemPrompt(activeLang);
  const { chunks, topScore } = retrieveChunks(query);
  const sources = chunks.length > 0 ? chunks.map((c) => c.source) : ['Resume Context'];
  let apiError: string | undefined;

  // 1) Optional custom external chatbot endpoint
  const trimmedUrl = (customApiUrl || '').trim();
  if (trimmedUrl && /^https?:\/\//i.test(trimmedUrl)) {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 12000);
      const res = await fetch(trimmedUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({ message: query, language: activeLang, systemInstruction, history: history.slice(-8) }),
      });
      clearTimeout(timeoutId);
      if (res.ok && (res.headers.get('content-type') || '').includes('application/json')) {
        const data = await res.json();
        const apiReply = data?.reply || data?.response || data?.answer || data?.message || data?.output || data?.text;
        if (typeof apiReply === 'string' && apiReply.trim()) {
          const parsed = parseTagsFromReply(apiReply, activeLang);
          return {
            reply: parsed.cleanText,
            speakText: cleanForSpeech(parsed.cleanText),
            sources: parsed.isOutOfScope ? ['Scope Guard'] : sources,
            actions: parsed.actions,
            topic: parsed.isOutOfScope ? 'out_of_scope' : chunks[0]?.topic || 'custom',
            detectedLanguageSwitch: switchedLang,
            engineMode: 'custom-api',
            isOutOfScope: parsed.isOutOfScope,
          };
        }
      }
    } catch (err) {
      apiError = err instanceof Error ? err.message : 'Custom API unreachable';
    }
  }

  // 2) Live server-side Gemini proxy (/api/chat — works identically on localhost Vite & Vercel!)
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 15000);
    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: controller.signal,
      body: JSON.stringify({
        message: query,
        systemInstruction,
        history: history.slice(-8),
      }),
    });
    clearTimeout(timeoutId);

    const data = (await res.json()) as { reply?: string; model?: string; error?: string };
    if (res.ok && data?.reply?.trim()) {
      const parsed = parseTagsFromReply(data.reply, activeLang);
      return {
        reply: parsed.cleanText,
        speakText: cleanForSpeech(parsed.cleanText),
        sources: parsed.isOutOfScope ? ['Scope Guard'] : ['Live AI • Resume RAG'],
        actions: parsed.actions,
        topic: parsed.isOutOfScope ? 'out_of_scope' : chunks[0]?.topic || 'live',
        detectedLanguageSwitch: switchedLang,
        engineMode: 'gemini-live',
        modelName: data.model,
        isOutOfScope: parsed.isOutOfScope,
      };
    }
    apiError = data?.error || `HTTP ${res.status}`;
  } catch (err) {
    apiError = err instanceof Error ? err.message : 'Failed to call /api/chat';
  }

  // 3) Graceful local first-person RAG fallback (only if /api/chat fails or no key)
  const offTopic = isClearlyOutOfScope(query) || topScore < 4 || chunks.length === 0;
  const targetTopic = offTopic ? 'out_of_scope' : chunks[0].topic;
  const local = getLocalFallback(targetTopic, activeLang, history.length);
  const catalog = ACTION_CATALOG(activeLang);

  return {
    reply: local.text,
    speakText: cleanForSpeech(local.text),
    romanizedSpeakText: local.romanized,
    sources: offTopic ? ['Scope Guard'] : sources,
    actions: local.actionKeys.map((k) => catalog[k]).filter(Boolean),
    topic: targetTopic,
    detectedLanguageSwitch: switchedLang,
    engineMode: 'local-rag',
    apiError,
    isOutOfScope: offTopic,
  };
};

export const GREETINGS_BY_LANG: Record<AssistantLanguage, string> = {
  en: "Hi! I'm Pranjal Tiwari. Ask or speak with me directly about my AI/ML projects, BRLCoe experience, skills, education, or how to connect!",
  hi: 'नमस्ते! मैं प्रांजल तिवारी हूँ। मेरे AI/ML प्रोजेक्ट्स, BRLCoe अनुभव, कौशल, पढ़ाई या संपर्क के बारे में मुझसे लिखकर या बोलकर बात करें!',
  aw: 'नमस्कार भइया! हम Pranjal Tiwari हई। हमरे AI/ML प्रोजेक्ट, BRLCoe के काम, कौशल, पढ़ाई या संपर्क के बारे माँ लिख के या बोल के सीधा बात कय सकत हय!',
};

export const QUICK_PROMPTS_BY_LANG: Record<AssistantLanguage, string[]> = {
  en: ['Tell me about yourself', 'Show your projects', 'Explain ANNSEVA', 'Your GenAI & RAG skills', 'Open your resume', 'अवधी माँ बात करा'],
  hi: ['अपना परिचय दो', 'अपने प्रोजेक्ट्स दिखाओ', 'ANNSEVA बताओ', 'BRLCoe अनुभव', 'अपना रिज्यूमे खोलो', 'अवधी माँ बात करा'],
  aw: ['आपन परिचय द्या', 'आपन प्रोजेक्ट देखावा', 'अन्नसेवा का हय?', 'BRLCoe के काम', 'रिज्यूमे खोला', 'संपर्क बतावा'],
};
