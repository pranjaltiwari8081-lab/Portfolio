import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Send,
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  Settings2,
  ExternalLink,
  Trash2,
  Sparkles,
  Keyboard,
  ArrowUpRight,
  Copy,
  FileText,
  Compass,
  Link2,
  Square,
  Check,
  ShieldAlert,
} from 'lucide-react';
import {
  AssistantLanguage,
  AgentAction,
  ChatTurn,
  RagEngineMode,
  GREETINGS_BY_LANG,
  QUICK_PROMPTS_BY_LANG,
  checkGeminiApiHealth,
  runPortfolioRagAgent,
} from '../../utils/portfolioRagEngine';
import { useToast } from './Toast';

interface PortfolioRagAssistantProps {
  onOpenResumeModal: () => void;
}

interface UiMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  speakText?: string;
  romanizedSpeakText?: string;
  lang: AssistantLanguage;
  topic?: string;
  sources?: string[];
  actions?: AgentAction[];
  engineMode?: RagEngineMode;
  isOutOfScope?: boolean;
}

const STORAGE_KEY_URL = 'pranjal_chatbot_api_url';
const ENV_DEFAULT_URL = (import.meta.env.VITE_CHATBOT_API_URL as string | undefined) || '';
const SILENCE_PAUSE_SECONDS = 4;

// Custom friendly Human AI Agent avatar wearing a headset
const HumanAgentIcon: React.FC<{ className?: string }> = ({ className = 'h-6 w-6' }) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    <circle cx="24" cy="24" r="22" fill="url(#agentGlowBg)" />
    <path d="M11 25C11 16.716 16.82 10 24 10C31.18 10 37 16.716 37 25" stroke="#fbbf24" strokeWidth="2.8" strokeLinecap="round" />
    <path d="M12 40C13.5 33.8 18.2 31 24 31C29.8 31 34.5 33.8 36 40" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M21.5 31.2L24 37L26.5 31.2" fill="#f59e0b" />
    <circle cx="24" cy="22" r="9.2" fill="#f6c79c" stroke="#1e293b" strokeWidth="1.2" />
    <path d="M14.9 20.5C15.5 14.5 19.6 12.2 24.4 12.2C29.1 12.2 32.8 14.8 33.1 20.3C30.8 18 28.4 17 24 17C19.8 17 17.2 18.2 14.9 20.5Z" fill="#1e293b" />
    <circle cx="20.7" cy="22.3" r="1.25" fill="#0f172a" />
    <circle cx="27.3" cy="22.3" r="1.25" fill="#0f172a" />
    <path d="M20.8 26.2C21.8 27.6 26.2 27.6 27.2 26.2" stroke="#7c2d12" strokeWidth="1.6" strokeLinecap="round" />
    <rect x="8.5" y="21" width="5.5" height="9" rx="2.75" fill="#0f172a" stroke="#fbbf24" strokeWidth="1.8" />
    <rect x="34" y="21" width="5.5" height="9" rx="2.75" fill="#0f172a" stroke="#fbbf24" strokeWidth="1.8" />
    <path d="M36 28.5C35.2 32.5 31.8 33.4 27 32.5" stroke="#fbbf24" strokeWidth="2" strokeLinecap="round" />
    <circle cx="26.2" cy="32.3" r="1.8" fill="#10b981" />
    <defs>
      <radialGradient id="agentGlowBg" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(24 20) rotate(90) scale(24)">
        <stop stopColor="#f59e0b" stopOpacity="0.28" />
        <stop offset="1" stopColor="#0f172a" stopOpacity="0.92" />
      </radialGradient>
    </defs>
  </svg>
);

interface BrowserSpeechRecognitionEvent {
  resultIndex: number;
  results: ArrayLike<{ isFinal: boolean; 0: { transcript: string } }>;
}

