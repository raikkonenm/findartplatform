"use client";

import { useState, type ReactNode } from "react";
import type { EditorialSelection } from "@/data/editorialSelections";
import { EDITORIAL_CATEGORIES, editorialCategoryFor, type EditorialCategory } from "@/lib/editorialCategories";
import { ArchiveGrid, ArchiveTabs } from "@/components/ContentArchive";
import { MobileArchiveBar, MobileFilterSheet, SingleSelectFilterSection } from "./MobileFilterSheet";
import { useArchiveTypeFilter } from "@/lib/useArchiveTypeFilter";

const categoryValues = EDITORIAL_CATEGORIES.map(item => item.id);
const categoryPaths = EDITORIAL_CATEGORIES.map(item => item.href);

export function EditorialCategoryArchive({ category = "all", entries }: {
  category?: EditorialCategory;
  entries: Array<{ slug: string; kind: EditorialSelection["kind"]; content: ReactNode }>;
}) {
  const [selected, select] = useArchiveTypeFilter(category, categoryValues, categoryPaths);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const options = EDITORIAL_CATEGORIES.map(item => ({
    value: item.id,
    label: item.id === "interviews" ? "AC Interviews" : item.label,
    count: item.id === "all" ? entries.length : entries.filter(entry => editorialCategoryFor(entry.kind) === item.id).length,
  }));
  const visible = entries.filter(entry => selected === "all" || editorialCategoryFor(entry.kind) === selected);
  return (
    <section className="content-archive-editorial-controls mt-7 md:mt-8" aria-label="Editorial articles">
      <MobileArchiveBar title="EDITORIAL" onOpen={() => setFiltersOpen(true)} activeCount={selected === "all" ? 0 : 1} compact hideTitle />
      <ArchiveTabs label="Filter editorial by format" items={EDITORIAL_CATEGORIES.map(item => {
          const count = item.id === "all" ? entries.length : entries.filter(entry => editorialCategoryFor(entry.kind) === item.id).length;
          return { id: item.id, label: item.label, href: `${item.href}?type=${item.id}`, count, active: selected === item.id };
        })} />
      <p aria-live="polite" className="content-archive-count content-archive-meta mt-2 text-neutral-500">{visible.length} {visible.length === 1 ? "article" : "articles"}</p>
      <ArchiveGrid variant="editorial" className="mt-2">
        {visible.map(entry => <li key={entry.slug} className="min-w-0">{entry.content}</li>)}
      </ArchiveGrid>
      <MobileFilterSheet open={filtersOpen} onClose={() => setFiltersOpen(false)} onClearAll={() => select("all")} clearAllDisabled={selected === "all"} mobileMaxWidth={640}>
        <SingleSelectFilterSection title="TYPE" value={selected} onChange={select} options={options} />
      </MobileFilterSheet>
    </section>
  );
}
