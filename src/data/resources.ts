export type ResourceCategory = "digital-products" | "individual-guidance";

export type Resource = {
  slug: string;
  category: ResourceCategory;
  title: string;
  summary: string;
  audience: string;
  price: string;
  format: string;
  delivery: string;
  includes: string[];
  note?: string;
  preparation?: string;
  sourceUrl: string;
  cta: string;
  image: { src: string; alt: string; width: number; height: number; caption: string; credit: string };
};

export const RESOURCE_CATEGORIES: { value: ResourceCategory; label: string }[] = [
  { value: "digital-products", label: "Digital Products" },
  { value: "individual-guidance", label: "Individual Guidance" },
];

export type ResourceFilter = ResourceCategory | "all";
export const RESOURCE_FILTERS: { value: ResourceFilter; label: string }[] = [
  { value: "all", label: "All" },
  ...RESOURCE_CATEGORIES,
];

export const resources: Resource[] = [
  {
    slug: "workflow-art", category: "digital-products", title: "Workflow.art",
    summary: "One workspace for opportunities, applications, professional contacts and portfolio materials.",
    audience: "Artists applying to international exhibitions, residencies and grants who want to organise the practical side of their work.",
    price: "$49 · one-time payment", format: "Digital practice management system", delivery: "Lifetime access, including future updates",
    includes: [
      "Open Calls Tracker: organise opportunities by discipline, deadline, location and fee.",
      "Contacts & Relationships: keep galleries, curators, institutions and collaborators together.",
      "Applications Manager: follow submissions, materials, progress, notes and follow-ups.",
      "Portfolio Builder: assemble and update reusable portfolio modules.",
    ],
    sourceUrl: "https://www.artcnomad.com/workflow-art", cta: "Explore Workflow.art",
    image: { src: "/resources/workflow-art/preview-20261130.webp", alt: "Workflow.art dashboard overview", width: 1207, height: 892, caption: "Workflow.art, practice management dashboard.", credit: "Image: Art Curatorial Nomads." },
  },
  {
    slug: "artist-practice-review", category: "individual-guidance", title: "Artist Practice Review",
    summary: "A written curatorial review of your work, portfolio and professional presentation, with recommendations for development.",
    audience: "Contemporary artists looking for an independent perspective on their practice and how they present it.",
    price: "$170", format: "Illustrated PDF · approximately 15 pages", delivery: "7–10 days",
    includes: ["Artistic language and work assessment", "Portfolio, statement and CV review", "Website and social presentation", "Curatorial recommendations"],
    note: "Includes one round of follow-up questions by email within 14 days of receiving the document.",
    preparation: "Share a portfolio or link with 10–15 selected works, plus your website, statement, CV and questions where available.",
    sourceUrl: "https://www.artcnomad.com/practice", cta: "Full details & enquiries",
    image: { src: "/resources/artist-practice-review/cover.webp", alt: "A painting from Yasy Bachurina’s Preserved, Unfixed exhibition", width: 1440, height: 1920, caption: "Yasy Bachurina, Preserved, Unfixed, Studiya Gallery, Seoul, 2026.", credit: "Image: Art Curatorial Nomads." },
  },
  {
    slug: "artist-development-strategy", category: "individual-guidance", title: "Artist Development Strategy",
    summary: "A curatorial assessment and a tailored 90-day plan for your next professional steps.",
    audience: "Artists seeking clearer positioning, priorities and a practical plan for developing their practice internationally.",
    price: "$350", format: "Written strategy · approximately 20–25 pages", delivery: "Within 14 days",
    includes: ["Complete Artist Practice Review, included in the $350 fee", "Artistic positioning and priorities", "Personalised 90-day roadmap", "Portfolio and professional outreach guidance"],
    note: "Includes one round of follow-up questions by email within 14 days of receiving the document.",
    preparation: "Provide your portfolio and professional materials, along with a short brief on your goals and priorities.",
    sourceUrl: "https://www.artcnomad.com/practice", cta: "Full details & enquiries",
    image: { src: "/resources/artist-development-strategy/cover.webp", alt: "A white sculpture displayed in front of a painting in Handful of Dust", width: 1800, height: 1328, caption: "Handful of Dust, Studiya Gallery, Seoul, 2025.", credit: "Image: Art Curatorial Nomads." },
  },
  {
    slug: "exhibition-development", category: "individual-guidance", title: "Exhibition Development",
    summary: "Individual curatorial collaboration, from an exhibition’s concept and selection of works to presentation and production planning.",
    audience: "Artists, galleries and cultural organisations developing an exhibition project.",
    price: "By enquiry", format: "Individual project collaboration", delivery: "Scope, timeline and fee agreed individually",
    includes: ["Exhibition concept and narrative", "Work selection and spatial presentation", "Curatorial texts and proposals", "Project development and production planning"],
    sourceUrl: "https://www.artcnomad.com/practice", cta: "Full details & enquiries",
    image: { src: "/resources/exhibition-development/cover.webp", alt: "Visitors gathered around an artwork during TENÚ at Charoen AArt", width: 1080, height: 1079, caption: "TENÚ, Charoen AArt, Bangkok, 2024.", credit: "Image: Art Curatorial Nomads." },
  },
];

export function getResource(slug: string) {
  return resources.find(resource => resource.slug === slug);
}
