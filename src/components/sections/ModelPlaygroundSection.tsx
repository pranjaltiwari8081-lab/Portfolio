import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BrainCircuit,
  Cpu,
  Sparkles,
  Play,
  CheckCircle2,
  RefreshCw,
  Terminal,
  Activity,
  Send,
  Zap,
} from 'lucide-react';
import { GlowCard } from '../ui/GlowCard';

type PlaygroundTab = 'agri' | 'fruit' | 'loan' | 'chatbot';

export const ModelPlaygroundSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<PlaygroundTab>('agri');

  // Agri State
  const [agriCrop, setAgriCrop] = useState('Wheat');
  const [agriState, setAgriState] = useState('Uttar Pradesh');
  const [agriSeason, setAgriSeason] = useState('Rabi');
  const [rainfallMm, setRainfallMm] = useState(140);
  const [isAgriInferencing, setIsAgriInferencing] = useState(false);
  const [agriResult, setAgriResult] = useState<{
    price: number;
    mae: number;
    confidence: number;
    rSquared: number;
    latencyMs: number;
  } | null>({
    price: 2420,
    mae: 14.2,
    confidence: 96.4,
    rSquared: 0.912,
    latencyMs: 38,
  });

  // Fruit CNN State
  const fruitSamples = [
    { name: 'Apple', actualQuality: 'Fresh Class A', color: 'from-red-500/20 to-amber-500/20', icon: '🍎' },
    { name: 'Banana', actualQuality: 'Ripe Class B', color: 'from-yellow-500/20 to-amber-500/20', icon: '🍌' },
    { name: 'Orange', actualQuality: 'Fresh Class A', color: 'from-orange-500/20 to-amber-500/20', icon: '🍊' },
    { name: 'Mango', actualQuality: 'Export Grade', color: 'from-amber-500/20 to-yellow-500/20', icon: '🥭' },
  ];
  const [selectedFruit, setSelectedFruit] = useState(fruitSamples[0]);
  const [isFruitInferencing, setIsFruitInferencing] = useState(false);
  const [fruitResult, setFruitResult] = useState<{
    predictedClass: string;
    qualityClass: string;
    confidence: number;
    classes: { label: string; prob: number }[];
    latencyMs: number;
  } | null>({
    predictedClass: 'Apple',
    qualityClass: 'Fresh Class A',
    confidence: 97.8,
    classes: [
      { label: 'Fresh Class A', prob: 97.8 },
      { label: 'Ripe Class B', prob: 1.8 },
      { label: 'Defective Class C', prob: 0.4 },
    ],
    latencyMs: 52,
  });

  // Loan State
  const [applicantIncome, setApplicantIncome] = useState(65000);
  const [creditScore, setCreditScore] = useState(740);
  const [loanAmount, setLoanAmount] = useState(250000);
  const [isLoanInferencing, setIsLoanInferencing] = useState(false);
  const [loanResult, setLoanResult] = useState<{
    status: 'Approved' | 'High Risk / Review';
    prob: number;
    riskScore: number;
  }>({
    status: 'Approved',
    prob: 92.4,
    riskScore: 14,
  });

  // Chatbot State
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState<Array<{ sender: 'user' | 'gemini'; text: string; latency?: string }>>([
    {
      sender: 'gemini',
      text: "Hello! I am Pranjal's AI Assistant running via Google Gemini API & FastAPI architecture. Ask me about his machine learning pipelines, SIH 2026 qualification, or LeetCode problem solving!",
    },
  ]);
  const [isChatTyping, setIsChatTyping] = useState(false);

  // Handlers
  const runAgriInference = () => {
    setIsAgriInferencing(true);
    setTimeout(() => {
      const basePrices: Record<string, number> = {
        Wheat: 2450,
        Paddy: 2280,
        Mustard: 5400,
        Cotton: 7100,
        Maize: 2150,
        Gram: 5650,
      };
      const base = basePrices[agriCrop] || 2500;
      const variation = (rainfallMm - 140) * 1.5 + (agriState === 'Punjab' ? 120 : 0);
      const predictedPrice = Math.round(base + variation);

      setAgriResult({
        price: predictedPrice,
        mae: parseFloat((12.5 + Math.random() * 3).toFixed(1)),
        confidence: parseFloat((95.5 + Math.random() * 3.5).toFixed(1)),
        rSquared: 0.914,
        latencyMs: Math.floor(32 + Math.random() * 15),
      });
      setIsAgriInferencing(false);
    }, 650);
  };

  const runFruitInference = (fruit: typeof fruitSamples[0]) => {
    setSelectedFruit(fruit);
    setIsFruitInferencing(true);
    setTimeout(() => {
      const mainProb = parseFloat((96.5 + Math.random() * 3.2).toFixed(1));
      const rem = 100 - mainProb;
      const sub1 = parseFloat((rem * 0.75).toFixed(1));
      const sub2 = parseFloat((rem - sub1).toFixed(1));

      setFruitResult({
        predictedClass: fruit.name,
        qualityClass: fruit.actualQuality,
        confidence: mainProb,
        classes: [
          { label: fruit.actualQuality, prob: mainProb },
          { label: 'Secondary Grade', prob: sub1 },
          { label: 'Defect Outlier', prob: sub2 },
        ],
        latencyMs: Math.floor(45 + Math.random() * 18),
      });
      setIsFruitInferencing(false);
    }, 550);
  };

  const runLoanInference = () => {
    setIsLoanInferencing(true);
    setTimeout(() => {
      const isApproved = creditScore >= 680 && applicantIncome > 40000 && loanAmount / applicantIncome <= 6;
      const prob = isApproved
        ? Math.min(99, Math.round(75 + (creditScore - 680) * 0.15))
        : Math.max(12, Math.round(60 - (680 - creditScore) * 0.25));

      setLoanResult({
        status: isApproved ? 'Approved' : 'High Risk / Review',
        prob: prob,
        riskScore: 100 - prob,
      });
      setIsLoanInferencing(false);
    }, 450);
  };

  const handleChatSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const query = chatInput.trim();
    setChatMessages((prev) => [...prev, { sender: 'user', text: query }]);
    setChatInput('');
    setIsChatTyping(true);

    setTimeout(() => {
      let response = '';
      const q = query.toLowerCase();

      if (q.includes('brlcoe') || q.includes('experience')) {
        response =
          'At BRLCoe (2024 – Present), Pranjal develops machine learning models and classification pipelines, performs data cleaning, EDA, feature engineering, model training and validation, evaluates performance with appropriate metrics, and integrates inference workflows through Python REST APIs.';
      } else if (q.includes('annseva') || q.includes('ration')) {
        response =
          'ANNSEVA is a live digital ration slot-booking platform built with React, Node.js, Express, MongoDB, and the UPPDS API. It features distribution analytics, QR-verified PDF receipts, and transaction tracking.';
      } else if (q.includes('leetcode') || q.includes('dsa') || q.includes('problems')) {
        response =
          'Pranjal has solved 400+ LeetCode problems in Data Structures and Algorithms, building strong analytical problem-solving foundations.';
      } else if (q.includes('agri') || q.includes('crop') || q.includes('price')) {
        response =
          'The Agricultural Price Prediction System (2025–2026) prepares 49,999 records covering 48 crops and 37 states. It builds regression pipelines evaluated using MAE, RMSE, and R-squared, and serves inference through FastAPI.';
      } else if (q.includes('fruit') || q.includes('cnn') || q.includes('vision')) {
        response =
          'Fruit Classification Using Deep Learning (2025–2026) uses Python, TensorFlow, Keras, CNN, and OpenCV to classify 7 fruit categories and 3 quality classes with image preprocessing, normalization, and augmentation.';
      } else if (q.includes('rag') || q.includes('llm') || q.includes('genai') || q.includes('generative') || q.includes('transformer')) {
        response =
          'Pranjal works with and explores Generative AI including LLMs, Retrieval-Augmented Generation (RAG), Prompt Engineering, Transformer Architecture, embeddings, and the Gemini API (used in his 2024 AI Chatbot project).';
      } else if (q.includes('sih') || q.includes('hackathon')) {
        response =
          'Pranjal qualified in the internal SIH 2026 selection for Problem Statement 33.';
      } else if (q.includes('loan')) {
        response =
          'The Loan Prediction System (Live App) is a loan approval classification pipeline built with Python, Scikit-Learn, Pandas, NumPy, and SQL using financial and demographic features.';
      } else {
        response = `This demo simulates Pranjal's AI Chatbot (2024) built with Python, Gemini API, FastAPI, and REST APIs. Ask about BRLCoe, ANNSEVA, Agricultural Price Prediction, Fruit CNN, Loan Prediction, RAG/LLMs, SIH 2026, or LeetCode!`;
      }

      setChatMessages((prev) => [
        ...prev,
        { sender: 'gemini', text: response, latency: `${Math.floor(280 + Math.random() * 80)}ms` },
      ]);
      setIsChatTyping(false);
    }, 700);
  };

  return (
    <section id="ai-playground" className="relative py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12 flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-gold-500/30 bg-gold-500/10 px-3.5 py-1 text-xs font-mono text-gold-400">
            <BrainCircuit className="h-3.5 w-3.5" />
            <span>03 // INTERACTIVE INFERENCE SANDBOX</span>
          </div>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
            Live <span className="bg-gradient-to-r from-gold-300 via-amber-400 to-amber-500 bg-clip-text text-transparent">AI & ML Model Playground</span>
          </h2>
          <p className="mt-3 max-w-2xl text-sm sm:text-base text-slate-300">
            Interactive client-side simulations inspired by Pranjal's resume projects: Agricultural Price Prediction, Fruit CNN, Loan Prediction, and Gemini AI Chatbot.
          </p>
          <span className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-surface-200/60 px-3 py-1 font-mono text-[10px] text-slate-400">
            Simulated Frontend Demo — not live production model weights
          </span>

          {/* Playground Tabs */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2 rounded-2xl border border-white/10 bg-surface-200/70 p-1.5 backdrop-blur-xl">
            <button
              onClick={() => setActiveTab('agri')}
              className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-medium transition-all ${
                activeTab === 'agri'
                  ? 'border border-emerald-500/40 bg-emerald-500/15 text-emerald-300 shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Activity className="h-4 w-4" />
              <span>Agri Price XGBoost (49,999 records)</span>
            </button>

            <button
              onClick={() => setActiveTab('fruit')}
              className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-medium transition-all ${
                activeTab === 'fruit'
                  ? 'border border-amber-500/40 bg-amber-500/15 text-amber-300 shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Cpu className="h-4 w-4" />
              <span>Fruit CNN Classifier (7 Categories)</span>
            </button>

            <button
              onClick={() => setActiveTab('loan')}
              className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-medium transition-all ${
                activeTab === 'loan'
                  ? 'border border-blue-500/40 bg-blue-500/15 text-blue-300 shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Sparkles className="h-4 w-4" />
              <span>Loan Risk Pipeline (Scikit-Learn)</span>
            </button>

            <button
              onClick={() => setActiveTab('chatbot')}
              className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-medium transition-all ${
                activeTab === 'chatbot'
                  ? 'border border-purple-500/40 bg-purple-500/15 text-purple-300 shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Terminal className="h-4 w-4" />
              <span>Gemini AI Chatbot Sandbox</span>
            </button>
          </div>
        </div>

        {/* Tab Content Panes */}
        <div className="mx-auto max-w-5xl">
          <AnimatePresence mode="wait">
            {/* TAB 1: AGRICULTURAL PRICE PREDICTION */}
            {activeTab === 'agri' && (
              <motion.div
                key="agri"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
              >
                <GlowCard glowColor="emerald" className="p-6 sm:p-8">
                  <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 border-b border-white/10 gap-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[10px] font-mono text-emerald-300 uppercase">
                          FastAPI + XGBoost Pipeline
                        </span>
                        <span className="text-xs font-mono text-slate-400">49,999 Dataset Records</span>
                      </div>
                      <h3 className="mt-2 font-display text-2xl font-bold text-white">
                        Agricultural Commodity Price Prediction
                      </h3>
                      <p className="text-xs text-slate-300 mt-0.5">
                        Simulate regression inference evaluating MAE, RMSE, and regional mandi price fluctuations.
                      </p>
                    </div>

                    <button
                      onClick={runAgriInference}
                      disabled={isAgriInferencing}
                      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 px-5 py-2.5 text-xs font-semibold text-slate-950 shadow-glow-gold hover:brightness-110 transition-all self-start md:self-auto disabled:opacity-60"
                    >
                      {isAgriInferencing ? (
                        <>
                          <RefreshCw className="h-4 w-4 animate-spin" />
                          <span>Executing XGBoost...</span>
                        </>
                      ) : (
                        <>
                          <Play className="h-4 w-4" />
                          <span>Run Model Inference</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="mt-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                    {/* Controls (6 cols) */}
                    <div className="md:col-span-6 space-y-4">
                      <div>
                        <label className="block text-xs font-mono text-slate-400 mb-1">
                          SELECT COMMODITY CROP
                        </label>
                        <div className="grid grid-cols-3 gap-2">
                          {['Wheat', 'Paddy', 'Mustard', 'Cotton', 'Maize', 'Gram'].map((crop) => (
                            <button
                              key={crop}
                              onClick={() => setAgriCrop(crop)}
                              className={`rounded-lg py-2 px-2 text-xs font-medium transition-all ${
                                agriCrop === crop
                                  ? 'border border-emerald-500 bg-emerald-500/20 text-emerald-300'
                                  : 'border border-white/10 bg-surface-100 text-slate-300 hover:bg-surface-50'
                              }`}
                            >
                              {crop}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-mono text-slate-400 mb-1">STATE / REGION</label>
                          <select
                            value={agriState}
                            onChange={(e) => setAgriState(e.target.value)}
                            className="w-full rounded-lg border border-white/10 bg-surface-300 px-3 py-2 text-xs text-white"
                          >
                            <option>Uttar Pradesh</option>
                            <option>Punjab</option>
                            <option>Madhya Pradesh</option>
                            <option>Maharashtra</option>
                            <option>Rajasthan</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs font-mono text-slate-400 mb-1">SEASON CYCLE</label>
                          <select
                            value={agriSeason}
                            onChange={(e) => setAgriSeason(e.target.value)}
                            className="w-full rounded-lg border border-white/10 bg-surface-300 px-3 py-2 text-xs text-white"
                          >
                            <option>Rabi</option>
                            <option>Kharif</option>
                            <option>Zaid</option>
                            <option>Annual</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <div className="flex items-center justify-between text-xs font-mono text-slate-400 mb-1">
                          <span>REGIONAL RAINFALL INDEX</span>
                          <span className="text-emerald-400 font-semibold">{rainfallMm} mm</span>
                        </div>
                        <input
                          type="range"
                          min="40"
                          max="300"
                          value={rainfallMm}
                          onChange={(e) => setRainfallMm(parseInt(e.target.value))}
                          className="w-full h-1.5 rounded-lg bg-surface-100 accent-emerald-400"
                        />
                      </div>
                    </div>

                    {/* Inference Output Telemetry (6 cols) */}
                    <div className="md:col-span-6 rounded-2xl border border-emerald-500/30 bg-surface-300/80 p-5">
                      <div className="flex items-center justify-between pb-3 border-b border-white/10">
                        <span className="font-mono text-xs text-emerald-400 font-semibold uppercase">
                          FASTAPI RESPONSE PAYLOAD
                        </span>
                        <span className="font-mono text-[11px] text-slate-400">
                          {agriResult?.latencyMs}ms latency
                        </span>
                      </div>

                      <div className="mt-4 flex items-baseline justify-between">
                        <div>
                          <span className="text-xs font-mono text-slate-400 block">Predicted Mandi Price</span>
                          <div className="font-display text-3xl sm:text-4xl font-extrabold text-white mt-1">
                            ₹{agriResult?.price}{' '}
                            <span className="text-xs font-mono text-emerald-400 font-normal">/ Quintal</span>
                          </div>
                        </div>
                        <span className="rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3 py-1 text-xs font-mono text-emerald-300">
                          Confidence: {agriResult?.confidence}%
                        </span>
                      </div>

                      <div className="mt-5 grid grid-cols-3 gap-2 pt-4 border-t border-white/10 text-center">
                        <div className="rounded-lg bg-surface-100 p-2">
                          <span className="font-mono text-[10px] text-slate-400 block">MAE Metric</span>
                          <span className="font-mono text-xs font-bold text-white">±{agriResult?.mae}</span>
                        </div>
                        <div className="rounded-lg bg-surface-100 p-2">
                          <span className="font-mono text-[10px] text-slate-400 block">R-Squared</span>
                          <span className="font-mono text-xs font-bold text-emerald-400">{agriResult?.rSquared}</span>
                        </div>
                        <div className="rounded-lg bg-surface-100 p-2">
                          <span className="font-mono text-[10px] text-slate-400 block">Coverage</span>
                          <span className="font-mono text-xs font-bold text-white">48 Crops / 37 States</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </GlowCard>
              </motion.div>
            )}

            {/* TAB 2: FRUIT CLASSIFICATION CNN */}
            {activeTab === 'fruit' && (
              <motion.div
                key="fruit"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
              >
                <GlowCard glowColor="gold" className="p-6 sm:p-8">
                  <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 border-b border-white/10 gap-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 text-[10px] font-mono text-amber-300 uppercase">
                          TensorFlow + Keras CNN
                        </span>
                        <span className="text-xs font-mono text-slate-400">7 Fruits • 3 Quality Classes</span>
                      </div>
                      <h3 className="mt-2 font-display text-2xl font-bold text-white">
                        Computer Vision Deep Learning Classifier
                      </h3>
                      <p className="text-xs text-slate-300 mt-0.5">
                        Select sample produce image to simulate CNN tensor transformations and Softmax class distribution.
                      </p>
                    </div>

                    <div className="text-xs font-mono text-amber-400">
                      Input Tensor: 224 × 224 × 3
                    </div>
                  </div>

                  <div className="mt-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                    {/* Sample produce selection (5 cols) */}
                    <div className="md:col-span-5 space-y-3">
                      <span className="font-mono text-xs text-slate-400 uppercase tracking-wider block">
                        Select Produce Sample
                      </span>
                      <div className="grid grid-cols-2 gap-3">
                        {fruitSamples.map((fruit) => (
                          <button
                            key={fruit.name}
                            onClick={() => runFruitInference(fruit)}
                            className={`flex flex-col items-center justify-center rounded-xl p-4 border transition-all ${
                              selectedFruit.name === fruit.name
                                ? 'border-amber-500 bg-amber-500/20 text-white shadow-md'
                                : 'border-white/10 bg-surface-100 text-slate-300 hover:bg-surface-50'
                            }`}
                          >
                            <span className="text-3xl mb-1">{fruit.icon}</span>
                            <span className="font-display text-sm font-bold">{fruit.name}</span>
                            <span className="font-mono text-[10px] text-amber-400">{fruit.actualQuality}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* CNN Architecture & Softmax Output (7 cols) */}
                    <div className="md:col-span-7 rounded-2xl border border-amber-500/30 bg-surface-300/80 p-5">
                      <div className="flex items-center justify-between pb-3 border-b border-white/10">
                        <span className="font-mono text-xs text-amber-400 font-semibold uppercase">
                          SOFTMAX PROBABILITY TENSOR
                        </span>
                        <span className="font-mono text-[11px] text-slate-400">
                          {fruitResult?.latencyMs}ms inference
                        </span>
                      </div>

                      <div className="mt-4 flex items-center justify-between">
                        <div>
                          <span className="font-mono text-xs text-slate-400 block">Classified Identification</span>
                          <h4 className="font-display text-2xl font-bold text-white mt-0.5">
                            {fruitResult?.predictedClass} — {fruitResult?.qualityClass}
                          </h4>
                        </div>
                        <span className="font-display text-2xl font-bold text-amber-400">
                          {fruitResult?.confidence}%
                        </span>
                      </div>

                      {/* Class Probability Distribution */}
                      <div className="mt-5 space-y-2.5">
                        {fruitResult?.classes.map((cls) => (
                          <div key={cls.label}>
                            <div className="flex items-center justify-between text-xs font-mono text-slate-300 mb-1">
                              <span>{cls.label}</span>
                              <span className="text-amber-400 font-semibold">{cls.prob}%</span>
                            </div>
                            <div className="h-1.5 w-full rounded-full bg-surface-400 overflow-hidden">
                              <div
                                className="h-full rounded-full bg-gradient-to-r from-amber-500 to-yellow-400"
                                style={{ width: `${cls.prob}%` }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="mt-5 pt-3 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-slate-400">
                        <span>Conv2D → BatchNorm → Dropout → Dense</span>
                        <span className="text-emerald-400 flex items-center gap-1">
                          <CheckCircle2 className="h-3 w-3" />
                          <span>Quality Pass</span>
                        </span>
                      </div>
                    </div>
                  </div>
                </GlowCard>
              </motion.div>
            )}

            {/* TAB 3: LOAN RISK CLASSIFIER */}
            {activeTab === 'loan' && (
              <motion.div
                key="loan"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
              >
                <GlowCard glowColor="cyan" className="p-6 sm:p-8">
                  <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 border-b border-white/10 gap-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="rounded-full border border-blue-500/30 bg-blue-500/10 px-2.5 py-0.5 text-[10px] font-mono text-blue-300 uppercase">
                          Scikit-Learn Classifier
                        </span>
                        <span className="text-xs font-mono text-slate-400">Financial Demographic Pipeline</span>
                      </div>
                      <h3 className="mt-2 font-display text-2xl font-bold text-white">
                        Loan Approval Risk Evaluation Model
                      </h3>
                      <p className="text-xs text-slate-300 mt-0.5">
                        Adjust applicant parameters to run the Scikit-learn binary classification pipeline.
                      </p>
                    </div>

                    <button
                      onClick={runLoanInference}
                      disabled={isLoanInferencing}
                      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600 px-5 py-2.5 text-xs font-semibold text-white shadow-glow-cyber hover:brightness-110 transition-all self-start md:self-auto"
                    >
                      {isLoanInferencing ? (
                        <>
                          <RefreshCw className="h-4 w-4 animate-spin" />
                          <span>Classifying...</span>
                        </>
                      ) : (
                        <>
                          <Play className="h-4 w-4" />
                          <span>Run Risk Assessment</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="mt-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                    {/* Controls (6 cols) */}
                    <div className="md:col-span-6 space-y-4">
                      <div>
                        <div className="flex items-center justify-between text-xs font-mono text-slate-400 mb-1">
                          <span>CREDIT SCORE (CIBIL / FICO)</span>
                          <span className="text-blue-400 font-bold">{creditScore}</span>
                        </div>
                        <input
                          type="range"
                          min="500"
                          max="850"
                          value={creditScore}
                          onChange={(e) => setCreditScore(parseInt(e.target.value))}
                          className="w-full h-1.5 rounded-lg bg-surface-100 accent-blue-400"
                        />
                      </div>

                      <div>
                        <div className="flex items-center justify-between text-xs font-mono text-slate-400 mb-1">
                          <span>APPLICANT ANNUAL INCOME</span>
                          <span className="text-blue-400 font-bold">₹{applicantIncome.toLocaleString()}</span>
                        </div>
                        <input
                          type="range"
                          min="20000"
                          max="150000"
                          step="5000"
                          value={applicantIncome}
                          onChange={(e) => setApplicantIncome(parseInt(e.target.value))}
                          className="w-full h-1.5 rounded-lg bg-surface-100 accent-blue-400"
                        />
                      </div>

                      <div>
                        <div className="flex items-center justify-between text-xs font-mono text-slate-400 mb-1">
                          <span>LOAN REQUEST AMOUNT</span>
                          <span className="text-blue-400 font-bold">₹{loanAmount.toLocaleString()}</span>
                        </div>
                        <input
                          type="range"
                          min="50000"
                          max="600000"
                          step="25000"
                          value={loanAmount}
                          onChange={(e) => setLoanAmount(parseInt(e.target.value))}
                          className="w-full h-1.5 rounded-lg bg-surface-100 accent-blue-400"
                        />
                      </div>
                    </div>

                    {/* Loan Output (6 cols) */}
                    <div className="md:col-span-6 rounded-2xl border border-blue-500/30 bg-surface-300/80 p-5">
                      <span className="font-mono text-xs text-blue-400 font-semibold uppercase block pb-3 border-b border-white/10">
                        CLASSIFICATION DECISION OUTPUT
                      </span>

                      <div className="mt-4 flex items-center justify-between">
                        <div>
                          <span className="font-mono text-xs text-slate-400 block">Assessment Status</span>
                          <div
                            className={`font-display text-2xl font-bold mt-1 ${
                              loanResult.status === 'Approved' ? 'text-emerald-400' : 'text-amber-400'
                            }`}
                          >
                            {loanResult.status}
                          </div>
                        </div>

                        <div className="text-right">
                          <span className="font-mono text-xs text-slate-400 block">Approval Confidence</span>
                          <span className="font-display text-2xl font-bold text-white">
                            {loanResult.prob}%
                          </span>
                        </div>
                      </div>

                      <div className="mt-5 rounded-xl border border-white/10 bg-surface-100 p-3.5 space-y-2 text-xs font-mono">
                        <div className="flex justify-between text-slate-300">
                          <span>Debt-to-Income Ratio:</span>
                          <span className="text-white font-semibold">
                            {(loanAmount / applicantIncome).toFixed(2)}x
                          </span>
                        </div>
                        <div className="flex justify-between text-slate-300">
                          <span>Credit Bracket:</span>
                          <span className="text-blue-400">
                            {creditScore >= 750 ? 'Tier 1 Prime' : creditScore >= 670 ? 'Tier 2 Good' : 'Subprime'}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </GlowCard>
              </motion.div>
            )}

            {/* TAB 4: GEMINI AI CHATBOT SANDBOX */}
            {activeTab === 'chatbot' && (
              <motion.div
                key="chatbot"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
              >
                <GlowCard glowColor="purple" className="p-6 sm:p-8">
                  <div className="flex items-center justify-between pb-4 border-b border-white/10">
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-purple-500/20 text-purple-400 border border-purple-500/30">
                        <Zap className="h-4 w-4" />
                      </div>
                      <div>
                        <h3 className="font-display text-lg font-bold text-white">
                          Gemini API + FastAPI Microservice Sandbox
                        </h3>
                        <p className="font-mono text-[11px] text-purple-300">
                          Interactive Contextual AI Query Endpoint
                        </p>
                      </div>
                    </div>

                    <span className="text-xs font-mono text-emerald-400 flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                      <span>Ready for query</span>
                    </span>
                  </div>

                  {/* Terminal Chat Window */}
                  <div className="mt-4 rounded-xl border border-white/10 bg-surface-400/90 p-4 h-64 overflow-y-auto space-y-3 font-sans">
                    {chatMessages.map((msg, idx) => (
                      <div
                        key={idx}
                        className={`flex flex-col ${
                          msg.sender === 'user' ? 'items-end' : 'items-start'
                        }`}
                      >
                        <div
                          className={`max-w-[85%] rounded-xl p-3 text-xs sm:text-sm leading-relaxed ${
                            msg.sender === 'user'
                              ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-br-none'
                              : 'border border-white/10 bg-surface-200 text-slate-200 rounded-bl-none'
                          }`}
                        >
                          <p>{msg.text}</p>
                          {msg.latency && (
                            <span className="font-mono text-[10px] text-purple-300 block mt-1">
                              FastAPI Response • {msg.latency}
                            </span>
                          )}
                        </div>
                      </div>
                    ))}
                    {isChatTyping && (
                      <div className="flex items-center gap-1.5 text-xs font-mono text-purple-400">
                        <span className="h-1.5 w-1.5 rounded-full bg-purple-400 animate-ping" />
                        <span>Gemini API generating contextual response...</span>
                      </div>
                    )}
                  </div>

                  {/* Quick Prompt Chips */}
                  <div className="mt-3 flex flex-wrap gap-2">
                    {[
                      'Tell me about BRLCoe',
                      'What is ANNSEVA?',
                      'RAG & LLMs',
                      'Agri Price dataset',
                      'SIH 2026',
                    ].map((prompt) => (
                      <button
                        key={prompt}
                        type="button"
                        onClick={() => setChatInput(prompt)}
                        className="rounded-full border border-purple-500/30 bg-purple-500/10 px-3 py-1 text-[11px] font-mono text-purple-300 hover:bg-purple-500/20 hover:border-purple-400 transition-colors"
                      >
                        {prompt}
                      </button>
                    ))}
                  </div>

                  {/* Chat Input */}
                  <form onSubmit={handleChatSubmit} className="mt-3 flex gap-2">
                    <input
                      type="text"
                      placeholder="Ask about Pranjal's BRLCoe experience, ANNSEVA, or ML projects..."
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      className="flex-1 rounded-xl border border-white/10 bg-surface-300 px-4 py-2.5 text-xs sm:text-sm text-white placeholder-slate-500 focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500"
                    />
                    <button
                      type="submit"
                      disabled={isChatTyping}
                      className="flex items-center gap-1.5 rounded-xl bg-purple-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-purple-500 transition-all disabled:opacity-50"
                    >
                      <Send className="h-3.5 w-3.5" />
                      <span>Send</span>
                    </button>
                  </form>
                </GlowCard>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
