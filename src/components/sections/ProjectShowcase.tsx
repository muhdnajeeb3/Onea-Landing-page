"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { showcaseProjects } from "@/data/cinematic";
import { getGsap, prefersReducedMotion } from "@/lib/gsap";
import { cn } from "@/lib/utils";

export function ProjectShowcase() {
  const rootRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const { gsap } = getGsap();
    const reduce = prefersReducedMotion();
    const panels = gsap.utils.toArray<HTMLElement>("[data-showcase-panel]");

    const ctx = gsap.context(() => {
      if (reduce) {
        panels.forEach((panel, i) => {
          gsap.set(panel, { opacity: i === 0 ? 1 : 0 });
        });
        return;
      }

      gsap.set(panels, { opacity: 0, scale: 1.04 });
      gsap.set(panels[0], { opacity: 1, scale: 1 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: () => `+=${window.innerHeight * showcaseProjects.length}`,
          pin: true,
          scrub: 0.7,
          anticipatePin: 1,
          onUpdate: (self) => {
            const index = Math.min(
              showcaseProjects.length - 1,
              Math.floor(self.progress * showcaseProjects.length),
            );
            setActive(index);
          },
        },
      });

      panels.forEach((panel, index) => {
        if (index === 0) return;
        tl.to(panels[index - 1], { opacity: 0, scale: 1.02, duration: 1 }, index)
          .fromTo(
            panel,
            { opacity: 0, scale: 1.08 },
            { opacity: 1, scale: 1, duration: 1 },
            index,
          );
      });
    }, root);

    return () => ctx.revert();
  }, []);

  const project = showcaseProjects[active];

  return (
    <section
      id="showcase"
      ref={rootRef}
      className="relative min-h-[100svh] overflow-hidden bg-ink"
    >
      <div className="absolute inset-0">
        {showcaseProjects.map((item, index) => (
          <div key={item.id} data-showcase-panel className="absolute inset-0">
            <Image
              src={item.image}
              alt={item.title}
              fill
              className="object-cover object-center brightness-[1.02] contrast-[1.02]"
              sizes="100vw"
              priority={index === 0}
            />
            {/* Soft left wash for type only — no top bar tint */}
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(8,8,7,0.32)_0%,rgba(8,8,7,0.08)_38%,transparent_68%)]" />
            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-[linear-gradient(180deg,transparent_0%,rgba(8,8,7,0.22)_100%)]" />
          </div>
        ))}
      </div>

      <div className="section-pad relative z-10 flex min-h-[100svh] flex-col justify-center py-28">
        <div className="max-w-xl">
          <p className="eyebrow">Masterpieces</p>
          <h2 className="display mt-5 text-[clamp(2.8rem,6vw,5.5rem)] tracking-[0.04em] text-cream uppercase">
            {project.title}
          </h2>
          <p className="mt-5 text-sm tracking-[0.2em] text-cream/70 uppercase">
            {project.location} · {project.status}
          </p>
        </div>

        <div className="absolute right-[clamp(1.25rem,4vw,4.5rem)] bottom-16 flex gap-3" aria-hidden>
          {showcaseProjects.map((item, index) => (
            <span
              key={item.id}
              className={cn(
                "h-1 w-8 transition-colors",
                index === active ? "bg-sand" : "bg-cream/30",
              )}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
