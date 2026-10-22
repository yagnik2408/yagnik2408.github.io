import Link from "next/link";
import { NAV, PERSON } from "@/constants/site";

export function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-obsidian/70 backdrop-blur-md">
      <nav aria-label="Primary" className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-10">
        <Link href="/" className="display text-lg tracking-wide text-ivory">
          Yagnik Domadiya
        </Link>
        <ul className="hidden items-center gap-8 text-sm text-ash md:flex">
          {NAV.map((n) => (
            <li key={n.href}>
              <Link href={n.href} className="transition-colors hover:text-ivory">{n.label}</Link>
            </li>
          ))}
          <li>
            <a href={PERSON.resume} download className="rounded-full border border-gold/60 px-4 py-1.5 text-gold transition-colors hover:bg-gold hover:text-obsidian">
              Résumé
            </a>
          </li>
        </ul>
        <details className="group relative md:hidden">
          <summary className="cursor-pointer list-none rounded-full border border-line px-4 py-1.5 text-sm text-ivory [&::-webkit-details-marker]:hidden">
            Menu
          </summary>
          <ul className="absolute right-0 mt-3 w-48 rounded-xl border border-line bg-panel p-2 text-sm shadow-2xl">
            {NAV.map((n) => (
              <li key={n.href}><Link href={n.href} className="block rounded-lg px-3 py-2 text-ivory hover:bg-white/5">{n.label}</Link></li>
            ))}
            <li><a href={PERSON.resume} download className="block rounded-lg px-3 py-2 text-gold hover:bg-white/5">Download résumé</a></li>
          </ul>
        </details>
      </nav>
    </header>
  );
}
