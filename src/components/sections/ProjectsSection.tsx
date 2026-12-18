import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { projects, type Project } from "../../data/projects";
import { ProjectDetailModal, ProjectLinkButtons } from "./ProjectDetailModal";

function ProjectVisual({ path, title }: { path: string; title: string }) {
  return (
    <figure className="project-visual" aria-label={`${title} preview`}>
      <img src={path} alt={`${title} project preview`} className="project-image" width={1600} height={900} loading="lazy" decoding="async" />
    </figure>
  );
}

export function ProjectsSection() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const updateScrollState = useCallback(() => {
    const track = trackRef.current;
    if (!track) {
      return;
    }
    const maxLeft = Math.max(0, track.scrollWidth - track.clientWidth);
    setCanScrollPrev(track.scrollLeft > 4);
    setCanScrollNext(track.scrollLeft < maxLeft - 4);
  }, []);

  useEffect(() => {
    updateScrollState();
    window.addEventListener("resize", updateScrollState);
    return () => window.removeEventListener("resize", updateScrollState);
  }, [updateScrollState]);

  const scrollByCard = (direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track) {
      return;
    }
    const amount = Math.max(260, Math.round(track.clientWidth * 0.56)) * direction;
    track.scrollBy({ left: amount, behavior: "smooth" });
  };

  return (
    <section id="projects" className="projects-section" aria-label="Projects section">
      <div className="section-head reveal-on-scroll">
        <p className="section-kicker">Projects</p>
        <h2>Projects</h2>
      </div>

      <div className="projects-carousel reveal-on-scroll">
        <div className="projects-carousel-shell">
          <div
            ref={trackRef}
            className="projects-grid"
            onScroll={updateScrollState}
            role="region"
            aria-label="Horizontal project showcase"
            tabIndex={0}
          >
            {projects.map((project) => (
              <article
                key={project.slug}
                className={project.featured ? "project-card card-foundation card-featured reveal-on-scroll featured" : "project-card card-foundation card-standard reveal-on-scroll"}
              >
                <ProjectVisual path={project.image} title={project.title} />

                <div className="project-card-top">
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-summary">{project.summary}</p>
                </div>

                <ul className="project-tech-list" aria-label={`${project.title} key technologies`}>
                  {project.cardTech.map((tech) => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>

                <button
                  type="button"
                  className="project-read-more"
                  onClick={() => setActiveProject(project)}
                  aria-haspopup="dialog"
                  aria-label={`Read more about ${project.title}`}
                >
                  Read more
                </button>

                <ProjectLinkButtons project={project} />
              </article>
            ))}
          </div>

          <div className="project-carousel-controls">
            <button
              type="button"
              className="project-carousel-arrow project-carousel-arrow-prev"
              onClick={() => scrollByCard(-1)}
              disabled={!canScrollPrev}
              aria-label="Scroll projects left"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              type="button"
              className="project-carousel-arrow project-carousel-arrow-next"
              onClick={() => scrollByCard(1)}
              disabled={!canScrollNext}
              aria-label="Scroll projects right"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>

      {activeProject ? <ProjectDetailModal project={activeProject} onClose={() => setActiveProject(null)} /> : null}
    </section>
  );
}
