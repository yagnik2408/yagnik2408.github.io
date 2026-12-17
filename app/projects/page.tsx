import type { Metadata } from "next";
import { ProjectIndex } from "@/components/ui/project-index";

export const metadata: Metadata = {
  title: "Projects",
  description: "Machine learning, RAG, optimization and computer-vision projects, each labelled as professional, academic or personal, with repository links.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <section className="px-5 pb-24 pt-32 md:px-10">
      <div className="mx-auto max-w-7xl">
        <p className="eyebrow">Projects</p>
        <h1 className="display mt-3 text-5xl md:text-6xl">Project archive</h1>
        <p className="mt-5 max-w-2xl text-ash">Explore my professional, academic and personal work. Each case study covers my role, engineering decisions and evaluation limits.</p>
        <div className="mt-12"><ProjectIndex /></div>
      </div>
    </section>
  );
}
