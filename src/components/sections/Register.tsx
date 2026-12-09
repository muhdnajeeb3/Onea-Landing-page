"use client";

import Image from "next/image";
import { SITE } from "@/lib/constants";
import { Reveal } from "@/components/ui/Reveal";
import { CallbackButton } from "@/components/callback/CallbackButton";

export function Register() {
  return (
    <section
      id="register"
      className="relative flex min-h-[70svh] flex-col justify-center overflow-hidden md:min-h-[80svh]"
    >
      <div className="absolute inset-0">
        <Image
          src="/images/hero/register-villa.jpg"
          alt="Palm Jebel Ali villa at dusk with infinity pool"
          fill
          className="object-cover object-[center_45%] saturate-[0.9] contrast-[1.05] brightness-[0.78]"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(18,16,14,0.62)_0%,rgba(18,16,14,0.32)_55%,rgba(18,16,14,0.28)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(18,16,14,0.3)_0%,transparent_42%,rgba(18,16,14,0.42)_100%)]" />
        <div className="absolute inset-0 bg-[#2a2218]/[0.1] mix-blend-multiply" />
      </div>

      <div className="section-pad relative max-w-2xl py-20 md:py-28">
        <Reveal>
          <p className="eyebrow">Speak with Onea</p>
          <h2 className="display mt-4 max-w-xl text-4xl text-white md:text-6xl lg:text-7xl">
            Dubai off-plan, for every budget.
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-white/75">
            Share your details and the residence you&apos;re interested in —
            our advisors will call you back with curated options.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <CallbackButton className="inline-flex items-center gap-2 bg-sand px-6 py-3.5 text-sm font-medium text-ink transition-colors hover:bg-sand-soft">
              Request a callback
              <span aria-hidden>→</span>
            </CallbackButton>
            <a
              href={`tel:${SITE.phone}`}
              className="inline-flex items-center gap-2 border border-white/30 px-6 py-3.5 text-sm font-medium text-white transition-colors hover:border-sand hover:text-sand"
            >
              Call {SITE.phone}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
