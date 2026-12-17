import Link from "next/link";
import type { Project } from "@/constants/projects";
import { WorkflowPreview } from "./workflow-preview";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="case-card">
      <WorkflowPreview slug={project.slug} />
      <div className="mt-5 flex items-center justify-between gap-3">
        <p className="eyebrow">{project.kind}</p>
        {project.repo && (
          <a href={project.repo} target="_blank" rel="noopener noreferrer"
            className="relative z-10 text-sm text-ash hover:text-gold"
            aria-label={`Open ${project.title} on GitHub`}>GitHub ↗</a>
        )}
      </div>
      <h3 className="display mt-2 text-2xl">
        <Link href={`/projects/${project.slug}`}>{project.title} <span aria-hidden>↗</span></Link>
      </h3>
      <p className="mt-2 leading-relaxed text-ash">{project.subtitle}</p>
      <ul className="mt-4 flex flex-wrap gap-2">
        {project.stack.slice(0, 4).map(tool => <li key={tool} className="rounded-full border border-line px-3 py-1 text-xs text-ash">{tool}</li>)}
      </ul>
    </article>
  );
}
