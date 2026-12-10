// ============================================================
//  SINGLE SOURCE OF TRUTH — edit here, everything updates.
// ============================================================

export const PLAYER = {
  name:      "Gurpreet Kukkar",
  handle:    "GurpreetKukkar15",
  title:     "MS Computer Science, USC (Jan 2025 – Dec 2026)",
  class:     "Software Engineer",
  location:  "Los Angeles, CA",
  available: true,
  bio:       "MSCS at USC, graduating Dec 2026. Backend, ML, and systems.",
  email:     "Gurpreetkukkar715@gmail.com",
  phone:     "(213) 245-8329",
  resume:    "/Gurpreet_Kukkar_Resume.pdf",
  github: {
    primary:   { url: "https://github.com/GurpreetKukkar15", label: "GitHub — Main" },
    secondary: { url: "https://github.com/GurpreetKukkar",   label: "GitHub — Archive" },
  },
  linkedin: "https://linkedin.com/in/gurpreetkukkar15",
};

// ---- PROJECTS -----------------------------------------------
export type ProjectStatus = "live" | "rebuilding" | "archived" | "wip";

export interface Project {
  id:          string;
  title:       string;
  tagline:     string;
  metric?:     string;        // headline achievement shown prominently
  description: string[];
  tech:        string[];
  status:      ProjectStatus;
  featured:    boolean;
  year:        number;
  links: {
    live?:   string;
    github?: string;
    demo?:   string;
  };
}

