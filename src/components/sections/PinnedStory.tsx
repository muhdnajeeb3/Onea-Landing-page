"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { storySlides } from "@/data/cinematic";
import { getGsap, prefersReducedMotion } from "@/lib/gsap";

export function PinnedStory() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const { gsap } = getGsap();
    const reduce = prefersReducedMotion();
    const slides = gsap.utils.toArray<HTMLElement>("[data-story-slide]");
    const images = gsap.utils.toArray<HTMLElement>("[data-story-image]");

    const ctx = gsap.context(() => {
      if (reduce || slides.length < 2) {
        gsap.set(slides, { opacity: 1, y: 0 });
        gsap.set(images[0], { opacity: 1, scale: 1 });
        images.slice(1).forEach((img) => gsap.set(img, { opacity: 0 }));
        return;
      }

      gsap.set(slides, { opacity: 0, y: 28 });
      gsap.set(slides[0], { opacity: 1, y: 0 });
      gsap.set(images, { opacity: 0, scale: 1.08 });
      gsap.set(images[0], { opacity: 1, scale: 1 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: () => `+=${window.innerHeight * (slides.length + 0.35)}`,
          pin: true,
          scrub: 0.65,
          anticipatePin: 1,
        },
      });

      slides.forEach((_, index) => {
        if (index === 0) return;
        const at = index;

        tl.to(
          slides[index - 1],
          { opacity: 0, y: -24, duration: 0.85 },
          at,
        )
          .to(
            images[index - 1],
            { opacity: 0, scale: 1.05, duration: 0.85 },
            at,
          )
          .fromTo(
            slides[index],
            { opacity: 0, y: 32 },
            { opacity: 1, y: 0, duration: 0.85 },
            at,
          )
          .fromTo(
            images[index],
            { opacity: 0, scale: 1.1 },
            { opacity: 1, scale: 1, duration: 0.95 },
            at,
          );
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="story"
      ref={rootRef}
      className="relative min-h-[100svh] overflow-hidden bg-ink"
    >
      <div className="absolute inset-0">
        {storySlides.map((slide, index) => (
          <div
            key={slide.id}
            data-story-image
            className="absolute inset-0"
            style={{ zIndex: index + 1 }}
          >
            <Image
              src={slide.image}
              alt=""
              fill
              className="object-cover"
              sizes="100vw"
              priority={index === 0}
            />
            <div className="absolute inset-0 bg-ink/35" />
          </div>
        ))}
      </div>

      <div className="section-pad relative z-10 flex min-h-[100svh] items-end pb-20 pt-32 md:items-center md:pb-24">
        <div className="relative max-w-xl">
          {storySlides.map((slide) => (
            <div
              key={slide.id}
              data-story-slide
              className="absolute inset-x-0 top-0"
            >
              <p className="eyebrow">{slide.eyebrow}</p>
              <h2 className="display mt-5 text-4xl text-cream md:text-6xl lg:text-7xl">
                {slide.title}
              </h2>
              <p className="mt-6 max-w-md text-base leading-relaxed text-cream/65 md:text-lg">
                {slide.body}
              </p>
            </div>
          ))}
          <div className="invisible pointer-events-none" aria-hidden>
            <p className="eyebrow">{storySlides[0].eyebrow}</p>
            <h2 className="display mt-5 text-4xl md:text-6xl lg:text-7xl">
              {storySlides[0].title}
            </h2>
            <p className="mt-6 max-w-md text-base md:text-lg">
              {storySlides[0].body}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
