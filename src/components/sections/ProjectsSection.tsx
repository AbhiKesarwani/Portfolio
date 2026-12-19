import { BookOpen, ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { projects, type Project } from "../../data/projects";
import { ProjectDetailModal } from "../ui/ProjectDetailModal";
import { ProjectResourceLinks } from "../ui/ProjectResourceLinks";

function ProjectVisual({ path, title }: { path: string; title: string }) {
  return (
    <figure className="project-visual" aria-label={`${title} preview`}>
      <img src={path} alt={`${title} project preview`} className="project-image" loading="eager" />
    </figure>
  );
}

export function ProjectsSection() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [selected, setSelected] = useState<Project | null>(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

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

  useEffect(() => {
    const track = trackRef.current;
    if (!track) {
      return;
    }

    const onWheel = (event: WheelEvent) => {
      const shouldShiftHorizontally = Math.abs(event.deltaY) > Math.abs(event.deltaX);
      const canShift = track.scrollWidth > track.clientWidth;
      if (shouldShiftHorizontally && canShift) {
        event.preventDefault();
        track.scrollBy({ left: event.deltaY, behavior: "auto" });
      }
    };

    track.addEventListener("wheel", onWheel, { passive: false });
    return () => track.removeEventListener("wheel", onWheel);
  }, []);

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
            aria-label="Horizontal project showcase"
          >
            {projects.map((project) => (
              <article
                key={project.title}
                className={project.featured ? "project-card card-foundation card-featured reveal-on-scroll featured" : "project-card card-foundation card-standard reveal-on-scroll"}
              >
                <div className="project-card-top">
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-description">{project.description}</p>
                </div>

                <ProjectVisual path={project.visualPath} title={project.title} />

                <div className="project-content-stack">
                  <div className="project-tech-list" aria-label={`${project.title} technologies`}>
                    {project.technologies.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>

                  <ul className="project-highlights" aria-label={`${project.title} key information`}>
                    {project.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>

                  <ProjectResourceLinks project={project}>
                    <button
                      type="button"
                      className="project-read-more"
                      aria-haspopup="dialog"
                      aria-label={`Read more about ${project.title}`}
                      onClick={() => setSelected(project)}
                    >
                      <BookOpen size={11} aria-hidden="true" /> Read More
                    </button>
                  </ProjectResourceLinks>
                </div>
              </article>
            ))}
          </div>

          <div className="project-carousel-controls" aria-hidden="true">
            <button
              type="button"
              className="project-carousel-arrow project-carousel-arrow-prev"
              onClick={() => scrollByCard(-1)}
              disabled={!canScrollPrev}
              tabIndex={-1}
              aria-label="Scroll projects left"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              type="button"
              className="project-carousel-arrow project-carousel-arrow-next"
              onClick={() => scrollByCard(1)}
              disabled={!canScrollNext}
              tabIndex={-1}
              aria-label="Scroll projects right"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>

      {selected ? <ProjectDetailModal project={selected} onClose={() => setSelected(null)} /> : null}
    </section>
  );
}