export const PROJECTS: Project[] = [
  {
    id:       "bidding",
    title:    "Transaction-Safe Bidding Platform",
    tagline:  "PostgreSQL Concurrency Control Under Concurrent Load",
    metric:   "1.9K req/s · 2M bids · 20/20 invariant-valid trials",
    description: [
      "PostgreSQL auction backend with three transaction strategies: unsafe read-check-write, pessimistic row locking with SELECT … FOR UPDATE, and optimistic version-based concurrency control — each with bounded retries and lock timeouts.",
      "Benchmarked 2M bid attempts across 20 randomized 32-client trials; optimistic control reached ~1.9K req/s, cutting p95 latency from 30 ms to 24 ms with 20/20 invariant-valid trials and a 63-test suite covering rollback atomicity, deduplication, and lock timeouts.",
      "Versioned WebSocket notifications, UUID-based accepted-request deduplication, and an independent post-workload invariant checker running against each trial.",
    ],
    tech:     ["Python", "FastAPI", "PostgreSQL", "Psycopg", "WebSockets", "Docker", "pytest"],
    status:   "archived",
    featured: true,
    year:     2026,
    links:    {},
  },
  {
    id:       "parallel-mc",
    title:    "Parallel Monte Carlo Option Pricing",
    tagline:  "High-Performance C + OpenMP on USC CARC HPC",
    metric:   "60.25× speedup · 0.94 efficiency · 216-case identity test",
    description: [
      "Monte Carlo European option pricer in C, validated against Black-Scholes — call 10.4506, put 5.5735, put-call parity exact. Premiums within 3 standard errors across 20 seeds; fitted convergence slope −0.501 vs theoretical −0.5.",
      "Parallelized with OpenMP using per-block seeds and fixed-order reduction: output is bit-identical at any thread count. 60.25× speedup at 64 threads on a USC CARC AMD EPYC 7513 node with 0.94 efficiency (Amdahl serial fraction ~0.0008).",
      "216-case serial-vs-parallel identity test (6 path counts × 3 seeds × 4 thread counts × 3 schedules). Convergence study over 100 seeds, 9 path counts up to 10M paths, all 18 configurations match.",
    ],
    tech:     ["C", "OpenMP", "Make", "Bash", "Python", "USC CARC HPC"],
    status:   "archived",
    featured: true,
    year:     2026,
    links:    {},
  },
  {
    id:       "trojan-fork",
    title:    "Trojan Fork",
    tagline:  "Hackathon Meal Planner for USC Students — Team of Three",
    metric:   "2,000-profile dataset · 39 tests · 0 rule violations · Published on Kaggle",
    description: [
      "Plans a student's meals for the day from live USC dining hall menus and walkable nearby restaurants. Allergy, diet, budget, and distance limits are enforced as hard filters in code — AI is used only to parse free-text requests and explain the final plan, never to decide.",
      "Generated a synthetic dataset of 2,000 student profiles to stress-test the rule engine; every record was validated by an independent verifier program with zero rule violations, backed by 39 automated tests.",
      "Dataset published on Kaggle under CC0.",
    ],
    tech:     ["Python", "Kaggle"],
    status:   "archived",
    featured: true,
    year:     2026,
    links:    { github: "https://github.com/pavan-r411/TrojanFork-Backend" },
  },
  {
    id:       "doclens",
    title:    "DocLens",
    tagline:  "Multi-Document RAG System for Research Papers",
    metric:   "70+ PDFs · Page-level citations · Live",
    description: [
      "Query 70+ PDFs simultaneously with per-document answers, page-level citations, and cross-document theme synthesis via a React frontend and two-stage LLM generation.",
      "RAG pipeline: Gemini embeddings in Qdrant with per-document filtered vector search and Groq/Llama 3.3 70B for individual and synthesized responses. OCR fallback, word-level chunking, and rate-limit retry logic.",
      "19 unit and integration tests ensuring production reliability. Public demo live.",
    ],
    tech:     ["Python", "FastAPI", "React", "Qdrant", "Google Gemini", "Groq", "Docker"],
    status:   "live",
    featured: true,
    year:     2024,
    links:    { live: "https://doc-lens.vercel.app", github: "https://github.com/GurpreetKukkar15/DocLens" },
  },
  {
    id:       "aura",
    title:    "Aura",
    tagline:  "Live AR Captions & Sound Awareness — visionOS",
    metric:   "2× Prize Winner · LA Tech Week",
    description: [
      "2nd Place, Software Engineering, Lovable Hackathon · Prize at LA Tech Week. visionOS accessibility app for the hard of hearing.",
      "Real-time AR captions and environmental sound alerts (sirens, doorbells, horns) across 7 languages with custom utterance segmentation, pause-gap detection, and multi-language hot-switching.",
      "Spatial AR interface with billboard-tracked 3D panels following the user's gaze via smooth lerp positioning in RealityKit — running entirely on-device.",
    ],
    tech:     ["Swift", "SwiftUI", "RealityKit", "AVFoundation", "visionOS"],
    status:   "live",
    featured: true,
    year:     2024,
    links:    { demo: "https://www.youtube.com/clip/UgkxpRDpwatHZPRf5Oyjow0mAWBwYbVKn7rI" },
  },
  {
    id:       "algovault",
    title:    "AlgoVault",
    tagline:  "LeetCode Tracker with Spaced Repetition + AI",
    metric:   "SM-2 scheduling · AI pattern detection · Live",
    description: [
      "Full-stack app for retaining LeetCode solutions via SM-2 spaced repetition, scheduling reviews from 1 day to 6+ weeks based on self-rated recall.",
      "AI-powered pattern detection (Groq/Llama 3.1) suggests algorithmic approaches — Sliding Window, Two Pointers, etc. — from a problem title, with one-click flashcard creation.",
      "Paginated search/filter, difficulty analytics with breakdown charts, and JWT authentication with ownership-scoped CRUD.",
    ],
    tech:     ["React", "Node.js", "Express", "MongoDB", "JWT", "Groq"],
    status:   "live",
    featured: true,
    year:     2024,
    links:    { live: "https://algo-vault-pi.vercel.app", github: "https://github.com/GurpreetKukkar15/AlgoVault" },
  },
  {
    id:       "clip-search",
    title:    "CLIP Image Search",
    tagline:  "Multi-Modal Semantic Search Engine",
    metric:   "5K images · Sub-second retrieval",
    description: [
      "Natural language queries retrieve visually similar images from COCO 2017 via joint CLIP embeddings stored in ChromaDB.",
      "FastAPI backend with sub-second retrieval across 5,000 indexed images — evaluation harness and REST API with web frontend.",
    ],
    tech:     ["Python", "FastAPI", "OpenAI CLIP", "ChromaDB", "PyTorch"],
    status:   "rebuilding",
    featured: true,
    year:     2024,
    links:    { github: "https://github.com/GurpreetKukkar15/Multi-modal-Search-Engine-Using-CLIP" },
  },
  {
    id:       "drowsiness",
    title:    "Drowsiness Detection",
    tagline:  "Real-Time Driver Alertness via CNN",
    description: [
      "2D CNN trained on 7,000 eye images to classify open/closed state in real time using OpenCV and Viola-Jones face/eye detection.",
      "Detects drowsiness by tracking eye-state ratio over consecutive frames with a configurable alert threshold.",
    ],
    tech:     ["Python", "TensorFlow/Keras", "OpenCV"],
    status:   "archived",
    featured: false,
    year:     2023,
    links:    { github: "https://github.com/GurpreetKukkar/Real-time-Drowsiness-Detection" },
  },
];

