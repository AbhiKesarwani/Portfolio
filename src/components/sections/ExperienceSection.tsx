import { Building2, CalendarDays, MapPin } from "lucide-react";

type ExperienceItem = {
  company: string;
  role: string;
  location: string;
  period: string;
  logo: string;
  logoAlt: string;
  metrics: string[];
  highlights: string[];
};

const experienceItems: ExperienceItem[] = [
  {
    company: "Siemens",
    role: "Technical Intern",
    location: "Pune, Maharashtra",
    period: "May 2026 – August 2026",
    logo: "/photo/experience/siemens-logo.svg",
    logoAlt: "Siemens logo",
    metrics: ["5 automation projects", "10 language families", "~15% estimated time savings"],
    highlights: [
      "Developed and delivered five Python-based engineering automation projects across software assurance, test management, data transformation, report generation and quiz processing",
      "Engineered RailAssure, a FastAPI/React static analysis platform supporting ten language families with security, reliability and compliance analysis",
      "Automated five RQM maintenance tasks and spreadsheet/report workflows, achieving an estimated 15% cumulative time saving over the corresponding manual processes",
    ],
  },
  {
    company: "Delhi Metro Rail Corporation (DMRC)",
    role: "IT Intern",
    location: "New Delhi",
    period: "May 2025 – June 2025",
    logo: "/photo/experience/dmrc-logo.svg",
    logoAlt: "Delhi Metro Rail Corporation logo",
    metrics: ["100+ daily visitors", "QR-enabled navigation", "Multi-floor navigation"],
    highlights: [
      "Developed and deployed an Indoor Navigation System for the DMRC Academy, supporting 100+ daily visitors through mobile browser-based, QR-enabled indoor and multi-floor navigation",
      "Automated trip-chart generation to reduce repetitive manual processing and streamline transportation planning workflows",
    ],
  },
];

export function ExperienceSection() {
  return (
    <section id="experience" className="experience-section" aria-label="Experience section">
      <img src="/photo/backgrounds/experience-circuit.webp" alt="" className="experience-circuit-bg" loading="lazy" decoding="async" />
      <div className="section-head reveal-on-scroll">
        <p className="section-kicker">Experience</p>
        <h2>Industry Experience</h2>
      </div>

      <div role="group" className="experience-timeline" aria-label="Experience timeline">
        {experienceItems.map((item) => (
          <article key={`${item.company}-${item.period}`} className="timeline-item reveal-on-scroll">
            <span className="timeline-dot" aria-hidden="true" />
            <div className="timeline-card card-foundation card-standard">
              <header>
                <div className="timeline-card-heading">
                  <span className="timeline-logo-badge">
                    <img src={item.logo} alt={item.logoAlt} className="timeline-logo" loading="lazy" />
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

              <div role="group" className="timeline-metrics" aria-label={`${item.company} key metrics`}>
                {item.metrics.map((metric) => (
                  <span key={metric}>{metric}</span>
                ))}
              </div>

              <ul>
                {item.highlights.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
