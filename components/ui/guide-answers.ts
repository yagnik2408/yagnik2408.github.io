import { PROJECTS } from "@/constants/projects";
import { CAPABILITIES, EDUCATION, EXPERIENCE } from "@/constants/profile";
import { PERSON } from "@/constants/site";

export type Answer = { body: string; href: string; label: string };
const unknown = { body: "I couldn’t find a published answer. You can ask Yagnik directly.", href: "/contact", label: "Contact Yagnik" };
const topics = [
  { terms: /\b(hello|hey|hi)\b/, body: "Hi! I’m Orbit, Yagnik’s portfolio guide. Ask me about his projects, skills or experience.", href: "/about", label: "About Yagnik" },
  { terms: /\b(github|source code|repositories)\b/, body: "Yagnik shares his public project repositories on GitHub.", href: PERSON.github, label: "Visit GitHub" },
  { terms: /\b(linkedin)\b/, body: "You can reach Yagnik on LinkedIn.", href: PERSON.linkedin, label: "Visit LinkedIn" },
  { terms: /\b(who is|about him|about yagnik|introduce|what does he do)\b/, body: `${PERSON.name} is a ${PERSON.role} in ${PERSON.location}. His work covers AI assistants, optimization and computer vision.`, href: "/about", label: "View profile" },
  { terms: /\b(availability|available|open to work)\b/, body: "Yagnik is open to machine learning and AI engineering roles. Email him to confirm timing.", href: "/contact", label: "Contact Yagnik" },
  { terms: /\b(strongest|best|featured|top)\b.*\bprojects?\b/, body: "Start with AI Workforce Scheduler for optimization, the RAG question generator for document retrieval, and Skin Care Assistant for computer vision.", href: "/#work", label: "See selected work" },
  { terms: /\b(email|contact|reach|phone|hire)\b/, body: `Reach Yagnik at ${PERSON.email}.`, href: "/contact", label: "Contact details" },
  { terms: /résumé|\b(resume|cv)\b/i, body: "Download Yagnik’s résumé for his experience and education.", href: PERSON.resume, label: "Open résumé" },
  { terms: /\b(education|degree|study|university|cgpa)\b/, body: EDUCATION.map(e => `${e.award}, ${e.school} (${e.year})`).join(". "), href: "/about", label: "Education" },
  { terms: /\b(skill|skills|stack|technologies|tools)\b/, body: CAPABILITIES.map(c => c.items.slice(0, 2).join(", ")).join(" · "), href: "/about", label: "Technical capabilities" },
  { terms: /\b(experience|employer|recruiter|job|workplace|background)\b/, body: `${PERSON.name} is a ${EXPERIENCE.title} at ${EXPERIENCE.company}. ${EXPERIENCE.points[0]}`, href: "/about", label: "Experience" },
  { terms: /\b(location|based|lives|located)\b/, body: `Yagnik is based in ${PERSON.location}.`, href: "/about", label: "View profile" },
  { terms: /\b(projects|portfolio)\b/, body: `Explore ${PROJECTS.length} case studies and filter by topic or tool.`, href: "/projects", label: "Explore projects" },
];

function answer(question: string): Answer {
  const q = question.toLowerCase().trim();
  if (/\b(revenue|funding|salary|valuation|customers|traction|arr|investors)\b/.test(q)) return unknown;
  const normalized = q.replace(/\b(optimization|scheduling|roster|shifts?)\b/g, "scheduler")
    .replace(/\b(clustering|k-means)\b/g, "segmentation")
    .replace(/\b(pdf generator|mcqs|faiss)\b/g, "mcq");
  const tokens = new Set(normalized.match(/[a-z0-9]+/g));
  const ranked = PROJECTS.map(p => {
    const words = p.title.toLowerCase().match(/[a-z0-9]+/g) ?? [];
    const ignored = ["ai", "with", "a", "system", "assistant", "prediction", "analytics", "generator"];
    const score = words.filter(word => tokens.has(word) && !ignored.includes(word)).length;
    return { p, score };
  }).sort((a,b) => b.score - a.score);
  const p = ranked[0].score > ranked[1].score ? ranked[0].p :
    /\b(shipped|deployed|production|enterprise|business impact)\b/.test(q) ? PROJECTS.find(p => p.slug === "enterprise-ai-assistant") : undefined;
  if (p) {
    let body = p.summary;
    if (/\b(result|results|accuracy|impact|coverage|metrics|performance)\b/.test(q)) {
      body = p.study.verified[0] ?? p.study.notVerified[0] ?? p.study.limitations[0] ?? p.summary;
      if (p.slug === "skin-care-assistant") body += " " + p.study.notVerified[0];
    } else if (/\b(limitations|limits|risks|evaluation)\b/.test(q)) body = p.study.limitations.join(" ");
    else if (/\b(stack|tools|technologies)\b/.test(q)) body = p.stack.join(", ");
    else if (/\b(role|contribution|built|shipped)\b/.test(q)) body = p.study.role.join(" ");
    return { body: `${p.title}. ${body}`, href: `/projects/${p.slug}`, label: "Read case study" };
  }
  const topic = topics.find(t => t.terms.test(q));
  if (topic) return { body: topic.body, href: topic.href, label: topic.label };
  const match = PROJECTS.find(p => p.stack.some(tool => tokens.has(tool.toLowerCase())));
  return match ? { body: `${match.title}. ${match.summary}`, href: `/projects/${match.slug}`, label: "Read case study" } : unknown;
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

export async function getReply(question: string, previousHref?: string): Promise<Answer> {
  const lastProject = PROJECTS.find(project => previousHref === `/projects/${project.slug}`);
  const followUp = /\b(its|this project|that project|it)\b/i.test(question)
    || /^(results|metrics|limitations|stack|tools|accuracy)\??$/i.test(question);
  const query = lastProject && followUp ? `${lastProject.title} ${question}` : question;
  const reply = answer(query);
  if (reply !== unknown) return reply;
  try {
    return await findPassage(query, unknown);
  } catch {
    return unknown;
  }
}
