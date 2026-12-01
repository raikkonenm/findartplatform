import Link from "next/link";
import { Header } from "@/components/Header";
import { getOrderedEditorialSelections, getEditorialSelectionCard } from "@/data/editorialSelections";
import { EditorialCategoryArchive } from "@/components/EditorialCategoryArchive";
import { EditorialSelectionCard } from "@/components/EditorialSelectionCard";
import { EDITORIAL_CATEGORIES, type EditorialCategory } from "@/lib/editorialCategories";

export function EditorialArticlesArchive({ category = "all" }: { category?: EditorialCategory }) {
  const selectedCategory = EDITORIAL_CATEGORIES.find(item => item.id === category)!;
  const selections = getOrderedEditorialSelections();

  return (
    <main className="min-h-screen bg-white pt-[65px] text-neutral-900">
      <Header />
      <section className="px-5 pb-24 pt-14 md:px-8 md:pb-32 md:pt-20 lg:px-12">
        <div className="mx-auto max-w-[1400px]">
          <h1 className="editorial-serif break-words text-[clamp(1.6rem,4.5vw,3rem)] leading-[1.05] tracking-[-0.02em]">
            {selectedCategory.heading}
          </h1>

          <div className="mt-10 max-w-3xl border-t border-neutral-200 pt-8 md:mt-14 md:pt-10">
            <Link
              href="/contribute"
              className="inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.22em] text-neutral-900 transition-opacity hover:opacity-60"
            >
              Contribute to FindArt <span aria-hidden="true">↗</span>
            </Link>
            <p className="mt-4 text-[15px] leading-[1.6] text-neutral-700 md:text-[16px]">
              We welcome proposals for essays, interviews, exhibition texts, research and other editorial formats.
            </p>
          </div>

          <EditorialCategoryArchive category={category} entries={selections.flatMap(selection => {
            const card = getEditorialSelectionCard(selection);
            return card ? [{ slug: selection.slug, kind: selection.kind, content: <EditorialSelectionCard selection={card} /> }] : [];
          })} />
        </div>
      </section>
    </main>
  );
}
