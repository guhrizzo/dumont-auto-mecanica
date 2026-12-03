"use client";

import { useEffect, useRef, useState } from "react";
import { IconBrandWhatsapp } from "@tabler/icons-react";

export function FloatingWhatsApp({ href }: { href: string }) {
  const heroArea = useRef<HTMLSpanElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!heroArea.current) return;
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(!entry.isIntersecting && entry.boundingClientRect.bottom <= 0);
    });
    observer.observe(heroArea.current);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <span ref={heroArea} className="hero-visibility-area" aria-hidden="true" />
      <a
        className="floating-whatsapp"
        data-visible={visible}
        inert={!visible}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar com a Dumont pelo WhatsApp"
      >
        <IconBrandWhatsapp aria-hidden="true" size={30} stroke={1.7} />
      </a>
    </>
  );
}
