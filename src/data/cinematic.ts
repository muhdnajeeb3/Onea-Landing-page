export const storySlides = [
  {
    id: "craft",
    eyebrow: "01 — Craft",
    title: "Architecture as atmosphere",
    body: "Every residence is composed like a sequence — light, proportion, and material working as one continuous idea.",
    image: "/images/cinematic/arch-1.jpg",
  },
  {
    id: "horizon",
    eyebrow: "02 — Horizon",
    title: "Living oriented to the water",
    body: "Floorplates open toward sky and sea, framing Dubai’s coastline with quiet, deliberate clarity.",
    image: "/images/cinematic/arch-2.jpg",
  },
  {
    id: "ritual",
    eyebrow: "03 — Ritual",
    title: "Spaces for elevated everyday life",
    body: "From arrival to private terrace, circulation is choreographed for calm mornings and luminous evenings.",
    image: "/images/cinematic/arch-3.jpg",
  },
] as const;

export const parallaxFrames = [
  {
    id: "p1",
    src: "/images/cinematic/lifestyle-living.jpg",
    alt: "Open-plan villa living with waterfront view",
    speed: 0.2,
    className: "col-span-7 aspect-[16/11]",
  },
  {
    id: "p2",
    src: "/images/cinematic/lifestyle-kitchen.jpg",
    alt: "Show kitchen with bronze and timber finishes",
    speed: -0.15,
    className: "col-span-5 aspect-[4/5] mt-16 md:mt-28",
  },
  {
    id: "p3",
    src: "/images/cinematic/lifestyle-suite.jpg",
    alt: "Master suite with private seafront balcony",
    speed: 0.12,
    className: "col-span-5 aspect-[4/5] -mt-8 md:-mt-16",
  },
  {
    id: "p4",
    src: "/images/cinematic/lifestyle-pool.jpg",
    alt: "Infinity pool terrace overlooking the beach",
    speed: -0.22,
    className: "col-span-7 aspect-[16/10] mt-10",
  },
] as const;

export const showcaseProjects = [
  {
    id: "marina-house",
    title: "Reimagining Horizons",
    location: "Palm Jebel Ali",
    status: "Off-plan",
    image: "/images/cinematic/showcase-1.jpg",
  },
  {
    id: "crest-residences",
    title: "Coastal Living",
    location: "Dubai Marina",
    status: "Coming soon",
    image: "/images/cinematic/showcase-2.jpg",
  },
  {
    id: "atelier-tower",
    title: "Private Views",
    location: "Jumeirah",
    status: "Ready",
    image: "/images/cinematic/showcase-3.jpg",
  },
] as const;

export const galleryProjects = [
  {
    id: "g1",
    title: "Master Suite",
    location: "Palm Jebel Ali",
    image: "/images/cinematic/lifestyle-suite.jpg",
  },
  {
    id: "g2",
    title: "Rooftop Lounge",
    location: "Palm Jebel Ali",
    image: "/images/cinematic/lifestyle-rooftop.jpg",
  },
  {
    id: "g3",
    title: "Show Kitchen",
    location: "Palm Jebel Ali",
    image: "/images/cinematic/lifestyle-kitchen.jpg",
  },
  {
    id: "g4",
    title: "Indoor Outdoor",
    location: "Palm Jebel Ali",
    image: "/images/cinematic/lifestyle-dining.jpg",
  },
  {
    id: "g5",
    title: "Pool Terrace",
    location: "Palm Jebel Ali",
    image: "/images/cinematic/lifestyle-pool.jpg",
  },
] as const;

export const PLOT_PLAN = "/images/cinematic/plot-plan.jpg";

export const editorialBlocks: {
  id: string;
  eyebrow: string;
  title: string;
  body: string;
  image: string;
  reverse: boolean;
  plotPlan?: string;
}[] = [
  {
    id: "e1",
    eyebrow: "Vision",
    title: "A quieter expression of luxury",
    body: "Onea Properties curates residences where restraint becomes the luxury — material honesty, generous voids, and light that moves through the day.",
    image: "/images/cinematic/lifestyle-dining.jpg",
    reverse: false,
    plotPlan: PLOT_PLAN,
  },
  {
    id: "e2",
    eyebrow: "Place",
    title: "Between the city and the sea",
    body: "Connected to Dubai’s essential corridors yet composed for stillness — a waterfront address designed for lasting rituals of living.",
    image: "/images/cinematic/lifestyle-rooftop.jpg",
    reverse: true,
    plotPlan: PLOT_PLAN,
  },
];
