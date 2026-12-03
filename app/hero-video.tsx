"use client";

import { useEffect, useRef, useState } from "react";
import { IconPlayerPause, IconPlayerPlay } from "@tabler/icons-react";

export function HeroVideo() {
  const video = useRef<HTMLVideoElement>(null);
  const [allowMotion, setAllowMotion] = useState(false);
  const [inView, setInView] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  const autoPlay = useRef(true);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    const updateMotion = () => setAllowMotion(motion.matches && !connection?.saveData);
    updateMotion();
    motion.addEventListener("change", updateMotion);
    return () => motion.removeEventListener("change", updateMotion);
  }, []);

  useEffect(() => {
    const element = video.current;
    if (!element || !allowMotion) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.12 });
    observer.observe(element);
    return () => observer.disconnect();
  }, [allowMotion]);

  useEffect(() => {
    const element = video.current;
    if (!element) return;
    if (allowMotion && inView && autoPlay.current) {
      element.play().catch(() => {});
    } else {
      element.pause();
    }
  }, [allowMotion, inView]);

  function togglePlayback() {
    const element = video.current;
    if (!element) return;
    autoPlay.current = element.paused;
    if (autoPlay.current) {
      element.play().catch(() => {});
    } else {
      element.pause();
    }
  }

  return (
    <>
      <div className="hero-video-layer" aria-hidden="true">
        <video
          ref={video}
          className={allowMotion && started ? "hero-video is-ready" : "hero-video"}
          src={allowMotion ? "/oficina-hero.mp4" : undefined}
          preload="none"
          muted
          loop
          playsInline
          onPlaying={() => { setStarted(true); setPlaying(true); }}
          onPause={() => setPlaying(false)}
          onError={() => { setStarted(false); setPlaying(false); }}
        />
      </div>
      {allowMotion && (
        <button
          type="button"
          className="hero-video-toggle"
          onClick={togglePlayback}
          aria-label={playing ? "Pausar vídeo de fundo" : "Reproduzir vídeo de fundo"}
        >
          {playing ? <IconPlayerPause aria-hidden="true" size={18} /> : <IconPlayerPlay aria-hidden="true" size={18} />}
        </button>
      )}
    </>
  );
}
