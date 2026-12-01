import { notFound } from "next/navigation";
import { getResource } from "@/data/resources";
import { ResourceDetail } from "@/components/ResourceDetail";
import { SlideOver } from "@/components/SlideOver";

export default async function InterceptedResource({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const resource = getResource(slug);
  if (!resource) return notFound();
  return <SlideOver key={resource.slug} label={resource.title} contentKey={resource.slug}><ResourceDetail resource={resource} /></SlideOver>;
}
