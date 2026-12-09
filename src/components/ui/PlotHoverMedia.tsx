"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

type PlotHoverMediaProps = {
  photo: string;
  plan: string;
  alt: string;
  className?: string;
};

export function PlotHoverMedia({
  photo,
  plan,
  alt,
  className,
}: PlotHoverMediaProps) {
  const [showPlan, setShowPlan] = useState(false);

  return (
    <div
      className={cn(
        "group relative aspect-[5/4] overflow-hidden bg-cream-deep",
        className,
      )}
      onMouseEnter={() => setShowPlan(true)}
      onMouseLeave={() => setShowPlan(false)}
      onFocus={() => setShowPlan(true)}
      onBlur={() => setShowPlan(false)}
      onClick={() => setShowPlan((value) => !value)}
      role="button"
      tabIndex={0}
      aria-pressed={showPlan}
      aria-label={showPlan ? "Hide plot plan" : "Show plot plan"}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          setShowPlan((value) => !value);
        }
      }}
    >
      <div data-editorial-media className="absolute inset-0">
        <Image
          src={photo}
          alt={alt}
          fill
          className={cn(
            "object-cover object-center brightness-[1.03] contrast-[1.04] transition-all duration-700 ease-out",
            showPlan ? "scale-105 opacity-0" : "scale-100 opacity-100",
          )}
          sizes="(max-width: 1024px) 100vw, 50vw"
        />
      </div>

      <div
        className={cn(
          "absolute inset-0 bg-[#F4F0E8] transition-opacity duration-700 ease-out",
          showPlan ? "opacity-100" : "opacity-0",
        )}
        aria-hidden={!showPlan}
      >
        <Image
          src={plan}
          alt="Residence plot plan"
          fill
          className="object-contain object-center p-2 md:p-4"
          sizes="(max-width: 1024px) 100vw, 50vw"
          quality={90}
        />
      </div>

      <div
        className={cn(
          "pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-ink/55 via-ink/15 to-transparent px-4 py-4 transition-opacity duration-500 md:px-5 md:py-5",
          showPlan ? "opacity-0" : "opacity-100",
        )}
      >
        <span className="text-[0.65rem] tracking-[0.22em] text-cream uppercase">
          Hover for plot plan
        </span>
        <span className="text-[0.65rem] tracking-[0.18em] text-cream/70 uppercase">
          Site map
        </span>
      </div>

      <div
        className={cn(
          "pointer-events-none absolute top-4 left-4 bg-ink px-3 py-1.5 text-[0.62rem] tracking-[0.2em] text-cream uppercase transition-opacity duration-500",
          showPlan ? "opacity-100" : "opacity-0",
        )}
      >
        Plot plan
      </div>
    </div>
  );
}
