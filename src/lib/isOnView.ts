import type { Exhibition } from "@/data/exhibitions";

const MONTHS = [
  "january", "february", "march", "april", "may", "june",
  "july", "august", "september", "october", "november", "december",
];

// UTC is only an ordering key for calendar dates, not an exhibition's timezone.
function calendarDay(value: string | undefined): number | null {
  if (!value) return null;
  const iso = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value.trim());
  const dayFirst = /^(\d{1,2})\s+([a-z]+)\.?,?\s+(\d{4})$/i.exec(value.trim());
  const monthFirst = /^([a-z]+)\.?\s+(\d{1,2}),?\s+(\d{4})$/i.exec(value.trim());
  if (!iso && !dayFirst && !monthFirst) return null;
  const year = Number(iso?.[1] ?? dayFirst?.[3] ?? monthFirst?.[3]);
  const monthName = (dayFirst?.[2] ?? monthFirst?.[1] ?? "").toLowerCase();
  const month = iso ? Number(iso[2]) - 1 : MONTHS.findIndex(name =>
    name === monthName || (monthName.length === 3 && name.startsWith(monthName)) || (monthName === "sept" && name === "september"),
  );
  const day = Number(iso?.[3] ?? dayFirst?.[1] ?? monthFirst?.[2]);
  if (year < 1000 || month < 0 || month > 11 || day < 1 || day > 31) return null;
  const date = new Date(Date.UTC(year, month, day));
  if (date.getUTCFullYear() !== year || date.getUTCMonth() !== month || date.getUTCDate() !== day) return null;
  return date.getTime();
}

/**
 * Returns true when the exhibition is currently on view, i.e. the
 * visitor's local calendar day falls between startDate and endDate,
 * including the whole opening and closing days. Any exhibition with an
 * unparseable or missing startDate/endDate is treated as "not on
 * view" so the caller never gets a false positive.
 *
 * Call this from a client-side `useEffect` with `now = Date.now()`
 * so the flag reflects the visitor's actual today rather than the
 * SSG build day.
 */
export function isExhibitionOnView(
  exhibition: Pick<Exhibition, "startDate" | "endDate">,
  now: number,
): boolean {
  const start = calendarDay(exhibition.startDate);
  const end = calendarDay(exhibition.endDate);
  if (start === null || end === null || end < start || !Number.isFinite(now)) return false;
  const local = new Date(now);
  const today = Date.UTC(local.getFullYear(), local.getMonth(), local.getDate());
  return today >= start && today <= end;
}
