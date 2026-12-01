import type { Metadata } from "next";
import { EditorialArticlesArchive } from "@/components/EditorialArticlesArchive";

const PAGE_URL = "https://www.findartplatform.com/editorial";
const PAGE_TITLE = "Editorial — Contemporary Art Writing, Criticism & Curatorial Perspectives";
const PAGE_DESCRIPTION =
  "Artist interviews, essays, opportunity selections and curatorial research on contemporary art from FindArt Platform.";

export const metadata: Metadata = {
  title: { absolute: PAGE_TITLE },
  description: PAGE_DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "website",
    url: PAGE_URL,
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
  },
};

export default function EditorialPage() { return <EditorialArticlesArchive />; }
