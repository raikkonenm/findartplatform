import type { ReactNode } from "react";
import type { EditorialSelection } from "@/data/editorialSelections";
import { EDITORIAL_CATEGORIES, editorialCategoryFor, type EditorialCategory } from "@/lib/editorialCategories";

export function EditorialCategoryArchive({ category = "all", entries }: {
  category?: EditorialCategory;
  entries: Array<{ slug: string; kind: EditorialSelection["kind"]; content: ReactNode }>;
}) {
  const visible = entries.filter(entry => category === "all" || editorialCategoryFor(entry.kind) === category);
  return (
    <section className="mt-14 md:mt-20" aria-label="Editorial articles">
      <nav className="flex flex-wrap gap-x-6 gap-y-4 border-y border-neutral-200 py-5" aria-label="Filter editorial by format">
        {EDITORIAL_CATEGORIES.map(item => {
          const count = item.id === "all" ? entries.length : entries.filter(entry => editorialCategoryFor(entry.kind) === item.id).length;
          // Use a document navigation for category URLs: the article interceptor
          // intentionally owns client transitions to /editorial/[slug].
          return <a key={item.id} href={item.href} aria-current={category === item.id ? "page" : undefined} className={`inline-flex min-h-8 items-center text-left text-[11px] uppercase tracking-[0.18em] transition-opacity hover:opacity-60 ${category === item.id ? "font-semibold text-neutral-900 underline underline-offset-8" : "text-neutral-500"}`}>
            {item.label} <span className="ml-2 text-[10px] text-neutral-400">{count}</span>
          </a>;
        })}
      </nav>
      <p aria-live="polite" className="mt-6 text-[11px] text-neutral-500">{visible.length} {visible.length === 1 ? "article" : "articles"}</p>
      <ul className="mt-7 grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 sm:gap-x-6 md:gap-x-8 md:gap-y-14 lg:grid-cols-4">
        {visible.map(entry => <li key={entry.slug} className="min-w-0">{entry.content}</li>)}
      </ul>
    </section>
  );
}
