"use client";

import { CallbackProvider } from "@/components/callback/CallbackContext";
import { CallbackModal } from "@/components/callback/CallbackModal";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <CallbackProvider>
      {children}
      <CallbackModal />
    </CallbackProvider>
  );
}
