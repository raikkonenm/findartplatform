import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { resources, getResource } from "@/data/resources";
import { ResourcesArchiveView } from "@/components/ResourcesArchiveView";
import { ResourceDetail } from "@/components/ResourceDetail";
import { SlideOver } from "@/components/SlideOver";

export function generateStaticParams() { return resources.map(resource => ({ slug: resource.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params; const resource = getResource(slug);
  if (!resource) return { title: "Resource not found" };
  const url = `https://www.findartplatform.com/resources/${slug}`;
  const title = `${resource.title} | FindArt Platform`;
  const images = [{ url: `https://www.findartplatform.com${resource.image.src}`, alt: resource.image.alt }];
  return { title: { absolute: title }, description: resource.summary, alternates: { canonical: url },
    openGraph: { type: "website", url, title, description: resource.summary, images },
    twitter: { card: "summary_large_image", title, description: resource.summary, images: images.map(image => image.url) },
  };
}

export default async function ResourcePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const resource = getResource(slug);
  if (!resource) return notFound();
  return <><ResourcesArchiveView /><SlideOver label={resource.title} contentKey={resource.slug} closeHref="/resources"><ResourceDetail resource={resource} /></SlideOver></>;
}
