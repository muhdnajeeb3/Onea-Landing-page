"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { parallaxFrames } from "@/data/cinematic";
import { getGsap, prefersReducedMotion } from "@/lib/gsap";

export function ParallaxFrames() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const { gsap } = getGsap();
    const reduce = prefersReducedMotion();

    const ctx = gsap.context(() => {
      if (reduce) return;

      gsap.utils.toArray<HTMLElement>("[data-parallax-frame]").forEach((frame) => {
        const speed = Number(frame.dataset.speed || 0.1);
        const media = frame.querySelector("[data-parallax-media]");

        gsap.fromTo(
          frame,
          { y: speed * 120 },
          {
            y: speed * -120,
            ease: "none",
            scrollTrigger: {
              trigger: frame,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );

        if (media) {
          gsap.fromTo(
            media,
            { scale: 1.12 },
            {
              scale: 1,
              ease: "none",
              scrollTrigger: {
                trigger: frame,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            },
          );
        }
      });

      gsap.fromTo(
        "[data-parallax-heading]",
        { opacity: 0, y: 36 },
        {
          opacity: 1,
          y: 0,
          duration: 1.1,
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
      ref={rootRef}
      className="relative overflow-hidden border-y border-line bg-cream py-28 md:py-36"
    >
      <div className="section-pad mb-16 md:mb-24">
        <p className="eyebrow">Architecture</p>
        <h2
          data-parallax-heading
          className="display mt-5 max-w-3xl text-4xl text-ink opacity-0 md:text-6xl"
        >
          Forms that hold light and time.
        </h2>
      </div>

      <div className="section-pad grid grid-cols-12 gap-5 md:gap-8">
        {parallaxFrames.map((frame) => (
          <div
            key={frame.id}
            data-parallax-frame
            data-speed={frame.speed}
            className={`relative overflow-hidden ${frame.className}`}
          >
            <div
              data-parallax-media
              className="absolute inset-0 will-transform"
            >
              <Image
                src={frame.src}
                alt={frame.alt}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 60vw"
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
