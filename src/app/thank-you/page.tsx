import Link from "next/link";
import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: `Thank you | ${SITE.name}`,
  description: "Your enquiry was successful. We will contact you shortly.",
};

export default function ThankYouPage() {
  return (
    <>
      <Header />
      <main className="flex min-h-[100svh] items-center justify-center bg-cream">
        <div className="section-pad w-full max-w-2xl py-28 text-center md:py-36">
          <p className="eyebrow">Success</p>
          <h1 className="display mt-5 text-5xl text-ink md:text-7xl">
            Thank you.
          </h1>
          <p className="mx-auto mt-6 max-w-md text-base leading-relaxed text-mist md:text-lg">
            Your enquiry was successful. We&apos;ll be in touch shortly.
          </p>
          <Link
            href="/"
            className="mx-auto mt-10 inline-flex items-center gap-2 text-sm tracking-[0.16em] text-sand uppercase transition-colors hover:text-ink"
          >
            Back to home
            <span aria-hidden>→</span>
          </Link>
        </div>
      </main>
    </>
  );
}
