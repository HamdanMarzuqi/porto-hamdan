// Project data production projects, not dummy
const projectImages = {
  malikaPos: {
    cover: "/assets/proyek/proyek1.jpeg",
    gallery: [
      "/assets/proyek/proyek1.jpeg",
      "/assets/proyek/malika-pos/malika-pos-1.jpg",
      "/assets/proyek/malika-pos/malika-pos-2.jpg",
      "/assets/proyek/malika-pos/malika-pos-3.jpg",
      "/assets/proyek/malika-pos/malika-pos-4.jpg",
      "/assets/proyek/malika-pos/malika-pos-5.jpg",
      "/assets/proyek/malika-pos/malika-pos-6.jpg",
      "/assets/proyek/malika-pos/malika-pos-7.jpg"
    ]
  },
  hrThreads: {
    cover: "/assets/proyek/proyek2.webp",
    gallery: [
      "/assets/proyek/proyek2.webp",
      "/assets/proyek/hr-threads/hr-threads-1.jpg",
      "/assets/proyek/hr-threads/hr-threads-2.jpg",
      "/assets/proyek/hr-threads/hr-threads-3.jpg",
      "/assets/proyek/hr-threads/hr-threads-4.jpg",
      "/assets/proyek/hr-threads/hr-threads-5.jpg"
    ]
  },
  dentalWa: {
    cover: "/assets/proyek/proyek3.webp",
    gallery: [
      "/assets/proyek/proyek3.webp",
      "/assets/proyek/dental-wa/dental-wa-1.jpg",
      "/assets/proyek/dental-wa/dental-wa-2.jpg",
      "/assets/proyek/dental-wa/dental-wa-3.jpg"
    ]
  },
  waTranslator: {
    cover: "/assets/proyek/proyek4.jpg",
    gallery: [
      "/assets/proyek/proyek4.jpg",
      "/assets/proyek/wa-translator/wa-translator-1.jpg",
      "/assets/proyek/wa-translator/wa-translator-2.jpg",
      "/assets/proyek/wa-translator/wa-translator-3.jpg",
      "/assets/proyek/wa-translator/wa-translator-4.jpg",
      "/assets/proyek/wa-translator/wa-translator-5.jpg",
      "/assets/proyek/wa-translator/wa-translator-6.jpg",
      "/assets/proyek/wa-translator/wa-translator-7.jpg"
    ]
  },
  sistemPakar: {
    cover: "/assets/proyek/proyek5.jpeg",
    gallery: [
      "/assets/proyek/proyek5.jpeg",
      "/assets/proyek/sistem-pakar/sistem-pakar-1.jpg",
      "/assets/proyek/sistem-pakar/sistem-pakar-2.jpg",
      "/assets/proyek/sistem-pakar/sistem-pakar-3.jpg",
      "/assets/proyek/sistem-pakar/sistem-pakar-4.jpg",
      "/assets/proyek/sistem-pakar/sistem-pakar-5.jpg",
      "/assets/proyek/sistem-pakar/sistem-pakar-6.jpg",
      "/assets/proyek/sistem-pakar/sistem-pakar-7.jpg",
      "/assets/proyek/sistem-pakar/sistem-pakar-8.jpg",
      "/assets/proyek/sistem-pakar/sistem-pakar-9.jpg"
    ]
  },
  hamdanMedika: {
    cover: "/assets/proyek/hamdan-medika/hamdan-medika-1.jpg",
    gallery: [
      "/assets/proyek/hamdan-medika/hamdan-medika-1.jpg"
    ]
  },
  ragUmkm: {
    cover: "/assets/proyek/rag-umkm/rag-umkm-1.jpg",
    gallery: [
      "/assets/proyek/rag-umkm/rag-umkm-1.jpg"
    ]
  },
  hermesRouter: {
    cover: "/assets/proyek/Proyek6.jpeg",
    gallery: [
      "/assets/proyek/Proyek6.jpeg",
      "/assets/proyek/hermes-9router/hermes-9router-2.webp",
      "/assets/proyek/hermes-9router/hermes-9router-3.webp",
      "/assets/proyek/hermes-9router/hermes-9router-4.webp",
      "/assets/proyek/hermes-9router/hermes-9router-1.webp"
    ]
  },
  streetwear: {
    cover: "/assets/proyek/streetwear/streetwear-1.jpeg",
    gallery: [
      "/assets/proyek/streetwear/streetwear-1.jpeg"
    ]
  },
  svargasanctuary: {
    cover: "/assets/proyek/svargasanctuary/svargasanctuary-1.jpeg",
    gallery: [
      "/assets/proyek/svargasanctuary/svargasanctuary-1.jpeg"
    ]
  },
  luminara: {
    cover: "/assets/proyek/luminara/luminara-1.jpeg",
    gallery: [
      "/assets/proyek/luminara/luminara-1.jpeg"
    ]
  },
  contentPlanner: {
    cover: "/assets/proyek/content-planner/content-planner-1.jpeg",
    gallery: [
      "/assets/proyek/content-planner/content-planner-1.jpeg",
      "/assets/proyek/content-planner/content-planner-2.jpeg",
      "/assets/proyek/content-planner/content-planner-3.jpeg",
      "/assets/proyek/content-planner/content-planner-4.jpeg"
    ]
  },
  carRent: {
    cover: "/assets/proyek/car-rent/car-rent-1.jpeg",
    gallery: [
      "/assets/proyek/car-rent/car-rent-1.jpeg"
    ]
  },
  awsAffiliate: {
    cover: "/assets/proyek/aws-affiliate/aws-affiliate-1.jpg",
    gallery: [
      "/assets/proyek/aws-affiliate/aws-affiliate-1.jpg",
      "/assets/proyek/aws-affiliate/aws-affiliate-2.jpg",
      "/assets/proyek/aws-affiliate/aws-affiliate-3.jpg"
    ]
  }
};

