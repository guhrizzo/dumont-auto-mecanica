"use client";

import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

export function Motion() {
  const overlay = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const desktop = window.matchMedia("(pointer: fine)").matches;
      const lenis = desktop ? new Lenis({ anchors: true }) : null;
      const tick = (time: number) => lenis?.raf(time * 1000);

      if (lenis) {
        lenis.on("scroll", ScrollTrigger.update);
        gsap.ticker.add(tick);
      }

      if (overlay.current && window.scrollY < 40 && !window.location.hash && !sessionStorage.getItem("dumont-intro")) {
        setPlaying(true);
        sessionStorage.setItem("dumont-intro", "1");
        gsap.timeline({ onComplete: () => setPlaying(false) })
          .set(overlay.current, { visibility: "visible" })
          .fromTo(".intro-bar", { scaleX: 0 }, { scaleX: 1, duration: 0.36, ease: "power2.out" })
          .to(overlay.current, { yPercent: -102, duration: 0.47, ease: "power3.inOut" })
          .from("[data-intro]", { y: 22, opacity: 0.5, duration: 0.55, stagger: 0.07, ease: "power3.out", clearProps: "transform,opacity" }, "-=0.26");
      }

      const nextSection = document.querySelector(".hero-reveal");
      if (nextSection) {
        gsap.to(".hero-visual, .hero-video-layer", {
          yPercent: -5,
          ease: "none",
          scrollTrigger: { trigger: nextSection, start: "top bottom", end: "top 36%", scrub: true },
        });
      }

      for (const element of gsap.utils.toArray<HTMLElement>("[data-reveal]")) {
        if (element.getBoundingClientRect().top <= window.innerHeight) continue;
        gsap.from(element, {
          y: 28, opacity: 0.65, duration: 0.65, ease: "power2.out", clearProps: "transform,opacity",
          scrollTrigger: { trigger: element, start: "top 94%", once: true },
        });
      }

      return () => {
        gsap.ticker.remove(tick);
        lenis?.destroy();
        setPlaying(false);
      };
    });

    return () => media.revert();
  }, []);

  return <div ref={overlay} className="intro-screen" data-playing={playing} aria-hidden="true"><div className="intro-brand display">DUMONT<div className="intro-track"><div className="intro-bar" /></div></div></div>;
}
