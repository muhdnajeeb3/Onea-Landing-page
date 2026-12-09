"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { CallbackButton } from "@/components/callback/CallbackButton";
import { editorialBlocks } from "@/data/cinematic";
import { PlotHoverMedia } from "@/components/ui/PlotHoverMedia";
import { getGsap, prefersReducedMotion } from "@/lib/gsap";
import { cn } from "@/lib/utils";

export function Editorial() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const { gsap } = getGsap();
    const reduce = prefersReducedMotion();

    const ctx = gsap.context(() => {
      if (reduce) {
        gsap.set("[data-editorial-reveal]", {
          opacity: 1,
          y: 0,
          clipPath: "none",
        });
        return;
      }

      gsap.utils
        .toArray<HTMLElement>("[data-editorial-block]")
        .forEach((block) => {
          const media = block.querySelector("[data-editorial-media]");
          const copy = block.querySelectorAll("[data-editorial-reveal]");

          if (media) {
            gsap.fromTo(
              media,
              { clipPath: "inset(8% 8% 8% 8%)", scale: 1.06 },
              {
                clipPath: "inset(0% 0% 0% 0%)",
                scale: 1,
                ease: "none",
                scrollTrigger: {
                  trigger: block,
                  start: "top 80%",
                  end: "top 30%",
                  scrub: true,
                },
              },
            );
          }

          gsap.fromTo(
            copy,
            { opacity: 0, y: 36 },
            {
              opacity: 1,
              y: 0,
              duration: 1,
              stagger: 0.12,
              ease: "power3.out",
              scrollTrigger: {
                trigger: block,
                start: "top 70%",
              },
            },
          );
        });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="editorial"
      ref={rootRef}
      className="border-y border-line bg-cream py-28 md:py-36"
    >
      <div className="section-pad space-y-28 md:space-y-36">
        {editorialBlocks.map((block) => (
          <article
            key={block.id}
            data-editorial-block
            className={cn(
              "grid items-center gap-10 lg:grid-cols-2 lg:gap-16",
              block.reverse && "lg:[&>*:first-child]:order-2",
            )}
          >
            {block.plotPlan ? (
              <PlotHoverMedia
                photo={block.image}
                plan={block.plotPlan}
                alt={block.title}
              />
            ) : (
              <div className="relative aspect-[5/4] overflow-hidden">
                <div data-editorial-media className="absolute inset-0">
                  <Image
                    src={block.image}
                    alt=""
                    fill
                    className="object-cover object-center brightness-[1.03] contrast-[1.04]"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
              </div>
            )}

            <div>
              <p data-editorial-reveal className="eyebrow opacity-0">
                {block.eyebrow}
              </p>
              <h2
                data-editorial-reveal
                className="display mt-5 text-4xl text-ink opacity-0 md:text-6xl"
              >
                {block.title}
              </h2>
              <p
                data-editorial-reveal
                className="mt-6 max-w-md text-base leading-relaxed text-mist opacity-0 md:text-lg"
              >
                {block.body}
              </p>
              <CallbackButton
                data-editorial-reveal
                className="mt-8 inline-flex items-center gap-2 text-sm tracking-[0.16em] text-sand uppercase opacity-0 transition-colors hover:text-ink"
              >
                Enquire
                <span aria-hidden>→</span>
              </CallbackButton>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
