import type { Metadata } from "next";
import { CAPABILITIES, CERTIFICATIONS, EDUCATION, EXPERIENCE, PRINCIPLES } from "@/constants/profile";

export const metadata: Metadata = {
  title: "About",
  description: "Engineering approach, employment history, education and technical capabilities of Yagnik Domadiya, machine learning engineer.",
  alternates: { canonical: "/about" },
};

export default function About() {
  return (
    <div className="px-5 pb-24 pt-32 md:px-10">
      <div className="mx-auto max-w-5xl">
        <p className="eyebrow">About</p>
        <h1 className="display mt-3 text-5xl md:text-6xl">How I work</h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ash">At uClockit HR, I work on what happens between a question and an answer. My master’s project took me into a different kind of decision. Who can cover a shift, which rules have to hold, and where can a planner make a trade-off?</p>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {PRINCIPLES.map((p) => (
            <div key={p.title} className="reveal">
              <h2 className="display text-xl text-gold">{p.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-ash">{p.body}</p>
            </div>
          ))}
        </div>

        <section className="reveal mt-20 border-t border-line pt-10">
          <h2 className="eyebrow">Experience</h2>
          <h3 className="display mt-3 text-3xl">{EXPERIENCE.title}, {EXPERIENCE.company}</h3>
          <p className="mt-1 text-ash">{EXPERIENCE.period}</p>
          <ul className="mt-6 space-y-3 text-ash">
            {EXPERIENCE.points.map((t) => <li key={t} className="leading-relaxed">{t}</li>)}
          </ul>
        </section>

        <section className="reveal mt-16 border-t border-line pt-10">
          <h2 className="eyebrow">Education and certifications</h2>
          <ul className="mt-6 space-y-5">
            {EDUCATION.map((e) => (
              <li key={e.award} className="flex flex-col justify-between gap-1 md:flex-row">
                <div><p className="text-ivory">{e.award}</p><p className="text-sm text-ash">{e.school}{e.note ? ` · ${e.note}` : ""}</p></div>
                <p className="text-sm text-gold">{e.year}</p>
              </li>
            ))}
          </ul>
          <ul className="mt-6 space-y-2 text-sm text-ash">{CERTIFICATIONS.map((c) => <li key={c}>{c}</li>)}</ul>
        </section>

        <section className="reveal mt-16 border-t border-line pt-10">
          <h2 className="eyebrow">Capabilities</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            {CAPABILITIES.map((c) => (
              <div key={c.title}>
                <h3 className="text-ivory">{c.title}</h3>
                <p className="mt-1 text-sm text-ash">{c.items.join(" · ")}</p>
              </div>
            ))}
          </div>
          <p className="mt-10 text-sm text-ash">Languages: English, Hindi, Gujarati.</p>
        </section>
      </div>
    </div>
  );
}
