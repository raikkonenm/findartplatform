import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { EditorialArticleContent } from "@/components/EditorialArticleContent";
import {
  editorialSelections,
  getEditorialSelectionCoverImage,
  getEditorialSelection,
} from "@/data/editorialSelections";
import { authorHref, entityHref } from "@/lib/entitySlugs";

const SITE_URL = "https://www.findartplatform.com";

export const revalidate = 60;

export function generateStaticParams() {
  return editorialSelections.map((selection) => ({ slug: selection.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const selection = getEditorialSelection(slug);
  if (!selection) return { title: "Editorial" };

  const canonical = `${SITE_URL}/editorial/${slug}`;
  const image = getEditorialSelectionCoverImage(selection);
  const absoluteImage = image?.startsWith("http") ? image : image ? `${SITE_URL}${image}` : undefined;

  // The visible H1 stays selection.title; the browser tab / meta title
  // can differ so the SEO string targets the actual search query.
  const seoTitle = selection.seoTitle ?? `${selection.title} | FindArt Platform`;
  const description = selection.seoDescription ?? selection.subtitle;

  return {
    title: { absolute: seoTitle },
    description,
    ...(selection.kind === "essay" && selection.status === "draft"
      ? { robots: { index: false, follow: false } }
      : {}),
    alternates: { canonical },
    openGraph: {
      type: "article",
      url: canonical,
      title: seoTitle,
      description,
      images: absoluteImage
        ? [{ url: absoluteImage, alt: `${selection.title} — cover` }]
        : undefined,
      publishedTime: selection.kind === "essay" && selection.status === "draft" ? undefined : selection.publishedAt,
    },
    twitter: {
      card: "summary_large_image",
      title: seoTitle,
      description,
      images: absoluteImage ? [absoluteImage] : undefined,
    },
  };
}

// Article + BreadcrumbList JSON-LD so Google can render rich results.
function jsonLd(slug: string) {
  const selection = getEditorialSelection(slug)!;
  const canonical = `${SITE_URL}/editorial/${slug}`;
  const image = getEditorialSelectionCoverImage(selection);
  const absoluteImage = image?.startsWith("http") ? image : image ? `${SITE_URL}${image}` : undefined;

  const article = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: selection.title,
    description: selection.seoDescription ?? selection.subtitle,
    url: canonical,
    datePublished: selection.kind === "essay" && selection.status === "draft" ? undefined : selection.publishedAt,
    dateModified: selection.modifiedAt ?? selection.publishedAt,
    author: selection.kind === "essay"
      ? { "@type": "Person", name: selection.author, url: `${SITE_URL}${authorHref(selection.author)}` }
      : { "@type": "Organization", name: "FindArt Platform" },
    publisher: {
      "@type": "Organization",
      name: "FindArt Platform",
      url: SITE_URL,
    },
    image: absoluteImage ? [absoluteImage] : undefined,
    ...(selection.kind === "interview" ? {
      articleSection: "Interviews",
      isBasedOn: selection.sourceUrl,
    } : {}),
    mainEntityOfPage: canonical,
    about: selection.kind === "interview"
      ? selection.interviewees.map(name => ({ "@type": "Person", name }))
      : selection.kind === "artists"
      ? selection.selectedArtists.map((artist) => ({
          "@type": "Person",
          name: artist.artistName,
          url: `${SITE_URL}${entityHref("artist", artist.artistName)}`,
        }))
      : selection.kind === "essay"
        ? selection.artistName
          ? [{ "@type": "Person", name: selection.artistName, url: `${SITE_URL}${entityHref("artist", selection.artistName)}` }]
          : undefined
        : undefined,
  };

  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "Editorial", item: `${SITE_URL}/editorial` },
      { "@type": "ListItem", position: 3, name: selection.title, item: canonical },
    ],
  };

  return [article, breadcrumbs];
}

export default async function EditorialArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const selection = getEditorialSelection(slug);
  if (!selection) return notFound();
  const structured = jsonLd(slug);
  return (
    <main className="min-h-screen bg-white pt-[65px] text-neutral-900">
      <Header />
      {structured.map((data, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
        />
      ))}
      <EditorialArticleContent selection={selection} />
    </main>
  );
}
