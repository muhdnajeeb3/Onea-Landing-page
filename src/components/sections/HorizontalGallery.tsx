"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { galleryProjects } from "@/data/cinematic";
import { getGsap, prefersReducedMotion } from "@/lib/gsap";

export function HorizontalGallery() {
  const rootRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const track = trackRef.current;
    if (!root || !track) return;

    const { gsap } = getGsap();
    const reduce = prefersReducedMotion();

    const ctx = gsap.context(() => {
      if (reduce) return;

      const getScroll = () =>
        Math.max(0, track.scrollWidth - window.innerWidth);

      gsap.to(track, {
        x: () => -getScroll(),
        ease: "none",
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: () => `+=${getScroll()}`,
          pin: true,
          scrub: 0.8,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="gallery"
      ref={rootRef}
      className="relative overflow-hidden border-y border-line bg-cream"
    >
      <div className="section-pad absolute top-10 left-0 z-10 md:top-14">
        <p className="eyebrow">Collection</p>
        <h2 className="display mt-3 text-3xl text-ink md:text-5xl">
          Scroll the horizon
        </h2>
      </div>

      <div
        ref={trackRef}
        className="flex h-[100svh] w-max items-end gap-6 px-[clamp(1.25rem,4vw,4.5rem)] pb-16 pt-36 md:gap-8 md:pb-20"
      >
        {galleryProjects.map((project) => (
          <article
            key={project.id}
            data-gallery-card
            className="relative h-[58vh] w-[78vw] shrink-0 overflow-hidden md:h-[64vh] md:w-[42vw] lg:w-[30vw]"
          >
            <Image
              src={project.image}
              alt={project.title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 78vw, 42vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
              <h3 className="display text-3xl text-cream md:text-4xl">
                {project.title}
              </h3>
              <p className="mt-2 text-xs tracking-[0.2em] text-cream/55 uppercase">
                {project.location}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
