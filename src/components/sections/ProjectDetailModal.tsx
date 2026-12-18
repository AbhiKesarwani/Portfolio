import { ExternalLink, Github, Play, X } from "lucide-react";
import { useEffect, useId, useRef } from "react";
import { createPortal } from "react-dom";
import type { Project } from "../../data/projects";

const FOCUSABLE =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

export function ProjectLinkButtons({ project, className }: { project: Project; className?: string }) {
  const { links, title } = project;
  return (
    <div className={className ? `project-resource-links ${className}` : "project-resource-links"} aria-label={`${title} links`}>
      {links.liveDemo ? (
        <a href={links.liveDemo} target="_blank" rel="noopener noreferrer" className="project-link-primary">
          <ExternalLink size={12} aria-hidden="true" /> Live Demo
        </a>
      ) : null}
      {links.demo ? (
        <a href={links.demo} target="_blank" rel="noopener noreferrer" className="project-link-primary">
          <Play size={12} aria-hidden="true" /> Demo
        </a>
      ) : null}
      {links.github ? (
        <a href={links.github} target="_blank" rel="noopener noreferrer" className="project-link-secondary">
          <Github size={12} aria-hidden="true" /> GitHub
        </a>
      ) : null}
    </div>
  );
}

export function ProjectVisual({ project, className, eager }: { project: Project; className?: string; eager?: boolean }) {
  const { title, image, diagram } = project;
  if (!image && !diagram) {
    return null;
  }
  const classes = className ? `project-visual project-browser ${className}` : "project-visual project-browser";
  return (
    <figure className={classes}>
      <div className="project-browser-bar" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      {image ? (
        <img
          src={image}
          alt={`${title} project screenshot`}
          className="project-image"
          width={1400}
          height={875}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
        />
      ) : (
        <ol
          className="project-diagram"
          role="img"
          aria-label={`${title} flow: ${diagram!.map((node) => node.label).join(", then ")}`}
        >
          {diagram!.map((node) => (
            <li key={node.label} className="project-diagram-node" aria-hidden="true">
              <span>{node.label}</span>
              {node.group ? (
                <span className="project-diagram-group">
                  {node.group.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </span>
              ) : null}
            </li>
          ))}
        </ol>
      )}
    </figure>
  );
}

type ProjectDetailModalProps = {
  project: Project;
  onClose: () => void;
};

export function ProjectDetailModal({ project, onClose }: ProjectDetailModalProps) {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;
  const titleId = useId();

  useEffect(() => {
    const trigger = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onCloseRef.current();
        return;
      }
      if (event.key !== "Tab" || !dialogRef.current) {
        return;
      }
      const items = Array.from(dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE));
      if (items.length === 0) {
        return;
      }
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      if (!dialogRef.current.contains(active)) {
        event.preventDefault();
        first.focus();
      } else if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      trigger?.focus();
    };
  }, []);

  return createPortal(
    <div
      className="project-modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div ref={dialogRef} className="project-modal" role="dialog" aria-modal="true" aria-labelledby={titleId}>
        <button ref={closeRef} type="button" className="project-modal-close" onClick={onClose} aria-label="Close project details">
          <X size={18} aria-hidden="true" />
        </button>

        <ProjectVisual project={project} className="project-modal-visual" />

        <div className="project-modal-body">
          <h3 id={titleId} className="project-modal-title">
            {project.title}
          </h3>
          <p className="project-modal-description">{project.description}</p>

          <h4 className="project-modal-subhead">Technologies</h4>
          <ul className="project-tech-list" aria-label={`${project.title} technologies`}>
            {project.technologies.map((tech) => (
              <li key={tech}>{tech}</li>
            ))}
          </ul>

          <h4 className="project-modal-subhead">Highlights</h4>
          <ul className="project-modal-highlights">
            {project.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <ProjectLinkButtons project={project} />
        </div>
      </div>
    </div>,
    document.body,
  );
}
