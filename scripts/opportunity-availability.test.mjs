import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import ts from "typescript";

// Test the production helper itself; its only import is a compile-time type.
const source = fs.readFileSync(new URL("../src/lib/opportunityAvailability.ts", import.meta.url), "utf8");
const { outputText } = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } });
const { isOpportunityOpen, getOpenOpportunities, isOpportunityLinkOpen } = await import(`data:text/javascript;base64,${Buffer.from(outputText).toString("base64")}`);
const call = (overrides = {}) => ({ slug: "example", deadline: "1 December 2026", deadlineDate: "2026-12-01", ...overrides });

test("date-only deadlines include the full UTC closing day", () => {
  assert.equal(isOpportunityOpen(call(), Date.parse("2026-12-01T23:59:59.999Z")), true);
  assert.equal(isOpportunityOpen(call(), Date.parse("2026-12-02T00:00:00Z")), false);
});
test("date-only deadlines use the organiser's timezone, independent of the visitor", () => {
  const singapore = call({ deadlineTimeZone: "Asia/Singapore" });
  assert.equal(isOpportunityOpen(singapore, new Date("2026-12-01T15:59:59Z")), true);
  assert.equal(isOpportunityOpen(singapore, new Date("2026-12-01T16:00:00Z")), false);
  assert.equal(isOpportunityOpen(call({ deadlineTimeZone: "America/New_York" }), Date.parse("2026-12-02T04:59:59Z")), true);
});
test("exact deadlines close at the instant in the documented offset", () => {
  const exact = call({ deadlineAt: "2026-12-01T23:59:00+08:00" });
  assert.equal(isOpportunityOpen(exact, Date.parse("2026-12-01T15:58:59.999Z")), true);
  assert.equal(isOpportunityOpen(exact, Date.parse("2026-12-01T15:59:00Z")), false);
});
test("an unusual UTC-10 deadline remains open into the following UTC day", () => {
  const arteles = call({ deadlineDate: "2027-01-07", deadlineAt: "2027-01-07T23:59:00-10:00" });
  assert.equal(isOpportunityOpen(arteles, Date.parse("2027-01-08T09:58:59Z")), true);
  assert.equal(isOpportunityOpen(arteles, Date.parse("2027-01-08T09:59:00Z")), false);
});
test("legacy display deadlines with an IANA zone honour the stated time", () => {
  const legacy = call({ deadline: "01 December 2026, 17:00 America/New_York" });
  assert.equal(isOpportunityOpen(legacy, Date.parse("2026-12-01T21:59:59Z")), true);
  assert.equal(isOpportunityOpen(legacy, Date.parse("2026-12-01T22:00:00Z")), false);
});
test("rolling calls remain open without a fabricated fixed date", () => {
  assert.equal(isOpportunityOpen(call({ availability: "rolling", deadlineDate: "" }), Date.parse("2028-01-01")), true);
});
test("explicit early closure always wins", () => {
  assert.equal(isOpportunityOpen(call({ availability: "closed", deadlineDate: "2028-01-01" })), false);
});
test("on-hold listings are excluded even with future or missing deadlines", () => {
  const held = call({ availability: "on-hold", deadlineDate: "2028-01-01" });
  assert.equal(isOpportunityOpen(held, Date.parse("2026-12-07")), false);
  assert.equal(isOpportunityOpen({ ...held, deadlineDate: "" }), false);
  assert.deepEqual(getOpenOpportunities([held]), []);
  assert.equal(isOpportunityLinkOpen("/opportunities/example", [held], Date.now()), false);
  assert.equal(isOpportunityLinkOpen("/opportunities?opp=example", [held], Date.now()), false);
});
test("unconfirmed does not override an expired date", () => {
  assert.equal(isOpportunityOpen(call({ availability: "unconfirmed" }), Date.parse("2026-12-03")), false);
  assert.equal(isOpportunityOpen(call({ availability: "unconfirmed", deadlineDate: "" })), true);
});
test("scheduled rounds appear only once applications open", () => {
  const scheduled = call({ opensAt: "2027-01-04T00:00:00Z", deadlineDate: "2027-01-29" });
  assert.equal(isOpportunityOpen(scheduled, Date.parse("2027-01-03T23:59:59Z")), false);
  assert.equal(isOpportunityOpen(scheduled, Date.parse("2027-01-04T00:00:00Z")), true);
  assert.equal(isOpportunityOpen(scheduled, Date.parse("2027-01-30T00:00:00Z")), false);
});
test("invalid timezone or exact timestamp falls back to the date safely", () => {
  assert.equal(isOpportunityOpen(call({ deadlineTimeZone: "Invalid/Zone", deadlineAt: "not-a-date" }), Date.parse("2026-12-02")), false);
});
test("lists and both historical link formats share the availability rule", () => {
  const now = Date.parse("2026-12-02"), opportunities = [call(), call({ slug: "rolling", availability: "rolling", deadlineDate: "" })];
  assert.deepEqual(getOpenOpportunities(opportunities, now).map(item => item.slug), ["rolling"]);
  assert.equal(isOpportunityLinkOpen("/opportunities?opp=example", opportunities, now), false);
  assert.equal(isOpportunityLinkOpen("/opportunities/example", opportunities, now), false);
  assert.equal(isOpportunityLinkOpen("/opportunities/rolling", opportunities, now), true);
  assert.equal(isOpportunityLinkOpen("/editorial/example", opportunities, now), true);
  assert.equal(isOpportunityLinkOpen("https://example.org/opportunities/example", opportunities, now), true);
  assert.equal(isOpportunityLinkOpen("http://[", opportunities, now), false);
});
