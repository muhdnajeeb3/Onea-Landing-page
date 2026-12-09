"use client";

import { useEffect, useRef } from "react";
import { CountUp } from "@/components/ui/CountUp";
import { getGsap, prefersReducedMotion } from "@/lib/gsap";

const storyStats = [
  { id: "destinations", value: "03", label: "Destinations" },
  { id: "masterpieces", value: "18", label: "Masterpieces" },
  { id: "portfolio", value: "$10bn", label: "Portfolio" },
] as const;

export function StoryStats() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const { gsap } = getGsap();
    const reduce = prefersReducedMotion();

    const ctx = gsap.context(() => {
      if (reduce) {
        gsap.set("[data-story-reveal]", { opacity: 1, y: 0 });
        return;
      }

      gsap.fromTo(
        "[data-story-reveal]",
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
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
      id="story-stats"
      ref={rootRef}
      className="border-y border-line bg-cream-elevated py-12 md:py-16"
    >
      <div className="section-pad mx-auto max-w-5xl text-center">
        <p data-story-reveal className="eyebrow opacity-0">
          Our story
        </p>
        <h2
          data-story-reveal
          className="display mt-5 text-4xl tracking-[0.04em] text-ink uppercase opacity-0 md:text-6xl"
        >
          Orchestrating place and purpose
        </h2>
        <p
          data-story-reveal
          className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-mist opacity-0 md:text-lg"
        >
          Driven by craft, we shape residential destinations that frame Dubai’s
          skyline — spaces where architecture, landscape, and everyday ritual
          meet with quiet intention.
        </p>

        <div
          data-story-reveal
          className="mt-10 grid grid-cols-1 divide-y divide-line border-t border-line opacity-0 md:mt-14 md:grid-cols-3 md:divide-x md:divide-y-0"
        >
          {storyStats.map((stat) => (
            <div
              key={stat.id}
              className="px-2 py-10 text-left md:px-10 md:py-12 md:first:pl-0 md:last:pr-0"
            >
              <p className="display text-5xl text-ink md:text-6xl lg:text-7xl">
                <CountUp value={stat.value} />
              </p>
              <p className="mt-3 text-sm tracking-[0.04em] text-mist">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
