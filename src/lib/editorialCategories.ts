import type { EditorialSelection } from "@/data/editorialSelections";

export type EditorialCategory = "all" | "interviews" | "essays" | "opportunities" | "selections";
export const EDITORIAL_CATEGORIES: { id: EditorialCategory; label: string; href: string; heading: string; description: string }[] = [
  { id: "all", label: "All", href: "/editorial", heading: "Independent writing, criticism, research and curatorial perspectives on contemporary art.", description: "Artist interviews, essays, opportunity selections and curatorial research on contemporary art from FindArt Platform." },
  { id: "interviews", label: "AC INTERVIEWS", href: "/editorial/ac-interviews", heading: "AC INTERVIEWS", description: "Conversations with artists and curators from Art Curatorial Nomads, with introductions and links to the full interviews." },
  { id: "essays", label: "Essays", href: "/editorial/essays", heading: "Essays", description: "Independent essays, art criticism and writing on contemporary artistic practices." },
  { id: "opportunities", label: "Opportunities", href: "/editorial/opportunity-selections", heading: "Opportunity selections", description: "Curated selections of artist grants, international residencies, prizes and open calls." },
  { id: "selections", label: "Selections", href: "/editorial/selections", heading: "Curatorial selections", description: "Thematic selections of exhibitions and artists from the FindArt archive." },
];

export function editorialCategoryFor(kind: EditorialSelection["kind"]): EditorialCategory {
  if (kind === "interview") return "interviews";
  if (kind === "essay") return "essays";
  if (kind === "opportunities") return "opportunities";
  return "selections";
}
