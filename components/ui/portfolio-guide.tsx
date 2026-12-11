"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { PROJECTS } from "@/constants/projects";
import { CAPABILITIES, EDUCATION, EXPERIENCE } from "@/constants/profile";
import { PERSON } from "@/constants/site";

type Answer = { body: string; href: string; label: string };
const unknown = { body: "I couldn’t find a published answer. You can ask Yagnik directly.", href: "/contact", label: "Contact Yagnik" };
const topics = [
  { terms: /\b(email|contact|reach|phone|hire)\b/, body: `Reach Yagnik at ${PERSON.email}.`, href: "/contact", label: "Contact details" },
  { terms: /résumé|\b(resume|cv)\b/i, body: "Download Yagnik’s résumé for his experience and education.", href: PERSON.resume, label: "Open résumé" },
  { terms: /\b(education|degree|study|university|cgpa)\b/, body: EDUCATION.map(e => `${e.award}, ${e.school} (${e.year})`).join(". "), href: "/about", label: "Education" },
  { terms: /\b(skill|skills|stack|technologies|tools)\b/, body: CAPABILITIES.map(c => c.items.slice(0, 2).join(", ")).join(" · "), href: "/about", label: "Technical capabilities" },
  { terms: /\b(experience|employer|recruiter|job|workplace|background)\b/, body: `${PERSON.name} is a ${EXPERIENCE.title} at ${EXPERIENCE.company}. ${EXPERIENCE.points[0]}`, href: "/about", label: "Experience" },
  { terms: /\b(location|based|live|located)\b/, body: `Yagnik is based in ${PERSON.location}.`, href: "/about", label: "View profile" },
  { terms: /\b(projects|portfolio)\b/, body: `Explore ${PROJECTS.length} case studies and filter by topic or tool.`, href: "/projects", label: "Explore projects" },
];

function answer(question: string): Answer {
  const q = question.toLowerCase().trim();
  if (/\b(revenue|funding|salary|valuation|customers|traction|arr|investors)\b/.test(q)) return unknown;
  const tokens = new Set(q.match(/[a-z0-9]+/g));
  const ranked = PROJECTS.map(p => {
    const words = p.title.toLowerCase().match(/[a-z0-9]+/g) ?? [];
    const score = words.reduce((s, w) => s + (tokens.has(w) && !["ai","with","a","system","assistant","prediction","analytics","generator"].includes(w) ? 1 : 0), 0);
    return { p, score };
  }).sort((a,b) => b.score - a.score);
  const p = ranked[0].score && ranked[0].score > ranked[1].score ? ranked[0].p :
    /\b(shipped|deployed|production|enterprise|business impact)\b/.test(q) ? PROJECTS.find(p => p.slug === "enterprise-ai-assistant") : undefined;
  if (p) {
    let body = p.summary;
    if (/\b(result|results|accuracy|impact|coverage|metrics|performance)\b/.test(q)) body = [...p.study.verified, ...p.study.notVerified].join(" ") || p.study.limitations.join(" ");
    else if (/\b(limitations|limits|risks|evaluation)\b/.test(q)) body = p.study.limitations.join(" ");
    else if (/\b(stack|tools|technologies)\b/.test(q)) body = p.stack.join(", ");
    else if (/\b(role|contribution|built|shipped)\b/.test(q)) body = p.study.role.join(" ");
    return { body: `${p.title}. ${body}`, href: `/projects/${p.slug}`, label: "Read case study" };
  }
  return topics.find(t => t.terms.test(q)) ?? unknown;
}

interface LocalModel {
  availability(): Promise<string>;
  create(options: { signal: AbortSignal }): Promise<{ prompt(input: string): Promise<string>; destroy(): void }>;
}

async function findPassage(question: string, fallback: Answer): Promise<Answer> {
  const model = (window as Window & { LanguageModel?: LocalModel }).LanguageModel;
  if (!model || await model.availability() !== "available") return fallback;
  const passages: Answer[] = [
    ...topics,
    ...PROJECTS.flatMap(p => [p.summary, p.study.role.join(" "), [...p.study.verified, ...p.study.notVerified].join(" "), p.study.limitations.join(" ")]
      .filter(Boolean).map(body => ({ body: `${p.title}. ${body}`, href: `/projects/${p.slug}`, label: "Read case study" }))),
  ];
  const session = await model.create({ signal: AbortSignal.timeout(12000) });
  try {
    const list = passages.map((p, i) => `${i}. ${p.body}`).join("\n");
    const id = (await session.prompt(`Select the passage that directly answers the question. Return only its integer index, or -1 if none answers.\nPassages:\n${list}\nQuestion: ${JSON.stringify(question)}`)).trim();
    return /^\d+$/.test(id) ? passages[Number(id)] ?? unknown : unknown;
  } finally {
    session.destroy();
  }
}

export function PortfolioGuide() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");
  const [result, setResult] = useState<Answer | null>(null);
  const request = useRef(0);
  async function ask(q: string) {
    if (!q.trim()) return;
    setQuery(q);
    const id = ++request.current;
    const fallback = answer(q);
    setResult(fallback);
    if (fallback !== unknown) return;
    try {
      const passage = await findPassage(q, fallback);
      if (id === request.current) setResult(passage);
    } catch {
      // The published-notes search also works on browsers without a local model.
    }
  }
  return <>
    <button type="button" className="guide-launch" onClick={() => dialog.current?.showModal()}>✦ Ask about Yagnik</button>
    <dialog ref={dialog} className="portfolio-guide" aria-labelledby="guide-heading">
      <div className="flex items-center justify-between gap-3">
        <h2 id="guide-heading" className="display text-2xl">Ask about Yagnik</h2>
        <button type="button" aria-label="Close guide" className="p-2" onClick={() => dialog.current?.close()}>✕</button>
      </div>
      <p className="mt-2 text-sm text-ash">Search Yagnik’s published project and profile notes.</p>
      <div className="my-5 flex flex-wrap gap-2">
        {["What has he shipped?", "Scheduler results", "Where is his résumé?"].map(q => <button key={q} className="rounded-full border border-line px-3 py-2 text-xs" onClick={() => ask(q)}>{q}</button>)}
      </div>
      <form className="flex gap-2" onSubmit={e => { e.preventDefault(); ask(query); }}>
        <input aria-label="Your question" className="min-w-0 flex-1 rounded-lg border border-line px-3 py-2" placeholder="Ask a question…" value={query} onChange={e => setQuery(e.target.value)} maxLength={400} />
        <button className="rounded-lg bg-gold px-3 text-obsidian" type="submit">Ask</button>
      </form>
      <div aria-live="polite">{result && <div className="mt-5 border-t border-line pt-4 text-sm leading-relaxed">
        <p>{result.body}</p><Link className="mt-3 inline-block text-gold underline" href={result.href} onClick={() => dialog.current?.close()}>{result.label} →</Link>
      </div>}</div>
    </dialog>
  </>;
}
