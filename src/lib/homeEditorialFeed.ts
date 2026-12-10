import type { EditorialSelectionCardData } from "@/data/editorialSelections";

export type EditorialFeedItem = {
  kind: "editorial-selection";
  selection: EditorialSelectionCardData;
  flatIdx: number;
};

// Follow the original neighbouring exhibition instead of reusing a fixed slot.
// Prepending exhibitions then moves existing Editorial cards down naturally.
export function interleaveEditorialItems<T extends { kind: string; flatIdx: number; exhibition?: { slug: string } }>(
  items: T[], selections: EditorialSelectionCardData[],
): Array<T | EditorialFeedItem> {
  const result: Array<T | EditorialFeedItem> = [];
  const following = new Map<string, EditorialSelectionCardData[]>();
  for (const selection of selections) {
    const slug = selection.feedAfterExhibitionSlug;
    following.set(slug, [...(following.get(slug) ?? []), selection]);
  }
  for (const item of items) {
    result.push(item);
    if (item.kind !== "exhibition" || !item.exhibition) continue;
    for (const selection of following.get(item.exhibition.slug) ?? []) {
      result.push({ kind: "editorial-selection", selection, flatIdx: result.length });
    }
  }
  return result;
}
