import {
  Activity,
  Atom,
  BadgeCheck,
  BarChart3,
  BrainCircuit,
  CalendarClock,
  Crown,
  FileScan,
  Flame,
  FlaskConical,
  Gauge,
  GraduationCap,
  Languages,
  LineChart,
  Network,
  Orbit,
  ShieldCheck,
  Sparkles,
  Swords,
  Trophy,
  Users,
  WandSparkles,
  Zap
} from "lucide-react";

export const exams = ["JEE", "NEET", "SAT", "AP", "Olympiads", "BITSAT", "CUET"];

export const navItems = [
  "AI Lab",
  "Dashboard",
  "Revision",
  "Mocks",
  "Community",
  "Admin"
];

export const subjects = [
  { name: "Mathematics", mastery: 84, color: "#5ef2ff" },
  { name: "Physics", mastery: 72, color: "#ffd166" },
  { name: "Chemistry", mastery: 68, color: "#ff5f8f" },
  { name: "Biology", mastery: 79, color: "#b8ff6a" },
  { name: "English", mastery: 91, color: "#9ad7ff" },
  { name: "Reasoning", mastery: 76, color: "#f6a6ff" }
];

export const performance = [
  { day: "Mon", accuracy: 72, speed: 61, xp: 380 },
  { day: "Tue", accuracy: 78, speed: 68, xp: 520 },
  { day: "Wed", accuracy: 81, speed: 73, xp: 640 },
  { day: "Thu", accuracy: 79, speed: 76, xp: 690 },
  { day: "Fri", accuracy: 86, speed: 82, xp: 850 },
  { day: "Sat", accuracy: 89, speed: 86, xp: 920 },
  { day: "Sun", accuracy: 93, speed: 90, xp: 1100 }
];

export const conceptHeatmap = [
  ["Kinematics", 88],
  ["Thermodynamics", 71],
  ["Organic GOC", 59],
  ["Matrices", 94],
  ["Genetics", 77],
  ["Electrostatics", 63],
  ["Probability", 83],
  ["Vocabulary", 90],
  ["Logical Sets", 69],
  ["Coordination", 56]
];

export const aiPipeline = [
  { name: "Gemini", role: "visual OCR + broad reasoning", score: 92 },
  { name: "Claude", role: "pedagogical critique", score: 95 },
  { name: "OpenAI", role: "question synthesis + tutor dialogue", score: 97 },
  { name: "Grok", role: "counterexamples + pattern stress test", score: 86 },
  { name: "Wolfram", role: "symbolic validation + numeric checks", score: 98 }
];

export const generationFormats = [
  "MCQ",
  "Numerical",
  "Assertion-Reason",
  "Match",
  "Subjective"
];

export const capabilities = [
  {
    icon: WandSparkles,
    title: "Similar Question Engine",
    text: "Create 5-20 exam-grade variants from a question, formula, image, PDF, note, topic, or chapter with difficulty-aware twists."
  },
  {
    icon: BrainCircuit,
    title: "Adaptive Mastery Graph",
    text: "Predict weak concepts, confidence drops, forgetting curves, and the next best lesson using speed and accuracy signals."
  },
  {
    icon: FileScan,
    title: "OCR to Practice",
    text: "Extract concepts from handwritten notes, screenshots, and textbooks, then turn them into quizzes and revision packs."
  },
  {
    icon: Trophy,
    title: "Exam Simulation",
    text: "Full mocks, sectional drills, negative marking, percentile estimation, rank prediction, and post-test AI review."
  },
  {
    icon: Users,
    title: "Social Learning",
    text: "Study rooms, friend challenges, debate-quality doubt threads, and AI-assisted peer explanations."
  },
  {
    icon: ShieldCheck,
    title: "Secure AI Gateway",
    text: "Rate limits, abuse controls, encrypted requests, validation layers, plagiarism filters, and provider failover."
  }
];

export const dashboardStats = [
  { label: "Daily streak", value: "46", suffix: "days", icon: Flame },
  { label: "Quest XP", value: "128k", suffix: "top 2%", icon: Zap },
  { label: "Predicted rank", value: "1,284", suffix: "JEE Main", icon: Crown },
  { label: "Mock delta", value: "+18", suffix: "marks/week", icon: LineChart }
];

export const revisionModes = [
  { title: "Spaced Recall", detail: "AI schedules flashcards when memory strength starts decaying.", icon: CalendarClock },
  { title: "Formula Sprint", detail: "Fast formula decks with derived traps and linked examples.", icon: Atom },
  { title: "Last-Minute Mode", detail: "High-yield summaries, common mistakes, and 30-minute testlets.", icon: Gauge },
  { title: "Mentor Rewards", detail: "Unlock XP, badges, and streak shields for disciplined revision.", icon: BadgeCheck }
];

export const mocks = [
  { type: "Adaptive Test", name: "Physics weak-concept rescue", time: "32 min", score: "AI calibrated" },
  { type: "Full Mock", name: "JEE Main paper simulator", time: "180 min", score: "Rank forecast" },
  { type: "Sectional", name: "Organic Chemistry GOC", time: "45 min", score: "Negative marking" },
  { type: "Sprint", name: "SAT reading precision", time: "25 min", score: "Percentile model" }
];

export const adminMetrics = [
  { label: "AI requests", value: "2.4M", icon: Activity },
  { label: "Validation pass", value: "97.8%", icon: FlaskConical },
  { label: "Active learners", value: "418k", icon: GraduationCap },
  { label: "Latency p95", value: "620ms", icon: Network }
];

export const architecture = [
  "Next.js app router + React server components",
  "Express API gateway with JWT, Clerk/Firebase auth, and RBAC",
  "Python LangChain microservices for RAG, OCR, ranking, and tutoring",
  "PostgreSQL for learning records, Redis for sessions and cache",
  "Vector database for embeddings, dedupe, chapter retrieval, and plagiarism checks",
  "Stripe + Razorpay subscriptions, coupon engine, billing webhooks",
  "Provider router for Gemini, Claude, OpenAI, Grok, and Wolfram Alpha",
  "CDN, queue workers, rate limits, encrypted secrets, and health monitoring"
];

export const mentorMessages = [
  "Your electrostatics accuracy is rising, but speed dips on multi-step capacitor problems.",
  "Revise GOC inductive effects today. Your forgetting curve predicts a 14% drop in 36 hours.",
  "Try hard-level matrices now. Confidence is high enough to unlock advanced variants."
];

export const iconRail = [Sparkles, Orbit, BarChart3, Languages, Swords];
