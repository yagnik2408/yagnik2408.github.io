"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

export function RevealRoot() {
  const pathname = usePathname();
  useEffect(() => {
    if (!window.IntersectionObserver || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          observer.unobserve(entry.target);
        }
      }
    });
    document.querySelectorAll(".reveal:not(.in)").forEach(node => observer.observe(node));
    return () => observer.disconnect();
  }, [pathname]);
  return null;
}
