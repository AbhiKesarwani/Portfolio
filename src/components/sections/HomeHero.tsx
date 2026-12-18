import { Download, Github, Linkedin, Mail, Sparkles } from "lucide-react";
import { socialLinks, resumeDownloadName, expectedResumePath } from "../../data/navigation";
import { PrimaryLinkButton, SecondaryLinkButton } from "../ui/Button";
import { useMouseParallax } from "../../hooks/useMouseParallax";
import { useTypewriter } from "../../hooks/useTypewriter";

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

export function HomeHero({ resumeHref }: HomeHeroProps) {
  const parallaxRef = useMouseParallax<HTMLDivElement>();
  const { text: kickerText, prefersReducedMotion } = useTypewriter({ phrases: heroKickerPhrases });

  return (
    <section id="home" className="home-hero" aria-label="Home hero">
      <div className="hero-left">
        <p className="hero-open-badge">
          <span className="open-dot" aria-hidden="true" />
          Open to full-time opportunities
        </p>
        <p className="hero-kicker">
          <span className="hero-kicker-text">{kickerText}</span>
          {!prefersReducedMotion ? <span className="hero-kicker-cursor" aria-hidden="true" /> : null}
        </p>
        <h1 className="hero-name">
          <span>Abhinav</span>
          <span className="accent">Kesarwani</span>
        </h1>

        <p className="hero-role">
          AI Engineer | Machine Learning | Deep Learning | Data Science | Software Engineer
        </p>

        <p className="hero-intro">
          I build practical AI systems across Machine Learning, Deep Learning, Data Analytics, LLMs, and RAG-powered applications.
        </p>

        <div className="hero-actions">
          <PrimaryLinkButton href="#projects" ariaLabel="Explore my work">
            Explore My Work
          </PrimaryLinkButton>
          <SecondaryLinkButton
            href={resumeHref ?? expectedResumePath}
            download={resumeDownloadName}
            ariaLabel="Download resume PDF"
          >
            Download Resume <Download size={16} aria-hidden="true" />
          </SecondaryLinkButton>
        </div>

        <div className="hero-socials" aria-label="Hero social links">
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

        <div className="hero-metrics" aria-label="Key profile metrics">
          {metricItems.map((item) => (
            <article key={item.label} className="hero-metric-card card-foundation card-small">
              <p className="metric-value">{item.value}</p>
              <p className="metric-label">{item.label}</p>
            </article>
          ))}
        </div>
      </div>

      <div className="hero-right" aria-hidden="true" ref={parallaxRef}>
        <div className="hero-glow-orb" />
        <img src="/photo/decorative/ai-orbit.webp" alt="" className="hero-orbit-asset" width={1200} height={800} loading="lazy" decoding="async" />
        <div className="hero-orbit" />
        <div className="hero-code hero-code-top">
          <Sparkles size={13} /> LLM_PIPELINE[OPTIMIZED]
        </div>
        <div className="hero-code hero-code-bottom">RAG_RETRIEVAL score: 0.92</div>
        <img src="/photo/decorative/code-card.webp" alt="" className="hero-code-card" width={1200} height={800} loading="lazy" decoding="async" />
        <div className="hero-character-frame">
          <img
            src={heroAssetPath}
            alt="Portrait of Abhinav Kesarwani"
            className="hero-character"
            width={1200}
            height={960}
            loading="eager"
            decoding="async"
          />
        </div>
      </div>
    </section>
  );
}
