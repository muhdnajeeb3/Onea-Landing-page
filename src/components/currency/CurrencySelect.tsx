"use client";

import { CURRENCIES, useCurrency, type CurrencyCode } from "./CurrencyContext";

export function CurrencySelect() {
  const { currency, setCurrency } = useCurrency();

  return (
    <label className="block min-w-[8.5rem]">
      <span className="mb-2 block text-sm font-medium text-ink">Currency</span>
      <span className="relative block">
        <select
          value={currency}
          onChange={(event) => setCurrency(event.target.value as CurrencyCode)}
          aria-label="Select currency"
          className="w-full appearance-none border border-ink/25 bg-transparent px-3.5 py-2.5 pr-9 text-sm text-ink outline-none transition-colors hover:border-sand focus:border-sand"
        >
          {CURRENCIES.map((item) => (
            <option key={item.code} value={item.code}>
              {item.code}
            </option>
          ))}
        </select>
        <span
          aria-hidden
          className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-mist"
        >
          ▾
        </span>
      </span>
    </label>
  );
}
