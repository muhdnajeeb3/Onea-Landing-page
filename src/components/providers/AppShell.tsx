"use client";

import { CallbackProvider } from "@/components/callback/CallbackContext";
import { CallbackModal } from "@/components/callback/CallbackModal";
import { CurrencyProvider } from "@/components/currency/CurrencyContext";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <CurrencyProvider>
      <CallbackProvider>
        {children}
        <CallbackModal />
      </CallbackProvider>
    </CurrencyProvider>
  );
}
