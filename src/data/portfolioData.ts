export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: 'Full-Stack Web' | 'Machine Learning' | 'Deep Learning' | 'Generative AI' | 'All';
  description: string;
  status: string;
  year?: string;
  liveUrl?: string;
  githubUrl?: string;
  technologies: string[];
  features: string[];
  impact: string;
  keyHighlights: string[];
  accentColor?: string;
  metrics?: { label: string; value: string }[];
}

export interface Experience {
  role: string;
  organization: string;
  fullOrganizationName?: string;
  period?: string;
  description: string[];
  technologies: string[];
  badge?: string;
}

export interface Education {
  degree: string;
  institution: string;
  location: string;
  period: string;
  sgpa: string;
  summary: string;
  relevantFocus: string[];
}

export interface Achievement {
  id: string;
  title: string;
  metric: string;
  organization: string;
  description: string;
  profileLink?: string;
  linkText?: string;
  iconName: 'Code' | 'Award' | 'Sparkles' | 'TrendingUp';
  badgeColor?: string;
  verifiedTag?: string;
}

export interface SkillCategory {
  category: string;
  description: string;
  iconName: string;
  skills: {
    name: string;
    description: string;
    level?: string;
    usedInProjects?: string[];
    highlight?: boolean;
    proficiency?: number;
  }[];
}

