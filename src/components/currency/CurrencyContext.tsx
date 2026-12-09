"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type CurrencyCode = "AED" | "USD" | "EUR" | "INR" | "GBP";

export const CURRENCIES: {
  code: CurrencyCode;
  label: string;
  symbol: string;
  /** Multiply AED amount by this rate */
  rateFromAed: number;
}[] = [
  { code: "AED", label: "AED — UAE Dirham", symbol: "AED", rateFromAed: 1 },
  { code: "USD", label: "USD — US Dollar", symbol: "$", rateFromAed: 0.272 },
  { code: "EUR", label: "EUR — Euro", symbol: "€", rateFromAed: 0.25 },
  { code: "INR", label: "INR — Indian Rupee", symbol: "₹", rateFromAed: 22.7 },
  { code: "GBP", label: "GBP — British Pound", symbol: "£", rateFromAed: 0.21 },
];

const STORAGE_KEY = "onea-currency";

type CurrencyContextValue = {
  currency: CurrencyCode;
  setCurrency: (code: CurrencyCode) => void;
  formatFromAed: (amountAed: number) => string;
};

const CurrencyContext = createContext<CurrencyContextValue | null>(null);

function isCurrencyCode(value: string): value is CurrencyCode {
  return CURRENCIES.some((item) => item.code === value);
}

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const [currency, setCurrencyState] = useState<CurrencyCode>("AED");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved && isCurrencyCode(saved)) setCurrencyState(saved);
    } catch {
      /* ignore */
    }
  }, []);

  const setCurrency = useCallback((code: CurrencyCode) => {
    setCurrencyState(code);
    try {
      window.localStorage.setItem(STORAGE_KEY, code);
    } catch {
      /* ignore */
    }
  }, []);

  const formatFromAed = useCallback(
    (amountAed: number) => {
      const active =
        CURRENCIES.find((item) => item.code === currency) ?? CURRENCIES[0];
      const converted = Math.round(amountAed * active.rateFromAed);
      return `${active.symbol} ${converted.toLocaleString("en-US")}`;
    },
    [currency],
  );

  const value = useMemo(
    () => ({ currency, setCurrency, formatFromAed }),
    [currency, setCurrency, formatFromAed],
  );

  return (
    <CurrencyContext.Provider value={value}>{children}</CurrencyContext.Provider>
  );
}

export function useCurrency() {
  const context = useContext(CurrencyContext);
  if (!context) {
    throw new Error("useCurrency must be used within CurrencyProvider");
  }
  return context;
}
