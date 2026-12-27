export type ProjectLinks = {
  liveDemo?: string;
  demo?: string;
  github?: string;
};

export type TechGroup = {
  label: string;
  items: string[];
};

export type ProjectDetails = {
  overview: string;
  problem: string;
  solution: string;
  workflow: string[];
  features: string[];
  stack: TechGroup[];
  results: string[];
  resultsNote?: string;
  attribution?: {
    text: string;
    links: { label: string; href: string }[];
  };
  gallery?: { src: string; alt: string; caption: string }[];
};

export type Project = {
  title: string;
  description: string;
  technologies: string[];
  highlights: string[];
  visualPath: string;
  links: ProjectLinks;
  details: ProjectDetails;
  featured?: boolean;
  /** Shown instead of a GitHub button when the source is not public. */
  sourceNote?: string;
};

export const projects: Project[] = [
  {
    title: "ReturnGuard — AI-Powered Refund Management",
    description:
      "A governed multi-agent AI system for reviewing e-commerce return and refund requests. It evaluates customer evidence, return policies and risk signals, routes uncertain cases to human reviewers, and provides traceable decisions through a dedicated review dashboard.",
    technologies: ["Next.js", "FastAPI", "LangGraph", "PostgreSQL", "Qdrant", "Open Policy Agent"],
    highlights: [
      "Multi-agent return review grounded in the return policy with RAG",
      "Human-in-the-loop decisions with configurable automation levels and a kill switch",
      "Audit logging and traceable decisions",
    ],
    visualPath: "/photo/projects/returnguard-banner.webp",
    links: {},
    sourceNote: "Source code currently private",
    details: {
      overview:
        "A governed AI system for e-commerce returns and refunds that combines AI-assisted assessment with human oversight. Agents review each request and propose an outcome, while administrators set how much the system may do on its own.",
      problem:
        "Reviewing a return means checking the order, the return policy, the photo and the customer's history. Doing it all by hand is slow, and letting a model act unchecked risks refunds being issued wrongly.",
      solution:
        "A LangGraph pipeline of specialised agents assesses each request and retrieves the current return policy from a vector store. A policy gate built on Open Policy Agent decides what may happen automatically, and every action is written to an audit log.",
      workflow: [
        "A customer submits a return with a reason and a photo",
        "Agents check data quality, policy eligibility, the photo and behaviour signals, retrieving policy text with RAG",
        "A decision agent proposes approve, deny or escalate, and a critic step can force human review",
        "The governance gate applies the automation level and kill switch; a denial always needs a human to confirm",
        "Reviewers act from a dashboard showing the evidence, each agent's reasoning and a live trace",
      ],
      features: [
        "Policy-grounded assessment using RAG over a versioned return policy",
        "Multi-agent review workflow with a critic step",
        "Customer, reviewer and administrator workflows",
        "Human-in-the-loop decisions; the AI never denies a return on its own",
        "Return tracking and a reviewer dashboard",
        "Configurable governance with four automation levels",
        "Kill switch that sends every case to a human",
        "Audit logging and decision traceability",
      ],
      stack: [
        { label: "Frontend", items: ["Next.js", "React", "TypeScript", "Auth.js"] },
        { label: "Backend", items: ["FastAPI", "SQLAlchemy", "LangGraph", "arq worker"] },
        { label: "Data and infrastructure", items: ["PostgreSQL", "Redis", "Qdrant", "MinIO", "Docker Compose"] },
        { label: "Governance and observability", items: ["Keycloak", "Open Policy Agent", "Langfuse", "Bifrost LLM gateway", "HashiCorp Vault"] },
        { label: "AI models", items: ["Groq and OpenRouter free models", "Local embeddings", "scikit-learn risk model"] },
      ],
      resultsNote: "Status: local prototype, operational with limitations. The source code is currently private.",
      results: [
        "A complete multi-agent run was verified in shadow mode, where the case was escalated to a human",
        "Automated approval has not been verified end to end",
        "Refunds are simulated state changes; no real money moves",
        "Continued AI processing depends on available model quotas",
        "Runs locally with Docker Compose; it is not deployed or production-ready",
        "Developed with the assistance of an external tutorial, with later changes made afterwards",
      ],
      gallery: [
        {
          src: "/photo/projects/returnguard-case-detail.webp",
          alt: "ReturnGuard reviewer case view showing the case summary, return photo, retrieved policy sections and agent reasoning",
          caption: "Reviewer case view: evidence, retrieved policy and agent reasoning",
        },
        {
          src: "/photo/projects/returnguard-governance.webp",
          alt: "ReturnGuard administrator governance page with the automation level, kill switch and thresholds",
          caption: "Administrator governance: automation level, kill switch and thresholds",
        },
      ],
    },
  },
  {
    title: "SecureDocAI",
    description:
      "Ask questions about private documents without sending them online. This offline Retrieval-Augmented Generation system reads text and scanned files, combines FAISS and BM25 search with reranking, and uses local language models to return cited, confidence-scored answers.",
    technologies: ["FAISS", "BM25", "Cross-Encoder", "OCR", "Local SLMs"],
    highlights: [
      "Research evaluation: 35K+ indexed chunks from 25+ documents",
      "125 manually verified questions and 15+ evaluation metrics",
      "Seven ablation configurations for hybrid retrieval",
    ],
    visualPath: "/photo/projects/securedocai-banner.webp",
    links: { github: "https://github.com/ajiteshchanna/SecureDocSLMAI" },
    featured: true,
    details: {
      overview:
        "A fully offline Retrieval-Augmented Generation (RAG) framework for asking natural-language questions about private documents. It suits material that should not leave the machine, such as internal policies, reports and research papers.",
      problem:
        "Cloud assistants require uploading documents to a third party, while a small local model on its own cannot know what those documents say and may answer without evidence.",
      solution:
        "Documents are split into overlapping chunks and indexed locally. Each question is matched both by meaning and by keyword, the combined candidates are reranked, and only the strongest passages are given to a local language model.",
      workflow: [
        "Load PDF, DOCX, text and image files, using Tesseract OCR for scanned pages",
        "Embed chunks with Sentence Transformers and store them in a FAISS index",
        "Retrieve with FAISS and BM25, merge the results and rerank with a Cross-Encoder",
        "Generate answers with Phi-3 and Mistral 7B through Ollama",
        "Score the evidence and return the answer with its source and page",
      ],
      features: [
        "Runs offline once the models have been downloaded",
        "Hybrid dense and lexical retrieval with Cross-Encoder reranking",
        "Side-by-side answers from two local models",
        "Evidence-Based Confidence Score (EBCS) from retrieval relevance, context coverage and source consistency",
        "Source and page citations, with each question and answer saved as JSON",
        "Optional LoRA fine-tuning script",
      ],
      stack: [
        { label: "Retrieval", items: ["FAISS", "BM25", "Sentence Transformers", "Cross-Encoder"] },
        { label: "Models", items: ["Ollama", "Phi-3", "Mistral 7B", "LoRA (PEFT)"] },
        { label: "Documents", items: ["Tesseract OCR", "PyMuPDF", "LangChain"] },
        { label: "Language", items: ["Python"] },
      ],
      resultsNote:
        "These figures come from a research evaluation conducted separately from the public repository, which contains the retrieval and answering system but not the benchmark set, evaluation scripts or result files.",
      results: [
        "Question answering over 35K+ indexed chunks from 25+ documents",
        "Seven ablation configurations benchmarked on 125 manually verified questions",
        "15+ metrics covering retrieval, answer quality, latency and faithfulness",
        "Proposed the Evidence-Based Confidence Score to make offline answers more transparent; the scoring formula is implemented in the repository",
      ],
    },
  },
  {
    title: "AI Interview Coach",
    description:
      "A browser-based voice interview practice platform. An AI interviewer asks follow-up questions based on the job description and your answers, in a friendly, standard or strict style. Built with Pipecat, WebRTC, FastAPI, Deepgram and Groq.",
    technologies: ["Pipecat", "FastAPI", "WebRTC", "Deepgram", "Groq"],
    highlights: [
      "Real-time speech-to-speech interviews in the browser",
      "Follow-up questions based on the job description and your answers",
      "Friendly, standard or strict interviewer styles",
    ],
    visualPath: "/photo/projects/interview-coach-banner.webp",
    links: {
      demo: "https://lnkd.in/p/dtSfvYjg",
      github: "https://github.com/AbhiKesarwani/AI_Interview_Coach",
    },
    details: {
      overview:
        "A speech-to-speech interview practice platform. Candidates talk to an AI interviewer as they would on a call, without typing, to rehearse technical interviews for a specific role.",
      problem:
        "Static question lists cannot react to what a candidate says, and typed chatbots do not practise the pressure of answering out loud.",
      solution:
        "The browser streams microphone audio over WebRTC to an asynchronous Python backend. A Pipecat pipeline transcribes speech, generates the interviewer's next turn and turns it back into audio while keeping the conversation in context.",
      workflow: [
        "Enter a job description and choose an interviewer style",
        "Stream speech to Deepgram for transcription, with voice activity and turn detection",
        "Generate the next question with a Llama 3.3 70B model hosted on Groq",
        "Synthesize the reply with Cartesia and play it in the browser",
      ],
      features: [
        "Multi-turn conversation with context-aware follow-ups",
        "Questions personalised to the job description",
        "Friendly, standard or strict interviewer styles",
        "Animated interviewer avatar",
        "Asynchronous audio pipeline for low-latency replies",
      ],
      stack: [
        { label: "Frontend", items: ["JavaScript", "Vite", "WebRTC", "Pipecat client SDK"] },
        { label: "Backend", items: ["Python", "FastAPI", "Pipecat", "AsyncIO"] },
        { label: "AI services", items: ["Deepgram STT", "Groq LLM", "Cartesia TTS"] },
      ],
      results: [
        "Implements a voice interview loop from browser microphone to spoken AI reply",
        "Passes the job description to the model so questions target the role",
      ],
    },
  },
  {
    title: "AI-Powered Code Review",
    description:
      "A GitHub App that automatically reviews pull requests. Four parallel LangGraph agents check code quality, security, style and architecture, then post inline comments with severity levels. Patterns learned from merged pull requests inform later style reviews.",
    technologies: ["LangGraph", "FastAPI", "PostgreSQL", "Docker", "Kubernetes"],
    highlights: [
      "Four review agents run in parallel on each pull request",
      "Inline comments with severity levels on GitHub",
      "Learns recurring patterns from merged pull requests",
    ],
    visualPath: "/photo/projects/code-reviewer-banner.webp",
    links: { github: "https://github.com/AbhiKesarwani/AI_Reviewer" },
    featured: true,
    details: {
      overview:
        "An automated reviewer that teams install on a repository as a GitHub App. It gives authors a first round of feedback as soon as a pull request is opened or updated.",
      problem:
        "Reviewers spend time on repeatable issues, and security or design problems can slip through when changes are reviewed in a hurry.",
      solution:
        "Five FastAPI services separate intake, analysis, commenting and learning. Webhooks are verified, queued through Celery and Redis, and analysed by a LangGraph graph whose agents run in parallel before their findings are merged.",
      workflow: [
        "A gateway verifies the GitHub webhook signature",
        "A worker queues the pull request and records it in PostgreSQL",
        "The orchestrator fetches the diff and runs the four agents",
        "The reviewer posts a summary and inline comments",
        "On merge, the learner stores warnings and errors as team patterns",
      ],
      features: [
        "Parallel static analysis, security, style and architecture agents",
        "Security prompts covering OWASP Top 10 risks, hardcoded secrets and SQL injection",
        "Duplicate findings removed before posting",
        "Inline review comments with severity levels on GitHub",
        "Stored patterns fed back into later style reviews",
        "Langfuse tracing with Prometheus and Grafana monitoring",
        "Scheduled RAGAS evaluation script with a faithfulness threshold",
      ],
      stack: [
        { label: "AI", items: ["LangGraph", "OpenAI-compatible API", "Langfuse", "RAGAS"] },
        { label: "Backend", items: ["Python", "FastAPI", "Celery", "Redis", "PostgreSQL"] },
        { label: "Infrastructure", items: ["Docker", "Kubernetes", "Terraform", "AWS", "GitHub Actions"] },
      ],
      results: [
        "Implements the flow from pull request webhook to posted review",
        "Kubernetes manifests, Terraform definitions and CI/CD workflows for AWS deployment",
      ],
    },
  },
  {
    title: "ThyroLens AI",
    description:
      "An educational tool for exploring thyroid image classification. It adds Grad-CAM heatmaps, calibrated probabilities, image-quality and unfamiliar-input checks and downloadable reports around an externally published FibonacciNet model. It is not a clinical diagnostic tool.",
    technologies: ["TensorFlow", "FibonacciNet", "Grad-CAM", "FastAPI", "Streamlit"],
    highlights: [
      "Grad-CAM heatmaps over the input image",
      "Image-quality and unfamiliar-input checks",
      "Downloadable decision-support report",
    ],
    visualPath: "/photo/projects/thyrolens-banner.webp",
    links: {
      demo: "https://lnkd.in/p/dW44Bghg",
      github: "https://github.com/ajiteshchanna/ThyroLensAI",
    },
    details: {
      overview:
        "A research and educational decision-support application for binary thyroid image classification, built to explore how an image model can communicate its limits alongside its answer. The classifier is an externally published model; the project's work shown here is the application around it, including explainability, calibration and reliability checks.",
      problem:
        "A bare classification score looks certain even when the image is poor, unlike the reference data or wrongly calibrated.",
      solution:
        "Uploaded images are validated and passed to the pretrained FibonacciNet model, downloaded from Hugging Face. The application then adds calibration, feature-space similarity and quality signals into a separate technical reliability score, with a Grad-CAM overlay for visual explanation.",
      workflow: [
        "Validate and preprocess a JPEG or PNG image",
        "Predict with the FibonacciNet model",
        "Apply Platt calibration and a Mahalanobis-distance similarity check",
        "Assess resolution, brightness, contrast and sharpness",
        "Show the result and heatmap, or export a DOCX report",
      ],
      features: [
        "Benign or malignant classification with the raw model score",
        "Calibrated probability reported separately",
        "Grad-CAM visualisation",
        "Out-of-distribution screening for unfamiliar inputs",
        "Technical reliability score with a human-review recommendation",
        "FastAPI web app and optional Streamlit interface",
      ],
      stack: [
        { label: "Integrated model", items: ["FibonacciNet (pretrained)", "TensorFlow", "Keras"] },
        { label: "Explainability and reliability", items: ["Grad-CAM", "Platt calibration", "Mahalanobis similarity check"] },
        { label: "Application", items: ["Python", "FastAPI", "Streamlit", "OpenCV"] },
        { label: "Reporting", items: ["python-docx", "Matplotlib"] },
      ],
      results: [
        "Calibration on 623 samples: Brier score 0.076 and expected calibration error 0.036",
        "Independence of that sample from model training cannot be verified",
        "No external or clinical validation has been carried out",
        "Educational prototype only: not for diagnosis or clinical decisions",
      ],
      attribution: {
        text: "The classification model is published by Diveshj on Hugging Face under the Apache 2.0 licence. The repository's model card cites a Kaggle thyroid ultrasound dataset by diveshzz as the training data.",
        links: [
          { label: "Model source", href: "https://huggingface.co/Diveshj/thyroid_models" },
          {
            label: "Dataset",
            href: "https://www.kaggle.com/datasets/diveshzz/thyroid-cancer-classification-ultrasound-dataset",
          },
        ],
      },
    },
  },
  {
    title: "Computer Vision Waste Detection",
    description:
      "An object detection project for waste images, covering data validation, YOLOv5 training and predictions from uploaded images or a server camera through Flask. Docker and GitHub Actions support AWS deployment. Trained waste-specific weights are not published.",
    technologies: ["YOLOv5", "PyTorch", "Flask", "Docker", "AWS"],
    highlights: [
      "Data ingestion, validation and YOLOv5 training pipeline",
      "Image upload and server-camera inference routes",
      "Docker and GitHub Actions setup for EC2 and ECR",
    ],
    visualPath: "/photo/projects/waste-detection-banner.webp",
    links: { github: "https://github.com/AbhiKesarwani/Waste_Detection_System" },
    details: {
      overview:
        "A computer vision project that connects YOLOv5 training and inference to a web interface, as a basis for waste monitoring and sorting applications.",
      problem:
        "A detector is of little use until data preparation, training, inference and deployment are joined into a repeatable workflow.",
      solution:
        "A Python pipeline downloads the dataset and validates that the required files are present before training YOLOv5s. A Flask server runs inference on submitted images with the best weights available locally and returns the annotated result.",
      workflow: [
        "Download the dataset and confirm the required files are present",
        "Train a YOLOv5s model and keep the best weights",
        "Run inference on an uploaded image or a camera attached to the server",
        "Return the image with bounding boxes",
      ],
      features: [
        "Modular ingestion, validation and training components",
        "Browser-based image prediction",
        "Server-side camera inference route",
        "Route to start training from the application",
        "Containerised build with a deployment workflow",
      ],
      stack: [
        { label: "Computer vision", items: ["YOLOv5", "PyTorch", "OpenCV"] },
        { label: "Application", items: ["Python", "Flask"] },
        { label: "Deployment", items: ["Docker", "Amazon EC2", "Amazon ECR", "GitHub Actions"] },
      ],
      results: [
        "Implements the training, validation and inference pipeline described above",
        "No trained waste-detection weights are published: without locally trained weights, the app falls back to the generic YOLOv5s model, which is not trained on waste classes",
        "Waste-specific detection performance has not been independently verified",
      ],
    },
  },
  {
    title: "AI-Powered Academic Timetable Generator",
    description:
      "A Flask web application that builds academic timetables using a genetic algorithm. It handles credits, breaks, holidays and faculty clashes across semesters, reports lectures it cannot place, and publishes timetable views for students and faculty.",
    technologies: ["Python", "Genetic Algorithm", "Flask", "MySQL", "JavaScript"],
    highlights: [
      "Faculty conflicts blocked across semesters",
      "Holiday and break-aware scheduling",
      "Public student and faculty timetable views",
    ],
    visualPath: "/photo/projects/timetable-generator-banner.webp",
    links: {
      liveDemo: "https://timetable-generator-genetic-algorit.vercel.app/",
      demo: "https://lnkd.in/p/dEKfjW37",
      github: "https://github.com/AbhiKesarwani/Timetable_Generator_Genetic_Algorithm",
    },
    details: {
      overview:
        "A timetable management application for schools, colleges and universities. Administrators enter faculty, subjects and timings, then generate, edit and publish class schedules.",
      problem:
        "Manual scheduling must balance credits, available hours and teachers shared between classes, and one change can create clashes elsewhere.",
      solution:
        "Each candidate timetable is encoded as an ordering of lectures. A genetic algorithm evolves a population of orderings, while the decoder enforces hard rules such as never double-booking a teacher.",
      workflow: [
        "Set up faculty, subjects, credits, timings and holidays",
        "Load existing faculty commitments from other classes",
        "Evolve schedules with tournament selection, order crossover, swap mutation and elitism",
        "Review, adjust and publish the best timetable",
      ],
      features: [
        "Faculty-aware conflict prevention across classes and semesters",
        "Holiday and break-aware scheduling",
        "Public student and faculty timetable views",
        "At most two lectures of one subject per day",
        "Priority-weighted fitness with rewards for spreading subjects",
        "Clear reasons for lectures that cannot be scheduled",
        "Faculty workload and timetable views",
        "Manual editing and regeneration",
      ],
      stack: [
        { label: "Backend", items: ["Python", "Flask", "Genetic Algorithm"] },
        { label: "Data", items: ["MySQL"] },
        { label: "Frontend", items: ["HTML", "CSS", "JavaScript"] },
      ],
      results: [
        "Live web application hosted on Vercel",
        "Generated schedules respect recorded faculty commitments, with unplaced lectures listed",
      ],
    },
  },
  {
    title: "Campus Event & Club Resource Management System",
    description:
      "A Flask and MySQL platform for running campus clubs and events, with separate access for students, coordinators and administrators. It prevents venue clashes, records OTP attendance, generates certificates and includes Campus Connect messaging with an AI assistant.",
    technologies: ["Python", "Flask", "MySQL", "JavaScript", "OpenRouter"],
    highlights: [
      "Role-based access for students, coordinators and admins",
      "OTP attendance and generated certificates",
      "Campus Connect messaging with an AI assistant",
    ],
    visualPath: "/photo/projects/campus-banner.webp",
    links: {
      demo: "https://lnkd.in/p/dVVyqwsE",
      github: "https://github.com/AbhiKesarwani/CampusEventsClubResourceManagementSystem",
    },
    details: {
      overview:
        "A full-stack web application for running campus clubs and events in one place, from membership requests and venue booking to attendance and certificates.",
      problem:
        "Scattered tools make it hard to approve events, avoid venue double-booking, record who attended and keep students informed.",
      solution:
        "A Flask application with separate route and service layers works on a relational MySQL schema. Role checks control each workflow, and the assistant answers from campus data first, falling back to language models through OpenRouter.",
      workflow: [
        "Coordinators propose events and administrators review them",
        "The system checks venue and time collisions",
        "Students confirm attendance with a six-digit code that expires after five minutes",
        "Certificates are generated as images with verification identifiers",
      ],
      features: [
        "Role-based access control and CSRF protection",
        "Club profiles, membership requests and rosters",
        "Venue directory with double-booking prevention",
        "Weighted event recommendations based on participation",
        "Notifications, calendar, search and analytics dashboards",
        "Campus Connect messaging with an AI assistant",
        "Assistant with rate limiting and multi-model fallback",
      ],
      stack: [
        { label: "Backend", items: ["Python", "Flask", "Waitress"] },
        { label: "Data", items: ["MySQL", "openpyxl", "ReportLab"] },
        { label: "Frontend", items: ["JavaScript", "Chart.js", "HTML", "CSS"] },
        { label: "AI and testing", items: ["OpenRouter", "pytest", "Locust"] },
      ],
      results: [
        "Implements workflows for all three user roles",
        "Automated pytest suite covering authentication, access control, attendance and certificates",
      ],
    },
  },
];
