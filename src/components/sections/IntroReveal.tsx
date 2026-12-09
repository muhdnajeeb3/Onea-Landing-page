"use client";

import { useEffect, useRef } from "react";
import { getGsap, prefersReducedMotion } from "@/lib/gsap";

const lines = [
  "A vision beyond property,",
  "beyond place — where",
  "craftsmanship elevates",
  "everyday living.",
];

export function IntroReveal() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const { gsap } = getGsap();
    const reduce = prefersReducedMotion();

    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray<HTMLElement>("[data-intro-line]");

      if (reduce) {
        gsap.set(items, { y: 0, opacity: 1 });
        return;
      }

      gsap.fromTo(
        items,
        { y: "110%", opacity: 0 },
        {
          y: "0%",
          opacity: 1,
          duration: 1.15,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: root,
            start: "top 70%",
            toggleActions: "play none none reverse",
          },
        },
      );

      gsap.fromTo(
        "[data-intro-sub]",
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: root,
            start: "top 55%",
          },
        },
      );
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="intro"
      ref={rootRef}
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-cream py-28 md:py-36"
    >
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden
        style={{
          background:
            "radial-gradient(ellipse at 12% 20%, rgba(184,149,106,0.16) 0%, transparent 48%), radial-gradient(ellipse at 88% 80%, rgba(42,90,110,0.08) 0%, transparent 42%)",
        }}
      />
      <div className="section-pad relative z-10 w-full">
        <p className="eyebrow mb-10">The Onea perspective</p>
        <h2 className="display max-w-5xl text-[clamp(2.8rem,7.5vw,6.5rem)] text-ink">
          {lines.map((line) => (
            <span key={line} className="clip-reveal block">
              <span data-intro-line className="block opacity-0">
                {line}
              </span>
            </span>
          ))}
        </h2>
        <p
          data-intro-sub
          className="mt-12 max-w-xl text-base leading-relaxed text-mist opacity-0 md:text-lg"
        >
          Imagining the extraordinary and composing it into residences that feel
          inevitable — serene, exacting, and unmistakably Dubai.
        </p>
      </div>
    </section>
  );
}
