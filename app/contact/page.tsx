import type { Metadata } from "next";
import { PERSON } from "@/constants/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Email, phone, LinkedIn and GitHub for Yagnik Domadiya, plus a résumé download.",
  alternates: { canonical: "/contact" },
};

const rows = [
  { label: "Email", value: PERSON.email, href: `mailto:${PERSON.email}` },
  { label: "Phone", value: PERSON.phone, href: PERSON.phoneHref },
  { label: "LinkedIn", value: "linkedin.com/in/yagnikdomadiya", href: PERSON.linkedin },
  { label: "GitHub", value: "github.com/yagnik2408", href: PERSON.github },
  { label: "Résumé", value: "Download PDF", href: PERSON.resume },
] as const;

export default function Contact() {
  return (
    <div className="px-5 pb-24 pt-32 md:px-10">
      <div className="mx-auto max-w-4xl">
        <p className="eyebrow">Contact</p>
        <h1 className="display mt-3 text-5xl md:text-6xl">Let’s talk</h1>
        <p className="mt-5 max-w-xl text-ash">Email is the most reliable way to reach me. I’m based in {PERSON.location}.</p>
        <ul className="mt-12 divide-y divide-line border-y border-line">
          {rows.map((r) => {
            const external = r.href.startsWith("http");
            return (
              <li key={r.label}>
                <a
                  href={r.href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  {...(r.label === "Résumé" ? { download: true } : {})}
                  className="group flex flex-col md:flex-row md:items-center justify-between gap-2 py-6 transition-colors hover:text-gold"
                >
                  <span className="eyebrow">{r.label}</span>
                  <span className="display break-all text-lg md:text-3xl">{r.value} <span aria-hidden className="text-gold transition-transform group-hover:translate-x-1">→</span></span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