interface BrowserSpeechRecognition {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((event: BrowserSpeechRecognitionEvent) => void) | null;
  onerror: ((event: { error?: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

type SpeechRecognitionCtor = new () => BrowserSpeechRecognition;

const getSpeechRecognitionCtor = (): SpeechRecognitionCtor | null => {
  if (typeof window === 'undefined') return null;
  const w = window as unknown as {
    SpeechRecognition?: SpeechRecognitionCtor;
    webkitSpeechRecognition?: SpeechRecognitionCtor;
  };
  return w.SpeechRecognition || w.webkitSpeechRecognition || null;
};

const findBestVoice = (
  voices: SpeechSynthesisVoice[],
  lang: AssistantLanguage
): { voice: SpeechSynthesisVoice | null; isNativeHindi: boolean } => {
  if (voices.length === 0) return { voice: null, isNativeHindi: false };

  if (lang === 'hi' || lang === 'aw') {
    const nativeHindi =
      voices.find((v) => v.lang.toLowerCase() === 'hi-in' && /google|swara|madhur|kalpana|natural/i.test(v.name)) ||
      voices.find((v) => v.lang.toLowerCase() === 'hi-in') ||
      voices.find((v) => v.lang.toLowerCase().startsWith('hi')) ||
      voices.find((v) => /hindi|swara|madhur|kalpana|hemant/i.test(v.name));
    if (nativeHindi) return { voice: nativeHindi, isNativeHindi: true };

    const enIn = voices.find((v) => v.lang.toLowerCase() === 'en-in') || voices.find((v) => v.lang.toLowerCase().startsWith('en'));
    return { voice: enIn || voices[0], isNativeHindi: false };
  }

  const bestEn =
    voices.find((v) => v.lang.toLowerCase() === 'en-in' && /google|neerja|prabhat|natural/i.test(v.name)) ||
    voices.find((v) => v.lang.toLowerCase() === 'en-in') ||
    voices.find((v) => v.lang.toLowerCase().startsWith('en'));
  return { voice: bestEn || voices[0], isNativeHindi: false };
};

export const PortfolioRagAssistant: React.FC<PortfolioRagAssistantProps> = ({
  onOpenResumeModal,
}) => {
  const { showToast } = useToast();

  const [isOpen, setIsOpen] = useState(false);
  const [language, setLanguage] = useState<AssistantLanguage>('en');
  const [mode, setMode] = useState<'write' | 'speak'>('write');
  const [autoSpeak, setAutoSpeak] = useState(true);
  const [isListening, setIsListening] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(SILENCE_PAUSE_SECONDS);
  const [micStatusError, setMicStatusError] = useState<string | null>(null);
  const [speakingMsgId, setSpeakingMsgId] = useState<string | null>(null);
  const [isThinking, setIsThinking] = useState(false);
  const [input, setInput] = useState('');
  const [showSettings, setShowSettings] = useState(false);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [apiConfigured, setApiConfigured] = useState(false);
  const [lastApiError, setLastApiError] = useState<string | null>(null);
  const [activeEngine, setActiveEngine] = useState<RagEngineMode>('local-rag');

  const [chatbotUrl, setChatbotUrl] = useState<string>(() => {
    try {
      return localStorage.getItem(STORAGE_KEY_URL) || ENV_DEFAULT_URL || '';
    } catch {
      return ENV_DEFAULT_URL || '';
    }
  });
  const [urlDraft, setUrlDraft] = useState(chatbotUrl);

  const [messages, setMessages] = useState<UiMessage[]>([
    {
      id: 'welcome-en',
      role: 'assistant',
      text: GREETINGS_BY_LANG.en,
      speakText: GREETINGS_BY_LANG.en,
      lang: 'en',
      topic: 'greeting',
      sources: ['Pranjal AI'],
    },
  ]);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const recognitionRef = useRef<BrowserSpeechRecognition | null>(null);
  const abortSpeechRef = useRef(false);
  const speechUnlockedRef = useRef(false);
  const keepAliveTimerRef = useRef<number | null>(null);
  const restartTimerRef = useRef<number | null>(null);

  // Refs for uninterrupted continuous 4-second pause speech capture
  const userWantsListeningRef = useRef(false);
  const accumulatedTranscriptRef = useRef('');
  const latestInterimRef = useRef('');
  const silenceTimerRef = useRef<number | null>(null);
  const countdownIntervalRef = useRef<number | null>(null);

  const clearVoiceTimers = useCallback(() => {
    if (silenceTimerRef.current !== null) {
      window.clearTimeout(silenceTimerRef.current);
      silenceTimerRef.current = null;
    }
    if (countdownIntervalRef.current !== null) {
      window.clearInterval(countdownIntervalRef.current);
      countdownIntervalRef.current = null;
    }
    if (restartTimerRef.current !== null) {
      window.clearTimeout(restartTimerRef.current);
      restartTimerRef.current = null;
    }
  }, []);

  const clearSpeechKeepAlive = useCallback(() => {
    if (keepAliveTimerRef.current !== null) {
      window.clearInterval(keepAliveTimerRef.current);
      keepAliveTimerRef.current = null;
    }
  }, []);

  // Unlock browser speechSynthesis synchronously inside a user gesture (required on HTTPS Chrome/Edge/Safari!)
  const unlockSpeechSynthesis = useCallback(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.resume();
      if (!speechUnlockedRef.current) {
        const primer = new SpeechSynthesisUtterance('');
        primer.volume = 0;
        primer.rate = 10;
        window.speechSynthesis.speak(primer);
        speechUnlockedRef.current = true;
      }
    } catch {
      // ignore unlock errors
    }
  }, []);

  useEffect(() => {
    let mounted = true;
    checkGeminiApiHealth().then((ok) => {
      if (!mounted) return;
      setApiConfigured(ok);
      if (ok) setActiveEngine('gemini-live');
    });
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    const load = () => {
      const list = window.speechSynthesis.getVoices();
      if (list.length > 0) setVoices(list);
    };
    load();
    window.speechSynthesis.onvoiceschanged = load;
    return () => {
      window.speechSynthesis.onvoiceschanged = null;
    };
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isThinking, isOpen]);

  const stopSpeaking = useCallback(() => {
    abortSpeechRef.current = true;
    clearSpeechKeepAlive();
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // ignore
      }
    }
    setSpeakingMsgId(null);
  }, [clearSpeechKeepAlive]);

