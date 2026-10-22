"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { SceneProps } from "./scenes";

// The Three.js chunk is only requested after the page is interactive and the visual is allowed to run.
const Scene = dynamic(() => import("./scenes"), { ssr: false });

let webgl: boolean | undefined;
function webglSnapshot() {
  if (webgl === undefined) {
    try {
      const c = document.createElement("canvas");
      webgl = Boolean(c.getContext("webgl2") || c.getContext("webgl"));
    } catch {
      webgl = false;
    }
  }
  return webgl;
}
const noopSubscribe = () => () => {};

function reducedSubscribe(cb: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}
const reducedSnapshot = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function LazyScene({ kind, className = "" }: { kind: SceneProps["kind"]; className?: string }) {
  const hostRef = useRef<HTMLDivElement>(null);
  const supported = useSyncExternalStore(noopSubscribe, webglSnapshot, () => false);
  const reduced = useSyncExternalStore(reducedSubscribe, reducedSnapshot, () => true);
  const [idle, setIdle] = useState(false);
  const [visible, setVisible] = useState(false);
  const [painted, setPainted] = useState(false);

  useEffect(() => {
    const go = () => setIdle(true);
    const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number };
    if (w.requestIdleCallback) {
      const id = w.requestIdleCallback(go, { timeout: 1200 });
      return () => (window as Window & { cancelIdleCallback?: (n: number) => void }).cancelIdleCallback?.(id);
    }
    const t = window.setTimeout(go, 500);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    const el = hostRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: "120px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const run = supported && !reduced && idle;

  return (
    <div ref={hostRef} className={className} aria-hidden="true">
      <div className={`poster absolute inset-0 transition-opacity duration-1000 ${painted ? "opacity-0" : "opacity-100"}`} />
      {run && (
        <div className="absolute inset-0">
          <Scene kind={kind} active={visible} onReady={() => setPainted(true)} />
        </div>
      )}
    </div>
  );
}
