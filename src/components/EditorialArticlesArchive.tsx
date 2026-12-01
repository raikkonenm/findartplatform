import Link from "next/link";
import { Header } from "@/components/Header";
import { getOrderedEditorialSelections, getEditorialSelectionCard } from "@/data/editorialSelections";
import { EditorialCategoryArchive } from "@/components/EditorialCategoryArchive";
import { EditorialSelectionCard } from "@/components/EditorialSelectionCard";
import { EDITORIAL_CATEGORIES, type EditorialCategory } from "@/lib/editorialCategories";
import { ArchiveLead } from "@/components/ContentArchive";

function ContributeLink({ mobile = false }: { mobile?: boolean }) {
  return <Link href="/contribute"
    className={`content-archive-contribute ${mobile ? "content-archive-contribute--bottom" : "content-archive-contribute--top"} inline-flex shrink-0 items-center gap-2 self-end text-[11px] font-medium uppercase leading-[1.5] tracking-[0.14em] text-neutral-900 transition-opacity hover:opacity-60 md:self-auto md:text-[12px]`}>
    Contribute to FindArt <span aria-hidden="true">↗</span>
  </Link>;
}

export function EditorialArticlesArchive({ category = "all" }: { category?: EditorialCategory }) {
  const selectedCategory = EDITORIAL_CATEGORIES.find(item => item.id === category)!;
  const selections = getOrderedEditorialSelections();

  return (
    <main className="min-h-screen bg-white pt-[65px] text-neutral-900">
      <Header />
      <section className="px-5 pb-24 pt-8 md:px-8 md:pb-32 md:pt-[52px] lg:px-12">
        <div className="mx-auto max-w-[1440px]">
          <div className="content-archive-editorial-intro flex flex-col gap-3 md:flex-row md:items-baseline md:justify-between md:gap-8">
            <ArchiveLead className="md:flex-1">
              {selectedCategory.heading}
            </ArchiveLead>
            <ContributeLink />
          </div>

          <EditorialCategoryArchive category={category} entries={selections.flatMap(selection => {
            const card = getEditorialSelectionCard(selection);
            return card ? [{ slug: selection.slug, kind: selection.kind, content: <EditorialSelectionCard selection={card} archive /> }] : [];
          })} />
          <ContributeLink mobile />
        </div>
      </section>
    </main>
  );
}