export const projects = [
  {
    id: "hamdan-medika",
    group: "ai",
    gambar: projectImages.hamdanMedika.cover,
    galeri: [
      ...projectImages.hamdanMedika.gallery
    ],
    nama: "Hamdan Medika: Hospital RAG Assistant",
    role: "RAG Systems Engineer & AI Integration",
    desk: "A hospital information assistant built on a Hybrid RAG + SQL architecture with a rule-based intent router that separates two kinds of knowledge (narrative documents like policies, BPJS, and procedures go to vector search, while tabular data like doctor schedules and tariffs goes to SQL), backed by a multi-provider LLM fallback and RAGAS evaluation.",
    impact: [
      "Architected a Hybrid RAG + SQL system with an intent router: tabular queries (schedules, tariffs) resolve via SQLite for exact answers in 1-3s, while narrative queries use semantic vector search to eliminate hallucination on structured data.",
      "Engineered strict grounding with unanswerable handling. Evaluated across a 50-question golden dataset in 4 categories, the model refuses and redirects to the hospital hotline when context lacks the answer, never fabricating schedules, tariffs, or doctor names.",
      "Implemented heading-aware semantic chunking (PyMuPDF font-size detection) with metadata tagging (source, section, page), plus a hybrid retriever combining BM25 + semantic vectors via Reciprocal Rank Fusion.",
      "Built a multi-provider LLM fallback chain (Opencode → Groq → Gemini → local router → HCNSEC) with per-call key checks, keeping the assistant online when any provider quota is exhausted.",
      "Added N-turn conversation memory, JSONL observability logging (query, route, provider, latency, sources), and auto-ingest on deploy to a persistent Qdrant Cloud store, running on CPU-only embeddings (multilingual-e5-small, 384-dim) via Streamlit + FastAPI."
    ],
    stack: ["Python", "RAG", "Qdrant", "SQLite", "RAGAS", "Groq", "Gemini", "Streamlit", "FastAPI"],
    links: {
      github: "https://github.com/HamdanMarzuqi/hamdan-medika-assistant",
      demo: "https://hamdanmarzuqi-hamdan-medika-assistant-app-ygb6wp.streamlit.app/"
    },
    featured: true
  },
  {
    id: "rag-umkm",
    group: "ai",
    gambar: projectImages.ragUmkm.cover,
    galeri: [
      ...projectImages.ragUmkm.gallery
    ],
    nama: "UMKM Regulation RAG: Retrieval Evaluation Study",
    role: "RAG Engineer & Retrieval Evaluation",
    desk: "A RAG system over 32 official Indonesian MSME (UMKM) regulation documents, featuring a head-to-head benchmark of 4 retrieval strategies on a manually verified golden dataset with RAGAS to quantify precision and latency trade-offs.",
    impact: [
      "Built a RAG pipeline over 32 official UMKM regulation documents → 771 indexed vectors, grounding every answer with source + page citations for verifiable legal responses.",
      "Benchmarked 4 retrieval strategies with RAGAS on 29 verified questions, quantifying real trade-offs: Hybrid (BM25 + RRF) was fastest at 18.2s with the best faithfulness (0.717), while LLM-reranking won context precision (+7.4 pts) at a +10s latency cost; found HyDE ineffective for factual queries.",
      "Proved Hybrid retrieval cut latency 21% below the naive baseline (18.2s vs 23.0s) while holding equal context recall, because the in-memory BM25 index avoids an extra LLM call.",
      "Added N-turn conversation memory (chat UI + session isolation) so users ask follow-ups without repeating context.",
      "Designed a 5-tier LLM fallback chain with runtime secret loading, deployed to Streamlit Cloud with a persistent Qdrant Cloud store and a FastAPI service layer on CPU-only embeddings (multilingual-e5-small)."
    ],
    stack: ["Python", "RAG", "Qdrant", "RAGAS", "BM25", "HyDE", "Groq", "Streamlit", "FastAPI"],
    links: {
      github: "https://github.com/HamdanMarzuqi/rag-umkm-assistant",
      demo: "https://hamdanmarzuqi-rag-umkm-assistant-app-abdc75.streamlit.app/"
    },
    featured: true
  },
  {
    id: "malika-pos",
    group: "web",
    gambar: projectImages.malikaPos.cover,
    // Galeri screenshot produk & dashboard POS
    galeri: projectImages.malikaPos.gallery,
    nama: "Malika Smart Booth POS System",
    role: "Full-Stack Developer & AI Integration",
    desk: "Production POS with AI function calling, 7 tools connecting Groq Llama 3.3 70B to live sales data, menu analytics, and natural-language ops queries. Serving real transactions.",
    impact: [
      "Designed and built a custom Point-of-Sale (POS) system from scratch, deployed to SmarterASP.NET.",
      "Integrated Groq AI (Llama 3.3 70B) via function calling as a cashier assistant, with features including menu search, sales summary, expense reports, and menu recommendations.",
      "Built a real-time dashboard using Chart.js, featuring daily summaries, sales trends, best-selling menu items, payment methods, and weekly recaps.",
      "Built a 3-page SPA architecture: POS (live transactions + QR payments), Dashboard (analytics), and AI Chatbot.",
      "Integrated the Google Sheets API for menu names and prices; operators can update the menu without modifying the program.",
      "Managed daily operations at F&B outlets, from raw ingredient inventory and sales transactions to food service and customer communication."
    ],
    stack: ["Node.js", "Express", "SQLite", "Groq AI", "Chart.js", "Sheets API"],
    links: {
      github: "https://github.com/HamdanMarzuqi/Malika-Kebab-Management-System",
      demo: null
    },
    featured: true
  },
  {
    id: "hr-threads",
    group: "ai",
    gambar: projectImages.hrThreads.cover,
    galeri: [
      ...projectImages.hrThreads.gallery
    ],
    nama: "HR Threads Agent",
    role: "Web Search-Augmented-Generation Architecture & AI Integration",
    desk: "Freelance client project: Search-Augmented AI Agent for automated daily HR content using a Telegram human approval gate and the Meta Threads API.",
    impact: [
      "Designed an end-to-end autonomous AI agent architecture to automate the scheduled creation and publication of HR content on Meta Threads. Generating content with 272 organic views (~8x the number of followers) on an account with only 34 followers.",
      "Implemented a dual-LLM pipeline (Claude & Gemini) with automatic fallback between providers and integration of the Tavily Search API for real-time news retrieval, ensuring content remains relevant to the latest HR news.",
      "Built a Human-in-the-Loop review gate via Telegram. The system sends drafts to admins for /approve, /edit, or /skip before publication, combining automation with human oversight.",
      "Designed a topic rotation engine with 40 HR topics and a 30-day recency window using SQLite to prevent content duplication, complete with runtime schedule management (/schedule, /setschedule) without requiring a restart or redeployment.",
      "Built a smart thread splitter that automatically partitions long content (>490 characters) into threaded replies according to Meta Threads API limitations.",
      "Deployed the system to Fly.io in a containerized environment with persistent volumes for SQLite and logs, along with a CI/CD pipeline via GitHub Actions."
    ],
    stack: ["Python", "Claude", "Gemini", "Tavily", "Telegram Bot", "Fly.io"],
    links: {
      github: "https://github.com/HamdanMarzuqi/hr-threads-agent",
      demo: null
    },
    featured: true
  },
  {
    id: "dental-wa",
    group: "ai",
    gambar: projectImages.dentalWa.cover,
    galeri: [
      ...projectImages.dentalWa.gallery
    ],
    nama: "Dental WhatsApp Chatbot",
    role: "Backend Developer",
    desk: "An AI-Powered WhatsApp Chatbot with Function Calling and Structured RAG to Automate Clinic Services.",
    impact: [
      "Built an end-to-end WhatsApp AI chatbot to automate dental clinic scheduling. Patients can check doctors’ schedules by name, day, or office hours in real time.",
      "Implemented a Structured RAG (Retrieval-Augmented Generation) architecture via Function Calling using Groq Llama 3.3 70B. The AI autonomously decides when to retrieve schedule data from Google Sheets, then augments the results into the prompt to generate accurate and natural responses.",
      "Designed a dual-layer parameter extraction pipeline. Combining rule-based NLP (keyword & temporal resolver) with AI JSON extraction to ensure queries to the data source remain accurate.",
      "Performed iterative prompt engineering and systematic bug fixes to minimize hallucinated responses including deterministic JS overrides for AI extraction and constraint injection in system prompts.",
      "Used LocalAuth for persistent WhatsApp sessions (no repeated QR scans) with fallback handling for unmatched schedules. Status: technically validated; not yet deployed in live clinic operations."
    ],
    stack: ["Node.js", "Groq AI", "Gemini", "whatsapp-web.js", "Sheets API"],
    links: {
      github: "https://github.com/HamdanMarzuqi/Dental-appointment-scheduling",
      demo: null
    },
    featured: true
  },
  {
    id: "wa-translator",
    group: "web",
    gambar: projectImages.waTranslator.cover,
    galeri: [
      ...projectImages.waTranslator.gallery
    ],
    nama: "WhatsApp Web Translator",
    role: "Frontend / Extension Dev",
    desk: "Chrome extension translating WhatsApp Web messages in place. MutationObserver-driven, free Google Translate API, MV3 with CRXJS bundler.",
    impact: [
      "Developed a Chrome extension to translate WhatsApp Web messages in real time with an ON/OFF toggle, without an API key.",
      "Implemented a MutationObserver on the WhatsApp DOM to detect new messages in real time, and injected a “Translate” button into each chat bubble.",
      "Designed a 3-state toggle per message: original → translated → original, with an in-memory cache to avoid repeated requests within a chat.",
      "Workaround for the WhatsApp Lexical Editor and using a ClipboardEvent paste to populate the message input field, since execCommand is blocked by the WhatsApp React editor."
    ],
    stack: ["React", "Vite", "Tailwind", "CRXJS"],
    links: {
      github: "https://github.com/HamdanMarzuqi/whatsapp-web-translator",
      demo: null
    },
    featured: false
  },
  {
    id: "sistem-pakar",
    group: "web",
    gambar: projectImages.sistemPakar.cover,
    galeri: [
      ...projectImages.sistemPakar.gallery
    ],
    nama: "Expert System for Heart Disease",
    role: "Research & Backend",
    desk: "Web-based expert system for early heart disease detection using Forward Chaining. Thesis project, validated 90.9% against medical records at RS Muhammadiyah Lamongan.",
    impact: [
      "Developed a web-based expert system (PHP Native, MySQL, Bootstrap 5) for the early detection of heart disease at Muhammadiyah Hospital in Lamongan.",
      "Implemented the Forward Chaining method and inference engine matches a patient’s symptoms with a rule base to generate a diagnosis along with a match percentage.",
      "Designed a multi-table relational database (symptoms, diseases, rule base, consultations) with 3 user roles (admin, doctor, patient).",
      "Built a flexible knowledge base where rules can be added or modified without coding.",
      "System validity test: 90.9% agreement with doctors’ diagnoses based on 22 patient medical record samples, published in Sinta 3 indexed journal JPTI (Dec 2025).",
      "Deployed to public hosting (sistempakarfc.eclipta.web.id)."
    ],
    stack: ["PHP", "MySQL", "Bootstrap 5"],
    links: {
      github: "https://github.com/HamdanMarzuqi/Sistem-Pakar_FC",
      demo: null
    },
    featured: false
  },
  {
    id: "infra-router",
    group: "ai",
    gambar: projectImages.hermesRouter.cover,
    galeri: [
      ...projectImages.hermesRouter.gallery
    ],
    nama: "Hermes Agent + 9Router Integration",
    role: "AI Infrastructure & System Integration",
    desk: "Deployed Hermes Agent as an autonomous AI assistant on local infrastructure with persistent memory, tool-use capabilities, and multi-platform messaging support (Telegram).",
    impact: [
      "Configured 9Router as an LLM proxy gateway implementing a 3-tier provider fallback (paid → cheap → free) for automatic failover when rate limits or outages occur on upstream APIs.",
      "Integrated Telegram bot as the primary interaction layer, enabling real-time queries routed through multiple free-tier LLM providers without manual provider switching.",
      "Designed a cost-optimized architecture that maintains AI agent uptime using exclusively free API tiers through intelligent routing and quota-aware fallback logic.",
      "Applied system integration patterns: client (Telegram) ↔ agent framework (Hermes) ↔ proxy gateway (9Router) ↔ multi-provider LLM backend."
    ],
    stack: ["Hermes Agent", "9Router", "Telegram Bot", "Multi-LLM"],
    links: {
      github: null,
      demo: null
    },
    featured: false
  },
  {
    id: "streetwear",
    group: "web",
    gambar: projectImages.streetwear.cover,
    galeri: projectImages.streetwear.gallery,
    nama: "StreetWear.co - E-Commerce Website",
    role: "AI & Fullstack Web Developer",
    desk: "Deployed a premium streetwear e-commerce platform with a Cyber-Brutalist aesthetic, built with Next.js 15 App Router, React, and TypeScript. It features interactive 3D animations, a real-time shopping cart system, JWT authentication, and payment gateway integrations with Stripe and PayPal.",
    impact: [
      "Building a streetwear e-commerce platform with Next.js 15 + TypeScript and React Server Components (RSC) architecture, including a product catalog, product detail pages, shopping cart, checkout flow, and user authentication (https://street-wear-co-web-9i8k.vercel.app/)",
      "Implemented an auto-saved shopping cart. Cart contents are retained even if the visitor closes their browser and returns later, without needing to log in.",
      "Developed a server-side multi-payment checkout flow (Stripe & PayPal) with server-side price recalculation to prevent price manipulation, combined with Zod input validation and React Hook Form on the checkout form.",
      "Designing a design system with Tailwind CSS (cyber-brutalist, dark mode), Framer Motion animations (3D tilt, glitch text), and Lenis smooth scrolling with a responsive UI."
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Zustand"],
    links: {
      github: "https://github.com/HamdanMarzuqi/StreetWear.co_web",
      demo: "https://street-wear-co-web-9i8k.vercel.app/"
    },
    featured: false
  },
  {
    id: "luminara",
    group: "web",
    gambar: projectImages.luminara.cover,
    galeri: projectImages.luminara.gallery,
    nama: "Luminara Aesthetic Dental Clinic Website",
    role: "AI & Fullstack Web Developer",
    desk: "Freelance project: Deployed a React + Vite-based dental clinic profile website featuring multilingual support (ID/EN), an online booking system integrated with the WhatsApp API, and scroll animations implemented using the Intersection Observer API alone, without any additional libraries.",
    impact: [
      "Built the Luminara Dental Clinic website using React + Vite, implementing a component-based architecture with 12 modular sections (Hero, Treatments, Doctors, FAQ, etc.) (https://luminara-dental-clinic.vercel.app/)",
      "Implemented a multilingual system (Indonesian/English) using the React Context API and persistence via localStorage; all UI content switches languages in real time without a page reload.",
      "Built an online booking feature that generates automatically formatted messages and redirects users to the Admin’s WhatsApp via the Deep Link API, complete with validation for Indonesian phone number formats (08xxx/+62), client-side form validation, and protection against duplicate submissions."
    ],
    stack: ["React", "Vite", "Tailwind CSS"],
    links: {
      github: "https://github.com/HamdanMarzuqi/Luminara-Dental-Clinic",
      demo: "https://luminara-dental-clinic.vercel.app/"
    },
    featured: false
  },
  {
    id: "svargasanctuary",
    group: "web",
    gambar: projectImages.svargasanctuary.cover,
    galeri: projectImages.svargasanctuary.gallery,
    nama: "Svarga Sanctuary Homestay Website",
    role: "Fullstack Web Developer",
    desk: "Personal project: Deployed a homestay profile website built with Next.js + TypeScript, featuring bilingual support (ID/EN via next-intl), a WhatsApp-integrated booking system, and scroll animations powered by Framer Motion.",
    impact: [
      "Built a bilingual (ID/EN via next-intl) homestay website with 37 static pages, an asymmetric bento gallery with lightbox, and URL-prefix locale switching using Next.js 15 App Router.",
      "Migrated all 18 external images to local assets and configured per-locale SEO (JSON-LD, XML sitemap, hreflang) alongside Content Security Policy (CSP) headers.",
      "Built a booking form that calculates estimated total pricing from room type, check-in/out dates, and guest count, then generates a formatted WhatsApp message with client-side validation and honeypot anti-bot protection."
    ],
    stack: ["React", "Next.js", "Tailwind CSS", "TypeScript", "Framer Motion"],
    links: {
      github: "https://github.com/HamdanMarzuqi/svarga_sanctuary_web",
      demo: "https://svargasanctuaryhomestayweb.vercel.app/en"
    },
    featured: false
  },
  {
    id: "car-rent",
    group: "web",
    gambar: projectImages.carRent.cover,
    galeri: projectImages.carRent.gallery,
    nama: "AlexandreCar Rent! - E-Commerce Website",
    role: "Web Developer",
    desk: "Personal Project: A modern car rental booking platform built with Next.js 16 App Router + TypeScript + Supabase (PostgreSQL), featuring a booking widget with real-time price estimates, Framer Motion spring physics animations, and REST API routes with Zod validation",
    impact: [
      "Build a one-page car rental company profile using Next.js 16 App Router + TypeScript, including a fleet catalog, rental packages, how it works, booking, testimonials, and contact information.",
      "Designing an interactive booking widget that includes selection of rental type (daily/weekly/monthly), pickup and drop-off locations, pickup and drop-off dates, and status feedback after submission.",
      "Building the /api/contact API route with server-side validation via Zod to validate renter contact information (name, email, phone number) before processing, then storing it in the database (Supabase) once configured.",
      "Design the user interface using Framer Motion for animations and the Tailwind CSS 4 design system to ensure a responsive layout, developed with comprehensive documentation (PRD, architecture, schematics, security, design, and rules)."
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion", "Zod"],
    links: {
      github: "https://github.com/HamdanMarzuqi/AlexandreCar_Rent-_website",
      demo: "https://alexandre-car-rent-website.vercel.app/"
    },
    featured: false
  },
  {
    id: "content-planner",
    group: "web",
    gambar: projectImages.contentPlanner.cover,
    galeri: projectImages.contentPlanner.gallery,
    nama: "Content Generator Dashboard - Google Apps Script + Google Sheets Scheduling Tool",
    role: "Web Developer & Google Workspace Integration",
    desk: "Personal project: Pokémon Content Planner Dashboard, a social media content management web app with a retro pixel-art aesthetic, is built using Vanilla JS + Web Audio API, integrated directly into Google Sheets as a database via Google Apps Script, and runs as a web app or as an embedded modal within a spreadsheet.",
    impact: [
      "Build a content management dashboard for 3+ social media platforms (Instagram, TikTok, YouTube, Threads, etc.) using Vanilla JS (use incognito mode if it fails: https://script.google.com/macros/s/AKfycbzYCvuOJYRNPDbBmewCUQTEAc_a4I3fSIWykxVLbhA_u9F7c7jRc7lJ0rRQkn250myX0A/exec)",
      "Integrate Google Apps Script as a backend server for form submissions, which then detects the Apps Script environment (window.google.script.run) and automatically syncs data to Google Sheets as a database.",
      "Design a retro pixel-art interface in the style of Pokémon games, with added sound effects for clicks, modal openings, and success chimes to combine gameplay and productivity, making it easy for users to manage their daily schedules."
    ],
    stack: ["Vanilla.js", "HTML/CSS", "Google Apps Script", "Google Sheets"],
    links: {
      github: "https://github.com/HamdanMarzuqi/Content-Planner-Dashboard-Social-Media-Scheduling-Tool-",
      demo: "https://script.google.com/macros/s/AKfycbzYCvuOJYRNPDbBmewCUQTEAc_a4I3fSIWykxVLbhA_u9F7c7jRc7lJ0rRQkn250myX0A/exec"
    },
    featured: false
  },
  {
    id: "aws-affiliate",
    group: "ai",
    gambar: projectImages.awsAffiliate.cover,
    galeri: projectImages.awsAffiliate.gallery,
    nama: "Amazon Affiliate Threads Agent",
    role: "Web Search-Augmented-Generation Architecture & AI Integration",
    desk: "A Python-based autonomous AI agent that generates and publishes U.S. Amazon affiliate copy to Meta Threads using Google Gemini and Tavily Search APIs, with a Telegram human-in-the-loop review gate.",
    impact: [
      "Built an autonomous Python AI agent with a Telegram bot that researches trending products via Tavily Search API, drafts affiliate posts with multi-LLM orchestration (Gemini/Claude fallback), and publishes to Meta Threads via Graph API.",
      "Designed a human-in-the-loop review gate via Telegram with operator approval, product catalog management, and scheduling directly from Telegram commands.",
      "Implemented automated content-angle rotation over a 527-product database across 9 niches backed by SQLite history logging to prevent duplicate topics.",
      "Automated FTC/Amazon compliance by appending required #Ad disclosures on every U.S.-market Threads post."
    ],
    stack: ["Python", "Telegram Bot API", "Meta Threads API", "Tavily", "LLM/ Gemini"],
    links: {
      github: "https://github.com/HamdanMarzuqi/AWS-Affiliate-Threads-Agent",
      demo: null
    },
    featured: false
  }
];

export const stack = [
  { name: "JavaScript", icon: "SiJavascript" },
  { name: "Express", icon: "SiExpress" },
  { name: "Node.js", icon: "SiNodedotjs" },
  { name: "React", icon: "SiReact" },
  { name: "Python", icon: "SiPython" },
  { name: "FastAPI", icon: "SiFastapi" },
  { name: "Qdrant", icon: "SiQdrant" },
  { name: "RAGAS", icon: "RagasIcon" },
  { name: "Tailwind CSS", icon: "SiTailwindcss" },
  { name: "SQLite", icon: "SiSqlite" },
  { name: "Git & GitHub", icon: "SiGithub" },
  { name: "Antigravity IDE", icon: "AntigravityIcon" },
  { name: "Cursor", icon: "CursorIcon" }
];

export const aiSkills = [
  "Autonomous Agentic AI",
  "Hybrid RAG (BM25 + Semantic)",
  "Retrieval Evaluation (RAGAS)",
  "Multi-LLM Orchestration",
  "AI Function Calling",
  "Human-in-the-Loop",
  "Anti-Hallucination Guardrails",
  "WhatsApp Automation",
  "Chrome Extensions"
];

export const education = [
  {
    degree: "B.Sc. Information Technology (S.Kom.)",
    institution: "Universitas 'Aisyiyah Yogyakarta",
    meta: "2021 - 2025 · GPA 3.56 / 4.00",
    publication: {
      label: "Sinta 3 Thesis Publication (JPTI, Dec 2025)",
      url: "https://jpti.journals.id/index.php/jpti/article/view/1212"
    }
  },
  {
    degree: "MBKM Student Exchange",
    institution: "Universitas Muhammadiyah Magelang",
    meta: "Sep 2023 - Jan 2024 · Non-degree exchange"
  }
];

const DRIVE_LINKS = {
  certifications: "https://drive.google.com/drive/folders/1HI_DrSuhuI4zJpC9O7uTk4TQWCjsUMTX",
  organizational: "https://drive.google.com/drive/folders/1EeIE6xvPvbk60dZ2xV6NWhOaVPVtX0ym",
  work: "https://drive.google.com/drive/folders/1CVFxgx57K0TJ3VkayaHCjrtDi6Fcquy5"
};

export const certifications = [
  {
    type: "publication",
    title: "Sinta 3 Indexed Journal Publication",
    issuer: "JPTI (Jurnal Pendidikan dan Teknologi Indonesia)",
    period: "Dec 2025",
    description: "Published undergraduate thesis on Forward Chaining heart-disease expert system validated at RS Muhammadiyah Lamongan.",
    url: "https://jpti.journals.id/index.php/jpti/article/view/1212"
  },
  {
    type: "certification",
    title: "IDCamp x Dicoding Live #5: AI Web Dev",
    issuer: "Dicoding (Online)",
    period: "Feb 2026",
    description: "Hands-on AI web app development workshop using Lovable and Antigravity IDE.",
    url: DRIVE_LINKS.certifications
  },
  {
    type: "certification",
    title: "AI Productivity & AI API Integration for Developers",
    issuer: "Hacktiv8 (Online)",
    period: "Jan - Feb 2026",
    description: "Training on AI productivity, developer AI API integration, and workflow automation.",
    url: DRIVE_LINKS.certifications
  },
  {
    type: "certification",
    title: "AI Mastery: From Search Algorithms to Advanced Strategies",
    issuer: "Udemy (Online)",
    period: "Jan 2025",
    description: "Core AI concepts spanning search algorithms through advanced reasoning strategies.",
    url: DRIVE_LINKS.certifications
  },
  {
    type: "award",
    title: "Gold Medal: Youth Choir & Folksong",
    issuer: "Nusantara Interkultur Choir Folk Festival (NICFF), IKN",
    period: "Sep 2025",
    description: "Awarded Gold Medal in Youth Choir and Folksong categories at Penajam Paser Utara, IKN.",
    url: DRIVE_LINKS.certifications
  },
  {
    type: "award",
    title: "Golden Diploma Level II: Mixed Choirs",
    issuer: "Vietnam International Choir Competition (VICC), Vietnam",
    period: "Apr 2023",
    description: "Earned Golden Diploma Level II representing UNISA Choir in the Mixed Choirs category.",
    url: DRIVE_LINKS.certifications
  }
];

export const experience = [
  {
    category: "professional",
    track: "tech",
    badge: "Freelance",
    current: true,
    role: "Independent AI & Web Engineer",
    company: "Freelance & Production Systems",
    period: "2025 - Present",
    description: "Shipped freelance client and independent systems end-to-end, including an automated HR Threads content agent, a bilingual dental clinic website, an F&B POS assistant, and evaluated RAG chatbots."
  },
  {
    category: "professional",
    track: "tech",
    badge: "Internship",
    role: "Web Developer Intern",
    company: "RS Muhammadiyah Lamongan",
    period: "Mar - Jul 2024",
    description: "Built a Forward Chaining web expert system (PHP, MySQL, Bootstrap 5) for early heart disease detection with 90.9% validity across 22 medical records, published in Sinta 3 journal JPTI.",
    url: DRIVE_LINKS.work
  },
  {
    category: "professional",
    track: "operations",
    badge: "Freelance",
    current: true,
    role: "Freelance Event Operations",
    company: "Youwish Wedding Organizer",
    period: "Jan 2024 - Present",
    description: "Coordinate on-site wedding operations for up to 550 guests across multi-vendor teams (catering, decor, photo, MC, sound), prepare event cue cards and invitations, and supervise equipment loading.",
    url: DRIVE_LINKS.work
  },
  {
    category: "professional",
    track: "operations",
    badge: "Business",
    current: true,
    role: "Franchise Owner & Operator",
    company: "Malika Kebab & Burger",
    period: "Feb 2021 - Present",
    description: "Operate an F&B franchise outlet end-to-end while building its custom POS web app, sales analytics dashboard, and AI cashier assistant.",
    url: DRIVE_LINKS.work
  },
  {
    category: "organizational",
    badge: "Staff",
    role: "Training & Development Staff",
    company: "Melody of Aisyiyah Voice (UNISA Choir)",
    period: "Aug 2023 - Jan 2025",
    description: "Organized practice schedules and trained up to 40 members in vocal technique and score reading, contributing to NICFF 2025 Gold Medal (IKN) and VICC 2023 Golden Diploma (Vietnam).",
    url: DRIVE_LINKS.organizational
  },
  {
    category: "organizational",
    badge: "Staff",
    role: "Sports & Events Staff (ASBO Division)",
    company: "ITECH Student Association",
    period: "Jun 2023 - Jan 2024",
    description: "Organized badminton, soccer, and e-sports competitions across study programs to grow student participation and build organizational & collaboration skills.",
    url: DRIVE_LINKS.organizational
  },
  {
    category: "organizational",
    badge: "Lead · 4",
    role: "Head of Events Division",
    company: "MATAF IT Program (ITECH Student Association)",
    period: "Sep 2022",
    description: "Led 4 members to plan the IT orientation (MATAF): sourced speakers, drafted proposals & rundowns, and set participant rules to keep the event running smoothly.",
    url: DRIVE_LINKS.organizational
  },
  {
    category: "organizational",
    badge: "Lead · 14",
    role: "Chief Executive",
    company: "Greenfoot Educational Game Workshop (ITECH)",
    period: "Jun 2022",
    description: "Led a 14-member cross-divisional committee delivering a workshop that taught secondary students to build educational games in Greenfoot, coordinating speakers, logistics, and task delegation.",
    url: DRIVE_LINKS.organizational
  }
];
