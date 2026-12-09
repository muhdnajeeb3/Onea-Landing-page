import type {
  Amenity,
  Collection,
  CountryCode,
  District,
  FaqItem,
  Listing,
  Pillar,
  Stat,
} from "@/types";

export const pillars: Pillar[] = [
  {
    id: "excellent",
    title: "Excellent",
    description:
      "Where careful planning and high-quality design come together in every residence.",
  },
  {
    id: "innovative",
    title: "Innovative",
    description:
      "Where intelligent planning meets architecture crafted for modern coastal living.",
  },
  {
    id: "exceptional",
    title: "Exceptional",
    description:
      "The perfect balance of serene waterfront living and elevated everyday moments.",
  },
];

export const stats: Stat[] = [
  {
    id: "scale",
    value: "10.5M",
    label: "Sqm of development vision",
  },
  {
    id: "resorts",
    value: "80+",
    label: "Resorts & lifestyle destinations",
  },
  {
    id: "residents",
    value: "240K",
    label: "Future waterfront community",
  },
];

export const districts: District[] = [
  {
    id: "fronds",
    name: "The Fronds",
    tone: "Tranquil. Exclusive. Considered.",
    description:
      "Gated neighbourhoods of beachfront villas arranged between pocket parks, with seamless beach access and panoramic sea views.",
    image: "/images/properties/home-1.jpg",
  },
  {
    id: "trunk",
    name: "The Trunk",
    tone: "Social. Hip. Energetic.",
    description:
      "A mixed-use urban hub of apartments and penthouses with framed waterfront views, dining, parks, and everyday convenience.",
    image: "/images/properties/home-2.jpg",
  },
  {
    id: "spine",
    name: "The Spine",
    tone: "Relaxed. Communal. Wellness oriented.",
    description:
      "Resort-style living around a generous beachfront leisure deck, green boulevards, and trails that invite outdoor living.",
    image: "/images/properties/home-3.jpg",
  },
  {
    id: "crown",
    name: "The Crown",
    tone: "Celebratory. Grand. Distinct.",
    description:
      "Iconic public spaces, beach concepts, and elegant apartments with uninterrupted water views around a vibrant town centre.",
    image: "/images/properties/home-4.jpg",
  },
  {
    id: "crescents",
    name: "The Crescents",
    tone: "Relaxed. Recreational. Scenic.",
    description:
      "Beachfront residences with biophilic design, promenades, marinas, dining, and leisure amenities at your fingertips.",
    image: "/images/properties/home-5.jpg",
  },
];

export const collections: Collection[] = [
  {
    id: "beach",
    name: "The Beach Collection",
    description: "Luxury villas with up to six ensuite bedrooms",
    detail:
      "Sophisticated style designed to maximise sea views and indoor-outdoor harmony.",
    image: "/images/properties/home-1.jpg",
    href: "#register",
  },
  {
    id: "coral",
    name: "The Coral Collection",
    description: "Luxury villas with seven ensuite bedrooms",
    detail:
      "Striking elegance with resort-style living to savour the spectacular seaside setting.",
    image: "/images/properties/home-6.jpg",
    href: "#register",
  },
];

export const listings: Listing[] = [
  {
    id: "valia",
    index: "01",
    name: "Valia",
    developer: "Emaar",
    priceFrom: "AED 1,960,000",
    priceFromAed: 1_960_000,
    bedrooms: "1 to 4",
    location: "Dubai Creek Harbour",
    handover: "To be announced",
    payment: "80 / 20",
    images: [
      "/images/properties/home-1.jpg",
      "/images/properties/home-2.jpg",
    ],
  },
  {
    id: "sera-2",
    index: "02",
    name: "Sera 2",
    developer: "Majid Al Futtaim",
    priceFrom: "AED 1,700,000",
    priceFromAed: 1_700_000,
    bedrooms: "1 to 3",
    location: "Tilal Al Ghaf",
    handover: "Q4 2028",
    payment: "Payment plan on request",
    images: [
      "/images/properties/home-3.jpg",
      "/images/properties/home-4.jpg",
    ],
  },
  {
    id: "onea-bay",
    index: "03",
    name: "Onea Bay",
    developer: "Onea Properties",
    priceFrom: "AED 2,450,000",
    priceFromAed: 2_450_000,
    bedrooms: "2 to 5",
    location: "Palm Jebel Ali",
    handover: "Q2 2029",
    payment: "70 / 30",
    images: [
      "/images/properties/home-5.jpg",
      "/images/properties/home-6.jpg",
    ],
  },
];

