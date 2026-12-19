import { BriefcaseBusiness, Download, Github, GraduationCap, Linkedin, Mail, MapPin, Sparkles } from "lucide-react";
import { socialLinks, resumeDownloadName } from "../../data/navigation";
import { PrimaryLinkButton, SecondaryLinkButton } from "../ui/Button";
import { useMouseParallax } from "../../hooks/useMouseParallax";
import { useTypewriter } from "../../hooks/useTypewriter";
import { availability } from "../../data/availability";

type HomeHeroProps = {
  resumeHref: string | null;
};

const heroAssetPath = "/photo/profile/abhinav-hero.webp";

const heroKickerPhrases = ["HELLO, I'M"];

const metricItems = [
  { value: "8.91/10", label: "CGPA" },
  { value: "2+", label: "Internships" },
  { value: "5+", label: "Major Projects" },
  { value: "1", label: "Research Paper" },
  { value: "3+", label: "Achievements" },
];

const profileItems = [
  { icon: GraduationCap, label: "Education", value: "B.Tech AI & Data Science — Gati Shakti Vishwavidyalaya" },
  { icon: BriefcaseBusiness, label: "Previous Role", value: "Former Technical Intern — Siemens" },
  { icon: MapPin, label: "Location", value: "Vadodara, Gujarat, India" },
];

export function HomeHero({ resumeHref }: HomeHeroProps) {
  const parallaxRef = useMouseParallax<HTMLDivElement>();
  const { text: kickerText, prefersReducedMotion } = useTypewriter({ phrases: heroKickerPhrases });

  return (
    <section id="home" className="home-hero" aria-label="Home hero">
      <div className="hero-left">
        {availability.enabled ? (
          <div className="availability-intro">
            <p className="availability-badge">
              <span className="availability-dot" aria-hidden="true" />
              {availability.title}
            </p>
            <p className="availability-joining">{availability.joining}</p>
          </div>
        ) : null}
        <p className="hero-kicker">
          <span className="hero-kicker-text">{kickerText}</span>
          {!prefersReducedMotion ? <span className="hero-kicker-cursor" aria-hidden="true" /> : null}
        </p>
        <h1 className="hero-name">
          <span>Abhinav</span>
          <span className="accent">Kesarwani</span>
        </h1>

        <p className="hero-role">
          Generative AI&nbsp;| LLM Engineering&nbsp;| Machine Learning&nbsp;| Software Engineering
        </p>

        <p className="hero-intro">
          I build intelligent software systems, privacy-preserving RAG frameworks, and AI-powered automation solutions that solve real-world engineering problems.
        </p>

        <ul className="hero-meta" aria-label="Profile details">
          {profileItems.map(({ icon: Icon, label, value }) => (
            <li key={label}>
              <Icon size={16} aria-hidden="true" />
              <span>
                <span className="visually-hidden">{label}: </span>
                {value}
              </span>
            </li>
          ))}
        </ul>

        <div className="hero-actions">
          <PrimaryLinkButton href="#projects" ariaLabel="Explore my work">
            Explore My Work
          </PrimaryLinkButton>
          <SecondaryLinkButton
            href={resumeHref ?? "/resume/Resume4thYear.pdf"}
            download={resumeDownloadName}
            ariaLabel="Download resume PDF"
          >
            Download Resume <Download size={16} aria-hidden="true" />
          </SecondaryLinkButton>
        </div>

        <div role="group" className="hero-socials" aria-label="Hero social links">
          {socialLinks.map((link) => {
            const Icon =
              link.label === "LinkedIn" ? Linkedin : link.label === "GitHub" ? Github : Mail;
            return (
              <a
                key={link.label}
                href={link.href}
                target={link.label === "Email" ? undefined : "_blank"}
                rel={link.label === "Email" ? undefined : "noreferrer"}
                className="hero-social-link"
                aria-label={link.label}
              >
                <Icon size={15} aria-hidden="true" />
                <span>{link.label}</span>
              </a>
            );
          })}
        </div>
      </div>

      <div className="hero-right" aria-hidden="true" ref={parallaxRef}>
        <div className="hero-glow-orb" />
        <img src="/photo/decorative/ai-orbit.webp" alt="" className="hero-orbit-asset" loading="lazy" decoding="async" />
        <div className="hero-orbit" />
        <div className="hero-code hero-code-top">
          <Sparkles size={13} /> LLM_PIPELINE[OPTIMIZED]
        </div>
        <div className="hero-code hero-code-bottom">RAG_RETRIEVAL score: 0.92</div>
        <img src="/photo/decorative/code-card.webp" alt="" className="hero-code-card" loading="lazy" decoding="async" />
        <div className="hero-character-frame">
          <img
            src={heroAssetPath}
            alt="Portrait of Abhinav Kesarwani"
            className="hero-character"
            width={1402}
            height={1122}
            // React 18 only passes this attribute through in lower case.
            {...{ fetchpriority: "high" }}
          />
        </div>
      </div>

      <div role="group" className="hero-metrics" aria-label="Key profile metrics">
        {metricItems.map((item) => (
          <article key={item.label} className="hero-metric-card card-foundation card-small">
            <p className="metric-value">{item.value}</p>
            <p className="metric-label">{item.label}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
