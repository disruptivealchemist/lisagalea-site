"use client";

import { useRef, useEffect, useState } from "react";
import Image from "next/image";

export function ParallaxCard() {
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handleScroll = () => {
      if (motion.matches) {
        setOffset(0);
        return;
      }
      const rect = el.getBoundingClientRect();
      const elementCenter = rect.top + rect.height / 2;
      const screenCenter = window.innerHeight / 2;
      const distance = screenCenter - elementCenter;
      const progress = distance / window.innerHeight;
      setOffset(Math.max(-20, Math.min(20, progress * 40)));
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    motion.addEventListener("change", handleScroll);
    handleScroll();

    return () => {
      motion.removeEventListener("change", handleScroll);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div ref={ref} className="rounded-[28px] bg-grey-light p-6">
      <div className="relative h-40 overflow-hidden rounded-[20px] mb-4 bg-grey-light">
        <Image
          src="/images/sanctuary-retreat.jpg"
          alt="Sanctuary in the Pocket retreat"
          fill
          sizes="(min-width: 640px) 380px, 100vw"
          className="object-cover"
          style={{ transform: `translateY(${offset}px) scale(1.25)` }}
        />
      </div>
      <p className="bauhaus-kicker text-ink/80">Looking to Escape</p>
      <p className="mt-3 font-heading text-[1.5rem] uppercase leading-[0.95] tracking-[-0.04em] text-brand-black">
        Come Play in the Pocket
      </p>
      <p className="mt-3 font-body text-sm leading-relaxed text-ink/70">
        A place for team retreats in the Byron Hinterland, NSW.
      </p>
      <a
        href="https://sanctuaryinthepocket.com.au"
        target="_blank"
        rel="noopener noreferrer"
        className="btn mt-4 inline-block text-xs"
      >
        View Sanctuary
      </a>
    </div>
  );
}
