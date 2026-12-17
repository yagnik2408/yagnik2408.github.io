import Link from "next/link";
import { HeroFilm } from "@/components/ui/hero-film";
import { Results } from "@/components/ui/results";
import { ProjectCard } from "@/components/ui/project-card";
import { CAPABILITIES, EXPERIENCE } from "@/constants/profile";
import { FEATURED, PROJECTS } from "@/constants/projects";
import { PERSON } from "@/constants/site";

export default function Home() {
  return (
    <>
      <section className="hero shell">
        <div className="hero-copy">
          <p className="eyebrow role"><i />AI &amp; Machine Learning Engineer</p>
          <h1>Yagnik<br />Domadiya<span>.</span></h1>
          <p className="hero-intro">I build AI assistants that search company knowledge, classifiers that recognize images, and tools that plan staff schedules.</p>
          <div className="hero-actions">
            <a href="#work" className="action">Explore work <span aria-hidden>↘</span></a>
            <a href={PERSON.resume} download className="action outline-action">Download résumé <span aria-hidden>↓</span></a>
          </div>
        </div>
        <HeroFilm />
        <div className="hero-base">
          <span>{PERSON.location}</span>
          <a href={PERSON.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
          <a href={PERSON.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
        </div>
      </section>

      <Results count={PROJECTS.length} />

      <section id="work" className="shell py-20">
        <div className="reveal section-head">
          <h2 className="display">Selected work</h2>
          <Link href="/projects">All {PROJECTS.length} projects ↗</Link>
        </div>
        <div className="grid gap-x-7 gap-y-12 md:grid-cols-2">
          {FEATURED.map(project => <ProjectCard key={project.slug} project={project} />)}
        </div>
      </section>

      <section className="shell py-16">
        <div className="mx-auto max-w-7xl">
          <p className="eyebrow reveal">Capabilities</p>
          <h2 className="display reveal mt-3 text-4xl md:text-5xl">What I work with</h2>
          <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {CAPABILITIES.map((c, i) => (
              <div key={c.title} className="reveal bg-obsidian p-7" style={{ "--d": `${(i % 3) * 90}ms` } as React.CSSProperties}>
                <h3 className="display text-xl text-ivory">{c.title}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {c.items.map((it) => <li key={it} className="rounded-full border border-line px-3 py-1 text-xs text-ash">{it}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="shell py-16">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-12">
          <div className="reveal md:col-span-4">
            <p className="eyebrow">Experience</p>
            <h2 className="display mt-3 text-4xl">{EXPERIENCE.company}</h2>
            <p className="mt-2 text-ash">{EXPERIENCE.title} · {EXPERIENCE.period}</p>
          </div>
          <ul className="reveal space-y-5 border-l border-line pl-6 md:col-span-8">
            {EXPERIENCE.points.map((t) => <li key={t} className="leading-relaxed text-ash">{t}</li>)}
          </ul>
        </div>
      </section>

      <section className="contact-band px-5 py-28 text-center md:px-10">
        <div className="reveal mx-auto max-w-3xl">
          <p className="eyebrow">Contact</p>
          <h2 className="display mt-4 text-4xl md:text-6xl">Have a problem worth solving?</h2>
          <p className="mx-auto mt-6 max-w-xl text-ash">I’m open to machine learning and AI engineering roles. The quickest way to reach me is email.</p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a href={`mailto:${PERSON.email}`} className="rounded-full bg-gold px-7 py-3 text-sm font-medium text-obsidian">{PERSON.email}</a>
            <Link href="/contact" className="rounded-full border border-gold/60 px-7 py-3 text-sm text-gold hover:bg-gold/10">All contact details</Link>
          </div>
        </div>
      </section>
    </>
  );
}
