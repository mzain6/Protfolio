import {
  Bot,
  BrainCircuit,
  Code2,
  Cpu,
  Globe2,
  Layers3,
  Network,
  Server,
  ShieldCheck,
  Smartphone,
  Terminal,
  Wrench,
  GraduationCap,
  Award,
  GitBranch
} from "lucide-react";

export const contactInfo = {
  name: "Muhammad Zain Farrukh",
  title: "Artificial Intelligence & Machine Learning Engineer",
  email: "mz2456654@gmail.com",
  phone: "+92 321-8832033",
  location: "Lahore, Pakistan",
  github: "mzain6",
  linkedin: "mzain6",
  website: "mzain-protfolio.vercel.app"
};

export const socialLinks = [
  { label: "GitHub", href: "https://github.com/mzain6" },
  { label: "LinkedIn", href: "https://linkedin.com/in/mzain6" },
  { label: "Email", href: "mailto:mz2456654@gmail.com" },
  { label: "Phone", href: "tel:+923218832033" }
];

export const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Resume", href: "#resume" },
  { label: "Contact", href: "#contact" }
];

export const skillGroups = [
  {
    title: "AI / ML",
    icon: BrainCircuit,
    skills: [
      "YOLOv5/v8",
      "Computer Vision",
      "OpenCV",
      "Scikit-learn",
      "PyTorch",
      "SVM",
      "Random Forest",
      "LSTM",
      "Transformers",
      "NLP",
      "TF-IDF",
      "Diffusion Models"
    ]
  },
  {
    title: "Data & ML Ops",
    icon: Cpu,
    skills: [
      "Pandas",
      "NumPy",
      "Matplotlib",
      "Feature Engineering",
      "Data Preprocessing",
      "Model Evaluation",
      "Hyperparameter Tuning",
      "CUDA"
    ]
  },
  {
    title: "Backend",
    icon: Server,
    skills: [
      "FastAPI",
      "Django REST Framework",
      "Flask",
      "REST API Design",
      "PostgreSQL",
      "MySQL",
      "Firebase"
    ]
  },
  {
    title: "Automation & LLMs",
    icon: Bot,
    skills: [
      "n8n",
      "Open-source LLMs",
      "LLM Integration",
      "Webhooks",
      "JSON Pipelines",
      "RAG"
    ]
  },
  {
    title: "Cloud & Tools",
    icon: Terminal,
    skills: [
      "AWS (Cloud Foundations)",
      "Git",
      "Docker",
      "VS Code",
      "UML"
    ]
  },
  {
    title: "Languages",
    icon: Code2,
    skills: [
      "Python",
      "C++",
      "Dart",
      "Java",
      "C"
    ]
  },
  {
    title: "Frontend / Mobile",
    icon: Globe2,
    skills: [
      "React.js",
      "Next.js",
      "TypeScript",
      "HTML",
      "CSS",
      "Flutter"
    ]
  }
];

