"use client";

import Image from "next/image";
import { CallbackButton } from "@/components/callback/CallbackButton";
import { useCurrency } from "@/components/currency/CurrencyContext";
import type { Listing } from "@/types";

type PropertyCardProps = {
  listing: Listing;
};

export function PropertyCard({ listing }: PropertyCardProps) {
  const { currency, formatFromAed } = useCurrency();
  const image = listing.images[0];

  return (
    <article className="flex h-full flex-col overflow-hidden border border-line bg-white text-ink shadow-[0_18px_50px_rgba(11,22,32,0.08)]">
      <div className="group relative aspect-[5/4] overflow-hidden [touch-action:pan-y]">
        <Image
          src={image}
          alt={listing.name}
          fill
          draggable={false}
          className="pointer-events-none object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          sizes="(max-width: 768px) 88vw, 33vw"
        />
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
          From · {currency}
        </p>
        <p className="mt-1 text-lg font-semibold tracking-tight text-ink md:text-xl">
          {formatFromAed(listing.priceFromAed)}
        </p>

        <div className="mt-5 grid grid-cols-3 gap-3">
          <Detail label="Bedrooms" value={listing.bedrooms} />
          <Detail label="Location" value={listing.location} />
          <Detail label="Handover" value={listing.handover} />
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