  const stopListeningSession = useCallback(
    (shouldSend: boolean) => {
      userWantsListeningRef.current = false;
      clearVoiceTimers();
      try {
        recognitionRef.current?.stop();
      } catch {
        // ignore
      }
      setIsListening(false);
      setSecondsLeft(SILENCE_PAUSE_SECONDS);

      if (shouldSend) {
        const combined = `${accumulatedTranscriptRef.current} ${latestInterimRef.current}`.trim();
        accumulatedTranscriptRef.current = '';
        latestInterimRef.current = '';
        return combined;
      }
      accumulatedTranscriptRef.current = '';
      latestInterimRef.current = '';
      return '';
    },
    [clearVoiceTimers]
  );

  useEffect(() => {
    return () => {
      stopSpeaking();
      userWantsListeningRef.current = false;
      clearVoiceTimers();
      try {
        recognitionRef.current?.stop();
      } catch {
        // ignore
      }
    };
  }, [clearVoiceTimers, stopSpeaking]);

  const speakText = useCallback(
    (primaryText: string, lang: AssistantLanguage, msgId: string, romanizedFallback?: string) => {
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
        showToast('Speech output is not supported in this browser.', 'warning');
        return;
      }

      if (speakingMsgId === msgId) {
        stopSpeaking();
        return;
      }

      abortSpeechRef.current = false;
      clearSpeechKeepAlive();
      const synth = window.speechSynthesis;
      const wasActive = synth.speaking || synth.pending;
      if (wasActive) {
        synth.cancel();
      }
      synth.resume();

      const available = voices.length > 0 ? voices : synth.getVoices();
      const { voice, isNativeHindi } = findBestVoice(available, lang);
      const textToRead =
        (lang === 'hi' || lang === 'aw') && available.length > 0 && !isNativeHindi && romanizedFallback
          ? romanizedFallback
          : primaryText;

      const sentences = textToRead
        .split(/(?<=[।.!?])\s+/)
        .map((s) => s.trim())
        .filter(Boolean);

      if (sentences.length === 0) return;
      setSpeakingMsgId(msgId);

      // Keep Chrome/Edge speech engine awake during longer responses on HTTPS
      keepAliveTimerRef.current = window.setInterval(() => {
        if (synth.speaking && synth.paused) {
          synth.resume();
        }
      }, 3000);

      const speakAt = (i: number) => {
        if (abortSpeechRef.current || i >= sentences.length) {
          clearSpeechKeepAlive();
          setSpeakingMsgId(null);
          return;
        }
        const u = new SpeechSynthesisUtterance(sentences[i]);
        if (voice) u.voice = voice;
        u.lang = (lang === 'hi' || lang === 'aw') && (isNativeHindi || available.length === 0) ? 'hi-IN' : 'en-IN';
        u.rate = lang === 'aw' ? 0.92 : lang === 'hi' ? 0.95 : 0.98;
        u.volume = 1.0;
        u.onend = () => speakAt(i + 1);
        u.onerror = () => {
          clearSpeechKeepAlive();
          setSpeakingMsgId(null);
        };
        synth.speak(u);
      };

      // Only delay slightly if we actually cancelled an active utterance; otherwise stay inside the user gesture!
      if (wasActive) {
        setTimeout(() => speakAt(0), 80);
      } else {
        speakAt(0);
      }
    },
    [clearSpeechKeepAlive, showToast, speakingMsgId, stopSpeaking, voices]
  );

  const hasNativeHindiVoice = findBestVoice(voices, 'hi').isNativeHindi;

  const executeAgentAction = useCallback(
    (action: AgentAction) => {
      if (action.type === 'scroll_section') {
        const el = document.getElementById(action.target);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          showToast(`Opened ${action.label}`, 'info');
        }
      } else if (action.type === 'open_resume') {
        onOpenResumeModal();
        showToast('Opened my Resume', 'success');
      } else if (action.type === 'open_url') {
        window.open(action.target, '_blank', 'noopener,noreferrer');
      } else if (action.type === 'copy_email') {
        navigator.clipboard.writeText(action.target);
        showToast('Email copied: pranjal2410217@akgec.ac.in', 'success');
      }
    },
    [onOpenResumeModal, showToast]
  );

  const handleLanguageChange = (newLang: AssistantLanguage) => {
    unlockSpeechSynthesis();
    stopSpeaking();
    if (isListening) stopListeningSession(false);
    setMicStatusError(null);
    setLanguage(newLang);
    const msgId = `lang-${newLang}-${Date.now()}`;
    const greeting = GREETINGS_BY_LANG[newLang];
    const romanMap: Record<AssistantLanguage, string | undefined> = {
      en: undefined,
      hi: 'Namaste! Main Pranjal Tiwari hoon. Mere AI ML projects, BRLCoe anubhav, skills ya sampark ke baare mein mujhse baat karein.',
      aw: 'Namaskar bhaiya! Ham Pranjal Tiwari hai. Hamre project, kaam, padhai ya sampark ke baare maa hamse seedha baat kara.',
    };
    setMessages((prev) => [
      ...prev,
      {
        id: msgId,
        role: 'assistant',
        text: greeting,
        speakText: greeting,
        romanizedSpeakText: romanMap[newLang],
        lang: newLang,
        topic: 'greeting',
        sources: ['Language Mode'],
      },
    ]);
    if (autoSpeak) {
      speakText(greeting, newLang, msgId, romanMap[newLang]);
    }
  };

  const handleSend = useCallback(
    async (rawText: string) => {
      const text = rawText.trim();
      if (!text || isThinking) return;

      unlockSpeechSynthesis();
      stopSpeaking();
      setMicStatusError(null);
      setMessages((prev) => [...prev, { id: `u-${Date.now()}`, role: 'user', text, lang: language }]);
      setInput('');
      setIsThinking(true);

      const history: ChatTurn[] = messages
        .filter((m) => !m.id.startsWith('welcome-') && !m.id.startsWith('reset-') && !m.id.startsWith('lang-'))
        .slice(-8)
        .map((m) => ({
          role: m.role,
          content: m.text,
        }));

      try {
        const result = await runPortfolioRagAgent(text, language, history, chatbotUrl);
        const replyLang = result.detectedLanguageSwitch || language;
        if (result.detectedLanguageSwitch && result.detectedLanguageSwitch !== language) {
          setLanguage(result.detectedLanguageSwitch);
        }
        setActiveEngine(result.engineMode);
        setLastApiError(result.apiError || null);

        const assistantId = `a-${Date.now()}`;
        setMessages((prev) => [
          ...prev,
          {
            id: assistantId,
            role: 'assistant',
            text: result.reply,
            speakText: result.speakText,
            romanizedSpeakText: result.romanizedSpeakText,
            lang: replyLang,
            topic: result.topic,
            sources: result.sources,
            actions: result.actions,
            engineMode: result.engineMode,
            isOutOfScope: result.isOutOfScope,
          },
        ]);

        const directAction = result.actions.find(
          (a) => a.type === 'open_resume' || a.type === 'scroll_section'
        );
        if (directAction && /(open|show|go to|scroll|jump|खोल|ले चल|देखावा|चला|जाओ)/i.test(text)) {
          setTimeout(() => executeAgentAction(directAction), 350);
        }

        if (autoSpeak) {
          speakText(result.speakText, replyLang, assistantId, result.romanizedSpeakText);
        }
      } finally {
        setIsThinking(false);
      }
    },
    [autoSpeak, chatbotUrl, executeAgentAction, isThinking, language, messages, speakText, stopSpeaking, unlockSpeechSynthesis]
  );

  // Ref always pointing to latest handleSend for timeout closure
  const handleSendRef = useRef(handleSend);
  useEffect(() => {
    handleSendRef.current = handleSend;
  }, [handleSend]);

  // Reset the 10-second silence pause window whenever speech activity occurs
  const resetSilenceTimer = useCallback(() => {
    clearVoiceTimers();
    setSecondsLeft(SILENCE_PAUSE_SECONDS);

    countdownIntervalRef.current = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 1 ? prev - 1 : 0));
    }, 1000);

    silenceTimerRef.current = window.setTimeout(() => {
      const captured = stopListeningSession(true);
      if (captured) {
        handleSendRef.current(captured);
      }
    }, SILENCE_PAUSE_SECONDS * 1000);
  }, [clearVoiceTimers, stopListeningSession]);

  const startRecognitionInstance = useCallback(
    (lang: AssistantLanguage, forceLangCode?: string) => {
      const Ctor = getSpeechRecognitionCtor();
      if (!Ctor) {
        setMicStatusError('Voice mic requires Chrome, Edge, or Safari.');
        showToast('Voice mic requires Chrome, Edge, or Safari.', 'warning');
        return;
      }

      // Always create a FRESH instance (fixes Chrome HTTPS bug where reusing an ended instance dies silently!)
      const recognition = new Ctor();
      recognition.lang = forceLangCode || (lang === 'en' ? 'en-IN' : 'hi-IN');
      recognition.continuous = true;
      recognition.interimResults = true;

      recognition.onresult = (event) => {
        setMicStatusError(null);
        let interim = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const res = event.results[i];
          const piece = res[0].transcript;
          if (res.isFinal) {
            accumulatedTranscriptRef.current = `${accumulatedTranscriptRef.current} ${piece}`.trim();
          } else {
            interim += `${piece} `;
          }
        }
        latestInterimRef.current = interim.trim();
        setInput(`${accumulatedTranscriptRef.current} ${latestInterimRef.current}`.trim());
        // Reset the full 4-second pause countdown on every spoken phrase!
        resetSilenceTimer();
      };

      recognition.onerror = (event) => {
        const code = event.error || '';
        if (code === 'no-speech' && userWantsListeningRef.current) {
          return;
        }
        if (code === 'aborted') {
          return;
        }
        if (code === 'language-not-supported' && recognition.lang !== 'en-IN') {
          setMicStatusError('hi-IN not available — switched mic to en-IN.');
          if (userWantsListeningRef.current) {
            restartTimerRef.current = window.setTimeout(() => {
              if (userWantsListeningRef.current) startRecognitionInstance(lang, 'en-IN');
            }, 150);
          }
          return;
        }
        if (code === 'not-allowed' || code === 'service-not-allowed') {
          stopListeningSession(false);
          const msg = 'Microphone permission blocked. Click the lock icon in your browser address bar → Allow Microphone.';
          setMicStatusError(msg);
          showToast(msg, 'warning');
          return;
        }
        if (code === 'audio-capture') {
          stopListeningSession(false);
          const msg = 'No microphone detected. Check your mic connection.';
          setMicStatusError(msg);
          showToast(msg, 'warning');
          return;
        }
        if (code === 'network') {
          stopListeningSession(false);
          const msg = 'Browser speech service unreachable (check internet or try Chrome/Edge).';
          setMicStatusError(msg);
          showToast(msg, 'warning');
          return;
        }
      };

      recognition.onend = () => {
        // Always spawn a NEW instance after a short delay if still inside the 4s pause window
        if (userWantsListeningRef.current) {
          restartTimerRef.current = window.setTimeout(() => {
            if (userWantsListeningRef.current) {
              startRecognitionInstance(lang, recognition.lang);
            }
          }, 150);
        } else {
          setIsListening(false);
        }
      };

      recognitionRef.current = recognition;
      try {
        recognition.start();
      } catch (err) {
        if (userWantsListeningRef.current) {
          setMicStatusError(err instanceof Error ? err.message : 'Unable to start microphone.');
        }
        stopListeningSession(false);
      }
    },
    [resetSilenceTimer, showToast, stopListeningSession]
  );

  const toggleListening = async () => {
    unlockSpeechSynthesis();

    if (isListening) {
      // Tapping mic again sends immediately instead of waiting full 4s
      const captured = stopListeningSession(true);
      if (captured) {
        handleSend(captured);
      }
      return;
    }

    const Ctor = getSpeechRecognitionCtor();
    if (!Ctor) {
      const msg = 'Voice mic works in Chrome, Edge, or Safari (not supported in this browser).';
      setMicStatusError(msg);
      showToast(msg, 'warning');
      return;
    }

    // Explicitly trigger HTTPS microphone permission dialog, then immediately release probe track
    if (typeof navigator !== 'undefined' && navigator.mediaDevices?.getUserMedia) {
      try {
        const probeStream = await navigator.mediaDevices.getUserMedia({ audio: true });
        probeStream.getTracks().forEach((t) => t.stop());
      } catch {
        const msg = 'Microphone blocked on this site. Click the site lock/settings icon in browser address bar → Allow Microphone.';
        setMicStatusError(msg);
        showToast(msg, 'warning');
        return;
      }
    }

    stopSpeaking();
    setMicStatusError(null);
    setMode('speak');
    accumulatedTranscriptRef.current = '';
    latestInterimRef.current = '';
    setInput('');
    userWantsListeningRef.current = true;
    setIsListening(true);
    resetSilenceTimer();
    startRecognitionInstance(language);
  };

  const handleSaveChatbotUrl = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = urlDraft.trim();
    if (cleaned && !/^https?:\/\//i.test(cleaned)) {
      showToast('Enter a valid URL starting with https:// or http://', 'warning');
      return;
    }
    setChatbotUrl(cleaned);
    try {
      if (cleaned) {
        localStorage.setItem(STORAGE_KEY_URL, cleaned);
        showToast('Custom endpoint saved!', 'success');
      } else {
        localStorage.removeItem(STORAGE_KEY_URL);
        showToast('Using default Live AI / RAG engine.', 'info');
      }
    } catch {
      // ignore
    }
    setShowSettings(false);
  };

  const handleClearChat = () => {
    stopSpeaking();
    if (isListening) stopListeningSession(false);
    setMessages([
      {
        id: `reset-${Date.now()}`,
        role: 'assistant',
        text: GREETINGS_BY_LANG[language],
        speakText: GREETINGS_BY_LANG[language],
        lang: language,
        topic: 'greeting',
        sources: [activeEngine === 'gemini-live' ? 'Live AI' : 'Portfolio RAG'],
      },
    ]);
  };

  const engineBadgeLabel =
    activeEngine === 'gemini-live'
      ? 'LIVE AI'
      : activeEngine === 'custom-api'
      ? 'CUSTOM API'
      : 'RAG READY';

  const langMeta: Record<AssistantLanguage, { label: string; placeholder: string; speakHint: string }> = {
    en: { label: 'English', placeholder: 'Ask me anything about my work...', speakHint: 'Tap mic — 4s pause supported' },
    hi: { label: 'हिन्दी', placeholder: 'मुझसे मेरे काम के बारे में पूछें...', speakHint: 'माइक दबाएँ — 4 सेकंड तक रुक सकते हैं' },
    aw: { label: 'अवधी (UP)', placeholder: 'हमसे अवधी माँ पूछी...', speakHint: 'माइक दबावा — 4 सेकंड तक रुक सकत हय' },
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.96 }}
            transition={{ duration: 0.22 }}
            className="mb-3 flex h-[min(640px,80vh)] w-[calc(100vw-2rem)] sm:w-[415px] flex-col overflow-hidden rounded-3xl border border-gold-500/35 bg-surface-200/95 shadow-[0_24px_70px_rgba(0,0,0,0.9)] backdrop-blur-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 bg-surface-300/95 px-4 py-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold-400/55 bg-surface-100 overflow-hidden shadow-[0_0_12px_rgba(245,158,11,0.3)]">
                  <HumanAgentIcon className="h-10 w-10" />
                  <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border border-surface-300 bg-emerald-400" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <h3 className="font-display text-sm font-bold text-white truncate">
                      Ask Pranjal (AI)
                    </h3>
                    <span
                      className={`rounded-full px-1.5 py-0.5 font-mono text-[9px] font-semibold border ${
                        engineBadgeLabel === 'LIVE AI'
                          ? 'border-emerald-500/45 bg-emerald-500/20 text-emerald-300'
                          : 'border-gold-500/35 bg-gold-500/15 text-gold-300'
                      }`}
                    >
                      {engineBadgeLabel}
                    </span>
                  </div>
                  <p className="font-mono text-[10px] text-slate-400 truncate">
                    English • हिन्दी • अवधी (UP)
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    if (speakingMsgId) stopSpeaking();
                    setAutoSpeak((v) => !v);
                  }}
                  className={`rounded-lg p-1.5 transition-colors ${
                    autoSpeak ? 'text-emerald-400 hover:bg-emerald-500/15' : 'text-slate-400 hover:bg-white/10'
                  }`}
                  title={autoSpeak ? 'Voice replies ON' : 'Voice replies OFF'}
                  aria-label="Toggle voice replies"
                >
                  {autoSpeak ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setUrlDraft(chatbotUrl);
                    setShowSettings((v) => !v);
                  }}
                  className={`rounded-lg p-1.5 transition-colors ${
                    showSettings ? 'bg-gold-500/20 text-gold-300' : 'text-slate-400 hover:bg-white/10 hover:text-white'
                  }`}
                  title="AI & Voice Status"
                  aria-label="Assistant settings"
                >
                  <Settings2 className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={handleClearChat}
                  className="rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white transition-colors"
                  title="Clear chat"
                  aria-label="Clear chat"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    stopSpeaking();
                    if (isListening) stopListeningSession(false);
                    setIsOpen(false);
                  }}
                  className="rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white transition-colors"
                  aria-label="Close helper"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Settings Panel */}
            <AnimatePresence>
              {showSettings && (
                <motion.form
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  onSubmit={handleSaveChatbotUrl}
                  className="overflow-hidden border-b border-gold-500/25 bg-surface-300/95 px-4 py-3 space-y-2.5"
                >
                  <div className="flex items-center justify-between text-[10px] font-mono">
                    <span className="text-slate-300">
                      AI Backend:{' '}
                      <strong className={apiConfigured ? 'text-emerald-300' : 'text-amber-300'}>
                        {apiConfigured ? 'Live via /api/chat' : 'Not loaded — restart server'}
                      </strong>
                    </span>
                    <span className={hasNativeHindiVoice ? 'text-emerald-300' : 'text-amber-300'}>
                      {hasNativeHindiVoice ? 'hi-IN Voice' : 'Roman Voice'}
                    </span>
                  </div>
                  {lastApiError && (
                    <p className="rounded-lg border border-red-500/30 bg-red-500/10 px-2.5 py-1.5 font-mono text-[10px] text-red-200 break-words">
                      Last API notice: {lastApiError}
                    </p>
                  )}

                  <div className="flex items-center justify-between pt-1 border-t border-white/10">
                    <span className="flex items-center gap-1.5 font-mono text-[11px] font-semibold text-gold-300">
                      <Link2 className="h-3.5 w-3.5" />
                      Optional Custom Backend URL
                    </span>
                    {chatbotUrl && (
                      <a
                        href={chatbotUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[10px] font-mono text-cyber-cyan hover:underline"
                      >
                        Open <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                  <input
                    type="url"
                    placeholder="https://your-fastapi-chatbot.onrender.com/chat"
                    value={urlDraft}
                    onChange={(e) => setUrlDraft(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-surface-400 px-3 py-2 text-xs text-white placeholder-slate-500 focus:border-gold-500 focus:outline-none"
                  />
                  <div className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setUrlDraft('');
                        setChatbotUrl('');
                        try {
                          localStorage.removeItem(STORAGE_KEY_URL);
                        } catch {
                          // ignore
                        }
                        setShowSettings(false);
                      }}
                      className="rounded-lg border border-white/10 px-2.5 py-1.5 text-[11px] font-mono text-slate-300 hover:bg-white/10"
                    >
                      Use Default
                    </button>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-1 rounded-lg bg-gold-500 px-3 py-1.5 text-[11px] font-semibold text-slate-950 hover:brightness-110"
                    >
                      <Check className="h-3 w-3" />
                      Save
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>

            {/* Language & Mode Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-surface-200/95 px-3 py-2">
              <div className="flex items-center gap-1 rounded-xl border border-white/10 bg-surface-300 p-0.5">
                {(['en', 'hi', 'aw'] as AssistantLanguage[]).map((lng) => (
                  <button
                    key={lng}
                    type="button"
                    onClick={() => handleLanguageChange(lng)}
                    className={`rounded-lg px-2.5 py-1 text-[11px] font-medium transition-all ${
                      language === lng
                        ? 'bg-gold-500/25 text-gold-200 border border-gold-500/40'
                        : 'text-slate-400 hover:text-white border border-transparent'
                    }`}
                  >
                    {langMeta[lng].label}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-1 rounded-xl border border-white/10 bg-surface-300 p-0.5">
                <button
                  type="button"
                  onClick={() => {
                    if (isListening) stopListeningSession(false);
                    setMode('write');
                  }}
                  className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-mono transition-all ${
                    mode === 'write'
                      ? 'bg-cyber-cyan/20 text-cyan-200 border border-cyber-cyan/40'
                      : 'text-slate-400 hover:text-white border border-transparent'
                  }`}
                >
                  <Keyboard className="h-3 w-3" />
                  Write
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMode('speak');
                    setAutoSpeak(true);
                  }}
                  className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-mono transition-all ${
                    mode === 'speak'
                      ? 'bg-emerald-500/20 text-emerald-200 border border-emerald-500/40'
                      : 'text-slate-400 hover:text-white border border-transparent'
                  }`}
                >
                  <Mic className="h-3 w-3" />
                  Speak
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-3.5 py-3 space-y-3 bg-surface-400/70">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex items-end gap-2 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {msg.role === 'assistant' && (
                    <div className="h-7 w-7 shrink-0 rounded-full border border-gold-400/40 overflow-hidden mb-0.5">
                      <HumanAgentIcon className="h-7 w-7" />
                    </div>
                  )}

                  <div
                    className={`max-w-[82%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed ${
                      msg.role === 'user'
                        ? 'bg-gradient-to-r from-gold-500 to-amber-500 text-slate-950 font-medium rounded-br-sm'
                        : msg.isOutOfScope
                        ? 'border border-amber-500/35 bg-amber-500/10 text-amber-100 rounded-bl-sm'
                        : 'border border-white/10 bg-surface-200/95 text-slate-100 rounded-bl-sm'
                    }`}
                  >
                    {msg.isOutOfScope && (
                      <div className="mb-1 flex items-center gap-1 font-mono text-[10px] text-amber-300">
                        <ShieldAlert className="h-3 w-3" />
                        <span>
                          {msg.lang === 'aw' ? 'पोर्टफोलियो से बाहर' : msg.lang === 'hi' ? 'पोर्टफोलियो से बाहर का सवाल' : 'Out of Portfolio Scope'}
                        </span>
                      </div>
                    )}

                    <p>{msg.text}</p>

                    {msg.actions && msg.actions.length > 0 && (
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {msg.actions.map((act, idx) => (
                          <button
                            key={`${act.type}-${idx}`}
                            type="button"
                            onClick={() => executeAgentAction(act)}
                            className="inline-flex items-center gap-1 rounded-lg border border-gold-500/35 bg-gold-500/15 px-2.5 py-1 text-[10px] font-mono font-semibold text-gold-200 hover:bg-gold-500/25 transition-colors"
                          >
                            {act.type === 'open_resume' ? (
                              <FileText className="h-3 w-3" />
                            ) : act.type === 'copy_email' ? (
                              <Copy className="h-3 w-3" />
                            ) : act.type === 'open_url' ? (
                              <ArrowUpRight className="h-3 w-3" />
                            ) : (
                              <Compass className="h-3 w-3" />
                            )}
                            <span>{act.label}</span>
                          </button>
                        ))}
                      </div>
                    )}

                    {msg.role === 'assistant' && (
                      <div className="mt-2 flex items-center justify-between gap-2 pt-2 border-t border-white/[0.08]">
                        <div className="flex flex-wrap gap-1 min-w-0">
                          {msg.sources?.slice(0, 2).map((src) => (
                            <span
                              key={src}
                              className="rounded bg-white/[0.06] px-1.5 py-0.5 font-mono text-[9px] text-slate-300 truncate max-w-[140px]"
                            >
                              {src}
                            </span>
                          ))}
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            speakText(msg.speakText || msg.text, msg.lang, msg.id, msg.romanizedSpeakText)
                          }
                          className={`inline-flex shrink-0 items-center gap-1 rounded-lg px-2 py-0.5 text-[10px] font-mono transition-colors ${
                            speakingMsgId === msg.id
                              ? 'bg-emerald-500/25 text-emerald-200'
                              : 'text-slate-400 hover:bg-white/10 hover:text-white'
                          }`}
                          title={speakingMsgId === msg.id ? 'Stop speaking' : 'Listen aloud'}
                        >
                          {speakingMsgId === msg.id ? (
                            <>
                              <Square className="h-2.5 w-2.5 fill-current" />
                              Stop
                            </>
                          ) : (
                            <>
                              <Volume2 className="h-3 w-3" />
                              Listen
                            </>
                          )}
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {isThinking && (
                <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-surface-200/80 px-3.5 py-2 text-xs font-mono text-gold-300 w-fit">
                  <Sparkles className="h-3.5 w-3.5 animate-pulse" />
                  <span>
                    {language === 'aw' ? 'जवाब सोचत हई...' : language === 'hi' ? 'जवाब लिख रहा हूँ...' : 'Replying...'}
                  </span>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Prompt Chips */}
            <div className="flex gap-1.5 overflow-x-auto border-t border-white/10 bg-surface-300/75 px-3 py-2">
              {QUICK_PROMPTS_BY_LANG[language].map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => handleSend(prompt)}
                  className="shrink-0 rounded-full border border-white/12 bg-surface-200 px-2.5 py-1 text-[11px] text-slate-200 hover:border-gold-400/50 hover:text-gold-200 transition-colors"
                >
                  {prompt}
                </button>
              ))}
            </div>

            {/* Input Footer with 4-Second Pause Countdown & Mic Error Display */}
            <div className="border-t border-white/10 bg-surface-300/95 p-3">
              {micStatusError && (
                <div className="mb-2 rounded-xl border border-red-500/35 bg-red-500/15 px-3 py-1.5 text-[11px] font-mono text-red-200 leading-snug">
                  {micStatusError}
                </div>
              )}
              {mode === 'speak' && (
                <div className="mb-2 flex items-center justify-between gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-[11px] font-mono text-emerald-200">
                  <span className="truncate">
                    {isListening
                      ? language === 'aw'
                        ? `सुनत हई... ${secondsLeft}s बाद अपने-आप भेज देब`
                        : language === 'hi'
                        ? `सुन रहा हूँ... ${secondsLeft}s रुकने पर भेजूँगा`
                        : `Listening... auto-sends after ${secondsLeft}s pause`
                      : langMeta[language].speakHint}
                  </span>
                  {isListening && (
                    <span className="shrink-0 rounded-md bg-emerald-500/25 px-1.5 py-0.5 text-[10px] font-bold text-emerald-100">
                      {secondsLeft}s
                    </span>
                  )}
                </div>
              )}

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (isListening) {
                    const captured = stopListeningSession(true);
                    if (captured) handleSend(captured);
                  } else {
                    handleSend(input);
                  }
                }}
                className="flex items-center gap-2"
              >
                <button
                  type="button"
                  onClick={toggleListening}
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-all ${
                    isListening
                      ? 'border-red-400 bg-red-500/25 text-red-200 animate-pulse'
                      : mode === 'speak'
                      ? 'border-emerald-400 bg-emerald-500/25 text-emerald-200 hover:bg-emerald-500/35'
                      : 'border-white/15 bg-surface-200 text-slate-200 hover:border-emerald-400/50 hover:text-emerald-300'
                  }`}
                  title={isListening ? 'Tap to finish & send now' : 'Speak (4s pause supported)'}
                  aria-label="Toggle microphone"
                >
                  {isListening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
                </button>

                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={langMeta[language].placeholder}
                  className="h-10 flex-1 min-w-0 rounded-xl border border-white/15 bg-surface-400 px-3 text-xs sm:text-sm text-white placeholder-slate-500 focus:border-gold-500 focus:outline-none"
                />

                <button
                  type="submit"
                  disabled={!input.trim() || isThinking}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-r from-gold-500 to-amber-500 text-slate-950 shadow-glow-gold transition-all hover:brightness-110 disabled:opacity-40"
                  aria-label="Send message"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Human Agent Toggle Button */}
      <button
        type="button"
        onClick={() => {
          unlockSpeechSynthesis();
          setIsOpen((v) => !v);
        }}
        className="group flex items-center gap-2.5 rounded-full border border-gold-400/55 bg-surface-200/95 p-1.5 sm:pr-4 text-xs font-mono font-semibold text-gold-200 shadow-[0_0_28px_rgba(245,158,11,0.35)] backdrop-blur-xl transition-all hover:scale-105 hover:border-gold-300"
        aria-label="Open Pranjal AI"
        title="Talk to Pranjal (English / हिन्दी / अवधी)"
      >
        <span className="relative flex h-11 w-11 items-center justify-center rounded-full border border-gold-400/60 overflow-hidden bg-surface-100">
          {isOpen ? <X className="h-5 w-5 text-gold-300" /> : <HumanAgentIcon className="h-11 w-11" />}
          {!isOpen && (
            <span className="absolute bottom-0.5 right-0.5 h-3 w-3 rounded-full border-2 border-surface-200 bg-emerald-400 animate-pulse" />
          )}
        </span>
        <div className="hidden sm:flex flex-col items-start leading-tight">
          <span className="text-xs font-bold text-white">
            {isOpen ? 'Close Chat' : 'Ask Pranjal AI'}
          </span>
          <span className="text-[10px] text-gold-300 font-normal">
            {isOpen ? 'English • हि • अव' : 'EN • हिन्दी • अवधी'}
          </span>
        </div>
      </button>
    </div>
  );
};