// ---- SKILLS -------------------------------------------------
export interface SkillGroup {
  category: string;
  skills:   string[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Languages",
    skills:   ["Python", "C", "JavaScript / TypeScript", "SQL", "Swift"],
  },
  {
    category: "Frameworks & Libraries",
    skills:   ["FastAPI", "React", "Node.js / Express", "scikit-learn", "TensorFlow / Keras", "SwiftUI"],
  },
  {
    category: "Databases",
    skills:   ["PostgreSQL", "MongoDB", "Qdrant", "SQLite"],
  },
  {
    category: "Systems & Tools",
    skills:   ["Docker", "OpenMP", "Git", "Unix / Linux", "pytest", "REST APIs", "WebSockets", "DVC", "Make", "JWT"],
  },
];

// ---- BIO / ABOUT -------------------------------------------
export const BIO = [
  "MSCS student at USC Viterbi, graduating December 2026. Building backend and data systems in Python with PostgreSQL, with project work in concurrency control under concurrent load, high-performance parallel computing in C with OpenMP, and automated testing throughout.",
  "Recent work: a transaction-safe bidding platform sustaining 1.9K req/s with 20/20 invariant-valid trials under 2M bid attempts; a parallel Monte Carlo pricer achieving 60.25× speedup at 64 threads with 0.94 efficiency on USC CARC.",
  "Also building full-stack AI systems — DocLens brings multi-document RAG with page-level citations to 70+ PDFs; Aura won a prize at LA Tech Week for real-time AR captions on visionOS, running entirely on-device.",
];

export interface EducationEntry {
  degree:  string;
  school:  string;
  gpa:     string;
  period:  string;
  courses: string[];
}

export const EDUCATION_DATA: EducationEntry[] = [
  {
    degree:  "MS Computer Science",
    school:  "University of Southern California (USC Viterbi)",
    gpa:     "GPA 3.56 / 4.0",
    period:  "Jan 2025 – Dec 2026",
    courses: ["Database Systems", "Security Systems", "Scientific Computing & Visualization", "Machine Learning for Data Science", "Analysis of Algorithms", "Information Retrieval", "AR / VR / MR"],
  },
  {
    degree:  "BE Computer Engineering",
    school:  "Savitribai Phule Pune University",
    gpa:     "CGPA 8.74 / 10",
    period:  "Aug 2019 – Jul 2023",
    courses: ["Operating Systems", "Computer Networks", "Data Structures & Algorithms"],
  },
];

export interface AchievementEntry {
  award:  string;
  detail: string;
}

export const ACHIEVEMENTS: AchievementEntry[] = [
  { award: "Lovable Hackathon",       detail: "2nd Place, Software Engineering" },
  { award: "LA Tech Week Hackathon",  detail: "Prize Winner" },
  { award: "SoLA Robotics, Sola Con", detail: "Jan 2025" },
];

// ---- NAV ----------------------------------------------------
export const NAV_LINKS = [
  { label: "Projects",   href: "/projects"   },
  { label: "Experience", href: "/experience" },
  { label: "About",      href: "/about"      },
];
