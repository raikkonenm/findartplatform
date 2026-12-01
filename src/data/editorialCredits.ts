import { artcnomadInterviewCredits } from "./artcnomadInterviewCredits";

export type EditorialContributorKind = "author" | "artist" | "curator" | "photographer" | "gallery";

export type EditorialCreditEntity = {
  kind: EditorialContributorKind;
  name: string;
  label?: string;
};

export type EditorialCredit = {
  label: string;
  value: string;
  entities?: EditorialCreditEntity[];
};

// Keep identities separate from article bodies so navigation does not ship
// full essays to the homepage's client-side feed.
export const editorialEssayCredits: Record<string, EditorialCredit[]> = {
  ...artcnomadInterviewCredits,
  "becoming-a-body-of-others-mayari-granados": [
    { label: "Text", value: "Dr Mayarí Granados", entities: [{ kind: "author", name: "Dr Mayarí Granados" }] },
    { label: "Artist", value: "Linda Marwan", entities: [{ kind: "artist", name: "Linda Marwan" }] },
    { label: "Curator", value: "Dr Mayarí Granados", entities: [{ kind: "curator", name: "Dr Mayarí Granados" }] },
    { label: "Photography", value: "Benno Sattler and Linda Marwan (collective exhibition credit)", entities: [{ kind: "photographer", name: "Benno Sattler" }, { kind: "photographer", name: "Linda Marwan" }] },
    { label: "Exhibition", value: "Becoming a Body of Others, Robert Koepke Haus, Schieder-Schwalenberg, Germany, 4 October–1 November 2026", entities: [{ kind: "gallery", name: "Robert Koepke Haus" }] },
  ],
  "alpha-omega-and-dandelions-dayneris-brito": [
    { label: "Text", value: "Dayneris Brito", entities: [{ kind: "author", name: "Dayneris Brito" }] },
    { label: "Photography", value: "Anna Iwanczuk", entities: [{ kind: "photographer", name: "Anna Iwanczuk" }] },
    { label: "Courtesy", value: "LAC Collection Jean-Michel Attal", entities: [{ kind: "gallery", name: "LAC Collection Jean-Michel Attal" }] },
    { label: "Exhibition curator", value: "Serge Le Borgne", entities: [{ kind: "curator", name: "Serge Le Borgne" }] },
  ],
  "a-woman-held-josephine-may-bailey": [
    { label: "Text", value: "Joséphine May Bailey", entities: [{ kind: "author", name: "Joséphine May Bailey" }] },
    { label: "Artist", value: "Lucy Cade", entities: [{ kind: "artist", name: "Lucy Cade" }] },
    { label: "Exhibition", value: "CAMEO, Fitzrovia Gallery", entities: [{ kind: "gallery", name: "Fitzrovia Gallery" }] },
    { label: "Curator", value: "Alinda Kring", entities: [{ kind: "curator", name: "Alinda Kring" }] },
    { label: "Photography", value: "Pete Tainsh and Lucy Cade, as credited with each image", entities: [{ kind: "photographer", name: "Pete Tainsh" }, { kind: "photographer", name: "Lucy Cade" }] },
    { label: "Courtesy", value: "The artist and Fitzrovia Gallery", entities: [{ kind: "artist", name: "Lucy Cade", label: "The artist" }, { kind: "gallery", name: "Fitzrovia Gallery" }] },
  ],
  "critical-essay-on-kenji-sakai": [
    { label: "Text", value: "Anna Moss", entities: [{ kind: "author", name: "Anna Moss" }] },
  ],
};

export function allEditorialCreditEntities(): EditorialCreditEntity[] {
  return Object.values(editorialEssayCredits).flatMap(credits => credits.flatMap(credit => credit.entities ?? []));
}
