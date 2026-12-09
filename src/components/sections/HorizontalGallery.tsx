"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { galleryProjects } from "@/data/cinematic";
import { getGsap, prefersReducedMotion } from "@/lib/gsap";

const DESKTOP_MQ = "(min-width: 768px)";

export function HorizontalGallery() {
  const rootRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const track = trackRef.current;
    if (!root || !track) return;

    const { gsap } = getGsap();
    const reduce = prefersReducedMotion();
    const media = window.matchMedia(DESKTOP_MQ);

    let ctx: ReturnType<typeof gsap.context> | null = null;

    const setupDesktop = () => {
      ctx?.revert();
      ctx = null;
      gsap.set(track, { clearProps: "transform" });

      if (reduce || !media.matches) return;

      ctx = gsap.context(() => {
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
    };

    setupDesktop();
    media.addEventListener("change", setupDesktop);
    window.addEventListener("resize", setupDesktop);

    return () => {
      media.removeEventListener("change", setupDesktop);
      window.removeEventListener("resize", setupDesktop);
      ctx?.revert();
      gsap.set(track, { clearProps: "transform" });
    };
  }, []);

  return (
    <section
      id="gallery"
      ref={rootRef}
      className="relative border-y border-line bg-cream md:overflow-hidden"
    >
      <div className="section-pad relative z-10 pt-10 md:absolute md:top-14 md:left-0 md:pt-0">
        <p className="eyebrow">Collection</p>
        <h2 className="display mt-3 text-3xl text-ink md:text-5xl">
          Scroll the horizon
        </h2>
      </div>

      {/* Mobile: native horizontal swipe */}
      <div
        data-lenis-prevent
        data-lenis-prevent-touch
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain px-[clamp(1.25rem,4vw,4.5rem)] pt-8 pb-12 [-ms-overflow-style:none] [scrollbar-width:none] touch-pan-x md:hidden [&::-webkit-scrollbar]:hidden"
        style={{ WebkitOverflowScrolling: "touch" }}
      >
        {galleryProjects.map((project) => (
          <GalleryCard
            key={project.id}
            project={project}
            className="h-[58vh] w-[78vw] shrink-0 snap-center"
          />
        ))}
      </div>

      {/* Desktop: GSAP scrub track */}
      <div
        ref={trackRef}
        className="hidden h-[100svh] w-max items-end gap-8 px-[clamp(1.25rem,4vw,4.5rem)] pt-36 pb-20 md:flex"
      >
        {galleryProjects.map((project) => (
          <GalleryCard
            key={project.id}
            project={project}
            className="h-[64vh] w-[42vw] shrink-0 lg:w-[30vw]"
          />
        ))}
      </div>
    </section>
  );
}

function GalleryCard({
  project,
  className,
}: {
  project: (typeof galleryProjects)[number];
  className: string;
}) {
  return (
    <article className={`relative overflow-hidden ${className}`}>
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
  );
}
