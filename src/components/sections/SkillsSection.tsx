import {
  Braces,
  BrainCircuit,
  ChartColumn,
  CloudCog,
  ScanEye,
  Search,
  Server,
  Sparkles,
  Workflow,
  type LucideIcon,
} from "lucide-react";

type SkillGroup = {
  title: string;
  icon: LucideIcon;
  items: string[];
};

const skillGroups: SkillGroup[] = [
  {
    title: "Programming Languages",
    icon: Braces,
    items: ["Python", "C++", "SQL"],
  },
  {
    title: "Machine Learning",
    icon: BrainCircuit,
    items: ["Machine Learning", "Deep Learning", "PyTorch", "Scikit-learn", "Model Training", "Explainable AI"],
  },
  {
    title: "Generative AI",
    icon: Sparkles,
    items: ["RAG", "LLM Fine-tuning (LoRA)", "Prompt Engineering", "Transformer Models", "Semantic Search"],
  },
  {
    title: "Computer Vision",
    icon: ScanEye,
    items: ["Computer Vision", "Object Detection", "OCR", "Image Processing"],
  },
  {
    title: "LLM & Retrieval",
    icon: Search,
    items: ["FAISS", "BM25", "Sentence Transformers", "Cross-Encoder Reranking"],
  },
  {
    title: "Frameworks & Backend",
    icon: Server,
    items: ["Hugging Face Transformers", "LangChain", "LangGraph", "FastAPI", "Flask", "Streamlit"],
  },
  {
    title: "Data Science & Visualization",
    icon: ChartColumn,
    items: ["Pandas", "NumPy", "Matplotlib", "Seaborn", "Plotly", "Power BI"],
  },
  {
    title: "Engineering & MLOps",
    icon: Workflow,
    items: ["ML Pipelines", "Data Validation", "GitHub Actions", "CI/CD", "Docker", "REST APIs", "Microservices"],
  },
  {
    title: "Cloud, Databases & Tools",
    icon: CloudCog,
    items: ["AWS", "EC2", "Kubernetes", "GCP", "MySQL", "PostgreSQL", "Redis", "Linux", "Power Automate", "Git"],
  },
];

export function SkillsSection() {
  return (
    <section id="skills" className="skills-section" aria-label="Skills section">
      <div className="section-head reveal-on-scroll">
        <p className="section-kicker">Skills</p>
        <h2>Technology Ecosystem</h2>
      </div>

      <div className="skills-grid">
        {skillGroups.map((group) => {
          const Icon = group.icon;
          return (
            <article key={group.title} className="skill-card card-foundation card-standard reveal-on-scroll">
              <header>
                <span className="skill-icon" aria-hidden="true">
                  <Icon size={16} />
                </span>
                <h3>{group.title}</h3>
              </header>

              <div role="group" className="skill-tags" aria-label={`${group.title} skills`}>
                {group.items.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