export const portfolioData = {
  personal: {
    name: 'Pranjal Tiwari',
    role: 'AI/ML Engineer | Machine Learning | Generative AI & Agentic AI',
    headline: 'AI/ML Engineer | Generative AI & Agentic AI',
    subheadline: 'Building end-to-end machine learning pipelines, deep learning models, Generative AI & Agentic AI applications backed by strong CS fundamentals.',
    summary:
      'AI/ML Engineer and B.Tech Computer Science student with hands-on experience in machine learning pipelines, deep learning, data analysis, and AI application development. Skilled in Python, SQL, Scikit-learn, TensorFlow, Keras, XGBoost, and FastAPI. Building expertise in Generative AI and Agentic AI, including LLMs, RAG, embeddings, vector search, and tool/function calling. Experienced in data preprocessing, feature engineering, model evaluation, and REST API integration.',
    location: 'Ghaziabad, Uttar Pradesh',
    phone: '8081918618',
    phoneFormatted: '+91 8081918618',
    email: 'pranjal2410217@akgec.ac.in',
    status: 'AI/ML Engineer @ BRLCoe',
    availabilityBadge: 'Open for AI/ML Roles & Internships',
    links: {
      github: 'https://github.com/pranjaltiwari8081-lab',
      githubDisplay: 'github.com/pranjaltiwari8081-lab',
      linkedin: 'https://linkedin.com/in/pranjal-tiwari-375701382',
      linkedinDisplay: 'linkedin.com/in/pranjal-tiwari-375701382',
      leetcode: 'https://leetcode.com/u/PranjalTiwari8081',
      leetcodeDisplay: 'leetcode.com/u/PranjalTiwari8081',
      portfolio: 'https://portfolio-scxc.vercel.app/',
      portfolioRepo: 'https://github.com/pranjaltiwari8081-lab/Portfolio',
      emailLink: 'mailto:pranjal2410217@akgec.ac.in',
      phoneLink: 'tel:8081918618',
    },
  },

  statistics: [
    {
      value: '400+',
      numericValue: 400,
      suffix: '+',
      label: 'LeetCode Solved',
      subtext: 'Data Structures & Algorithms',
      highlight: 'amber',
    },
    {
      value: '8.5',
      numericValue: 8.5,
      decimals: 1,
      suffix: '',
      label: 'B.Tech SGPA',
      subtext: 'AKGEC Ghaziabad (2024–2028)',
      highlight: 'cyan',
    },
    {
      value: 'SIH 2026',
      label: 'Internal Qualified',
      subtext: 'Problem Statement 33',
      highlight: 'emerald',
    },
    {
      value: '49,999',
      numericValue: 49999,
      suffix: '',
      label: 'Records Modeled',
      subtext: '48 Crops • 37 States Dataset',
      highlight: 'violet',
    },
  ],

  experience: [
    {
      role: 'AI/ML Engineer',
      organization: 'BRLCoe',
      fullOrganizationName: 'BRLCoe • Technical Role',
      period: '2024 – Present',
      badge: 'Active Role',
      description: [
        'Develop machine learning models and classification pipelines for AI-driven applications.',
        'Perform data cleaning, exploratory data analysis, feature engineering, model training, and validation.',
        'Evaluate model performance and integrate inference workflows through Python REST APIs.',
        'Contribute to technical problem-solving, debugging, and application integration.',
      ],
      technologies: [
        'Python',
        'Scikit-Learn',
        'XGBoost',
        'FastAPI',
        'REST APIs',
        'Pandas',
        'NumPy',
        'EDA',
        'Feature Engineering',
        'Model Evaluation',
      ],
    },
  ] as Experience[],

  education: {
    degree: 'B.Tech in Computer Science and Engineering',
    institution: 'Ajay Kumar Garg Engineering College, Ghaziabad',
    location: 'Ghaziabad, Uttar Pradesh',
    period: '2024 – 2028',
    sgpa: '8.5',
    summary:
      'Building strong foundations in computer science, algorithms, machine learning pipelines, deep neural networks, Generative AI, and database engineering.',
    relevantFocus: [
      'Data Structures & Algorithms (400+ LeetCode)',
      'Machine Learning & Model Evaluation',
      'Deep Learning & Computer Vision (CNN, RNN, OpenCV)',
      'Generative AI & Agentic AI (LLMs, RAG, LangChain)',
      'REST APIs & Backend Services (FastAPI)',
      'Core CS: OOP, DBMS & Operating Systems',
    ],
  } as Education,

  projects: [
    {
      id: 'annseva-smart-ration',
      title: 'ANNSEVA – Smart Ration Distribution Platform',
      subtitle: 'Digital Ration Slot-Booking Platform with QR-Verified PDF Receipts',
      category: 'Full-Stack Web',
      status: 'Live App',
      liveUrl: 'https://fps-dashboard.onrender.com/',
      githubUrl: 'https://github.com/pranjaltiwari8081-lab',
      description:
        'A digital ration slot-booking platform integrating government APIs (UPPDS API), backend services, and distribution analytics with QR-verified PDF receipts and transaction tracking.',
      technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'UPPDS API'],
      accentColor: '#38bdf8',
      impact:
        'Supports traceability, distribution analytics, and operational monitoring across fair price shop workflows.',
      metrics: [
        { label: 'Status', value: 'Live App' },
        { label: 'Receipts', value: 'QR-Verified PDF' },
        { label: 'API Layer', value: 'UPPDS API' },
        { label: 'Stack', value: 'MERN Stack' },
      ],
      features: [
        'Developed a digital ration slot-booking platform integrating government APIs, backend services, and distribution analytics.',
        'Implemented QR-verified PDF receipts and transaction tracking to support traceability and operational monitoring.',
        'Built responsive frontend workflows in React connected to Node.js, Express, and MongoDB services.',
      ],
      keyHighlights: [
        'Government API integration via UPPDS API for authentic ration data workflows.',
        'QR-verified PDF receipt generation and transaction traceability.',
        'Distribution analytics designed for operational monitoring.',
      ],
    },
    {
      id: 'krishmitra-platform',
      title: 'KrishMitra – AI-enabled Farmer-to-Consumer Platform',
      subtitle: 'SIH 2026 Platform for Pricing, Demand Forecasting, Quality Grading & Route Optimization',
      category: 'Machine Learning',
      status: 'SIH 2026',
      githubUrl: 'https://github.com/pranjaltiwari8081-lab',
      description:
        'An AI-enabled farmer-to-consumer platform featuring agricultural price prediction, demand forecasting, produce-quality classification, and OSRM route optimization.',
      technologies: ['Python', 'ML', 'FastAPI', 'OSRM Route Optimization'],
      accentColor: '#22c55e',
      impact:
        'Connects farmers directly to consumers while assisting with pricing, demand, quality checks, and delivery routing.',
      metrics: [
        { label: 'Initiative', value: 'SIH 2026' },
        { label: 'Core AI', value: 'Price & Demand' },
        { label: 'Vision', value: 'Quality Class' },
        { label: 'Routing', value: 'OSRM' },
      ],
      features: [
        'Working on an AI-enabled farmer-to-consumer platform featuring agricultural price prediction, demand forecasting, produce-quality classification, and route optimization.',
        'Combines ML inference through FastAPI with OSRM-based route optimization.',
      ],
      keyHighlights: [
        'Integrates agricultural price prediction and demand forecasting workflows.',
        'Includes produce-quality classification for farm-to-consumer transparency.',
        'Applies OSRM route optimization for efficient direct delivery.',
      ],
    },
    {
      id: 'agri-price-prediction',
      title: 'Agricultural Price Prediction System',
      subtitle: 'Regression Pipeline on 49,999 Records Covering 48 Crops & 37 States',
      category: 'Machine Learning',
      status: 'ML Pipeline',
      year: '2025–2026',
      githubUrl: 'https://github.com/pranjaltiwari8081-lab',
      description:
        'An agricultural price prediction system built on a curated dataset of 49,999 records covering 48 crops and 37 states, featuring regression pipelines evaluated using MAE, RMSE, and R-squared and served via FastAPI.',
      technologies: ['Python', 'Pandas', 'NumPy', 'Scikit-Learn', 'XGBoost', 'FastAPI'],
      accentColor: '#10b981',
      impact:
        'Enables structured, data-driven agricultural price estimation served cleanly through a Python REST inference API.',
      metrics: [
        { label: 'Dataset Size', value: '49,999 Records' },
        { label: 'Crops Covered', value: '48 Crops' },
        { label: 'States Covered', value: '37 States' },
        { label: 'Metrics', value: 'MAE, RMSE, R²' },
      ],
      features: [
        'Prepared a dataset of 49,999 records covering 48 crops and 37 states for agricultural price prediction.',
        'Built regression pipelines and evaluated predictions using MAE, RMSE, and R-squared.',
        'Served real-time model inference through FastAPI REST endpoints.',
      ],
      keyHighlights: [
        'Data preprocessing and feature engineering with Pandas and NumPy.',
        'Regression modeling and validation using Scikit-Learn and XGBoost.',
        'FastAPI inference layer exposing validated prediction endpoints.',
      ],
    },
    {
      id: 'fruit-classification-cnn',
      title: 'Fruit Classification Using Deep Learning',
      subtitle: 'CNN Image Classification Across 7 Fruit Categories & 3 Quality Classes',
      category: 'Deep Learning',
      status: 'Deep Learning',
      year: '2025–2026',
      githubUrl: 'https://github.com/pranjaltiwari8081-lab',
      description:
        'An image classification pipeline built with TensorFlow, Keras, CNN, and OpenCV covering 7 fruit categories and 3 quality classes with image preprocessing, normalization, and augmentation.',
      technologies: ['Python', 'TensorFlow', 'Keras', 'CNN', 'OpenCV'],
      accentColor: '#f59e0b',
      impact:
        'Automates multi-class fruit recognition and quality grading through deep convolutional neural networks.',
      metrics: [
        { label: 'Categories', value: '7 Fruits' },
        { label: 'Quality Classes', value: '3 Classes' },
        { label: 'Framework', value: 'TensorFlow / Keras' },
        { label: 'Vision', value: 'OpenCV' },
      ],
      features: [
        'Developed an image classification pipeline covering 7 fruit categories and 3 quality classes.',
        'Applied image preprocessing, normalization, and augmentation for model training and validation.',
        'Trained and validated convolutional neural network architectures using TensorFlow and Keras.',
      ],
      keyHighlights: [
        'OpenCV preprocessing and normalization pipeline for consistent input tensors.',
        'Data augmentation applied to improve generalization during training and validation.',
        'Multi-class classification spanning both fruit identity and quality tier.',
      ],
    },
    {
      id: 'ai-chatbot-gemini',
      title: 'AI Chatbot',
      subtitle: 'Contextual Response Generation with Gemini API & FastAPI REST Endpoints',
      category: 'Generative AI',
      status: 'GenAI App',
      year: '2024',
      githubUrl: 'https://github.com/pranjaltiwari8081-lab',
      description:
        'An AI chatbot application integrating the Gemini API for contextual response generation, backed by FastAPI REST endpoints with request validation for reliable frontend-backend communication.',
      technologies: ['Python', 'Gemini API', 'FastAPI', 'REST APIs'],
      accentColor: '#a855f7',
      impact:
        'Delivers structured, context-aware conversational AI through clean, validated REST API architecture.',
      metrics: [
        { label: 'LLM API', value: 'Gemini API' },
        { label: 'Backend', value: 'FastAPI' },
        { label: 'Year', value: '2024' },
        { label: 'Interface', value: 'REST APIs' },
      ],
      features: [
        'Integrated the Gemini API for contextual response generation in an AI chatbot application.',
        'Developed REST endpoints with request validation to support communication between the frontend and backend.',
      ],
      keyHighlights: [
        'Prompt-driven contextual response handling via Google Gemini API.',
        'Structured request validation on FastAPI REST endpoints.',
        'Decoupled backend architecture ready for frontend chat clients.',
      ],
    },
    {
      id: 'loan-prediction-system',
      title: 'Loan Prediction System',
      subtitle: 'Loan Approval Classification Pipeline with Financial & Demographic Features',
      category: 'Machine Learning',
      status: 'Live App',
      githubUrl: 'https://github.com/pranjaltiwari8081-lab',
      description:
        'A loan approval classification pipeline built using Python, Scikit-Learn, Pandas, NumPy, and SQL leveraging financial and demographic features with full preprocessing and evaluation.',
      technologies: ['Python', 'Scikit-Learn', 'Pandas', 'NumPy', 'SQL'],
      accentColor: '#3b82f6',
      impact:
        'Streamlines loan approval screening using reproducible preprocessing and statistical classification.',
      metrics: [
        { label: 'Status', value: 'Live App' },
        { label: 'Task', value: 'Classification' },
        { label: 'Library', value: 'Scikit-Learn' },
        { label: 'Data', value: 'Pandas / SQL' },
      ],
      features: [
        'Built a loan approval classification pipeline using financial and demographic features, preprocessing, and evaluation.',
        'Applied data preparation and structured querying with Pandas, NumPy, and SQL.',
      ],
      keyHighlights: [
        'Structured handling of financial and demographic applicant attributes.',
        'End-to-end preprocessing, model training, and evaluation in Scikit-Learn.',
        'SQL-backed data preparation for reproducible pipeline execution.',
      ],
    },
    {
      id: 'ai-ml-portfolio-website',
      title: 'AI/ML Engineer Portfolio Website',
      subtitle: 'Responsive Portfolio with Trilingual AI Assistant, Model Playground & Resume Modal',
      category: 'Full-Stack Web',
      status: 'Live Portfolio',
      liveUrl: 'https://portfolio-scxc.vercel.app/',
      githubUrl: 'https://github.com/pranjaltiwari8081-lab/Portfolio',
      description:
        'A responsive portfolio website featuring a trilingual AI assistant (English, Hindi, Awadhi), interactive AI model playground, skill visualization, command palette, and resume modal.',
      technologies: ['React 19', 'TypeScript', 'Tailwind CSS', 'Vite', 'Framer Motion'],
      accentColor: '#f59e0b',
      impact:
        'Showcases verified projects, skills, and interactive AI/ML demos in a fast, screen-friendly web experience.',
      metrics: [
        { label: 'Status', value: 'Live Portfolio' },
        { label: 'Assistant', value: 'EN / HI / AW' },
        { label: 'Frontend', value: 'React 19 + TS' },
        { label: 'Motion', value: 'Framer Motion' },
      ],
      features: [
        'Developed a responsive portfolio featuring a trilingual AI assistant, interactive AI model playground, skill visualization, command palette, and resume modal.',
        'Includes voice + text interaction, server-side /api/chat integration, and GitHub source repository.',
      ],
      keyHighlights: [
        'Interactive Neural Skill Constellation graph and AI Model Playground.',
        'Trilingual AI assistant supporting English, Hindi, and UP Awadhi with voice mode.',
        'Open-source repository hosted on GitHub (pranjaltiwari8081-lab/Portfolio).',
      ],
    },
  ] as Project[],

  skillCategories: [
    {
      category: 'Programming',
      description: 'Core languages for machine learning, data pipelines, competitive programming, and web development.',
      iconName: 'Code',
      skills: [
        { name: 'Python', description: 'Primary language for ML pipelines, Deep Learning, FastAPI, Scikit-Learn & data analysis', highlight: true, proficiency: 95, usedInProjects: ['Agricultural Price Prediction', 'Fruit Classification', 'AI Chatbot', 'Loan Prediction'] },
        { name: 'SQL', description: 'Relational querying, data extraction, filtering, and preprocessing pipelines', highlight: true, proficiency: 90, usedInProjects: ['Loan Prediction System'] },
        { name: 'C++', description: 'Data Structures & Algorithms with 400+ LeetCode problems solved', highlight: true, proficiency: 92, usedInProjects: ['LeetCode 400+'] },
        { name: 'Java', description: 'Object-oriented programming and core computer science fundamentals', proficiency: 82 },
        { name: 'C', description: 'Procedural systems programming and foundational memory concepts', proficiency: 80 },
        { name: 'JavaScript', description: 'Interactive frontend interfaces and Node.js / Express backend services', highlight: true, proficiency: 86, usedInProjects: ['ANNSEVA'] },
      ],
    },
    {
      category: 'Machine Learning',
      description: 'Supervised modeling, gradient boosting, feature engineering, and rigorous metric-based evaluation.',
      iconName: 'Brain',
      skills: [
        { name: 'Scikit-Learn', description: 'End-to-end regression, classification, preprocessing, and validation pipelines', highlight: true, proficiency: 94, usedInProjects: ['Agricultural Price Prediction', 'Loan Prediction System'] },
        { name: 'XGBoost', description: 'Gradient boosted decision trees applied to structured regression datasets', highlight: true, proficiency: 91, usedInProjects: ['Agricultural Price Prediction'] },
        { name: 'Regression', description: 'Continuous target prediction evaluated using MAE, RMSE, and R-squared', highlight: true, proficiency: 90, usedInProjects: ['Agricultural Price Prediction'] },
        { name: 'Classification', description: 'Binary and multi-class modeling for decision and grading pipelines', highlight: true, proficiency: 92, usedInProjects: ['Loan Prediction System', 'Fruit Classification'] },
        { name: 'Feature Engineering', description: 'Transforming raw financial, demographic, and agricultural data into predictive features', highlight: true, proficiency: 92, usedInProjects: ['BRLCoe', 'Agricultural Price Prediction'] },
        { name: 'Model Evaluation', description: 'Metric-driven validation including MAE, RMSE, R-squared, and classification checks', highlight: true, proficiency: 91, usedInProjects: ['BRLCoe', 'Agricultural Price Prediction'] },
      ],
    },
    {
      category: 'Deep Learning',
      description: 'Neural architectures, convolutional and recurrent networks, and computer vision pipelines.',
      iconName: 'Cpu',
      skills: [
        { name: 'TensorFlow', description: 'Deep learning framework for training and validating neural network models', highlight: true, proficiency: 88, usedInProjects: ['Fruit Classification'] },
        { name: 'Keras', description: 'High-level neural network API for building and tuning CNN architectures', highlight: true, proficiency: 89, usedInProjects: ['Fruit Classification'] },
        { name: 'CNN', description: 'Convolutional Neural Networks for image classification and quality grading', highlight: true, proficiency: 90, usedInProjects: ['Fruit Classification'] },
        { name: 'RNN', description: 'Recurrent Neural Networks for sequential modeling foundations', proficiency: 80 },
        { name: 'Neural Networks', description: 'Deep feedforward and layered architectures, normalization, and optimization', highlight: true, proficiency: 87, usedInProjects: ['Fruit Classification'] },
        { name: 'Computer Vision', description: 'Image preprocessing, normalization, augmentation, and OpenCV workflows', highlight: true, proficiency: 88, usedInProjects: ['Fruit Classification'] },
        { name: 'OpenCV', description: 'Computer vision preprocessing, resizing, normalization, and augmentation pipelines', highlight: true, proficiency: 88, usedInProjects: ['Fruit Classification'] },
      ],
    },
    {
      category: 'Generative AI',
      description: 'Large Language Models, Retrieval-Augmented Generation, prompt engineering, and Transformer foundations.',
      iconName: 'Sparkles',
      skills: [
        { name: 'LLMs', description: 'Large Language Model integration and contextual response generation workflows', highlight: true, proficiency: 88, usedInProjects: ['AI Chatbot'] },
        { name: 'RAG', description: 'Retrieval-Augmented Generation concepts combining external context with LLM responses', highlight: true, proficiency: 84 },
        { name: 'Prompt Engineering', description: 'Designing structured prompts and context cues for accurate AI outputs', highlight: true, proficiency: 89, usedInProjects: ['AI Chatbot'] },
        { name: 'Transformer Architecture', description: 'Self-attention mechanisms, encoder-decoder concepts, and modern LLM foundations', highlight: true, proficiency: 84 },
        { name: 'Embeddings', description: 'Vector representations for semantic similarity, retrieval, and GenAI pipelines', proficiency: 82 },
        { name: 'Gemini API', description: 'Integrating Google Gemini API into FastAPI REST services for contextual chat', highlight: true, proficiency: 90, usedInProjects: ['AI Chatbot'] },
        { name: 'Hugging Face', description: 'Open-source transformer models, embeddings, and GenAI ecosystem tools', highlight: true, proficiency: 83 },
      ],
    },
    {
      category: 'Agentic AI & Tools',
      description: 'Agent workflows, vector search, local LLM tooling, tool/function calling, and orchestration fundamentals.',
      iconName: 'Sparkles',
      skills: [
        { name: 'LangChain', description: 'Building RAG pipelines, chains, prompt templates, and tool-enabled LLM apps', highlight: true, proficiency: 84 },
        { name: 'FAISS', description: 'Fast vector similarity search and embedding indexing for retrieval workflows', highlight: true, proficiency: 82 },
        { name: 'Ollama', description: 'Running and testing local open-source LLMs for private AI workflows', proficiency: 81 },
        { name: 'AI Agents', description: 'Designing goal-driven assistant workflows with context grounding and actions', highlight: true, proficiency: 85, usedInProjects: ['AI/ML Engineer Portfolio Website'] },
        { name: 'Tool/Function Calling', description: 'Connecting LLMs to structured tools, REST APIs, and deterministic actions', highlight: true, proficiency: 84, usedInProjects: ['AI/ML Engineer Portfolio Website'] },
        { name: 'Agent Workflows', description: 'Multi-step reasoning, routing, retrieval, and validation pipelines', proficiency: 82 },
        { name: 'LangGraph & MCP', description: 'Stateful agent orchestration (LangGraph) and Model Context Protocol (MCP) fundamentals', proficiency: 79 },
      ],
    },
    {
      category: 'Data Analysis',
      description: 'Data wrangling, exploratory data analysis, statistical validation, and visual storytelling.',
      iconName: 'TrendingUp',
      skills: [
        { name: 'Pandas', description: 'Data cleaning, wrangling, aggregation, and preparation across 49,999+ records', highlight: true, proficiency: 95, usedInProjects: ['Agricultural Price Prediction', 'Loan Prediction System'] },
        { name: 'NumPy', description: 'Vectorized numerical computing, arrays, and tensor normalization', highlight: true, proficiency: 94, usedInProjects: ['Agricultural Price Prediction', 'Loan Prediction System'] },
        { name: 'EDA', description: 'Exploratory Data Analysis for pattern discovery, outliers, and feature insight', highlight: true, proficiency: 92, usedInProjects: ['BRLCoe', 'Agricultural Price Prediction'] },
        { name: 'Statistical Analysis', description: 'Distributions, error metrics, correlation checks, and validation statistics', proficiency: 87, usedInProjects: ['BRLCoe'] },
        { name: 'Matplotlib', description: 'Diagnostic plotting, metric curves, and visual exploration', proficiency: 89 },
        { name: 'Seaborn', description: 'Statistical visualization including heatmaps and distribution charts', proficiency: 88 },
        { name: 'Plotly', description: 'Interactive charts and analytical dashboards', proficiency: 83 },
        { name: 'Power BI', description: 'Business intelligence dashboards and KPI reporting', proficiency: 82 },
      ],
    },
    {
      category: 'Backend & Developer Tools',
      description: 'RESTful inference APIs, full-stack web services, databases, and collaborative version control.',
      iconName: 'Globe',
      skills: [
        { name: 'FastAPI', description: 'High-performance Python REST APIs with request validation for ML/AI inference', highlight: true, proficiency: 92, usedInProjects: ['Agricultural Price Prediction', 'AI Chatbot'] },
        { name: 'REST APIs', description: 'Designing validated endpoints for frontend-backend and model integration', highlight: true, proficiency: 93, usedInProjects: ['AI Chatbot', 'ANNSEVA', 'BRLCoe'] },
        { name: 'Node.js', description: 'Backend runtime powering web service integrations and server logic', highlight: true, proficiency: 85, usedInProjects: ['ANNSEVA'] },
        { name: 'Express.js', description: 'Routing, middleware, and REST service integration for full-stack apps', proficiency: 84, usedInProjects: ['ANNSEVA'] },
        { name: 'MongoDB', description: 'NoSQL document database supporting transaction records and slot booking', proficiency: 83, usedInProjects: ['ANNSEVA'] },
        { name: 'Git', description: 'Version control, branching, and collaborative code management', highlight: true, proficiency: 92 },
        { name: 'GitHub', description: 'Repository hosting, project documentation, and team workflows', highlight: true, proficiency: 92 },
      ],
    },
    {
      category: 'Core CS',
      description: 'Computer science fundamentals paired with strong problem-solving and engineering communication.',
      iconName: 'Award',
      skills: [
        { name: 'DSA', description: 'Data Structures & Algorithms proven through 400+ solved LeetCode problems', highlight: true, proficiency: 94, usedInProjects: ['LeetCode 400+'] },
        { name: 'OOP', description: 'Object-Oriented Programming principles for maintainable software design', highlight: true, proficiency: 91 },
        { name: 'DBMS', description: 'Database Management Systems, normalization, indexing, and transactions', highlight: true, proficiency: 88 },
        { name: 'Operating Systems', description: 'Processes, threads, scheduling, synchronization, and memory management', proficiency: 85 },
        { name: 'Problem-Solving', description: 'Analytical breakdown and algorithmic thinking applied to real-world systems', highlight: true, proficiency: 95, usedInProjects: ['LeetCode 400+', 'SIH 2026'] },
        { name: 'Communication', description: 'Clear technical collaboration and explanation across project teams', proficiency: 90, usedInProjects: ['BRLCoe'] },
        { name: 'Teamwork', description: 'Collaborative debugging, integration, and delivery in team environments', proficiency: 92, usedInProjects: ['BRLCoe', 'SIH 2026'] },
      ],
    },
  ] as SkillCategory[],

  achievements: [
    {
      id: 'leetcode-cp',
      title: '400+ LeetCode Problems Solved',
      metric: '400+ Solved',
      organization: 'LeetCode • DSA',
      description:
        'Solved 400+ LeetCode problems in Data Structures and Algorithms, sharpening analytical thinking and efficient problem-solving.',
      profileLink: 'https://leetcode.com/u/PranjalTiwari8081',
      linkText: 'View LeetCode Profile',
      iconName: 'Code',
      badgeColor: 'amber',
      verifiedTag: 'Resume Achievement',
    },
    {
      id: 'sih-2026',
      title: 'SIH 2026 Internal Selection',
      metric: 'PS 33 Qualified',
      organization: 'Smart India Hackathon 2026',
      description:
        'Qualified in the internal SIH 2026 selection for Problem Statement 33 through collaborative technical problem-solving.',
      iconName: 'TrendingUp',
      badgeColor: 'emerald',
      verifiedTag: 'Resume Achievement',
    },
    {
      id: 'annseva-initiative',
      title: 'ANNSEVA Live Platform',
      metric: 'Live App',
      organization: 'Smart Ration Distribution',
      description:
        'Developed a digital ration slot-booking platform integrating UPPDS API, QR-verified PDF receipts, and distribution analytics.',
      profileLink: 'https://fps-dashboard.onrender.com/',
      linkText: 'Open Live App',
      iconName: 'Sparkles',
      badgeColor: 'cyan',
      verifiedTag: 'Live Deployment',
    },
    {
      id: 'academic-excellence',
      title: 'Academic Standing',
      metric: '8.5 SGPA',
      organization: 'AKGEC Ghaziabad',
      description:
        'Maintaining an 8.5 SGPA in B.Tech Computer Science and Engineering (2024–2028) at Ajay Kumar Garg Engineering College.',
      iconName: 'Award',
      badgeColor: 'violet',
      verifiedTag: 'Academic Record',
    },
  ] as Achievement[],

  githubActivity: {
    username: 'pranjaltiwari8081-lab',
    profileUrl: 'https://github.com/pranjaltiwari8081-lab',
    headline: 'AI/ML, Deep Learning & Full-Stack Builder',
    repositories: [
      {
        name: 'ANNSEVA-ration-platform',
        description:
          'Digital ration slot-booking platform integrating UPPDS API, backend services, distribution analytics, and QR-verified PDF receipts.',
        language: 'React / Node.js / MongoDB',
        stars: 'Live App',
        tags: ['React', 'Node.js', 'Express', 'MongoDB', 'UPPDS API'],
        url: 'https://github.com/pranjaltiwari8081-lab',
      },
      {
        name: 'agricultural-price-prediction',
        description:
          'Regression pipelines on 49,999 records covering 48 crops and 37 states, evaluated using MAE, RMSE, and R-squared; served via FastAPI.',
        language: 'Python / XGBoost',
        stars: '49,999 Records',
        tags: ['Python', 'Pandas', 'Scikit-Learn', 'XGBoost', 'FastAPI'],
        url: 'https://github.com/pranjaltiwari8081-lab',
      },
      {
        name: 'fruit-classification-cnn',
        description:
          'Deep learning image classification pipeline covering 7 fruit categories and 3 quality classes with preprocessing and augmentation.',
        language: 'Python / TensorFlow',
        stars: '7 Fruits • 3 Classes',
        tags: ['TensorFlow', 'Keras', 'CNN', 'OpenCV'],
        url: 'https://github.com/pranjaltiwari8081-lab',
      },
      {
        name: 'ai-chatbot-gemini',
        description:
          'AI chatbot integrating the Gemini API for contextual response generation with validated FastAPI REST endpoints.',
        language: 'Python / FastAPI',
        stars: '2024 • GenAI',
        tags: ['Python', 'Gemini API', 'FastAPI', 'REST APIs'],
        url: 'https://github.com/pranjaltiwari8081-lab',
      },
      {
        name: 'loan-prediction-system',
        description:
          'Loan approval classification pipeline using financial and demographic features, preprocessing, SQL data handling, and evaluation.',
        language: 'Python / SQL',
        stars: 'Live App',
        tags: ['Python', 'Scikit-Learn', 'Pandas', 'NumPy', 'SQL'],
        url: 'https://github.com/pranjaltiwari8081-lab',
      },
      {
        name: 'Portfolio',
        description:
          'Responsive AI/ML Engineer portfolio built with React 19, TypeScript, Tailwind CSS, Vite, Framer Motion, trilingual AI assistant, and model playground.',
        language: 'React 19 / TypeScript',
        stars: 'Live Portfolio',
        tags: ['React 19', 'TypeScript', 'Tailwind CSS', 'Vite', 'Framer Motion'],
        url: 'https://github.com/pranjaltiwari8081-lab/Portfolio',
      },
      {
        name: 'leetcode-dsa-solutions',
        description:
          '400+ solved problems in Data Structures and Algorithms strengthening algorithmic problem-solving fundamentals.',
        language: 'C++ / DSA',
        stars: '400+ Solved',
        tags: ['C++', 'LeetCode', 'DSA'],
        url: 'https://leetcode.com/u/PranjalTiwari8081',
      },
    ],
  },
};
