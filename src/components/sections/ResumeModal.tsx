import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  FileText,
  Mail,
  Phone,
  MapPin,
  Download,
  Printer,
  CheckCircle2,
} from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';
import { useToast } from '../ui/Toast';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const { showToast } = useToast();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handleDownload = () => {
    const resumeContent = `PRANJAL TIWARI
AI/ML Engineer | Machine Learning | Generative AI
Ghaziabad, Uttar Pradesh | 8081918618 | pranjal2410217@akgec.ac.in
LinkedIn: https://${portfolioData.personal.links.linkedinDisplay}
GitHub: https://${portfolioData.personal.links.githubDisplay}
LeetCode: ${portfolioData.personal.links.leetcode} (400+ Solved)
Portfolio: ${portfolioData.personal.links.portfolio}
Portfolio Repo: ${portfolioData.personal.links.portfolioRepo}

PROFESSIONAL SUMMARY
AI/ML Engineer and B.Tech Computer Science student with hands-on experience in machine learning pipelines, deep learning, data analysis, and AI application development. Skilled in Python, SQL, Scikit-learn, TensorFlow, Keras, XGBoost, and FastAPI. Building expertise in Generative AI and Agentic AI, including LLMs, RAG, embeddings, vector search, and tool/function calling. Experienced in data preprocessing, feature engineering, model evaluation, and REST API integration.

EXPERIENCE
AI/ML Engineer (2024 – Present)
BRLCoe
• Develop machine learning models and classification pipelines for AI-driven applications.
• Perform data cleaning, exploratory data analysis, feature engineering, model training, and validation.
• Evaluate model performance and integrate inference workflows through Python REST APIs.
• Contribute to technical problem-solving, debugging, and application integration.

PROJECTS
ANNSEVA – Smart Ration Distribution Platform (Live App)
React, Node.js, Express, MongoDB, UPPDS API
• Developed a digital ration slot-booking platform integrating government APIs, backend services, and distribution analytics.
• Implemented QR-verified PDF receipts and transaction tracking for improved traceability and operational monitoring.
Live Link: https://fps-dashboard.onrender.com/

KrishMitra – AI-enabled Farmer-to-Consumer Platform (SIH 2026)
Python, ML, FastAPI, OSRM Route Optimization
• Working on an AI-enabled farmer-to-consumer platform featuring agricultural price prediction, demand forecasting, produce-quality classification, and route optimization.

Agricultural Price Prediction System (2025–2026)
Python, Pandas, NumPy, Scikit-learn, XGBoost, FastAPI
• Prepared 49,999 records covering 48 crops and 37 states; developed regression pipelines and evaluated predictions using MAE, RMSE, and R-squared. Integrated model inference through FastAPI.

Fruit Classification Using Deep Learning (2025–2026)
Python, TensorFlow, Keras, CNN, OpenCV
• Developed an image-classification pipeline covering 7 fruit categories and 3 quality classes, using image preprocessing, normalization, and augmentation.

AI Chatbot (2024)
Python, Gemini API, FastAPI, REST APIs
• Integrated Gemini API for contextual response generation and developed validated REST endpoints for frontend-backend communication.

Loan Prediction System (Live App)
Python, Scikit-learn, Pandas, NumPy, SQL
• Built a loan approval classification pipeline using financial and demographic features, preprocessing, and model evaluation.

AI/ML Engineer Portfolio Website (Live Portfolio)
React 19, TypeScript, Tailwind CSS, Vite, Framer Motion
• Developed a responsive portfolio featuring a trilingual AI assistant, interactive AI model playground, skill visualization, command palette, and resume modal.
• Repository: https://github.com/pranjaltiwari8081-lab/Portfolio
• Live URL: https://portfolio-scxc.vercel.app/

TECHNICAL SKILLS
• Programming: Python, SQL, C++, Java, C, JavaScript
• Machine Learning: Scikit-learn, XGBoost, Regression, Classification, Feature Engineering, Model Evaluation
• Deep Learning: TensorFlow, Keras, CNN, RNN, Neural Networks, Computer Vision, OpenCV
• Generative AI: LLMs, RAG, Prompt Engineering, Transformer Architecture, Embeddings, Gemini API, Hugging Face
• Agentic AI & Tools: LangChain, FAISS, Ollama, AI Agents, Tool/Function Calling, Agent Workflows, LangGraph and MCP Fundamentals
• Data Analysis: Pandas, NumPy, EDA, Statistical Analysis, Matplotlib, Seaborn, Plotly, Power BI
• Backend & Developer Tools: FastAPI, REST APIs, Node.js, Express.js, MongoDB, Git, GitHub
• Core CS: DSA, OOP, DBMS, Operating Systems, Problem-Solving, Communication, Teamwork

EDUCATION
B.Tech in Computer Science and Engineering (2024 – 2028)
Ajay Kumar Garg Engineering College, Ghaziabad
SGPA: 8.5

ACHIEVEMENTS
• Solved 400+ LeetCode problems in Data Structures and Algorithms.
• Qualified in the internal Smart India Hackathon (SIH) 2026 selection for Problem Statement 33.
`;

    const blob = new Blob([resumeContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Pranjal_Tiwari_Resume.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast('Verified resume downloaded successfully!', 'success');
  };

  const handlePrint = () => {
    window.print();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 md:p-10">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/85 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', duration: 0.4 }}
          className="relative z-10 flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-white/20 bg-surface-200 shadow-[0_25px_60px_rgba(0,0,0,0.9)] backdrop-blur-2xl"
        >
          {/* Top Action Header */}
          <div className="flex items-center justify-between border-b border-white/10 bg-surface-300/80 px-6 py-4">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gold-500/20 text-gold-400 border border-gold-500/30">
                <FileText className="h-4 w-4" />
              </div>
              <div>
                <h3 className="font-display text-sm sm:text-base font-bold text-white">
                  Curriculum Vitae — {portfolioData.personal.name}
                </h3>
                <p className="font-mono text-[11px] text-emerald-400 flex items-center gap-1">
                  <CheckCircle2 className="h-3 w-3" />
                  <span>Updated Curriculum Vitae</span>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handlePrint}
                className="hidden sm:flex items-center gap-1.5 rounded-xl border border-white/10 bg-surface-100 px-3.5 py-2 text-xs font-mono text-slate-300 hover:text-white hover:bg-surface-50 transition-all"
                title="Print resume"
              >
                <Printer className="h-3.5 w-3.5" />
                <span>Print</span>
              </button>

              <button
                onClick={handleDownload}
                className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-gold-500 to-amber-600 px-4 py-2 text-xs font-semibold text-slate-950 shadow-glow-gold hover:brightness-110 transition-all"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Download Resume</span>
              </button>

              <button
                onClick={onClose}
                className="rounded-xl border border-white/10 bg-surface-100 p-2 text-slate-400 hover:text-white hover:bg-surface-50 transition-all ml-1"
                aria-label="Close resume modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Document Body */}
          <div className="overflow-y-auto p-6 sm:p-10 bg-surface-300 text-slate-100 font-sans space-y-7">
            {/* Document Header */}
            <div className="text-center pb-6 border-b border-white/10">
              <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                {portfolioData.personal.name.toUpperCase()}
              </h1>
              <p className="font-mono text-sm sm:text-base font-semibold text-gold-400 mt-1">
                {portfolioData.personal.role}
              </p>
              <div className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs font-mono text-slate-300">
                <span className="flex items-center gap-1">
                  <MapPin className="h-3 w-3 text-gold-400" />
                  <span>{portfolioData.personal.location}</span>
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Phone className="h-3 w-3 text-gold-400" />
                  <span>{portfolioData.personal.phone}</span>
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Mail className="h-3 w-3 text-gold-400" />
                  <span>{portfolioData.personal.email}</span>
                </span>
              </div>
              <div className="mt-2 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs font-mono text-cyber-cyan">
                <a href={portfolioData.personal.links.linkedin} target="_blank" rel="noopener noreferrer" className="hover:underline">
                  LinkedIn: {portfolioData.personal.links.linkedinDisplay}
                </a>
                <span>•</span>
                <a href={portfolioData.personal.links.github} target="_blank" rel="noopener noreferrer" className="hover:underline">
                  GitHub: {portfolioData.personal.links.githubDisplay}
                </a>
                <span>•</span>
                <a href={portfolioData.personal.links.leetcode} target="_blank" rel="noopener noreferrer" className="text-amber-400 hover:underline">
                  LeetCode (400+ Solved)
                </a>
                <span>•</span>
                <a href={portfolioData.personal.links.portfolio} target="_blank" rel="noopener noreferrer" className="text-emerald-400 hover:underline">
                  Live Portfolio
                </a>
                <span>•</span>
                <a href={portfolioData.personal.links.portfolioRepo} target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:underline">
                  Portfolio Repo
                </a>
              </div>
            </div>

            {/* Objective / Summary */}
            <div>
              <h2 className="font-mono text-xs uppercase tracking-widest font-bold text-gold-400 pb-1 border-b border-gold-500/30 mb-2.5">
                PROFESSIONAL SUMMARY
              </h2>
              <p className="text-xs sm:text-sm leading-relaxed text-slate-300">
                {portfolioData.personal.summary}
              </p>
            </div>

            {/* Experience Section */}
            <div>
              <h2 className="font-mono text-xs uppercase tracking-widest font-bold text-gold-400 pb-1 border-b border-gold-500/30 mb-3">
                EXPERIENCE
              </h2>
              {portfolioData.experience.map((exp, i) => (
                <div key={i} className="mb-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between">
                    <div>
                      <span className="font-bold text-sm text-white">{exp.role}</span>
                      <span className="text-gold-300 font-semibold ml-2 font-mono text-xs">{exp.organization}</span>
                    </div>
                    <span className="font-mono text-xs text-slate-400 font-semibold">
                      {exp.period || '2024 – Present'}
                    </span>
                  </div>
                  <ul className="mt-2 space-y-1.5 list-disc list-inside text-xs text-slate-300">
                    {exp.description.map((bullet, j) => (
                      <li key={j} className="leading-relaxed">
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Projects Section */}
            <div>
              <h2 className="font-mono text-xs uppercase tracking-widest font-bold text-gold-400 pb-1 border-b border-gold-500/30 mb-3">
                PROJECTS
              </h2>
              <div className="space-y-4">
                {portfolioData.projects.map((proj) => (
                  <div key={proj.id} className="rounded-xl border border-white/[0.04] bg-surface-200/50 p-3">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between">
                      <span className="font-bold text-sm text-white">
                        {proj.title}
                      </span>
                      <span className="font-mono text-xs text-cyber-cyan">
                        {proj.status} {proj.year ? `(${proj.year})` : ''}
                      </span>
                    </div>
                    <p className="text-[11px] font-mono text-gold-400 mt-0.5">
                      {proj.technologies.join(', ')}
                    </p>
                    {proj.liveUrl && (
                      <p className="text-xs font-mono text-emerald-400 mt-0.5">
                        Live System: {proj.liveUrl}
                      </p>
                    )}
                    <ul className="mt-2 space-y-1 list-disc list-inside text-xs text-slate-300">
                      {proj.features.map((feat, k) => (
                        <li key={k} className="leading-relaxed">
                          {feat}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Technical Skills */}
            <div>
              <h2 className="font-mono text-xs uppercase tracking-widest font-bold text-gold-400 pb-1 border-b border-gold-500/30 mb-3">
                TECHNICAL SKILLS
              </h2>
              <div className="space-y-2 text-xs">
                <div>
                  <strong className="text-white">Programming:</strong>{' '}
                  <span className="text-slate-300">Python, SQL, C++, Java, C, JavaScript</span>
                </div>
                <div>
                  <strong className="text-white">Machine Learning:</strong>{' '}
                  <span className="text-slate-300">Scikit-Learn, XGBoost, Regression, Classification, Feature Engineering, Model Evaluation</span>
                </div>
                <div>
                  <strong className="text-white">Deep Learning:</strong>{' '}
                  <span className="text-slate-300">TensorFlow, Keras, CNN, RNN, Neural Networks, Computer Vision, OpenCV</span>
                </div>
                <div>
                  <strong className="text-white">Generative AI:</strong>{' '}
                  <span className="text-slate-300">LLMs, RAG, Prompt Engineering, Transformer Architecture, Embeddings, Gemini API, Hugging Face</span>
                </div>
                <div>
                  <strong className="text-white">Agentic AI &amp; Tools:</strong>{' '}
                  <span className="text-slate-300">LangChain, FAISS, Ollama, AI Agents, Tool/Function Calling, Agent Workflows, LangGraph and MCP Fundamentals</span>
                </div>
                <div>
                  <strong className="text-white">Data Analysis:</strong>{' '}
                  <span className="text-slate-300">Pandas, NumPy, EDA, Statistical Analysis, Matplotlib, Seaborn, Plotly, Power BI</span>
                </div>
                <div>
                  <strong className="text-white">Backend &amp; Developer Tools:</strong>{' '}
                  <span className="text-slate-300">FastAPI, REST APIs, Node.js, Express.js, MongoDB, Git, GitHub</span>
                </div>
                <div>
                  <strong className="text-white">Core CS:</strong>{' '}
                  <span className="text-slate-300">DSA, OOP, DBMS, Operating Systems, Problem-Solving, Communication, Teamwork</span>
                </div>
              </div>
            </div>

            {/* Education Section */}
            <div>
              <h2 className="font-mono text-xs uppercase tracking-widest font-bold text-gold-400 pb-1 border-b border-gold-500/30 mb-3">
                EDUCATION
              </h2>
              <div>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between">
                  <span className="font-bold text-sm text-white">
                    {portfolioData.education.degree}
                  </span>
                  <span className="font-mono text-xs text-slate-400">
                    {portfolioData.education.period}
                  </span>
                </div>
                <p className="text-xs text-slate-300 mt-0.5">
                  {portfolioData.education.institution}
                </p>
                <p className="text-xs font-mono font-semibold text-gold-400 mt-1">
                  SGPA: {portfolioData.education.sgpa}
                </p>
              </div>
            </div>

            {/* Achievements */}
            <div>
              <h2 className="font-mono text-xs uppercase tracking-widest font-bold text-gold-400 pb-1 border-b border-gold-500/30 mb-3">
                ACHIEVEMENTS
              </h2>
              <ul className="space-y-2 list-disc list-inside text-xs text-slate-300">
                <li>
                  <strong className="text-white">Solved 400+ LeetCode problems</strong> in Data Structures and Algorithms.
                </li>
                <li>
                  <strong className="text-white">Qualified in the internal SIH 2026 selection</strong> for Problem Statement 33.
                </li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