export const projects = [
  {
    title: "MUVEH Chauffeur Booking & Dispatch",
    description:
      "Built an end-to-end luxury chauffeur booking and dispatch platform with a multi-step booking flow and separate admin, driver, and customer portals, each with its own session system. Developed live flight validation, Google Places autocomplete, Stripe payments, itemised invoicing, and driver payout tracking. Engineered a Next.js and Postgres backend with Drizzle ORM, forward-only booking status state machines, rate limiting, JWT-protected portals, and transactional email via Resend, deployed on Vercel.",
    tech: ["TypeScript", "Next.js", "React", "Tailwind CSS", "Drizzle ORM", "PostgreSQL (Neon)", "Stripe", "Resend", "Vercel"],
    codeHref: "#",
    liveHref: "https://muveh.com",
    icon: Globe2
  },
  {
    title: "Crypto Sentry",
    description:
      "Built a full-stack crypto monitoring platform with Next.js, PostgreSQL, Prisma ORM, and Auth.js supporting email/password and Google OAuth with JWT sessions and Resend-powered forgot-password flows. Implemented live CoinGecko ingestion (30-second intervals), watchlist management, flash-movement alert evaluation, and per-user configurable threshold settings persisted in PostgreSQL. Developed a dark terminal-style dashboard with real-time portfolio overview, sentry analytics, system alerts panel, and guided tutorial; deployed to Vercel with Docker Compose support.",
    tech: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Auth.js", "CoinGecko API", "Framer Motion", "Resend"],
    codeHref: "https://github.com/mzain6/Crypto-Sentry",
    liveHref: "https://crypto-sentry-mikz.vercel.app",
    icon: ShieldCheck
  },
  {
    title: "Spotify Automation Bot",
    description:
      "Built an end-to-end Spotify automation system controlling multiple Android devices from a React dashboard with real-time WebSocket command dispatch and independent per-device result tracking. Developed an Android APK using Java Accessibility Service for UI-tree-based Spotify automation with persistent device identity binding, host normalisation, and ADB transport management. Engineered a FastAPI backend with SQLite persistence, per-device command routing, auto-APK relaunch, and JWT-protected dashboard authentication.",
    tech: ["Python", "FastAPI", "WebSocket", "SQLite", "Java", "Android Accessibility Service", "React", "ADB"],
    codeHref: "https://github.com/mzain6/Spotify-Automation",
    liveHref: "#",
    icon: Smartphone
  },
  {
    title: "Multi-Stream PPE Detection",
    description:
      "Engineered a production-grade PPE detection system using YOLOv8, handling 50 concurrent RTSP streams at 40 FPS on GPU infrastructure – deployed at active construction sites in Dammam, KSA and Bahrain. Trained custom YOLOv5/YOLOv8 models on annotated safety datasets using transfer learning; benchmarked variants for speed-accuracy trade-offs and optimised GPU inference for real-time multi-stream processing.",
    tech: ["YOLOv8", "YOLOv5", "OpenCV", "RTSP", "Python", "GPU Inference", "PyTorch"],
    codeHref: "https://github.com/mzain6/PPE-Detection",
    liveHref: "#",
    icon: Cpu
  },
  {
    title: "Upwork Job Monitor Bot",
    description:
      "Developed an asynchronous Python Discord bot monitoring Upwork's internal GraphQL API for keyword-specific jobs in real time, bypassing Cloudflare anti-bot protections with curl_cffi and SeleniumBase. Engineered a non-blocking asyncio architecture with automated zero-downtime session token refreshes. Implemented an SQLite database for 100% duplicate-free tracking; routed formatted job alerts into dedicated Discord channels via threaded embeds.",
    tech: ["Python", "asyncio", "curl_cffi", "SeleniumBase", "SQLite", "Discord API"],
    codeHref: "https://github.com/mzain6/Discord-Bot",
    liveHref: "#",
    icon: Network
  },
  {
    title: "HillSafe AI",
    description:
      "Led the AI/ML component of a collaborative final year project; designed and trained ML models for environmental hazard prediction (landslides, floods) using historical weather and terrain datasets. Built and integrated a Django REST Framework backend managing alerts, regions, risk predictions, and real-time sensor/weather API ingestion. Collaborated on a Flutter mobile app with interactive geospatial risk maps (flutter_map) and Firebase push notification alerts for emergency warnings.",
    tech: ["Django", "Python", "Flutter", "Firebase", "PostgreSQL", "Machine Learning", "REST APIs"],
    codeHref: "https://github.com/syedhasht/HillSafe-Ai",
    liveHref: "#",
    icon: Layers3
  },
  {
    title: "Diabetes Prediction System",
    description:
      "Built an SVM-based classifier achieving 80% accuracy for early diabetes detection from medical indicators. Applied data cleaning, normalisation, feature scaling, and hyperparameter tuning; evaluated with precision, recall, and confusion matrix analysis.",
    tech: ["Python", "Scikit-learn", "Pandas", "NumPy", "SVM"],
    codeHref: "https://github.com/mzain6/sugar-sense-react",
    liveHref: "#",
    icon: Wrench
  },
  {
    title: "Fake News Detection System",
    description:
      "Designed an NLP pipeline using TF-IDF vectorisation and trained Logistic Regression and Random Forest classifiers for fake news classification. Applied text preprocessing (tokenisation, stop-word removal, stemming) within a modular pipeline.",
    tech: ["Python", "Scikit-learn", "NLP", "TF-IDF", "Random Forest"],
    codeHref: "https://github.com/mzain6/Fake-News-detection-using-NLP",
    liveHref: "#",
    icon: GitBranch
  },
  {
    title: "Tutor LLM · RAG Application",
    description:
      "Built a full-stack RAG application enabling students to upload a course syllabus (PDF/TXT) and ask contextual questions grounded in the document. Integrated Ollama (llama3.2) as a local LLM with nomic-embed-text embeddings and ChromaDB for vector storage. Developed a FastAPI backend and React/Vite frontend for a seamless end-to-end experience.",
    tech: ["Python", "FastAPI", "React", "Vite", "Ollama", "ChromaDB", "LLM", "RAG"],
    codeHref: "https://github.com/mzain6/Tutor-LLM",
    liveHref: "#",
    icon: BrainCircuit
  },
  {
    title: "n8n Business Workflow Automation",
    description:
      "Developed AI-powered automation pipelines for lead capture, appointment scheduling, CRM updates, and customer support, significantly reducing manual workload. Integrated chatbots with business tools via n8n nodes, webhooks, and email triggers for end-to-end automation.",
    tech: ["n8n", "Webhooks", "JSON", "REST APIs"],
    codeHref: "#",
    liveHref: "#",
    icon: Bot
  }
];

