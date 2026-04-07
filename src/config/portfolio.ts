// ============================================================
//  SINGLE SOURCE OF TRUTH — edit here, everything updates.
// ============================================================

export const PLAYER = {
  name:       "Gurpreet Kukkar",
  handle:     "GurpreetKukkar15",
  title:      "MS Computer Science, USC (Jan 2025 – Dec 2026)",
  class:      "Software Engineer",
  level:      4,           // years of experience
  xp:         8750,
  maxXp:      10000,
  location:   "Los Angeles, CA",
  available:  true,        // set false to hide "Open to Work" badge
  bio: "MSCS student at USC, graduating Dec 2026. Focused on full-stack AI systems, ML, and XR.",
  email:      "Kukkar@usc.edu",
  resume:     "/Gurpreet_Kukkar_Resume.pdf",
  github: {
    primary:   { url: "https://github.com/GurpreetKukkar15", label: "GitHub — Main" },
    secondary: { url: "https://github.com/GurpreetKukkar",   label: "GitHub — Archive" },
  },
  linkedin:   "https://linkedin.com/in/gurpreetkukkar15",
  stats: {
    INT: 95,  // Intelligence
    CRE: 88,  // Creativity
    END: 90,  // Endurance
    TW:  85,  // Teamwork
    SPD: 82,  // Speed (shipping things fast)
  },
};

// ---- PROJECTS -----------------------------------------------
export type ProjectStatus = "live" | "rebuilding" | "archived" | "wip";

export interface Project {
  id:          string;
  title:       string;
  tagline:     string;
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
  color: "green" | "pink" | "cyan" | "yellow";
}

export const PROJECTS: Project[] = [
  // Order: DocLens, Aura, AlgoVault, Waste Classifier, CLIP Search, Drowsiness, CollabRec
  {
    id:          "doclens",
    title:       "DocLens",
    tagline:     "Multi-Document RAG System",
    description: [
      "Enables researchers to query 70+ PDFs simultaneously, returning per-document answers with page-level citations and cross-document theme synthesis via a React frontend.",
      "RAG pipeline: Gemini embeddings in Qdrant with per-document filtered vector search and two-stage LLM generation via Groq/Llama 3.3 70B for individual and synthesized responses.",
      "Robust PDF ingestion with OCR fallback, word-level chunking, and rate-limit retry logic — 19 unit and integration tests ensuring production reliability.",
    ],
    tech:        ["Python", "FastAPI", "React", "Qdrant", "Google Gemini", "Groq"],
    status:      "live",
    featured:    true,
    year:        2024,
    links:       { live: "https://doc-lens.vercel.app", github: "https://github.com/GurpreetKukkar15/DocLens" },
    color:       "cyan",
  },
  {
    id:          "aura",
    title:       "Aura",
    tagline:     "Live Caption & Sound Awareness for Vision Pro — 2× Prize Winner",
    description: [
      "Won 2nd Place in the Software Engineering category at the Lovable Hackathon and a prize at LA Tech Week — visionOS accessibility app for the hard of hearing.",
      "Real-time AR captions and environmental sound alerts (sirens, doorbells, horns) across 7 languages with custom utterance segmentation, pause-gap detection, and multi-language hot-switching.",
      "Spatial AR interface with billboard-tracked 3D panels that follow the user's gaze using smooth lerp positioning in RealityKit, running entirely on-device.",
    ],
    tech:        ["Swift", "SwiftUI", "RealityKit", "AVFoundation"],
    status:      "live",
    featured:    true,
    year:        2024,
    links:       { demo: "https://www.youtube.com/clip/UgkxpRDpwatHZPRf5Oyjow0mAWBwYbVKn7rI" },
    color:       "pink",
  },
  {
    id:          "algovault",
    title:       "AlgoVault",
    tagline:     "LeetCode Tracker with Spaced Repetition",
    description: [
      "Full-stack app that helps users retain LeetCode solutions through SM-2 spaced repetition, scheduling reviews from 1 day to 6+ weeks based on self-rated recall.",
      "AI-powered pattern detection (Groq/Llama 3.1) suggests algorithmic approaches — Sliding Window, Two Pointers, etc. — from a problem title, with one-click flashcard creation.",
      "Paginated search/filter, difficulty analytics with breakdown charts, and JWT authentication with ownership-scoped CRUD.",
    ],
    tech:        ["React", "Node.js", "Express", "MongoDB", "JWT", "Groq"],
    status:      "live",
    featured:    true,
    year:        2024,
    links:       { live: "https://algo-vault-pi.vercel.app", github: "https://github.com/GurpreetKukkar15/AlgoVault" },
    color:       "green",
  },
  {
    id:          "waste-classify",
    title:       "Waste Classifier",
    tagline:     "Transfer Learning for 9-Class Waste Classification",
    description: [
      "Benchmarked 4 CNN architectures (ResNet50, ResNet101, EfficientNetB0, VGG16) as frozen feature extractors for 9-class waste classification on the RealWaste dataset.",
      "Best result: ResNet101 at 78.8% test accuracy and 0.976 macro AUC — with custom augmentation, BatchNorm, Dropout, L2 regularization, and LR scheduling over 100 epochs.",
    ],
    tech:        ["Python", "TensorFlow/Keras", "OpenCV", "scikit-learn"],
    status:      "archived",
    featured:    true,
    year:        2024,
    links:       {},
    color:       "yellow",
  },
  {
    id:          "clip-search",
    title:       "CLIP Image Search",
    tagline:     "Multi-Modal Semantic Search Engine",
    description: [
      "Natural language queries retrieve visually similar images from COCO 2017 via joint CLIP embeddings stored in ChromaDB.",
      "FastAPI backend with sub-second retrieval across 5,000 indexed images — includes evaluation harness and REST API with web frontend.",
    ],
    tech:        ["Python", "FastAPI", "OpenAI CLIP", "ChromaDB", "PyTorch"],
    status:      "rebuilding",
    featured:    true,
    year:        2024,
    links:       { github: "https://github.com/GurpreetKukkar15/Multi-modal-Search-Engine-Using-CLIP" },
    color:       "yellow",
  },
  {
    id:          "drowsiness",
    title:       "Drowsiness Detection",
    tagline:     "Real-Time Driver Alertness Monitoring",
    description: [
      "2D CNN trained on 7,000 eye images to classify open/closed state in real time using OpenCV and Viola-Jones face/eye detection.",
      "Detects drowsiness by tracking eye-state ratio over consecutive frames with a configurable alert threshold — designed for on-device vehicle dashboard integration.",
    ],
    tech:        ["Python", "TensorFlow/Keras", "OpenCV"],
    status:      "archived",
    featured:    true,
    year:        2023,
    links:       { github: "https://github.com/GurpreetKukkar/Real-time-Drowsiness-Detection" },
    color:       "pink",
  },
  {
    id:          "recsys",
    title:       "CollabRec",
    tagline:     "Book Recommendation via Collaborative Filtering",
    description: [
      "Matrix-factorization collaborative filtering on real-world book rating datasets, benchmarking user-based, item-based, and SVD approaches.",
      "Currently being rebuilt with a cleaner REST API and React frontend for interactive recommendations.",
    ],
    tech:        ["Python", "scikit-learn", "Pandas", "NumPy"],
    status:      "rebuilding",
    featured:    true,
    year:        2024,
    links:       {},
    color:       "pink",
  },
];

