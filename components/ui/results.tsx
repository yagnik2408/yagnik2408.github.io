"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

const results = [
  { title: "Projects documented", value: null, unit: "", note: "Explore the full collection", href: "/projects", chart: "tiles" },
  { title: "Shift coverage", value: 100, unit: "%", note: "One sample roster run", href: "/projects/ai-workforce-scheduler", chart: "ring" },
  { title: "Peak validation accuracy", value: 94.52, unit: "%", note: "3,743 images · epoch 20", href: "/projects/skin-care-assistant", chart: "bars" },
  { title: "Customer records", value: 60, unit: "K", note: "Segmentation · 17 features", href: "/projects/market-segmentation", chart: "dots" },
];

export function Results({ count }: { count: number }) {
  const section = useRef<HTMLElement>(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !window.IntersectionObserver) return;
    const sectionNode = section.current!;
    const counters = sectionNode.querySelectorAll<HTMLElement>("strong span");
    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      sectionNode.classList.add("counting");
      const start = performance.now();
      function tick(time: number) {
        const progress = Math.min(1, Math.max(0, (time - start) / 1100));
        counters.forEach((node, i) => {
          const value = results[i].value ?? count;
          node.textContent = (value * (1 - (1 - progress) ** 3)).toFixed(Number.isInteger(value) ? 0 : 2);
        });
        if (progress < 1) frame = requestAnimationFrame(tick);
      }
      frame = requestAnimationFrame(tick);
    });
    observer.observe(sectionNode);
    return () => { observer.disconnect(); cancelAnimationFrame(frame); };
  }, [count]);

  return (
    <section ref={section} aria-label="Project results" className="shell results">
      {results.map(({ title, value, unit, note, href, chart }) => (
        <Link key={href} className="metric" href={href} aria-label={`${title}, ${value ?? count}${unit}. ${note}`}>
          <strong><span>{value ?? count}</span>{unit}</strong>
          <div aria-hidden className={`glyph ${chart}`}>
            {chart !== "ring" && Array.from({ length: chart === "bars" ? 6 : 12 }, (_, i) =>
              <i key={i} style={{ animationDelay: `${i * 55}ms` }} />)}
          </div>
          <p>{title}</p>
          <small>{note}</small>
        </Link>
      ))}
    </section>
  );
}
