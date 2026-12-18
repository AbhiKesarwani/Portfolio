import { Building2, CalendarDays, MapPin } from "lucide-react";

type ExperienceItem = {
  company: string;
  role: string;
  location: string;
  period: string;
  logo: string;
  logoAlt: string;
  logoWidth: number;
  logoHeight: number;
  highlights?: string[];
};

const experienceItems: ExperienceItem[] = [
  {
    company: "Siemens",
    role: "Technical Intern",
    location: "Pune, Maharashtra",
    period: "May 2026 – August 2026",
    logo: "/photo/experience/siemens-logo.svg",
    logoAlt: "Siemens logo",
    logoWidth: 210,
    logoHeight: 50,
    highlights: [
      "Delivered five Python-based engineering automation projects across software assurance, test management, data transformation, report generation, and quiz processing",
      "Engineered RailAssure, a FastAPI/React static analysis platform supporting 10 language families with security, reliability, and compliance analysis",
      "Automated 5 RQM maintenance tasks and spreadsheet/report workflows, with an estimated 15% cumulative time saving over manual processes",
    ],
  },
  {
    company: "Delhi Metro Rail Corporation (DMRC)",
    role: "IT Intern",
    location: "New Delhi",
    period: "May 2025 – Jun 2025",
    logo: "/photo/experience/dmrc-logo.svg",
    logoAlt: "Delhi Metro Rail Corporation logo",
    logoWidth: 279,
    logoHeight: 279,
    highlights: [
      "Developed and deployed an Indoor Navigation System for the DMRC Academy",
      "Supporting 100+ daily visitors with QR-enabled, mobile browser-based navigation",
      "Automated trip-chart generation",
    ],
  },
];

export function ExperienceSection() {
  return (
    <section id="experience" className="experience-section" aria-label="Experience section">
      <img src="/photo/backgrounds/experience-circuit.webp" alt="" className="experience-circuit-bg" width={1536} height={1024} loading="lazy" decoding="async" />
      <div className="section-head reveal-on-scroll">
        <p className="section-kicker">Experience</p>
        <h2>Industry Experience</h2>
      </div>

      <div className="experience-timeline" aria-label="Experience timeline">
        {experienceItems.map((item) => (
          <article key={`${item.company}-${item.period}`} className="timeline-item reveal-on-scroll">
            <span className="timeline-dot" aria-hidden="true" />
            <div className="timeline-card card-foundation card-standard">
              <header>
                <div className="timeline-card-heading">
                  <span className="timeline-logo-badge">
                    <img src={item.logo} alt={item.logoAlt} className="timeline-logo" width={item.logoWidth} height={item.logoHeight} loading="lazy" decoding="async" />
                  </span>
                  <div>
                    <h3>{item.role}</h3>
                    <p>{item.company}</p>
                  </div>
                </div>
              </header>

              <div className="timeline-meta">
                <span>
                  <MapPin size={14} aria-hidden="true" /> {item.location}
                </span>
                <span>
                  <CalendarDays size={14} aria-hidden="true" /> {item.period}
                </span>
                <span>
                  <Building2 size={14} aria-hidden="true" /> Internship
                </span>
              </div>

              {item.highlights && item.highlights.length > 0 ? (
                <ul>
                  {item.highlights.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              ) : null}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
