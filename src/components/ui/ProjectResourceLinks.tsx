import { ExternalLink, Github, Lock, PlayCircle } from "lucide-react";
import type { ReactNode } from "react";
import type { Project } from "../../data/projects";

const resources = [
  { key: "liveDemo", label: "Live Demo", icon: ExternalLink, className: "project-link-primary" },
  { key: "demo", label: "Demonstration", icon: PlayCircle, className: "project-link-primary" },
  { key: "github", label: "GitHub", icon: Github, className: "project-link-secondary" },
] as const;

type ProjectResourceLinksProps = {
  project: Project;
  children?: ReactNode;
};

export function ProjectResourceLinks({ project, children }: ProjectResourceLinksProps) {
  return (
    <div role="group" className="project-resource-links" aria-label={`${project.title} links`}>
      {resources.map(({ key, label, icon: Icon, className }) => {
        const href = project.links[key];
        return href ? (
          <a key={key} href={href} target="_blank" rel="noopener noreferrer" className={className}>
            <Icon size={11} aria-hidden="true" /> {label}
          </a>
        ) : null;
      })}
      {project.sourceNote ? (
        <span className="project-source-note">
          <Lock size={11} aria-hidden="true" /> {project.sourceNote}
        </span>
      ) : null}
      {children}
    </div>
  );
}
