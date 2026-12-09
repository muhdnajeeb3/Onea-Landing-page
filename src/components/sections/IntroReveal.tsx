"use client";

import { useEffect, useRef } from "react";
import { getGsap, prefersReducedMotion } from "@/lib/gsap";

export function IntroReveal() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const { gsap } = getGsap();
    const reduce = prefersReducedMotion();

    const ctx = gsap.context(() => {
      if (reduce) {
        gsap.set("[data-intro-reveal]", { opacity: 1, y: 0 });
        return;
      }

      gsap.fromTo(
        "[data-intro-reveal]",
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.95,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: root,
            start: "top 75%",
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
      className="relative bg-cream py-12 md:py-20"
    >
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden
        style={{
          background:
            "radial-gradient(ellipse at 12% 20%, rgba(184,149,106,0.14) 0%, transparent 48%), radial-gradient(ellipse at 88% 80%, rgba(42,90,110,0.07) 0%, transparent 42%)",
        }}
      />
      <div className="section-pad relative z-10 w-full">
        <p data-intro-reveal className="eyebrow mb-4 opacity-0">
          The Onea perspective
        </p>
        <h2
          data-intro-reveal
          className="display max-w-4xl text-[clamp(2rem,5.8vw,4.75rem)] text-ink opacity-0"
        >
          A vision beyond property, beyond place — where craftsmanship elevates
          everyday living.
        </h2>
        <p
          data-intro-reveal
          className="mt-5 max-w-xl text-base leading-relaxed text-mist opacity-0 md:mt-6 md:text-lg"
        >
          Imagining the extraordinary and composing it into residences that feel
          inevitable — serene, exacting, and unmistakably Dubai.
        </p>
      </div>
    </section>
  );
}
