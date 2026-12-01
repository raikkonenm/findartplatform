import type { Metadata } from "next";
import { ResourcesArchiveView } from "@/components/ResourcesArchiveView";

const title = "Resources for your artistic practice";
const description = "Digital tools, practical resources and curatorial guidance for artists working internationally.";
const url = "https://www.findartplatform.com/resources";

export const metadata: Metadata = {
  title: { absolute: `${title} | FindArt Platform` }, description,
  alternates: { canonical: url },
  openGraph: { type: "website", url, title, description },
  twitter: { card: "summary_large_image", title, description },
};

export default function ResourcesPage() { return <ResourcesArchiveView />; }
