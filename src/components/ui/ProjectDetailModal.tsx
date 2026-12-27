import { ExternalLink, X } from "lucide-react";
import { useEffect, useRef, type KeyboardEvent, type MouseEvent, type ReactNode } from "react";
import type { Project } from "../../data/projects";
import { ProjectResourceLinks } from "./ProjectResourceLinks";

type ProjectDetailModalProps = {
  project: Project;
  onClose: () => void;
};

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="project-modal-block">
      <h4>{title}</h4>
      {children}
    </section>
  );
}

export function ProjectDetailModal({ project, onClose }: ProjectDetailModalProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const pressedBackdrop = useRef(false);
  const { details } = project;

  // A modal <dialog> makes the page behind it inert, closes on Escape and
  // returns focus to the opening button when closed with close().
  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  // The native "close" event is delivered later, so update the state right away;
  // otherwise a quick second "Read More" press is lost.
  const close = () => {
    dialogRef.current?.close();
    onClose();
  };

  // Keep Tab inside the dialog instead of moving on to the browser toolbar.
  const trapFocus = (event: KeyboardEvent<HTMLDialogElement>) => {
    if (event.key !== "Tab") {
      return;
    }
    const focusable = event.currentTarget.querySelectorAll<HTMLElement>("button, a[href], [tabindex='0']");
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  const onBackdropClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (pressedBackdrop.current && event.target === event.currentTarget) {
      close();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className="project-modal"
      aria-labelledby="project-modal-title"
      onClose={onClose}
      onCancel={(event) => {
        event.preventDefault();
        close();
      }}
      onKeyDown={trapFocus}
      onMouseDown={(event) => {
        pressedBackdrop.current = event.target === event.currentTarget;
      }}
      onClick={onBackdropClick}
    >
      <div className="project-modal-panel">
        <header className="project-modal-header">
          <h3 id="project-modal-title">{project.title}</h3>
          <button type="button" className="project-modal-close" onClick={close} aria-label="Close project details">
            <X size={18} aria-hidden="true" />
          </button>
        </header>

        <div className="project-modal-body" tabIndex={0} role="region" aria-label={`${project.title} details`}>
          <Block title="Project overview">
            <p>{details.overview}</p>
          </Block>
          <Block title="Problem statement">
            <p>{details.problem}</p>
          </Block>
          <Block title="Technical solution">
            <p>{details.solution}</p>
            <ol>
              {details.workflow.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </Block>
          <Block title="Key features">
            <ul>
              {details.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </Block>
          <Block title="Technology stack">
            <dl>
              {details.stack.map((group) => (
                <div key={group.label}>
                  <dt>{group.label}</dt>
                  <dd>{group.items.join(", ")}</dd>
                </div>
              ))}
            </dl>
          </Block>
          <Block title="Results and impact">
            {details.resultsNote ? <p>{details.resultsNote}</p> : null}
            <ul>
              {details.results.map((result) => (
                <li key={result}>{result}</li>
              ))}
            </ul>
          </Block>
          {details.attribution ? (
            <Block title="Model attribution">
              <p>{details.attribution.text}</p>
              <div className="project-resource-links">
                {details.attribution.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link-secondary"
                  >
                    <ExternalLink size={11} aria-hidden="true" /> {link.label}
                  </a>
                ))}
              </div>
            </Block>
          ) : null}
          {details.gallery ? (
            <Block title="Screenshots">
              <div className="project-modal-gallery">
                {details.gallery.map((image) => (
                  <figure key={image.src}>
                    <img src={image.src} alt={image.alt} loading="lazy" decoding="async" />
                    <figcaption>{image.caption}</figcaption>
                  </figure>
                ))}
              </div>
            </Block>
          ) : null}
          <Block title="Project resources">
            <ProjectResourceLinks project={project} />
          </Block>
        </div>
      </div>
    </dialog>
  );
}
