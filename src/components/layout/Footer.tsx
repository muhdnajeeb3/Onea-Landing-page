"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { CurrencySelect } from "@/components/currency/CurrencySelect";
import { SITE } from "@/lib/constants";
import { Logo } from "@/components/ui/Logo";
import { getGsap, prefersReducedMotion } from "@/lib/gsap";

export function Footer() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const { gsap } = getGsap();
    const reduce = prefersReducedMotion();

    const ctx = gsap.context(() => {
      if (reduce) {
        gsap.set("[data-footer-reveal]", { opacity: 1, y: 0 });
        return;
      }

      gsap.fromTo(
        "[data-footer-reveal]",
        { opacity: 0, y: 16 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.06,
          ease: "power3.out",
          scrollTrigger: {
            trigger: root,
            start: "top 90%",
          },
        },
      );
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={rootRef}
      className="border-t border-line bg-white pb-20 md:pb-0"
    >
      <div className="section-pad flex flex-wrap items-center justify-between gap-6 py-8 md:py-10">
        <div data-footer-reveal className="text-ink opacity-0">
          <Logo className="h-7 w-auto md:h-8" />
        </div>

        <div
          data-footer-reveal
          className="flex items-center gap-5 opacity-0 sm:gap-6"
        >
          <CurrencySelect />
          <div className="relative h-20 w-20 shrink-0 md:h-24 md:w-24">
            <Image
              src="/images/brand/qr-etisalat.png"
              alt="Scan to connect with Onea"
              fill
              unoptimized
              className="object-contain"
              sizes="96px"
            />
          </div>
        </div>
      </div>

      <div className="section-pad border-t border-line py-4">
        <p data-footer-reveal className="text-xs tracking-[0.04em] text-mist opacity-0">
          © 2026 {SITE.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
