export const INTRO =
  "I’m a machine learning engineer at uClockit HR. I design retrieval and agent systems, wrap them in dependable APIs, and test whether they actually work before I describe them.";

export const CAPABILITIES = [
  {
    title: "Generative AI & Agents",
    items: ["LangChain", "LangGraph", "RAG", "Agentic AI", "Prompt engineering", "Azure OpenAI", "MCP"],
  },
  {
    title: "Machine Learning",
    items: ["scikit-learn", "XGBoost", "Feature engineering", "Model evaluation", "Hyperparameter tuning"],
  },
  {
    title: "Deep Learning & Vision",
    items: ["TensorFlow", "Keras", "PyTorch", "CNNs", "OpenCV", "Grad-CAM"],
  },
  {
    title: "Optimization",
    items: ["Google OR-Tools", "CP-SAT", "Constraint programming", "Scheduling"],
  },
  {
    title: "Backend & Data",
    items: ["Python", "SQL", "FastAPI", "Redis", "FAISS", "MySQL", "Vector databases"],
  },
  {
    title: "Tooling",
    items: ["Git", "GitHub", "Jupyter", "Streamlit", "Gradio"],
  },
] as const;

export const EXPERIENCE = {
  company: "uClockit HR",
  title: "Machine Learning Engineer",
  period: "Nov 2025 – Present",
  points: [
    "Architected and deployed an autonomous AI assistant for enterprise website Q&A and on-demand content generation, using LangChain, LangGraph, Gemini 2.5 Flash and vector-based RAG.",
    "Led AI planning and research for a face-verification module (FaceNet-based recognition, blink-based liveness, anti-spoofing, offline clocking) and produced the technical blueprint the engineering team adopted.",
    "Designed FastAPI services with session management and Redis caching for concurrent AI-driven users.",
    "Ongoing R&D: retrieval-quality benchmarking, embedding experiments, prompt optimization and knowledge-base maintenance for production RAG.",
  ],
} as const;

export const EDUCATION = [
  { school: "Marwadi University", award: "M.Sc. Data Science", year: "2026", note: "CGPA 8.87 / 10" },
  { school: "E & ICT Academy, IIT Kanpur (Simplilearn)", award: "Professional Certificate, Generative AI & Machine Learning", year: "2025", note: "" },
  { school: "Marwadi University", award: "B.Sc. Information Technology", year: "2024", note: "CGPA 7.49 / 10" },
] as const;

export const CERTIFICATIONS = [
  "Introducing Generative AI with AWS — Udacity (Aug 2025)",
  "AI Fundamentals — IBM (Jun 2025)",
] as const;

export const PRINCIPLES = [
  {
    title: "Measure before claiming",
    body: "Every number on this site links to something a reviewer can inspect, and anything I can’t verify publicly is labelled as such.",
  },
  {
    title: "Separate what the model knows from what the system fetches",
    body: "Retrieval, tools and generation fail in different ways, so I keep them as distinct, testable stages.",
  },
  {
    title: "Ship the boring parts",
    body: "Caching, sessions, validation and error handling are what turn a notebook into something people can use.",
  },
] as const;
