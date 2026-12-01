"use client";

import { useState } from "react";
import { Header } from "./Header";
import { resources, RESOURCE_FILTERS, type ResourceFilter } from "@/data/resources";
import { ArchiveCard, ArchiveGrid, ArchiveLead, ArchiveTabs } from "@/components/ContentArchive";
import { MobileArchiveBar, MobileFilterSheet, SingleSelectFilterSection } from "./MobileFilterSheet";
import { useArchiveTypeFilter } from "@/lib/useArchiveTypeFilter";

const resourceValues = RESOURCE_FILTERS.map(item => item.value);
const resourcePaths = ["/resources"];

export function ResourcesArchiveView({ initialCategory = "all" }: { initialCategory?: ResourceFilter }) {
  const [category, setCategory] = useArchiveTypeFilter(initialCategory, resourceValues, resourcePaths);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const visible = resources.filter(resource => category === "all" || resource.category === category);

  return (
    <main className="min-h-screen bg-white px-5 pb-24 pt-[65px] text-neutral-900 md:px-8 lg:px-12">
      <Header />
      <div className="mx-auto max-w-[1440px]">
        <header className="content-archive-resource-intro pb-7 pt-8 md:pb-8 md:pt-[52px]">
          <ArchiveLead>Digital tools, practical resources and curatorial guidance for artists working internationally.</ArchiveLead>
        </header>
        <MobileArchiveBar title="RESOURCES" onOpen={() => setFiltersOpen(true)} activeCount={category === "all" ? 0 : 1} compact hideTitle />
        <ArchiveTabs label="Resource category" controls="resources-grid" items={RESOURCE_FILTERS.map(item => ({
          id: item.value, label: item.label, active: category === item.value, onSelect: () => setCategory(item.value),
        }))} />
        <ArchiveGrid id="resources-grid" variant="resources" className="mt-6">
          {visible.map(resource => (
            <li key={resource.slug}>
              <ArchiveCard variant="resources" href={`/resources/${resource.slug}`} resourceSlug={resource.slug} title={resource.title}
                image={resource.image}
                sizes="(min-width: 1536px) 454px, (min-width: 1024px) 30vw, (min-width: 641px) 46vw, calc((100vw - 32px) / 2)"
                imageBackground={resource.category === "digital-products" ? "bg-white" : "bg-neutral-100"}
                mobileLabel={resource.category === "digital-products" ? "Digital product" : "Individual guidance"}
                meta={<>{resource.category === "digital-products" ? "Digital product" : "Individual guidance"} · Art Curatorial Nomads</>}
                description={resource.summary}
                footer={<><span className="text-neutral-900">{resource.price}</span><span className="content-archive-card__details font-medium text-neutral-900 underline decoration-neutral-400 underline-offset-4">View details</span></>}
              />
            </li>
          ))}
        </ArchiveGrid>
        <MobileFilterSheet open={filtersOpen} onClose={() => setFiltersOpen(false)} onClearAll={() => setCategory("all")} clearAllDisabled={category === "all"} mobileMaxWidth={640}>
          <SingleSelectFilterSection title="TYPE" value={category} onChange={setCategory} options={RESOURCE_FILTERS} />
        </MobileFilterSheet>
      </div>
    </main>
  );
}