// ---- SKILLS -------------------------------------------------
export interface Skill {
  name:     string;
  xp:       number;   // 0–100
  category: string;
}

export const SKILLS: Skill[] = [
  // Languages
  { name: "Python",          xp: 95, category: "Languages" },
  { name: "JavaScript / TS", xp: 90, category: "Languages" },
  { name: "Swift",           xp: 75, category: "Languages" },
  { name: "C",               xp: 70, category: "Languages" },
  { name: "SQL",             xp: 75, category: "Languages" },
  // Frameworks
  { name: "React",           xp: 90, category: "Frameworks" },
  { name: "Node.js/Express", xp: 85, category: "Frameworks" },
  { name: "FastAPI",         xp: 85, category: "Frameworks" },
  { name: "SwiftUI",         xp: 75, category: "Frameworks" },
  { name: "TensorFlow/Keras",xp: 75, category: "Frameworks" },
  // Databases & Tools
  { name: "MongoDB",         xp: 82, category: "Databases & Tools" },
  { name: "Qdrant",          xp: 78, category: "Databases & Tools" },
  { name: "Git",             xp: 92, category: "Databases & Tools" },
  { name: "Docker",          xp: 72, category: "Databases & Tools" },
  { name: "Vercel/Render",   xp: 85, category: "Databases & Tools" },
  // AI / ML
  { name: "RAG Pipelines",   xp: 88, category: "AI / ML" },
  { name: "OpenAI CLIP",     xp: 80, category: "AI / ML" },
  { name: "LLM APIs",        xp: 88, category: "AI / ML" },
  { name: "OpenCV",          xp: 75, category: "AI / ML" },
  { name: "RealityKit / XR", xp: 72, category: "AI / ML" },
];

// ---- NAV ----------------------------------------------------
export const NAV_LINKS = [
  { label: "ABOUT",      href: "#about"       },
  { label: "EXTERN",     href: "#externship"  },
  { label: "QUESTS",     href: "#projects"    },
  { label: "SKILLS",     href: "#skills"      },
  { label: "CONTACT",    href: "#contact"     },
];
