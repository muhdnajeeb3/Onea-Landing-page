"use client";

import { useEffect, useId, useRef, useState } from "react";
import { CallbackButton } from "@/components/callback/CallbackButton";
import { faqs } from "@/data/content";
import { getGsap, prefersReducedMotion } from "@/lib/gsap";
import { cn } from "@/lib/utils";

export function Faq() {
  const rootRef = useRef<HTMLElement>(null);
  const baseId = useId();
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id ?? null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const { gsap } = getGsap();
    const reduce = prefersReducedMotion();

    const ctx = gsap.context(() => {
      if (reduce) {
        gsap.set("[data-faq-reveal]", { opacity: 1, y: 0 });
        return;
      }

      gsap.fromTo(
        "[data-faq-reveal]",
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: root,
            start: "top 75%",
          },
        },
      );
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="faq"
      ref={rootRef}
      className="border-y border-line bg-cream py-24 md:py-32"
    >
      <div className="section-pad mx-auto grid max-w-6xl gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p data-faq-reveal className="eyebrow opacity-0">
            Questions
          </p>
          <h2
            data-faq-reveal
            className="display mt-5 max-w-md text-4xl text-ink opacity-0 md:text-6xl"
          >
            Clarity before you commit.
          </h2>
          <p
            data-faq-reveal
            className="mt-6 max-w-sm text-base leading-relaxed text-mist opacity-0 md:text-lg"
          >
            Straight answers on off-plan buying, payment plans, and how Onea
            walks with you from first enquiry to handover.
          </p>
          <CallbackButton
            data-faq-reveal
            className="mt-10 inline-flex items-center gap-2 text-sm tracking-[0.16em] text-sand uppercase opacity-0 transition-colors hover:text-ink"
          >
            Still unsure? Enquire
            <span aria-hidden>→</span>
          </CallbackButton>
        </div>

        <div data-faq-reveal className="border-t border-line opacity-0">
          {faqs.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `${baseId}-${item.id}-panel`;
            const buttonId = `${baseId}-${item.id}-button`;

            return (
              <div key={item.id} className="border-b border-line">
                <h3>
                  <button
                    type="button"
                    id={buttonId}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() =>
                      setOpenId((current) =>
                        current === item.id ? null : item.id,
                      )
                    }
                    className="group flex w-full items-start justify-between gap-6 py-6 text-left md:py-7"
                  >
                    <span className="display text-2xl text-ink transition-colors group-hover:text-sand md:text-3xl">
                      {item.question}
                    </span>
                    <span
                      className={cn(
                        "relative mt-2 flex h-5 w-5 shrink-0 items-center justify-center",
                        "before:absolute before:h-px before:w-3.5 before:bg-ink after:absolute after:h-3.5 after:w-px after:bg-ink",
                        "after:origin-center after:transition-transform after:duration-300",
                        isOpen && "after:scale-y-0",
                      )}
                      aria-hidden
                    />
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={cn(
                    "grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-xl pb-7 text-base leading-relaxed text-mist md:pb-8 md:text-lg">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
