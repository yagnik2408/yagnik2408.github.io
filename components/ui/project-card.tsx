import Link from "next/link";
import type { Project } from "@/constants/projects";
import { ProjectArt } from "./project-art";
import { TiltCard } from "./tilt-card";

export function ProjectCard({ project, index, large = false }: { project: Project; index: number; large?: boolean }) {
  return (
    <TiltCard className={`rounded-2xl border border-line bg-panel ${large ? "" : "h-full"}`}>
      <article className="flex h-full flex-col overflow-hidden rounded-2xl">
        <div className={`${large ? "aspect-[16/9]" : "aspect-[16/10]"} overflow-hidden border-b border-line`}>
          <div className="h-full w-full transition-transform duration-700 hover:scale-105">
            <ProjectArt visual={project.visual} seed={index + 1} />
          </div>
        </div>
        <div className="flex flex-1 flex-col gap-3 p-6">
          <p className="eyebrow">{project.kind} · {project.category}</p>
          <h3 className="display text-2xl text-ivory">
            <Link href={`/projects/${project.slug}`} className="after:absolute after:inset-0 after:content-['']">
              {project.title}
            </Link>
          </h3>
          <p className="text-sm leading-relaxed text-ash">{project.summary}</p>
          <p className="text-xs text-gold/80">{project.status}</p>
          <ul className="mt-auto flex flex-wrap gap-2 pt-2">
            {project.stack.slice(0, 5).map((s) => (
              <li key={s} className="rounded-full border border-line px-2.5 py-1 text-[11px] text-ash">{s}</li>
            ))}
          </ul>
        </div>
      </article>
      {project.repo && (
        <a
          href={project.repo}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute right-4 top-4 z-10 rounded-full border border-gold/60 bg-obsidian/80 px-3.5 py-1.5 text-xs text-gold backdrop-blur transition-colors hover:bg-gold hover:text-obsidian"
          aria-label={`Open ${project.title} repository on GitHub (opens in a new tab)`}
        >
          View repository ↗
        </a>
      )}
    </TiltCard>
  );
}
