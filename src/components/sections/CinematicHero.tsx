"use client";

import { useEffect, useRef } from "react";
import { CallbackButton } from "@/components/callback/CallbackButton";
import { SITE } from "@/lib/constants";
import { getGsap, prefersReducedMotion } from "@/lib/gsap";

const V_CLIP =
  "polygon(50% 6%, 100% 100%, 56.5% 100%, 50% 58%, 43.5% 100%, 0% 100%)";

export function CinematicHero() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const { gsap } = getGsap();
    const reduce = prefersReducedMotion();

    const ctx = gsap.context(() => {
      gsap.set("[data-v-shape]", {
        scale: 0.4,
        opacity: 0,
        transformOrigin: "50% 62%",
      });
      gsap.set("[data-hero-tint]", { opacity: 0 });

      if (reduce) {
        gsap.set(["[data-hero-fade]", "[data-hero-line]"], {
          opacity: 1,
          y: 0,
          scaleY: 1,
        });
        return;
      }

      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .fromTo(
          "[data-hero-media]",
          { scale: 1.08 },
          { scale: 1, duration: 2.2, ease: "power2.out" },
          0,
        )
        .fromTo(
          "[data-hero-fade]",
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 1.1, stagger: 0.1 },
          0.35,
        )
        .fromTo(
          "[data-hero-line]",
          { scaleY: 0 },
          { scaleY: 1, duration: 0.9, ease: "power2.inOut" },
          1,
        );

      gsap
        .timeline({
          scrollTrigger: {
            trigger: root,
            start: "top top",
            end: "+=130%",
            pin: true,
            scrub: 0.75,
            anticipatePin: 1,
          },
        })
        .to(
          "[data-hero-copy]",
          { opacity: 0, y: -32, ease: "power2.in", duration: 0.35 },
          0,
        )
        .to("[data-hero-scroll]", { opacity: 0, duration: 0.2 }, 0)
        .to(
          "[data-hero-tint]",
          { opacity: 0.42, ease: "power1.out", duration: 0.55 },
          0.05,
        )
        .to(
          "[data-v-shape]",
          {
            opacity: 1,
            scale: 0.85,
            ease: "power2.out",
            duration: 0.4,
          },
          0.08,
        )
        .to(
          "[data-v-shape]",
          {
            scale: 2.75,
            ease: "power1.inOut",
            duration: 0.75,
          },
          0.4,
        )
        .to(
          "[data-hero-tint]",
          { opacity: 0.58, duration: 0.55 },
          0.45,
        )
        .to(
          "[data-v-shape]",
          {
            opacity: 0.35,
            duration: 0.45,
          },
          0.85,
        );
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      aria-label="Hero"
      className="relative h-[100svh] overflow-hidden bg-ink"
    >
      <div className="absolute inset-0 overflow-hidden">
        <div data-hero-media className="absolute inset-[-6%] will-transform">
          <video
            className="h-full w-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster="/images/hero/onea-hero-poster.jpg"
            aria-label="Palm Jebel Ali hero film"
          >
            <source src="/images/hero/banner-hero-q.mp4" type="video/mp4" />
          </video>
        </div>

        {/* Warm ink wash — deepens a little on scroll */}
        <div
          data-hero-tint
          className="pointer-events-none absolute inset-0 opacity-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(18,16,14,0.55) 0%, rgba(28,24,20,0.38) 45%, rgba(18,16,14,0.62) 100%)",
          }}
          aria-hidden
        />

        {/* Soft translucent V — gradient wash, video stays readable underneath */}
        <div
          data-v-shape
          className="pointer-events-none absolute inset-0 opacity-0 will-transform"
          style={{ clipPath: V_CLIP }}
          aria-hidden
        >
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(255,252,247,0.06) 0%, rgba(255,252,247,0.22) 42%, rgba(196,165,116,0.18) 100%)",
              backdropFilter: "blur(10px) saturate(1.05)",
              WebkitBackdropFilter: "blur(10px) saturate(1.05)",
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse at 50% 70%, rgba(255,255,255,0.2) 0%, transparent 55%)",
            }}
          />
          {/* Thin luminous edge along the V */}
          <div
            className="absolute inset-0 opacity-70"
            style={{
              boxShadow: "inset 0 0 0 1px rgba(255,252,247,0.22)",
            }}
          />
        </div>

        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(8,8,7,0.38)_0%,transparent_42%,rgba(8,8,7,0.55)_100%)]" />
      </div>

      <div
        data-hero-copy
        className="section-pad relative z-10 flex h-full flex-col justify-end pb-16 pt-32 md:pb-20 md:pt-40"
      >
        <p data-hero-fade className="eyebrow mb-6 text-sand opacity-0">
          {SITE.tagline}
        </p>
        <h1
          data-hero-fade
          className="display max-w-4xl text-[clamp(2.75rem,8vw,6.5rem)] text-cream opacity-0"
        >
          The art of elevated living.
        </h1>
        <p
          data-hero-fade
          className="mt-6 max-w-lg text-base leading-relaxed text-cream/65 opacity-0 md:mt-8 md:text-lg"
        >
          A cinematic collection of waterfront residences — crafted for those
          who measure luxury in light, silence, and lasting design.
        </p>
        <div data-hero-fade className="mt-10 flex flex-wrap gap-4 opacity-0">
          <a
            href="#residences"
            className="inline-flex items-center gap-2 bg-cream px-6 py-3.5 text-sm font-medium text-ink transition-colors hover:bg-sand"
          >
            Explore residences
            <span aria-hidden>→</span>
          </a>
          <CallbackButton className="inline-flex items-center gap-2 border border-cream/30 px-6 py-3.5 text-sm font-medium text-cream transition-colors hover:border-sand hover:text-sand" />
        </div>
      </div>

      <a
        data-hero-scroll
        href="#intro"
        className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-cream/55"
        aria-label="Scroll to explore"
      >
        <span className="text-[0.65rem] tracking-[0.28em] uppercase">
          Scroll
        </span>
        <span className="relative h-12 w-px overflow-hidden bg-cream/20">
          <span
            data-hero-line
            className="absolute inset-x-0 top-0 h-1/2 origin-top bg-sand"
          />
        </span>
      </a>
    </section>
  );
}
