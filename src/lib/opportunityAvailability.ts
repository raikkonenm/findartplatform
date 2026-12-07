import type { Opportunity } from "@/data/opportunities";

type Deadline = Pick<Opportunity, "availability" | "deadlineDate" | "deadlineAt" | "deadlineTimeZone" | "deadline" | "opensAt">;

const formatters = new Map<string, Intl.DateTimeFormat>();
function dateFormatter(zone: string): Intl.DateTimeFormat {
  const cached = formatters.get(zone);
  if (cached) return cached;
  let formatter: Intl.DateTimeFormat;
  try {
    formatter = new Intl.DateTimeFormat("en-CA", { timeZone: zone, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23" });
  } catch {
    return dateFormatter("UTC");
  }
  formatters.set(zone, formatter);
  return formatter;
}

/** Date-only calls remain open through their closing day in the documented
 * organiser timezone (UTC when none is stated). Exact deadlines take priority. */
export function isOpportunityOpen(opportunity: Deadline, now: number | Date = Date.now()): boolean {
  if (opportunity.availability === "closed" || opportunity.availability === "on-hold") return false;
  const timestamp = typeof now === "number" ? now : now.getTime();
  if (opportunity.opensAt && timestamp < Date.parse(opportunity.opensAt)) return false;
  if (opportunity.availability === "rolling") return true;
  if (opportunity.deadlineAt && /(?:Z|[+-]\d{2}:\d{2})$/i.test(opportunity.deadlineAt)) {
    const deadline = Date.parse(opportunity.deadlineAt);
    if (Number.isFinite(deadline)) return timestamp < deadline;
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(opportunity.deadlineDate)) return true;

  // Older imported entries sometimes document a timezone in the display text.
  const documentedZone = opportunity.deadlineTimeZone ?? opportunity.deadline.match(/\b[A-Z][A-Za-z_]+\/[A-Za-z_]+(?:\/[A-Za-z_]+)?\b/)?.[0];
  const formatter = dateFormatter(documentedZone ?? "UTC");
  const parts = Object.fromEntries(formatter.formatToParts(timestamp).map(part => [part.type, part.value]));
  const localDate = `${parts.year}-${parts.month}-${parts.day}`;
  if (localDate !== opportunity.deadlineDate) return localDate < opportunity.deadlineDate;
  const time = documentedZone ? opportunity.deadline.match(/\b([01]?\d|2[0-3]):([0-5]\d)\b/) : null;
  if (!time) return true;
  return `${parts.hour}:${parts.minute}:${parts.second}` < `${time[1].padStart(2, "0")}:${time[2]}:00`;
}

export function getOpenOpportunities<T extends Deadline>(opportunities: readonly T[], now: number | Date = Date.now()): T[] {
  return opportunities.filter(opportunity => isOpportunityOpen(opportunity, now));
}

/** Also removes old opportunity links kept in local search history. */
export function isOpportunityLinkOpen(href: string, opportunities: readonly Opportunity[], now: number): boolean {
  let url: URL;
  try {
    url = new URL(href, "https://www.findartplatform.com");
  } catch {
    return false;
  }
  if (url.hostname !== "www.findartplatform.com") return true;
  if (url.pathname !== "/opportunities" && !url.pathname.startsWith("/opportunities/")) return true;
  const slug = url.searchParams.get("opp") ?? url.pathname.slice("/opportunities/".length);
  const opportunity = opportunities.find(item => item.slug === slug);
  return !opportunity || isOpportunityOpen(opportunity, now);
}
