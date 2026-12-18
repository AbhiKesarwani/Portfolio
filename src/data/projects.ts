export type ProjectLinks = {
  github?: string;
  liveDemo?: string;
  demo?: string;
};

export type DiagramNode = {
  label: string;
  group?: string[];
};

export type Project = {
  slug: string;
  title: string;
  summary: string;
  description: string;
  technologies: string[];
  cardTech: string[];
  highlights: string[];
  image?: string;
  diagram?: DiagramNode[];
  featured?: boolean;
  links: ProjectLinks;
};

export const projects: Project[] = [
  {
    slug: "securedocai",
    title: "SecureDocAI",
    summary:
      "Fully offline RAG over 35K+ chunks from 25+ documents, combining hybrid BM25 and vector retrieval, cross-encoder reranking, OCR and local models with an evidence-based confidence score.",
    description:
      "Privacy-preserving offline document intelligence system combining OCR, hybrid BM25 + vector retrieval, cross-encoder reranking, local LLMs, and evidence-based confidence scoring.",
    technologies: ["OCR", "Hybrid Retrieval", "BM25", "Vector Search", "Reranking", "Offline AI"],
    cardTech: ["Hybrid RAG", "FAISS + BM25", "Offline LLMs"],
    highlights: [
      "35K+ indexed chunks from 25+ documents",
      "125 manually verified benchmark questions with 15+ evaluation metrics",
      "7 ablation configurations benchmarking hybrid retrieval",
    ],
    featured: true,
    diagram: [
      { label: "Documents + OCR" },
      { label: "Hybrid retrieval (BM25 + FAISS)" },
      { label: "Cross-encoder rerank" },
      { label: "Local SLM" },
      { label: "Confidence score (EBCS)" },
    ],
    links: {
      github: "https://github.com/ajiteshchanna/SecureDocSLMAI",
    },
  },
  {
    slug: "interview-coach",
    title: "AI Interview Coach",
    summary:
      "Real-time voice interviewer that asks context-aware follow-up questions from a job description and optional resume, using WebRTC, Deepgram, Groq and Cartesia.",
    description:
      "Real-time speech-to-speech AI interview platform that conducts contextual technical interviews using WebRTC, Deepgram STT, Groq LLM, and Cartesia TTS, with dynamic follow-up questions and an animated interviewer.",
    technologies: ["React", "WebRTC", "Python", "FastAPI", "Deepgram", "Groq", "Cartesia", "Pipecat"],
    cardTech: ["React", "FastAPI", "WebRTC"],
    highlights: [
      "Context-aware technical interviews with dynamic follow-up questions",
      "JD-aware generation with optional resume upload",
      "Low-latency conversational pipeline via WebSockets and AsyncIO",
    ],
    image: "/photo/projects/interview-coach.webp",
    links: {
      demo: "https://lnkd.in/p/dtSfvYjg",
      github: "https://github.com/AbhiKesarwani/AI_Interview_Coach",
    },
  },
  {
    slug: "code-reviewer",
    title: "AI-Powered Code Review",
    summary:
      "GitHub App that reviews pull requests with parallel LangGraph agents for security, quality and architecture, and posts inline findings.",
    description:
      "AI-powered GitHub code review platform that analyzes pull requests using parallel AI agents for security, code quality, maintainability, and architectural issues, then delivers actionable findings with compliance-aware insights.",
    technologies: ["Python", "AI", "LangGraph", "GitHub App", "AWS", "Docker", "Kubernetes", "PostgreSQL"],
    cardTech: ["LangGraph", "GitHub App", "AWS + Kubernetes"],
    highlights: [
      "Webhook-triggered PR analysis across security, style, architecture, and quality",
      "Inline review comments, OWASP-focused checks, and secret/SQL injection detection",
      "LangGraph orchestration with AWS Kubernetes-backed observability",
    ],
    featured: true,
    diagram: [
      { label: "Pull request webhook" },
      { label: "LangGraph agents", group: ["Security", "Quality", "Architecture"] },
      { label: "Inline review comments" },
    ],
    links: {
      github: "https://github.com/AbhiKesarwani/AI_Reviewer",
    },
  },
  {
    slug: "thyrolens",
    title: "ThyroLens AI",
    summary:
      "Research prototype for thyroid image classification with Grad-CAM explanations, image-quality checks and calibrated probabilities.",
    description:
      "Research-oriented thyroid image classification and explainability prototype combining FibonacciNet, Grad-CAM, image-quality checks, and calibrated model outputs for AI decision support.",
    technologies: ["Python", "Deep Learning", "FibonacciNet", "Grad-CAM", "FastAPI", "Streamlit"],
    cardTech: ["Deep Learning", "Grad-CAM", "Streamlit"],
    highlights: [
      "Binary thyroid image classification with Grad-CAM visualizations",
      "Image-quality and input-similarity checks with probability calibration",
      "Engineering-level reliability signals and downloadable decision-support reports",
    ],
    diagram: [
      { label: "Thyroid image" },
      { label: "Quality check" },
      { label: "FibonacciNet classifier" },
      { label: "Grad-CAM + calibrated probability" },
      { label: "Decision-support report" },
    ],
    links: {
      demo: "https://lnkd.in/p/dW44Bghg",
      github: "https://github.com/ajiteshchanna/ThyroLensAI",
    },
  },
  {
    slug: "campus",
    title: "Campus Event & Club Resource Management System",
    summary:
      "Flask and MySQL platform for campus clubs, events, attendance, certificates and resources, with role-based access for students, coordinators and admins.",
    description:
      "Production-ready Flask + MySQL platform for managing campus clubs, events, attendance, certificates, resources, and communication with role-based access and AI-assisted Campus Connect.",
    technologies: ["Python", "Flask", "MySQL", "JavaScript", "AI"],
    cardTech: ["Flask", "MySQL", "Role-based access"],
    highlights: [
      "Role-based workflows for Students, Club Coordinators, and Admins",
      "Event, club, venue, and resource management with OTP attendance and certificates",
      "Campus Connect, recommendations, notifications, analytics, calendar, and global search",
    ],
    diagram: [
      { label: "Student / Coordinator / Admin roles" },
      { label: "Events, clubs, venues, resources" },
      { label: "OTP attendance + certificates" },
      { label: "Analytics and notifications" },
    ],
    links: {
      demo: "https://lnkd.in/p/dVVyqwsE",
      github: "https://github.com/AbhiKesarwani/CampusEventsClubResourceManagementSystem",
    },
  },
  {
    slug: "timetable",
    title: "AI-Powered Academic Timetable Generator",
    summary:
      "Genetic Algorithm timetable generator that builds conflict-free schedules around faculty availability, credits, holidays and cross-semester constraints.",
    description:
      "Intelligent academic timetable generator that uses a Genetic Algorithm to create conflict-free schedules while considering faculty availability, subject credits, working hours, holidays, and cross-semester faculty constraints.",
    technologies: ["Python", "Flask", "MySQL", "Genetic Algorithm", "JavaScript"],
    cardTech: ["Genetic Algorithm", "Flask", "MySQL"],
    highlights: [
      "Genetic Algorithm scheduling",
      "Faculty conflict prevention",
      "Holiday-aware scheduling",
      "Cross-semester conflict detection",
      "Public student & faculty timetables",
      "Intelligent handling of impossible schedules",
    ],
    image: "/photo/projects/timetable.webp",
    links: {
      liveDemo: "https://timetable-generator-genetic-algorit.vercel.app/",
      demo: "https://lnkd.in/p/dEKfjW37",
      github: "https://github.com/AbhiKesarwani/Timetable_Generator_Genetic_Algorithm",
    },
  },
  {
    slug: "waste-detection",
    title: "Computer Vision Waste Detection",
    summary:
      "YOLOv5 waste detection with a Flask upload and live-detection interface, containerized with Docker for AWS EC2 deployment.",
    description:
      "End-to-end waste detection system using YOLOv5 for identifying waste objects in images, with a Flask-based prediction interface and Docker-ready cloud deployment.",
    technologies: ["Python", "YOLOv5", "PyTorch", "Flask", "Docker", "AWS"],
    cardTech: ["YOLOv5", "Flask", "Docker + AWS"],
    highlights: [
      "YOLOv5-based image detection and prediction workflow",
      "Flask interface with image upload and live detection routes",
      "Containerized deployment workflow using Docker, Amazon EC2, and ECR",
    ],
    diagram: [
      { label: "Image upload" },
      { label: "YOLOv5 detection" },
      { label: "Flask interface" },
      { label: "Docker on EC2/ECR" },
    ],
    links: {
      github: "https://github.com/AbhiKesarwani/Waste_Detection_System",
    },
  },
];
