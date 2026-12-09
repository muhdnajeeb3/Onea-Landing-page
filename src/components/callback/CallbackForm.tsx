"use client";

import { FormEvent, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { countryCodes } from "@/data/content";
import { cn } from "@/lib/utils";

type CallbackFormProps = {
  onSuccess?: () => void;
  className?: string;
};

type FormErrors = {
  fullName?: string;
  email?: string;
  phone?: string;
};

const EMAIL_PATTERN =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;

function validateName(value: string) {
  const name = value.trim();
  if (!name) return "Please enter your full name.";
  if (name.length < 2) return "Name must be at least 2 characters.";
  if (!/^[a-zA-Z][a-zA-Z\s'.-]*$/.test(name)) {
    return "Use letters only for your name.";
  }
  return undefined;
}

function validateEmail(value: string) {
  const email = value.trim();
  if (!email) return "Please enter your email.";
  if (!EMAIL_PATTERN.test(email)) return "Enter a valid email address.";
  return undefined;
}

function validatePhone(value: string) {
  const digits = value.replace(/\D/g, "");
  if (!digits) return "Please enter your phone number.";
  if (digits.length < 7 || digits.length > 15) {
    return "Enter a valid phone number (7–15 digits).";
  }
  return undefined;
}

export function CallbackForm({ onSuccess, className }: CallbackFormProps) {
  const router = useRouter();
  const [country, setCountry] = useState(countryCodes[0].code);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [pending, setPending] = useState(false);

  const selected = useMemo(
    () => countryCodes.find((item) => item.code === country) ?? countryCodes[0],
    [country],
  );

  function validateAll() {
    const next: FormErrors = {
      fullName: validateName(fullName),
      email: validateEmail(email),
      phone: validatePhone(phone),
    };
    setErrors(next);
    return !next.fullName && !next.email && !next.phone;
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!validateAll()) return;

    setPending(true);
    onSuccess?.();
    router.push("/thank-you");
  }

  return (
    <form onSubmit={onSubmit} noValidate className={className}>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-ink">
            Full name
          </span>
          <input
            name="fullName"
            type="text"
            autoComplete="name"
            value={fullName}
            onChange={(event) => {
              setFullName(event.target.value);
              if (errors.fullName) {
                setErrors((current) => ({
                  ...current,
                  fullName: validateName(event.target.value),
                }));
              }
            }}
            onBlur={() =>
              setErrors((current) => ({
                ...current,
                fullName: validateName(fullName),
              }))
            }
            placeholder="Your name"
            aria-invalid={Boolean(errors.fullName)}
            className={cn(
              "w-full border bg-white px-3.5 py-3 text-sm outline-none transition-colors placeholder:text-ink/35 focus:border-sand",
              errors.fullName ? "border-red-500/70" : "border-ink/15",
            )}
          />
          {errors.fullName ? (
            <span className="mt-1.5 block text-xs text-red-600">
              {errors.fullName}
            </span>
          ) : null}
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-ink">Email</span>
          <input
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              if (errors.email) {
                setErrors((current) => ({
                  ...current,
                  email: validateEmail(event.target.value),
                }));
              }
            }}
            onBlur={() =>
              setErrors((current) => ({
                ...current,
                email: validateEmail(email),
              }))
            }
            placeholder="you@email.com"
            aria-invalid={Boolean(errors.email)}
            className={cn(
              "w-full border bg-white px-3.5 py-3 text-sm outline-none transition-colors placeholder:text-ink/35 focus:border-sand",
              errors.email ? "border-red-500/70" : "border-ink/15",
            )}
          />
          {errors.email ? (
            <span className="mt-1.5 block text-xs text-red-600">
              {errors.email}
            </span>
          ) : null}
        </label>
      </div>

      <label className="mt-4 block">
        <span className="mb-2 block text-sm font-semibold text-ink">Phone</span>
        <div
          className={cn(
            "flex overflow-hidden border focus-within:border-sand",
            errors.phone ? "border-red-500/70" : "border-ink/15",
          )}
        >
          <select
            name="countryCode"
            value={country}
            onChange={(event) => setCountry(event.target.value)}
            className="max-w-[7.5rem] border-r border-ink/15 bg-[#f7f4ef] px-3 py-3 text-sm outline-none"
            aria-label="Country code"
          >
            {countryCodes.map((item) => (
              <option key={item.code} value={item.code}>
                {item.flag} {item.dial}
              </option>
            ))}
          </select>
          <input
            name="phone"
            type="tel"
            autoComplete="tel-national"
            inputMode="numeric"
            value={phone}
            onChange={(event) => {
              const next = event.target.value.replace(/[^\d\s-]/g, "");
              setPhone(next);
              if (errors.phone) {
                setErrors((current) => ({
                  ...current,
                  phone: validatePhone(next),
                }));
              }
            }}
            onBlur={() =>
              setErrors((current) => ({
                ...current,
                phone: validatePhone(phone),
              }))
            }
            placeholder="50 123 4567"
            aria-invalid={Boolean(errors.phone)}
            className="min-w-0 flex-1 bg-white px-3 py-3 text-sm outline-none"
          />
        </div>
        {errors.phone ? (
          <span className="mt-1.5 block text-xs text-red-600">
            {errors.phone}
          </span>
        ) : selected.hint ? (
          <span className="mt-2 block text-xs text-ink/45">{selected.hint}</span>
        ) : null}
      </label>

      <input type="hidden" name="dialCode" value={selected.dial} />

      <button
        type="submit"
        disabled={pending}
        className="mt-7 inline-flex w-full items-center justify-center gap-2 bg-sand px-6 py-3.5 text-sm font-semibold text-ink transition-colors hover:bg-sand-soft disabled:opacity-70"
      >
        {pending ? "Sending…" : "Request a call back"}
        <span aria-hidden>→</span>
      </button>

      <p className="mt-4 flex items-center justify-center gap-2 text-center text-xs text-ink/45">
        <LockIcon />
        Your details are used only to respond to this enquiry.
      </p>
    </form>
  );
}

function LockIcon() {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden
      className="shrink-0"
    >
      <path
        d="M7 11V8a5 5 0 0 1 10 0v3"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <rect
        x="5"
        y="11"
        width="14"
        height="10"
        stroke="currentColor"
        strokeWidth="1.6"
      />
    </svg>
  );
}
