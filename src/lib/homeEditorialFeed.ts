import type { EditorialSelectionCardData } from "@/data/editorialSelections";

export type EditorialFeedItem = {
  kind: "editorial-selection";
  selection: EditorialSelectionCardData;
  flatIdx: number;
};

// Count exhibitions only: interviews start after the third exhibition,
// then appear every seven; other Editorial formats appear every three.
// At a shared interval the interview takes the slot;
// the next ordinary Editorial card stays queued for the next interval.
export function interleaveEditorialItems<T extends { kind: string; flatIdx: number }>(
  items: T[], selections: EditorialSelectionCardData[],
): Array<T | EditorialFeedItem> {
  const result: Array<T | EditorialFeedItem> = [];
  const interviews = selections.filter(selection => selection.kind === "interview");
  const otherArticles = selections.filter(selection => selection.kind !== "interview");
  let exhibitionCount = 0;
  let interviewIndex = 0;
  let selectionIndex = 0;
  for (const item of items) {
    result.push(item);
    if (item.kind !== "exhibition") continue;
    exhibitionCount++;
    let selection: EditorialSelectionCardData | undefined;
    if (exhibitionCount >= 3 && (exhibitionCount - 3) % 7 === 0 && interviewIndex < interviews.length) {
      selection = interviews[interviewIndex++];
    } else if (exhibitionCount % 3 === 0 && selectionIndex < otherArticles.length) {
      selection = otherArticles[selectionIndex++];
    }
    if (selection) result.push({ kind: "editorial-selection", selection, flatIdx: result.length });
  }
  return result;
}
