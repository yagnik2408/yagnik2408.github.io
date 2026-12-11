import Link from "next/link";
import { LazyScene } from "@/components/scene/lazy-scene";
import { ProjectCard } from "@/components/ui/project-card";
import { CAPABILITIES, EXPERIENCE, INTRO } from "@/constants/profile";
import { FEATURED, PROJECTS } from "@/constants/projects";
import { PERSON } from "@/constants/site";

export default function Home() {
  return (
    <>
      <section className="relative isolate flex min-h-[100svh] items-center overflow-hidden px-5 pb-16 pt-28 md:px-10">
        <LazyScene kind="hero" className="absolute inset-0 -z-10 opacity-70 max-md:pointer-events-none md:left-[40%] md:opacity-100" />
        <div className="mx-auto w-full max-w-7xl">
          <p className="eyebrow rise" style={{ "--d": "100ms" } as React.CSSProperties}>{PERSON.role} · {PERSON.location}</p>
          <h1 className="display rise mt-6 max-w-3xl text-5xl leading-[1.04] sm:text-6xl lg:text-7xl" style={{ "--d": "250ms" } as React.CSSProperties}>
            Yagnik <span className="gold-text italic">Domadiya.</span>
          </h1>
          <div className="hairline mt-8 max-w-md" />
          <p className="rise mt-8 max-w-xl text-lg leading-relaxed text-ash" style={{ "--d": "500ms" } as React.CSSProperties}>
            I build AI assistants that answer from company knowledge, and scheduling tools that turn staffing rules into workable rosters.
          </p>
          <div className="rise mt-10 flex flex-wrap items-center gap-4" style={{ "--d": "700ms" } as React.CSSProperties}>
            <a href="#work" className="rounded-full bg-gold px-7 py-3 text-sm font-medium text-obsidian transition-transform hover:-translate-y-0.5">Explore My Work</a>
            <a href={PERSON.resume} download className="rounded-full border border-gold/60 px-7 py-3 text-sm text-gold transition-colors hover:bg-gold/10">Download Résumé</a>
            <span className="ml-1 flex gap-5 text-sm text-ash">
              <a className="hover:text-ivory" href={PERSON.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
              <a className="hover:text-ivory" href={PERSON.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
            </span>
          </div>
        </div>
      </section>

      <section className="px-5 py-24 md:px-10">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-12">
          <p className="eyebrow reveal md:col-span-3">Introduction</p>
          <p className="display reveal text-2xl leading-snug text-ivory md:col-span-8 md:text-4xl">{INTRO}</p>
        </div>
      </section>

      <section aria-label="Selected project results" className="mx-auto grid max-w-7xl gap-px border-y border-line bg-line md:grid-cols-3">
        {[
          { slug: "enterprise-ai-assistant", value: "≈85%", title: "Less manual content effort", note: "Internal estimate reported on my résumé", width: "85%" },
          { slug: "ai-workforce-scheduler", value: "100%", title: "Staffing coverage", note: "One logged run on sample roster data", width: "100%" },
          { slug: "skin-care-assistant", value: "94.52%", title: "Peak validation accuracy", note: "3,743 validation images · epoch 20", width: "94.52%" },
        ].map(m => <Link key={m.slug} href={`/projects/${m.slug}`} className="reveal metric bg-panel px-7 py-9">
          <span className="display block text-5xl text-gold">{m.value}</span>
          <span className="metric-track" aria-hidden="true"><i style={{ width: m.width }} /></span>
          <span className="block text-lg">{m.title} ↗</span>
          <span className="mt-2 block text-sm text-ash">{m.note}</span>
        </Link>)}
      </section>

      <section id="work" className="scroll-mt-20 px-5 py-20 md:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="reveal mb-12 flex items-end justify-between gap-6">
            <div>
              <p className="eyebrow">Selected work</p>
              <h2 className="display mt-3 text-4xl md:text-5xl">Featured projects</h2>
            </div>
            <Link href="/projects" className="hidden text-sm text-gold hover:underline md:block">All {PROJECTS.length} projects →</Link>
          </div>
          <div className="grid gap-8 md:grid-cols-6">
            {FEATURED.map((p, i) => (
              <div key={p.slug} className={`reveal ${i === 0 ? "md:col-span-6" : "md:col-span-3"}`} style={{ "--d": `${i * 120}ms` } as React.CSSProperties}>
                <ProjectCard project={p} index={PROJECTS.indexOf(p)} large={i === 0} />
              </div>
            ))}
          </div>
          <p className="mt-8 text-sm text-ash md:hidden"><Link href="/projects" className="text-gold">All {PROJECTS.length} projects →</Link></p>
        </div>
      </section>

      <section className="px-5 py-24 md:px-10">
        <div className="mx-auto max-w-7xl">
          <p className="eyebrow reveal">Capabilities</p>
          <h2 className="display reveal mt-3 text-4xl md:text-5xl">What I work with</h2>
          <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {CAPABILITIES.map((c, i) => (
              <div key={c.title} className="reveal bg-obsidian p-7" style={{ "--d": `${(i % 3) * 90}ms` } as React.CSSProperties}>
                <h3 className="display text-xl text-gold">{c.title}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {c.items.map((it) => <li key={it} className="rounded-full border border-line px-3 py-1 text-xs text-ash">{it}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-20 md:px-10">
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

      <section className="px-5 py-28 text-center md:px-10">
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
