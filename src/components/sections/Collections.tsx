"use client";

import { listings } from "@/data/content";
import { Reveal } from "@/components/ui/Reveal";
import { PropertyCard } from "@/components/ui/PropertyCard";

export function Collections() {
  return (
    <section
      id="residences"
      className="border-b border-line bg-cream-deep py-24 text-ink md:py-32"
    >
      <div className="section-pad">
        <Reveal>
          <p className="text-[0.7rem] tracking-[0.28em] text-[#9a7d55] uppercase">
            Featured residences
          </p>
          <h2 className="display mt-4 max-w-3xl text-4xl text-ink md:text-6xl">
            Homes curated for every brief
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-ink/60">
            Explore off-plan and ready residences with clear pricing, payment
            structures, and a direct path to enquire.
          </p>
        </Reveal>

        <div className="mx-auto mt-10 grid max-w-7xl gap-5 md:grid-cols-2 lg:grid-cols-3">
          {listings.slice(0, 3).map((listing, index) => (
            <PropertyCard key={listing.id} listing={listing} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
