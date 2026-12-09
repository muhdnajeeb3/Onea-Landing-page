"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CallbackButton } from "@/components/callback/CallbackButton";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const onHero = pathname === "/";
  const onThankYou = pathname === "/thank-you";
  const solid = !onHero || scrolled;

  useEffect(() => {
    if (!onHero) {
      setScrolled(true);
      return;
    }
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [onHero]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background,border-color,backdrop-filter] duration-500",
        solid
          ? "border-b border-line bg-cream/90 backdrop-blur-md"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <div className="section-pad flex h-[4.5rem] items-center justify-between md:h-20">
        <Link
          href="/"
          aria-label="Palm Jebel Ali"
          className={cn(
            "font-display text-[1.35rem] font-semibold tracking-[0.04em] transition-colors duration-500 md:text-[1.55rem]",
            solid ? "text-ink" : "text-cream",
          )}
        >
          Palm Jebel Ali
        </Link>

        {!onThankYou && (
          <CallbackButton
            className={cn(
              "inline-flex items-center border px-4 py-2.5 text-[0.7rem] tracking-[0.2em] uppercase transition-colors md:px-5",
              solid
                ? "border-ink/25 text-ink hover:border-sand hover:text-sand"
                : "border-cream/40 text-cream hover:border-sand hover:text-sand",
            )}
          />
        )}
      </div>
    </header>
  );
}
