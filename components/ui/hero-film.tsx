"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export function HeroFilm() {
  const film = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  const [failed, setFailed] = useState(false);
  const manualPause = useRef(false);

  useEffect(() => {
    const video = film.current!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    let visible = false;
    let timer: number;
    function update() {
      clearTimeout(timer);
      if (!visible || document.hidden || reduced.matches || connection?.saveData || manualPause.current) {
        video.pause();
        return;
      }
      timer = window.setTimeout(() => {
        if (!manualPause.current) video.play().catch(() => setPlaying(false));
      }, video.readyState ? 0 : 450);
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    observer.observe(video);
    document.addEventListener("visibilitychange", update);
    reduced.addEventListener("change", update);
    return () => {
      clearTimeout(timer);
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
      reduced.removeEventListener("change", update);
    };
  }, []);

  function toggle() {
    const video = film.current!;
    manualPause.current = !video.paused;
    if (manualPause.current) video.pause();
    else video.play().catch(() => setPlaying(false));
  }

  return (
    <div className="sculpture">
      <div className="film-layer" aria-hidden="true">
        <Image src="/orbit.webp" width={960} height={960} alt="" preload />
        <video ref={film} src="/orbit.mp4" preload="none" muted loop playsInline
          className={started && !failed ? "started" : ""}
          onPlaying={() => { setStarted(true); setPlaying(true); }}
          onPause={() => setPlaying(false)} onError={() => setFailed(true)} />
      </div>
      {!failed && <button className="film-control" type="button" onClick={toggle}
        aria-label={playing ? "Pause sculpture" : "Play sculpture"}>
        <i className={playing ? "pause" : "play"} />
      </button>}
    </div>
  );
}
