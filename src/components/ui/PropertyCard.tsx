"use client";

import Image from "next/image";
import { useState } from "react";
import { CallbackButton } from "@/components/callback/CallbackButton";
import type { Listing } from "@/types";

type PropertyCardProps = {
  listing: Listing;
  index?: number;
};

export function PropertyCard({ listing }: PropertyCardProps) {
  const [active, setActive] = useState(0);
  const total = listing.images.length;
  const image = listing.images[active] ?? listing.images[0];

  function prev() {
    setActive((i) => (i - 1 + total) % total);
  }

  function next() {
    setActive((i) => (i + 1) % total);
  }

  return (
    <article className="flex h-full flex-col overflow-hidden border border-line bg-white text-ink shadow-[0_18px_50px_rgba(11,22,32,0.08)]">
      <div className="group relative aspect-[5/4] overflow-hidden">
        <Image
          src={image}
          alt={listing.name}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          sizes="(max-width: 768px) 100vw, 33vw"
        />

        <span className="absolute top-3 left-3 flex h-8 w-8 items-center justify-center bg-ink/70 text-xs text-cream backdrop-blur-sm">
          {listing.index}
        </span>

        <span className="absolute right-3 bottom-3 bg-ink/70 px-2.5 py-1 text-[0.65rem] tracking-[0.08em] text-cream backdrop-blur-sm">
          {active + 1} / {total}
        </span>

        {total > 1 ? (
          <>
            <button
              type="button"
              aria-label="Previous image"
              onClick={prev}
              className="absolute top-1/2 left-3 flex h-9 w-9 -translate-y-1/2 items-center justify-center bg-white/90 text-ink opacity-0 shadow-sm transition-opacity group-hover:opacity-100"
            >
              ‹
            </button>
            <button
              type="button"
              aria-label="Next image"
              onClick={next}
              className="absolute top-1/2 right-3 flex h-9 w-9 -translate-y-1/2 items-center justify-center bg-white/90 text-ink opacity-0 shadow-sm transition-opacity group-hover:opacity-100"
            >
              ›
            </button>
          </>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col p-5 md:p-6">
        <div>
          <h3 className="display text-3xl text-ink md:text-[2rem]">
            {listing.name}
          </h3>
          <p className="mt-1 text-sm text-ink/55">{listing.developer}</p>
        </div>

        <div className="my-4 h-px bg-ink/10" />

        <p className="text-[0.65rem] font-semibold tracking-[0.16em] text-ink/50 uppercase">
          From
        </p>
        <p className="mt-1 text-lg font-semibold tracking-tight text-ink md:text-xl">
          {listing.priceFrom}
        </p>

        <div className="mt-5 grid grid-cols-3 gap-3">
          <Detail label="Bedrooms" value={listing.bedrooms} />
          <Detail label="Location" value={listing.location} />
          <Detail label="Handover" value={listing.handover} />
        </div>

        <div className="mt-5 flex items-center justify-between gap-3 bg-cream px-3.5 py-3">
          <span className="text-[0.62rem] tracking-[0.14em] text-ink/45 uppercase">
            Payment structure
          </span>
          <span className="text-right text-sm font-semibold text-ink">
            {listing.payment}
          </span>
        </div>

        <CallbackButton className="mt-5 inline-flex w-full items-center justify-center gap-2 bg-ink px-5 py-3.5 text-sm font-medium text-cream transition-colors hover:bg-ink-soft">
          Enquire
          <span aria-hidden>→</span>
        </CallbackButton>
      </div>
    </article>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-[0.62rem] tracking-[0.12em] text-ink/45 uppercase">
        {label}
      </p>
      <p className="mt-1 text-sm font-medium text-ink">{value}</p>
    </div>
  );
}
