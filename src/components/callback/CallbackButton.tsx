"use client";

import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { useCallbackModal } from "./CallbackContext";

type CallbackButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children?: ReactNode;
};

export function CallbackButton({
  children = "Request a callback",
  className,
  type = "button",
  onClick,
  ...props
}: CallbackButtonProps) {
  const { openCallback } = useCallbackModal();

  return (
    <button
      {...props}
      type={type}
      className={cn(className)}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) openCallback();
      }}
    >
      {children}
    </button>
  );
}
