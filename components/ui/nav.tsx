"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import { NAV, PERSON } from "@/constants/site";

function toggleTheme() {
  const root = document.documentElement;
  const theme = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = theme;
  try {
    localStorage.setItem("portfolio-theme", theme);
  } catch {
    // Private sessions may only allow an in-memory preference.
  }
}

export function Nav() {
  const current = usePathname();
  const menu = useRef<HTMLDetailsElement>(null);

  const links = NAV.map(({ href, label }) => {
    const active = current === href || (href !== "/" && current.startsWith(href + "/"));
    return (
      <li key={href}>
        <Link aria-current={active ? "page" : undefined} href={href}>{label}</Link>
      </li>
    );
  });

  return (
    <header className="masthead">
      <nav aria-label="Primary" className="shell">
        <Link href="/" className="brand" aria-label={PERSON.name}>YD<span>.</span></Link>
        <ul className="desktop-links">{links}</ul>
        <div className="nav-actions">
          <button className="theme-switch" onClick={toggleTheme} type="button">
            <span className="day"><span className="sr-only">Switch to dark theme</span><i /></span>
            <span className="night"><span className="sr-only">Switch to light theme</span><span aria-hidden>☀</span></span>
          </button>
          <a href={PERSON.resume} className="nav-resume" download>Résumé <span aria-hidden>↓</span></a>
          <details ref={menu} className="mobile-links" onKeyDown={e => {
            if (e.key === "Escape") {
              e.currentTarget.open = false;
              e.currentTarget.querySelector("summary")?.focus();
            }
          }} onBlur={e => {
            if (!e.currentTarget.contains(e.relatedTarget)) e.currentTarget.open = false;
          }}>
            <summary>Menu</summary>
            <ul onClick={() => { if (menu.current) menu.current.open = false; }}>
              {links}
              <li><a href={PERSON.resume} download>Download résumé ↓</a></li>
            </ul>
          </details>
        </div>
      </nav>
    </header>
  );
}