export const experience = [
  {
    role: "ABAP Developer",
    company: "Business Line",
    duration: "Aug 2026 - Oct 2026",
    location: "Lahore, Pakistan",
    bullets: [
      "Worked on real-time SAP ABAP projects, including an Employee Count Handler.",
      "Diagnosed and fixed client-reported SAP CPI (Cloud Platform Integration) issues.",
      "Handled ongoing maintenance and support of CPI integrations."
    ]
  },
  {
    role: "Automation Engineer",
    company: "Bitbash",
    duration: "Apr 2025 - Jun 2026",
    location: "Lahore, Pakistan",
    bullets: [
      "Developed an asynchronous Python Discord bot that monitors Upwork's GraphQL API for keyword-specific jobs in real time, using asyncio, curl_cffi, and SeleniumBase to bypass Cloudflare protections.",
      "Built Crypto Sentry, a full-stack crypto monitoring platform (Next.js, PostgreSQL, Prisma, Auth.js) with live CoinGecko data, watchlists, and flash-movement alerts.",
      "Developed a Spotify Automation Bot for remote multi-device Android control, using a Java Accessibility Service, a FastAPI WebSocket backend, and a React dashboard.",
      "Implemented SQLite persistence and routed formatted job alerts to dedicated Discord channels."
    ]
  },
  {
    role: "AI/ML Engineer – Freelance",
    company: "PPE Detection System",
    duration: "Jan 2026 - Mar 2026",
    location: "Remote | github.com/mzain6/PPE-Detection",
    bullets: [
      "Engineered a production-grade YOLOv8 PPE detection system handling 50 concurrent RTSP streams at 40 FPS on GPU infrastructure, deployed at construction sites in Dammam (KSA) and Bahrain.",
      "Trained custom YOLOv5/YOLOv8 models with transfer learning, benchmarked speed-accuracy trade-offs, and optimised GPU inference for real-time multi-stream processing."
    ]
  },
  {
    role: "Full Stack Developer",
    company: "DevSaga",
    duration: "Sep 2022 - Mar 2025",
    location: "Lahore, Pakistan",
    bullets: [
      "Developed full-stack web applications with responsive React.js (ES6+) frontends and the REST APIs and database layers behind them.",
      "Designed and integrated RESTful APIs connecting frontend components to backend services.",
      "Built reusable UI component libraries, reducing frontend development time.",
      "Optimised state management and component lifecycle, improving rendering performance and UI latency.",
      "Worked in agile sprints covering planning, development, code review, testing, and deployment using Git."
    ]
  }
];

export const education = [
  {
    degree: "Bachelor of Science in Computer Science",
    institution: "University of Central Punjab",
    location: "Lahore, Pakistan | Completed Degree",
    duration: "Oct 2022 - Jul 2026"
  }
];

export const certifications = [
  {
    title: "Neural Networks and Deep Learning",
    issuer: "DeepLearning.AI / Coursera",
    link: "https://coursera.org/share/c4830b495925a7d76cc868ad99ba6b80",
    icon: Award
  },
  {
    title: "AWS Academy Graduate – Cloud Foundations",
    issuer: "Amazon Web Services",
    link: "https://credly.com/badges/c2a82fbc-dc6e-4bad-a1e5-9407db9c3f65/public_url",
    icon: GraduationCap
  }
];

export const stats = [
  { label: "RTSP CAMERAS DEPLOYED", value: "50" },
  { label: "STREAM SPEED / THROUGHPUT", value: "40 FPS" },
  { label: "SYSTEM EXPERIENCE CYCLE", value: "~4 Years" }
];
