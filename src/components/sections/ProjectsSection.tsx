import { BookOpen, ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { projects, type Project } from "../../data/projects";
import { ProjectDetailModal } from "../ui/ProjectDetailModal";
import { ProjectResourceLinks } from "../ui/ProjectResourceLinks";

function ProjectVisual({ path, title }: { path: string; title: string }) {
  return (
    <figure className="project-visual" aria-label={`${title} preview`}>
      <img src={path} alt={`${title} project preview`} className="project-image" loading="lazy" decoding="async" />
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

  // Card widths change with the viewport, so watch the track itself.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) {
      return;
    }
    const observer = new ResizeObserver(updateScrollState);
    observer.observe(track);
    return () => observer.disconnect();
  }, [updateScrollState]);

  const scrollByCard = (direction: 1 | -1) => {
    const track = trackRef.current;
    const card = track?.firstElementChild;
    if (!track || !(card instanceof HTMLElement)) {
      return;
    }
    const gap = parseFloat(window.getComputedStyle(track).columnGap) || 0;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollBy({ left: (card.offsetWidth + gap) * direction, behavior: reducedMotion ? "instant" : "smooth" });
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
              </article>
            ))}
          </div>

          <div className="project-carousel-controls">
            <button
              type="button"
              className="project-carousel-arrow project-carousel-arrow-prev"
              onClick={() => scrollByCard(-1)}
              aria-disabled={!canScrollPrev}
              aria-label="Scroll projects left"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              type="button"
              className="project-carousel-arrow project-carousel-arrow-next"
              onClick={() => scrollByCard(1)}
              aria-disabled={!canScrollNext}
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
