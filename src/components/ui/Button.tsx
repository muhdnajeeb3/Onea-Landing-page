import { cn } from "@/lib/utils";

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "ghost" | "ghost-light";
  className?: string;
};

export function Button({
  href,
  children,
  variant = "primary",
  className,
}: ButtonProps) {
  return (
    <a
      href={href}
      className={cn(
        "inline-flex items-center justify-center px-8 py-3.5 text-[0.72rem] tracking-[0.24em] uppercase transition-all duration-300",
        variant === "primary" &&
          "bg-ink text-cream hover:bg-ink-soft hover:tracking-[0.28em]",
        variant === "ghost" &&
          "border border-ink/20 text-ink hover:border-sand hover:text-sand",
        variant === "ghost-light" &&
          "border border-cream/40 text-cream hover:border-sand hover:text-sand",
        className,
      )}
    >
      {children}
    </a>
  );
}
