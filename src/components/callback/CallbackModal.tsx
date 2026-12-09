"use client";

import { useCallbackModal } from "./CallbackContext";
import { CallbackForm } from "./CallbackForm";

export function CallbackModal() {
  const { open, closeCallback } = useCallbackModal();

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[70] flex items-end justify-center sm:items-center sm:p-6">
      <button
        type="button"
        aria-label="Close dialog"
        className="absolute inset-0 bg-ink/55 backdrop-blur-[2px]"
        onClick={closeCallback}
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-label="Request a callback"
        className="relative z-10 max-h-[92svh] w-full overflow-y-auto bg-cream-elevated shadow-[0_24px_80px_rgba(28,27,25,0.35)] sm:max-w-lg"
      >
        <div className="flex items-center justify-end border-b border-line px-6 py-4 md:px-8">
          <button
            type="button"
            onClick={closeCallback}
            className="text-sm tracking-[0.16em] text-mist uppercase transition-colors hover:text-ink"
          >
            Close
          </button>
        </div>

        <CallbackForm
          onSuccess={closeCallback}
          className="px-6 py-7 md:px-8 md:py-8"
        />
      </div>
    </div>
  );
}
