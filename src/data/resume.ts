// All site content lives here. Edit this file to update the portfolio.
// Text in `points` supports **bold** markup, rendered as highlighted spans.

export type ThemeKey = 'rose' | 'aurora' | 'noir' | 'ice' | 'ember' | 'lime'
export type Visual = 'halftone' | 'wave' | 'grid' | 'rings' | 'bars' | 'scatter'

export interface Stat {
  value: number
  decimals?: number
  prefix?: string
  suffix?: string
  label: string
}

export interface Item {
  id: string
  /** Huge display title on the full-screen card */
  title: string
  /** Role / subtitle shown in the card panel */
  kicker: string
  org?: string
  period?: string
  location?: string
  points: string[]
  tags: string[]
  stats?: Stat[]
  /** Big label shown over the visual when there are no stats */
  badge?: string
  link?: { label: string; href: string }
  /** Extra links shown next to `link` (e.g. a repo) */
  links?: { label: string; href: string }[]
  visual: Visual
  theme?: ThemeKey
}

export interface Section {
  id: string
  label: string
  /** Two-line scroll-reveal heading for the section intro */
  heading: [string, string]
  blurb: string
  items: Item[]
}

export const profile = {
  first: 'Faraz',
  last: 'Akhtar',
  tag: '#AI/ML',
  role: 'AI Engineer & Builder',
  location: 'Ranchi, IN',
  tagline:
    'B.Tech AI & ML at BIT Mesra. I build RAG pipelines, voice agents and LLM evals, plus the backends, queues and databases that keep them running in production.',
  email: 'akhtr.faraz@gmail.com',
  /** Username for the GitHub activity matrix */
  github: 'Faraz011',
  socials: [
    { label: 'GitHub', href: 'https://github.com/Faraz011' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/faraz-akhtar-288764365/' },
    { label: 'Email', href: 'mailto:akhtr.faraz@gmail.com' },
    { label: 'LeetCode', href: 'https://leetcode.com/u/Faraz_Akhtar/' },
  ],
} as const

const rawSections: Section[] = [
  {
    id: 'education',
    label: 'Education',
    heading: ['Where I', 'learn.'],
    blurb: 'Studying artificial intelligence and machine learning at one of India’s oldest technical institutes.',
    items: [
      {
        id: 'bit-mesra',
        title: 'BIT Mesra',
        kicker: 'B.Tech — AI & Machine Learning',
        org: 'Birla Institute of Technology, Mesra',
        period: 'Aug 2024 — Present',
        location: 'Ranchi, IN',
        points: [
          '**B.Tech in Artificial Intelligence & Machine Learning** at Birla Institute of Technology, Mesra.',
          'Current **CGPA: 8.2**.',
          'Doing research alongside the degree: **physics-informed drug discovery** under Dr. Shah Fahad and **mechanistic interpretability** under Prof. S. K. Sahana.',
          'Build for campus too: the **E-Summit ’26** platform with EDC, and the **Data Science Summit ’27** website for the Society for Data Science.',
        ],
        tags: ['AI & ML', 'B.Tech', 'Ranchi'],
        stats: [{ value: 8.2, decimals: 1, label: 'CGPA' }],
        visual: 'rings',
      },
    ],
  },
  {
    id: 'experience',
    label: 'Experience',
    heading: ["Where I've", 'shipped.'],
    blurb: 'Five roles across ed-tech, health-tech, research and my own SaaS, from founding engineer to co-founder.',
    items: [
      {
        id: 'koncepts',
        title: 'Koncepts',
        kicker: 'Product Developer Intern',
        org: 'Koncepts | IB Teaching Platform',
        period: 'Jul 2026 — Sep 2026',
        location: 'Remote',
        points: [
          'Implemented **RAG pipelines** over course content: chunking, **embeddings** in a vector store, and **hybrid semantic + keyword search** with re-ranking to ground LLM answers in source material.',
          'Built a **voice-based learning assistant** (speech-to-text → retrieval-grounded LLM → text-to-speech) with **tool calling** and session memory to keep context across turns.',
          'Owned **FastAPI** microservices with pytest coverage and code-reviewed PRs, using **git worktrees** to ship features in parallel; deployed via **on-merge CI/CD** to **AWS** with **Datadog** alerts.',
        ],
        tags: ['RAG', 'Embeddings', 'Hybrid Search', 'Voice AI', 'Tool Calling', 'FastAPI', 'AWS', 'Datadog'],
        badge: 'RAG + Voice',
        link: { label: 'Visit site', href: 'https://koncepts.school/' },
        links: [{ label: 'LinkedIn', href: 'https://www.linkedin.com/company/koncepts-school/posts/?feedView=all' }],
        visual: 'wave',
      },
      {
        id: 'sentio',
        title: 'Sentio Care',
        kicker: 'Founding Engineer',
        org: 'Sentio Care',
        period: 'Jun 2026 — Jul 2026',
        location: 'Remote',
        points: [
          'Built **payments**, **authentication**, and WhatsApp automation on a **shared PostgreSQL (Supabase) backend** serving multiple B2C and B2B products.',
          'Shipped **voice AI agents** for patient check-in calls, using **tool calling** to read and update records mid-call.',
          'The product calls elderly parents every day in **Hindi or English**, asks about their health and medicines, and sends the family a **WhatsApp summary** afterwards.',
        ],
        tags: ['Voice Agents', 'Tool Calling', 'Supabase', 'PostgreSQL', 'Payments', 'Auth', 'WhatsApp'],
        badge: 'Voice AI',
        link: { label: 'Visit site', href: 'https://sentiocare.in/' },
        links: [{ label: 'LinkedIn', href: 'https://www.linkedin.com/company/sentioeldercare/posts/?feedView=all' }],
        visual: 'rings',
      },
      {
        id: 'veda',
        title: 'Veda AI',
        kicker: 'Full Stack AI Systems Intern',
        org: 'Veda AI',
        period: 'May 2026 — Jun 2026',
        location: 'Remote',
        points: [
          'Built a rubric-based **LLM grading engine** returning **structured JSON outputs** (scores, rubric-level feedback) validated against a schema before reaching students.',
          'Set up **LLM evals**: a golden set of teacher-graded answers, score-agreement metrics, and **LLM-as-judge** checks on feedback quality, re-run on every prompt change to catch regressions.',
          'VedaAI is an **assessment platform for schools**, incubated at IIM Bangalore: teachers use it to grade handwritten answer sheets and spot learning gaps.',
        ],
        tags: ['LLM Evals', 'LLM-as-Judge', 'Structured Outputs', 'JSON Schema', 'Grading'],
        badge: 'LLM Evals',
        link: { label: 'Visit site', href: 'https://myvedaai.com/' },
        links: [{ label: 'LinkedIn', href: 'https://www.linkedin.com/company/myvedaai/posts/?feedView=all' }],
        visual: 'grid',
      },
      {
        id: 'bit-research',
        title: 'Research',
        kicker: 'Research Intern',
        org: 'Department of Mathematics, BIT Mesra',
        period: 'Feb 2026 — Apr 2026',
        location: 'Ranchi, IN',
        points: [
          'Built **ML evaluation pipelines**: cross-validated model comparison, statistical testing (**ANOVA, bootstrap CIs**), and **SHAP** interpretability.',
        ],
        tags: ['Cross-validation', 'ANOVA', 'Bootstrap CIs', 'SHAP', 'Statistics'],
        badge: 'SHAP',
        visual: 'scatter',
      },
      {
        id: 'hindustan-bills',
        title: 'Hindustan Bills',
        kicker: 'Co-Founder — Tech & Product',
        org: 'Hindustan Bills — SaaS Billing & Inventory',
        period: 'Oct 2025 — Mar 2026',
        location: 'Ranchi, IN',
        points: [
          'Designed the **PostgreSQL schema and queries** for a **multi-tenant billing SaaS** used by 10+ stores, growing it to **Rs. 70K MRR**; cut API latency **40%** with indexing and Redis caching.',
          'Built **role-based access control**, automated invoicing workflows, and a real-time inventory sync engine across stores.',
          'Built the customer ordering flow: each shop gets its own link with **guest login**, **barcode scanning**, **UPI payment** and table numbers, plus **Telegram alerts** to the shop.',
        ],
        tags: ['Multi-tenant SaaS', 'PostgreSQL', 'Redis', 'RBAC', 'Invoicing', 'Inventory Sync'],
        stats: [
          { value: 70, prefix: '₹', suffix: 'K', label: 'MRR' },
          { value: 40, suffix: '%', label: 'API latency cut' },
          { value: 10, suffix: '+', label: 'Stores live' },
        ],
        link: { label: 'Visit site', href: 'https://www.hindustanbills.in/' },
        links: [{ label: 'LinkedIn', href: 'https://www.linkedin.com/company/hindustan-bills/posts/?feedView=all' }],
        visual: 'bars',
      },
    ],
  },
  {
    id: 'projects',
    label: 'Projects',
    heading: ['Things I', 'built.'],
    blurb: 'Projects that turned into real systems: a real-time multiplayer game on serverless AWS, a self-healing document pipeline, the platform behind BIT Mesra’s E-Summit, and a grant-winning payments middleware.',
    items: [
      {
        id: 'patang-pench',
        title: 'Patang Pench',
        kicker: 'Real-Time Multiplayer Kite-Fighting Game',
        org: 'JavaScript · three.js · AWS Lambda · API Gateway · DynamoDB',
        period: 'Dec 2026',
        points: [
          'Browser game for Makar Sankranti: cut your rival’s kite string before they cut yours. Solo or **online 1 vs 1**, in plain JavaScript and **three.js/WebGL**.',
          'Wrote the **rollback netcode**: both browsers run the same seeded **30-tick simulation** and send only hand movements. Your own input lands in about **0.07 s**, and wrong guesses are replayed once the real move arrives.',
          'Match server is **serverless on AWS**: an API Gateway **WebSocket API**, a Node.js 22 **Lambda** and **DynamoDB**, where atomic conditional writes make sure no player is paired twice.',
          'The match server is one **CloudFormation** template with least-privilege IAM and a **CloudWatch** dashboard and alarm. **Amplify** hosts the game.',
        ],
        tags: ['three.js', 'WebGL', 'WebSockets', 'Rollback Netcode', 'AWS Lambda', 'DynamoDB', 'CloudFormation', 'CloudWatch'],
        badge: 'Rollback 1v1',
        link: { label: 'Play', href: 'https://main.d2pliqd66gctku.amplifyapp.com' },
        links: [{ label: 'GitHub', href: 'https://github.com/Faraz011/Kite_Game' }],
        visual: 'wave',
      },
      {
        id: 'samayak',
        title: 'Samayak',
        kicker: 'AI Academic Operations Platform',
        org: 'Next.js · Supabase · BullMQ · Redis · Tesseract.js · Groq',
        points: [
          'Built a self-healing **document extraction pipeline**: OCR fallback for scanned PDFs, then a **two-pass LLM** that extracts timetable grids into **schema-validated JSON** and resolves abbreviations against mapping tables.',
          'Matched OCR-garbled names to database records with **fuzzy matching** (Levenshtein, token overlap), auto-creating missing entities instead of dropping rows.',
          'Moved OCR and LLM jobs to separately deployed **BullMQ workers** (Redis queue, retries, concurrency limits), keeping the API server responsive under bulk uploads.',
          'Built **LLM question generation with guardrails**: syllabus-grounded prompts, JSON-schema validation, duplicate and difficulty checks, and auto-retry on invalid output.',
        ],
        tags: ['Next.js', 'Supabase', 'BullMQ', 'Redis', 'Tesseract.js', 'Groq LLM'],
        badge: 'OCR → LLM',
        link: { label: 'Live', href: 'https://samayak-admin-panel-web.vercel.app' },
        visual: 'grid',
      },
      {
        id: 'e-summit',
        title: 'E-Summit ’26',
        kicker: 'Full Stack — Official E-Summit ’26 Platform',
        org: 'EDC, BIT Mesra · Next.js · Supabase · TanStack Query',
        period: 'Dec 2025 — Feb 2026',
        points: [
          'Built **event registration and team formation** for BIT Mesra’s flagship entrepreneurship fest: create and join teams, leader approve/reject, and registration synced for every member of a team.',
          'Added **role-based access control** for admin operations, routing privileged queries through a Supabase service client that bypasses **row-level security** only for admins.',
          'Moved submissions (presentations, project files) to **Supabase Storage** with an upload utility and a storage-setup API route.',
          'Shipped **admin dashboard** features: user and role management, a contacts data table, team registration views, and date separators in the chat.',
        ],
        tags: ['Next.js', 'TypeScript', 'Supabase', 'PostgreSQL RLS', 'Supabase Storage', 'RBAC', 'TanStack Query', 'Tailwind CSS'],
        badge: 'Teams + RBAC',
        link: { label: 'Live', href: 'https://esummit.edcbitmesra.in/' },
        links: [{ label: 'GitHub', href: 'https://github.com/EDC-BITM/e-summit26' }],
        visual: 'rings',
      },
      {
        id: 'neo-pay',
        title: 'Neo Pay',
        kicker: 'Payments Middleware for Per-Request API Billing',
        org: 'Node.js · REST · WebSockets · x402 · Solidity',
        points: [
          'Middleware that handles **HTTP 402** responses, completes payment, and attaches a payment-proof header so each API call is billed automatically.',
          'Payments are in **USDC on Base**: the server answers **402**, the wallet signs an **EIP-712** transfer authorisation, and the request is retried with the proof attached.',
          'Demo app: a **Solidity assistant** that answers from retrieved docs and code examples (**RAG**), with a free tier and pay-per-request after that.',
          '**Won a Coinbase developer grant.**',
        ],
        tags: ['Node.js', 'REST', 'WebSockets', 'x402', 'Solidity', 'USDC', 'EIP-712', 'RAG'],
        badge: 'HTTP 402',
        link: { label: 'GitHub', href: 'https://github.com/RsAgBansal/web3UPI' },
        visual: 'halftone',
      },
    ],
  },
  {
    id: 'skills',
    label: 'Technical Skills',
    heading: ['What I', 'work with.'],
    blurb: 'The languages, databases, infrastructure and AI tooling I reach for day to day.',
    items: [
      {
        id: 'languages',
        title: 'Languages',
        kicker: 'Core programming languages',
        points: [
          'Python, SQL, JavaScript/TypeScript, C/C++ with **OOP and DSA** fundamentals.',
          '**Python** for AI and research: FastAPI services at Koncepts, and PyTorch models for music emotion and enzyme inhibitors.',
          '**TypeScript** for products: Samayak, the E-Summit ’26 platform and this site.',
          '**SQL** for the data underneath: the multi-tenant billing schema and queries at Hindustan Bills.',
        ],
        tags: ['Python', 'SQL', 'JavaScript', 'TypeScript', 'C', 'C++', 'OOP', 'DSA'],
        visual: 'halftone',
      },
      {
        id: 'databases',
        title: 'Databases',
        kicker: 'Storage, caching & data modelling',
        points: [
          'PostgreSQL, MongoDB, Redis: **schema design, indexing, query tuning, connection pooling**.',
          '**PostgreSQL**: multi-tenant billing at Hindustan Bills, a shared Supabase backend at Sentio Care, and row-level security on E-Summit ’26.',
          '**Redis**: caching that helped cut API latency **40%** at Hindustan Bills, and the job queue behind Samayak’s OCR workers.',
        ],
        tags: ['PostgreSQL', 'MongoDB', 'Redis', 'Schema Design', 'Indexing', 'Query Tuning', 'Connection Pooling'],
        visual: 'grid',
      },
      {
        id: 'backend',
        title: 'Backend & Cloud',
        kicker: 'Services, infra & delivery',
        points: [
          'APIs and microservices on **FastAPI** and **Node.js**, containerised with **Docker**, shipped to **AWS** through GitHub Actions and watched with **Datadog**.',
          '**Background work** stays off the API server: Samayak runs OCR and LLM jobs on separate BullMQ workers with retries and concurrency limits.',
          '**Delivery**: pytest coverage, code-reviewed PRs and on-merge deploys at Koncepts.',
        ],
        tags: ['FastAPI', 'Node.js', 'REST APIs', 'WebSockets', 'Microservices', 'Docker', 'AWS', 'GitHub Actions', 'Datadog'],
        visual: 'bars',
      },
      {
        id: 'frontend',
        title: 'Frontend',
        kicker: 'Interfaces',
        points: [
          'Product UIs in **React** and **Next.js**, styled with Tailwind CSS.',
          '**Admin tools**: the Samayak dashboard with live room-use KPIs, a heatmap and charts, and E-Summit ’26 user, role and team management.',
          '**Event sites**: registration and team formation for E-Summit ’26, and the Data Science Summit ’27 home page.',
          '**This portfolio**: React, Motion and Canvas, with scroll-driven stacking cards and animated pixel fields.',
        ],
        tags: ['React.js', 'Next.js', 'Tailwind CSS'],
        visual: 'rings',
      },
      {
        id: 'ai',
        title: 'AI & LLMs',
        kicker: 'Agents, retrieval & evaluation',
        points: [
          '**LLM agents** with tool calling and MCP, **RAG** over embeddings and vector DBs, structured outputs, and **evals** to keep them honest.',
          '**Retrieval and voice**: hybrid search with re-ranking and a voice learning assistant at Koncepts, and patient check-in calls at Sentio Care.',
          '**Reliability**: golden sets and LLM-as-judge checks at Veda AI, schema validation and auto-retry in Samayak.',
          '**Model training**: PyTorch research on music emotion and enzyme inhibitor prediction.',
        ],
        tags: ['LLM Agents', 'Tool Calling', 'MCP', 'Structured Outputs', 'RAG', 'Embeddings', 'Semantic Search', 'Vector DBs', 'LLM Evals', 'LangGraph', 'PyTorch'],
        visual: 'wave',
      },
    ],
  },
  {
    id: 'research',
    label: 'Research & Awards',
    heading: ['Papers &', 'wins.'],
    blurb: 'Papers on emotion modelling in audio, ongoing work on physics-informed drug discovery and mechanistic interpretability, and first-place finishes against thousands of teams.',
    items: [
      {
        id: 'music-emotion',
        title: 'Music Emotion',
        kicker: 'Concordance-Optimal Continuous Music Emotion Estimation',
        org: 'Under review — Statistics & Applications',
        points: [
          'Shows that the usual **MSE loss** mostly learns to rank songs. Training on windowed **concordance** instead lifts within-song arousal correlation from **0.204 to 0.368** on 1,764 songs.',
          'Introduces **MMAS**, an open-source model that predicts arousal and valence every **0.5 s** from raw audio, combining MERT embeddings with symbolic music features.',
          'Cross-validated on **2,531 songs**: tracks arousal within a song almost **3× better** than a ridge baseline, with conformal prediction intervals.',
          'Under review at **Statistics & Applications**; preprint on **arXiv**.',
        ],
        tags: ['Music Emotion', 'PyTorch', 'MERT', 'Cross-Attention', 'Conformal Prediction', 'arXiv'],
        badge: 'Under review',
        link: { label: 'arXiv', href: 'http://arxiv.org/abs/2611.08966' },
        links: [{ label: 'GitHub', href: 'https://github.com/Faraz011/MMAS' }],
        visual: 'wave',
      },
      {
        id: 'emotion-transfer',
        title: 'Emotion Transfer',
        kicker: 'Cross-Modal Speech-Audio Emotion Transfer',
        org: 'Accepted — FRSM',
        points: [
          'Paper on transferring emotion signals **across speech and audio** modalities.',
          'Speech is encoded with **HuBERT** and music with **MERT**, then both are trained into one **shared emotion space** with contrastive learning.',
          'Tested on **IEMOCAP** (four emotions) with 5-fold **leave-one-session-out** validation against a speech-only baseline.',
          '**Accepted** at FRSM.',
        ],
        tags: ['Cross-Modal', 'Contrastive Learning', 'HuBERT', 'MERT', 'IEMOCAP', 'PyTorch'],
        badge: 'Accepted',
        visual: 'scatter',
      },
      {
        id: 'pinn-ki',
        title: 'PINNs for Ki',
        kicker: 'Physics-Informed Prediction of Enzyme Inhibitor Constants',
        org: 'Under Dr. Shah Fahad — Drug Discovery',
        period: 'Ongoing',
        points: [
          'Predicting **enzyme inhibitor constants (Ki)** for drug discovery with **physics-informed neural networks**, from enzyme sequence and inhibitor structure.',
          'Instead of regressing Ki directly, the model predicts thermodynamic parameters and computes Ki through **closed-form physical relations**, aiming to generalise to unseen targets and scaffolds.',
          'Built the data pipeline on **BindingDB**: audited and cleaned to **563K Ki records**, with target- and scaffold-held-out splits and a censored likelihood for range-reported values.',
          'Tests the physics on **calorimetry data from PLBD**, where binding heat is measured directly, so the thermodynamic identities are built into the model instead of added as a penalty.',
        ],
        tags: ['PINNs', 'PyTorch', 'Drug Discovery', 'BindingDB', 'Thermodynamics', 'Uncertainty'],
        stats: [{ value: 563, suffix: 'K', label: 'Clean Ki records' }],
        visual: 'scatter',
      },
      {
        id: 'mech-interp',
        title: 'Mech Interp',
        kicker: 'Mechanistic Interpretability Research',
        org: 'Under Prof. S. K. Sahana',
        period: 'Ongoing',
        points: [
          'Working on **mechanistic interpretability**: reverse-engineering the internal features and circuits neural networks use to produce their outputs.',
          'Contributing to **nnsight**, the open-source library for reading and editing model internals: an open PR makes it refuse vision activations it can’t match to the right image.',
        ],
        tags: ['Mechanistic Interpretability', 'Neural Networks', 'nnsight', 'Open Source'],
        badge: 'In progress',
        link: { label: 'nnsight PR', href: 'https://github.com/ndif-team/nnsight/pull/797' },
        visual: 'grid',
      },
      {
        id: 'innovate-a-thon',
        title: 'Innovate-A-Thon',
        kicker: 'Winner — Innovate-A-Thon 3.0',
        org: 'Sponsored by Coinbase',
        points: ['**1st place out of 2500+** at Innovate-A-Thon 3.0, sponsored by **Coinbase**.'],
        tags: ['Hackathon', 'Winner', 'Coinbase'],
        stats: [
          { value: 1, prefix: '#', label: 'Rank' },
          { value: 2500, suffix: '+', label: 'Field size' },
        ],
        visual: 'halftone',
      },
      {
        id: 'ieee',
        title: 'IEEE Megaproject',
        kicker: "Winner — IEEE Megaproject '25",
        org: 'IEEE',
        points: [
          "**1st place out of 1000+** at IEEE Megaproject '25.",
          'A team build event run by the **IEEE Student Branch, BIT Mesra**, taking a project from idea to working build to final presentation.',
        ],
        tags: ['IEEE', 'Winner', '2025'],
        stats: [
          { value: 1, prefix: '#', label: 'Rank' },
          { value: 1000, suffix: '+', label: 'Field size' },
        ],
        visual: 'bars',
      },
    ],
  },
]

const THEME_CYCLE: ThemeKey[] = ['rose', 'aurora', 'noir', 'ice', 'ember', 'lime']

// Assign a theme to every card so neighbouring cards never share one.
let n = 0
export const sections: Section[] = rawSections.map((s) => ({
  ...s,
  items: s.items.map((it) => ({ ...it, theme: it.theme ?? THEME_CYCLE[n++ % THEME_CYCLE.length] })),
}))

export const THEMES: Record<ThemeKey, { bg: string; ink: string; palette: [string, string, string]; dark?: boolean }> = {
  rose: {
    bg: 'linear-gradient(165deg, #f49ad8 0%, #e8a6b2 45%, #d9bf63 100%)',
    ink: '#0b0b0b',
    palette: ['#ff8fd8', '#ffb36b', '#ffe56b'],
  },
  aurora: {
    bg: 'linear-gradient(175deg, #7a62ff 0%, #59dfc0 42%, #74eab4 100%)',
    ink: '#0b0b0b',
    palette: ['#7b61ff', '#4ee6c0', '#d2ffe4'],
  },
  noir: {
    bg: 'radial-gradient(120% 80% at 80% 0%, #1b1b22 0%, #0b0b0b 60%)',
    ink: '#f5f5f5',
    palette: ['#36f1e6', '#8a6bff', '#ff7bd0'],
    dark: true,
  },
  ice: {
    bg: 'linear-gradient(160deg, #3af0e6 0%, #8fb1ff 52%, #c38cff 100%)',
    ink: '#0b0b0b',
    palette: ['#3cf0e8', '#7fa2ff', '#c58bff'],
  },
  ember: {
    bg: 'linear-gradient(160deg, #ffa065 0%, #ff6fae 55%, #b07bff 100%)',
    ink: '#0b0b0b',
    palette: ['#ffb36b', '#ff5ca8', '#a970ff'],
  },
  lime: {
    bg: 'linear-gradient(165deg, #dcff6a 0%, #7ff0a8 55%, #47d8ef 100%)',
    ink: '#0b0b0b',
    palette: ['#d4ff5e', '#5ef0a5', '#36d6f1'],
  },
}
