import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LazyScene } from "@/components/scene/lazy-scene";
import { PROJECTS, getProject } from "@/constants/projects";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.summary,
    alternates: { canonical: `/projects/${p.slug}` },
    openGraph: { title: p.title, description: p.summary, url: `/projects/${p.slug}` },
  };
}

function Section({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <section className="reveal grid gap-6 border-t border-line py-10 md:grid-cols-12">
      <h2 className="md:col-span-4">
        <span className="eyebrow block">{String(n).padStart(2, "0")}</span>
        <span className="display mt-2 block text-2xl text-ivory">{title}</span>
      </h2>
      <div className="md:col-span-8">{children}</div>
    </section>
  );
}

const Bullets = ({ items }: { items: string[] }) => (
  <ul className="space-y-3 text-ash">
    {items.map((t) => (
      <li key={t} className="flex gap-3 leading-relaxed"><span aria-hidden className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold" />{t}</li>
    ))}
  </ul>
);

export default async function CaseStudy({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  const s = p.study;
  const idx = PROJECTS.indexOf(p);
  const next = PROJECTS[(idx + 1) % PROJECTS.length];

  return (
    <article className="px-5 pb-24 pt-28 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Link href="/projects" className="text-sm text-ash hover:text-ivory">← All projects</Link>
        <header className="relative isolate mt-8 grid items-center gap-8 overflow-hidden rounded-3xl border border-line bg-panel p-8 md:grid-cols-2 md:p-12">
          <div>
            <p className="eyebrow">{p.kind} · {p.category}</p>
            <h1 className="display mt-4 text-4xl leading-tight md:text-6xl">{p.title}</h1>
            <p className="mt-4 text-lg text-ash">{p.subtitle}</p>
            <p className="mt-4 inline-block rounded-full border border-gold/40 px-4 py-1.5 text-xs text-gold">{p.status}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              {p.repo ? (
                <a href={p.repo} target="_blank" rel="noopener noreferrer" className="rounded-full bg-gold px-6 py-2.5 text-sm font-medium text-obsidian">View source on GitHub ↗</a>
              ) : (
                <span className="rounded-full border border-line px-6 py-2.5 text-sm text-ash">{p.repoNote ?? "No public repository"}</span>
              )}
            </div>
            <ul className="mt-8 flex flex-wrap gap-2">
              {p.stack.map((t) => <li key={t} className="rounded-full border border-line px-3 py-1 text-xs text-ash">{t}</li>)}
            </ul>
          </div>
          <LazyScene kind={p.visual} className="relative h-72 md:h-96" />
        </header>

        <div className="mt-8">
          <Section n={1} title="Problem and context"><p className="leading-relaxed text-ash">{s.problem}</p></Section>
          <Section n={2} title="My role"><Bullets items={s.role} /></Section>
          <Section n={3} title="Requirements and constraints">
            {s.constraints.length ? <Bullets items={s.constraints} /> : <p className="text-ash">No formal constraints were documented.</p>}
          </Section>
          <Section n={4} title="Architecture">
            <ol className="space-y-0">
              {s.architecture.map((a, i) => (
                <li key={a.step} className="relative flex gap-5 pb-6 last:pb-0">
                  <span className="relative flex flex-col items-center">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-gold/60 text-xs text-gold">{i + 1}</span>
                    {i < s.architecture.length - 1 && <span className="mt-1 w-px flex-1 bg-line" />}
                  </span>
                  <div>
                    <h3 className="text-ivory">{a.step}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-ash">{a.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Section>
          <Section n={5} title="Technical decisions">
            {s.decisions.length ? (
              <dl className="space-y-5">
                {s.decisions.map((d) => (
                  <div key={d.choice}>
                    <dt className="text-ivory">{d.choice}</dt>
                    <dd className="mt-1 text-sm leading-relaxed text-ash">{d.why}</dd>
                  </div>
                ))}
              </dl>
            ) : (
              <p className="text-ash">No decision log is published for this project.</p>
            )}
          </Section>
          <Section n={6} title="Implementation"><Bullets items={s.implementation} /></Section>
          <Section n={7} title="Evaluation and verified results">
            <h3 className="eyebrow">Verified</h3>
            <div className="mt-3">{s.verified.length ? <Bullets items={s.verified} /> : <p className="text-ash">No quantitative result is claimed.</p>}</div>
            {s.notVerified.length > 0 && (
              <>
                <h3 className="eyebrow mt-8">Not verified or not published</h3>
                <div className="mt-3"><Bullets items={s.notVerified} /></div>
              </>
            )}
          </Section>
          <Section n={8} title="Failure modes, limitations and lessons"><Bullets items={s.limitations} /></Section>
          <Section n={9} title="Source and related material">
            {p.repo ? (
              <a href={p.repo} target="_blank" rel="noopener noreferrer" className="text-gold underline-offset-4 hover:underline">{p.repo.replace("https://", "")} ↗</a>
            ) : (
              <p className="text-ash">{p.repoNote ?? "No public repository."}</p>
            )}
          </Section>
        </div>

        <nav aria-label="Next project" className="mt-12 border-t border-line pt-8">
          <p className="eyebrow">Next project</p>
          <Link href={`/projects/${next.slug}`} className="display mt-2 inline-block text-3xl text-ivory hover:text-gold">{next.title} →</Link>
        </nav>
      </div>
    </article>
  );
}
