"use client";

import { useMemo, useState } from "react";
import { CATEGORIES, PROJECTS, type Category } from "@/constants/projects";
import { ProjectCard } from "./project-card";

export function ProjectIndex() {
  const [cat, setCat] = useState<Category | "All">("All");
  const [q, setQ] = useState("");

  const list = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return PROJECTS.filter((p) => {
      if (cat !== "All" && p.category !== cat) return false;
      if (!needle) return true;
      return [p.title, p.summary, p.category, p.kind, ...p.stack].join(" ").toLowerCase().includes(needle);
    });
  }, [cat, q]);

  return (
    <div>
      <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
          {(["All", ...CATEGORIES] as const).map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={cat === c}
              onClick={() => setCat(c)}
              className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${cat === c ? "border-gold bg-gold text-obsidian" : "border-line text-ash hover:text-ivory"}`}
            >
              {c}
            </button>
          ))}
        </div>
        <label className="block">
          <span className="sr-only">Search projects</span>
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search projects or tools"
            className="w-full rounded-full border border-line bg-panel px-5 py-2 text-sm text-ivory placeholder:text-ash md:w-72"
          />
        </label>
      </div>
      <p className="mt-6 text-sm text-ash" aria-live="polite">{list.length} project{list.length === 1 ? "" : "s"}</p>
      <ul className="mt-6 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((p) => (
          <li key={p.slug}><ProjectCard project={p} index={PROJECTS.indexOf(p)} /></li>
        ))}
      </ul>
    </div>
  );
}