export const amenities: Amenity[] = [
  { id: "1", name: "Signature Yacht Club" },
  { id: "2", name: "Town Center" },
  { id: "3", name: "Luxury Lifestyle Mall" },
  { id: "4", name: "Beach Clubs" },
  { id: "5", name: "Leisure Park" },
  { id: "6", name: "Sunset Beach Promenade" },
  { id: "7", name: "Family Club Beach" },
  { id: "8", name: "360° Iconic Tower" },
  { id: "9", name: "Sports & Wellness Club" },
  { id: "10", name: "Signature Wellness Resort" },
  { id: "11", name: "Celebration Village" },
  { id: "12", name: "Eco Resort" },
];

export const countryCodes: CountryCode[] = [
  {
    code: "AE",
    dial: "+971",
    flag: "🇦🇪",
    label: "United Arab Emirates",
    hint: "9 digits after +971, without the leading 0",
  },
  { code: "SA", dial: "+966", flag: "🇸🇦", label: "Saudi Arabia" },
  { code: "IN", dial: "+91", flag: "🇮🇳", label: "India" },
  { code: "GB", dial: "+44", flag: "🇬🇧", label: "United Kingdom" },
  { code: "US", dial: "+1", flag: "🇺🇸", label: "United States" },
  { code: "PK", dial: "+92", flag: "🇵🇰", label: "Pakistan" },
  { code: "EG", dial: "+20", flag: "🇪🇬", label: "Egypt" },
];

export const budgetOptions = [
  "Under AED 1M",
  "AED 1M – 3M",
  "AED 3M – 5M",
  "AED 5M – 10M",
  "AED 10M+",
  "Undecided",
] as const;

export const faqs: FaqItem[] = [
  {
    id: "off-plan",
    question: "What does buying off-plan in Dubai involve?",
    answer:
      "You secure a residence during construction with a staged payment plan tied to the developer’s milestones. Onea guides you through unit selection, booking, SPA, and handover so each step stays clear and on schedule.",
  },
  {
    id: "payment",
    question: "How do payment plans typically work?",
    answer:
      "Most projects use a mix of booking fee, construction-linked instalments, and a final amount on handover. Exact splits vary by developer — we map the schedule against your budget before you commit.",
  },
  {
    id: "eligibility",
    question: "Can overseas buyers purchase through Onea?",
    answer:
      "Yes. Non-residents can buy freehold property in designated Dubai areas. We coordinate documentation, escrow, and developer requirements so distance never becomes a blocker.",
  },
  {
    id: "fees",
    question: "What fees should I expect beyond the purchase price?",
    answer:
      "Plan for DLD transfer fees, agency commission where applicable, registration, and ongoing service charges. We share a transparent estimate for each shortlisted residence upfront.",
  },
  {
    id: "timeline",
    question: "How long does it take from enquiry to booking?",
    answer:
      "A focused brief can move from first call to reservation in a few days when inventory is ready. Complex requirements or new launches may take longer — we set expectations early and keep you informed.",
  },
  {
    id: "after-sale",
    question: "Do you support after the sale?",
    answer:
      "Yes. From snagging and handover coordination to resale or leasing advice later, Onea remains your point of contact for the life of the asset.",
  },
];
