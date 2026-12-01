import { OPPORTUNITIES } from "@/data/opportunities";
import { getOpenOpportunities } from "@/lib/opportunityAvailability";

export function getLatestOpportunities(now: number = Date.now()) {
  return getOpenOpportunities(OPPORTUNITIES, now)
    .sort((a, b) => {
      if (!a.deadlineDate || !b.deadlineDate) return a.deadlineDate ? -1 : b.deadlineDate ? 1 : 0;
      return a.deadlineDate.localeCompare(b.deadlineDate);
    })
    .slice(0, 4);
}
