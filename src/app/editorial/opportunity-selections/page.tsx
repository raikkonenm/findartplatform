import type { Metadata } from "next";
import { EditorialArticlesArchive } from "@/components/EditorialArticlesArchive";
import { EDITORIAL_CATEGORIES } from "@/lib/editorialCategories";

const category = EDITORIAL_CATEGORIES.find(item => item.id === "opportunities")!;
const url = `https://www.findartplatform.com${category.href}`;
export const metadata: Metadata = {
  title: { absolute: `${category.heading} | FindArt Platform` }, description: category.description,
  alternates: { canonical: url },
  openGraph: { type: "website", url, title: category.heading, description: category.description },
  twitter: { card: "summary_large_image", title: category.heading, description: category.description },
};

export default function EditorialCategoryPage() { return <EditorialArticlesArchive category="opportunities" />; }
