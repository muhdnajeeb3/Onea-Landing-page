import type { NavLink } from "@/types";

export const SITE = {
  name: "Onea Properties",
  shortName: "ONEA",
  tagline: "Inspired by extraordinary living",
  headline: "A new era of waterfront living",
  description:
    "Onea Properties curates exceptional residences where luxury is woven into every detail — homes that capture what it means to truly live.",
  email: "hello@oneaproperties.com",
  phone: "+971 800 000 0000",
  /** Digits only, country code included — used for wa.me */
  whatsapp: "971500000000",
  whatsappMessage:
    "Hi Onea, I'd like to enquire about your residences.",
  address: "Dubai, United Arab Emirates",
} as const;

export const NAV_LINKS: NavLink[] = [
  { label: "Vision", href: "#intro" },
  { label: "Story", href: "#story-stats" },
  { label: "Residences", href: "#residences" },
  { label: "Gallery", href: "#gallery" },
  { label: "FAQ", href: "#faq" },
  { label: "Register", href: "#register" },
];
