"use client";

import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "@/lib/gsap";

type CountUpProps = {
  value: string;
  className?: string;
  duration?: number;
};

function parseStat(value: string) {
  const match = value.match(/^(.*?)([\d.]+)(.*)$/);
  if (!match) {
    return { end: 0, decimals: 0, prefix: "", suffix: value, pad: 0 };
  }

  const prefix = match[1] ?? "";
  const numeric = match[2];
  const suffix = match[3] ?? "";
  const decimals = numeric.includes(".")
    ? (numeric.split(".")[1]?.length ?? 0)
    : 0;
  const pad =
    !numeric.includes(".") && numeric.startsWith("0") ? numeric.length : 0;

  return {
    end: Number(numeric),
    decimals,
    prefix,
    suffix,
    pad,
  };
}

function formatValue(
  current: number,
  decimals: number,
  pad: number,
  prefix: string,
  suffix: string,
) {
  const raw =
    decimals > 0
      ? current.toFixed(decimals)
      : String(Math.round(current)).padStart(pad, "0");
  return `${prefix}${raw}${suffix}`;
}

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

export function CountUp({ value, className, duration = 1.8 }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const { end, decimals, prefix, suffix, pad } = parseStat(value);
  const [display, setDisplay] = useState(() =>
    formatValue(0, decimals, pad, prefix, suffix),
  );

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let frame = 0;
    let started = false;
    const reduce = prefersReducedMotion();

    const run = () => {
      if (started) return;
      started = true;

      if (reduce) {
        setDisplay(value);
        return;
      }

      const start = performance.now();
      const tick = (now: number) => {
        const progress = Math.min((now - start) / (duration * 1000), 1);
        const current = end * easeOutCubic(progress);
        setDisplay(formatValue(current, decimals, pad, prefix, suffix));

        if (progress < 1) {
          frame = requestAnimationFrame(tick);
        } else {
          setDisplay(value);
        }
      };

      frame = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          run();
          observer.disconnect();
        }
      },
      { threshold: 0.45 },
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [end, decimals, pad, prefix, suffix, value, duration]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}
