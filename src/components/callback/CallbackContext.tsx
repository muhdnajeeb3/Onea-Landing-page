"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

type CallbackContextValue = {
  open: boolean;
  openCallback: () => void;
  closeCallback: () => void;
};

const CallbackContext = createContext<CallbackContextValue | null>(null);

export function CallbackProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);

  const openCallback = useCallback(() => setOpen(true), []);
  const closeCallback = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const value = useMemo(
    () => ({ open, openCallback, closeCallback }),
    [open, openCallback, closeCallback],
  );

  return (
    <CallbackContext.Provider value={value}>{children}</CallbackContext.Provider>
  );
}

export function useCallbackModal() {
  const context = useContext(CallbackContext);
  if (!context) {
    throw new Error("useCallbackModal must be used within CallbackProvider");
  }
  return context;
}
