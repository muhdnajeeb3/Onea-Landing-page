export type Property = {
  id: string;
  title: string;
  location: string;
  price: string;
  bedrooms: number;
  bathrooms: number;
  area: string;
  image: string;
  status: "for-sale" | "for-rent" | "sold";
};

export type Listing = {
  id: string;
  index: string;
  name: string;
  developer: string;
  /** Display fallback / SEO string */
  priceFrom: string;
  /** Base amount in AED for currency conversion */
  priceFromAed: number;
  bedrooms: string;
  location: string;
  handover: string;
  payment: string;
  images: string[];
};

export type NavLink = {
  label: string;
  href: string;
};

export type Pillar = {
  id: string;
  title: string;
  description: string;
};

export type Stat = {
  id: string;
  value: string;
  label: string;
};

export type District = {
  id: string;
  name: string;
  tone: string;
  description: string;
  image: string;
};

export type Amenity = {
  id: string;
  name: string;
};

export type Collection = {
  id: string;
  name: string;
  description: string;
  detail: string;
  image: string;
  href: string;
};

export type Service = {
  id: string;
  title: string;
  description: string;
};

export type Testimonial = {
  id: string;
  name: string;
  role: string;
  quote: string;
};

export type CountryCode = {
  code: string;
  dial: string;
  flag: string;
  label: string;
  hint?: string;
};

export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};
