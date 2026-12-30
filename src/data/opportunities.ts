// Extracted from OpportunitiesArchiveView so both the client view and
// server-only helpers (opportunityLocations, generateStaticParams) can
// consume the same data. Must stay a plain (non-"use client") module.

import { ORGANIZER_OPPORTUNITIES } from "./organizerOpportunities";
import { DECEMBER_14_OPPORTUNITIES } from "./opportunitiesDecember14";
import { DECEMBER_18_OPPORTUNITIES } from "./opportunitiesDecember18";
import { DECEMBER_21_OPPORTUNITIES } from "./opportunitiesDecember21";
import { DECEMBER_30_OPPORTUNITIES } from "./opportunitiesDecember30";

export type Opportunity = {
  slug: string;
  organizer: string;
  title: string;
  deadline: string;
  deadlineDate: string;
  deadlineAt?: string; // Exact organizer deadline, when documented.
  deadlineTimeZone?: string;
  opensAt?: string; // Scheduled opening, with an explicit UTC offset.
  location: string;
  audience: string;
  audiences: string[];
  type: string[];
  fields: string[];
  rewards: string[];
  rewardSummary: string;
  applicationFee: string;
  participationFee?: string; // Cost of attending, separate from applying.
  availability?: "rolling" | "unconfirmed" | "closed" | "on-hold";
  tags: string[];
  intro: string[];
  sections: Array<{ title: string; items: string[] }>;
  sourceUrl?: string; // Official programme page, separate from the application route.
  applyUrl: string;
};

export function opportunitySavedKey(slug: string): string {
  return `opportunity:${slug}`;
}

const CURATED_OPPORTUNITIES: Opportunity[] = [
  // Organiser calls checked for the November 2026 Editorial selection.
  {
    slug: "cove-park-awarded-residencies-2027-2028",
    organizer: "Cove Park",
    title: "Cove Park — Awarded Residencies 2027–2028",
    deadline: "11 December 2026",
    deadlineDate: "2026-12-11",
    location: "Argyll and Bute, Scotland, United Kingdom",
    audience: "Artists and creative practitioners based in the UK, Central or South America; Central/South American diaspora in Europe or North America; or applicants born in Scotland living abroad. Current students are ineligible.",
    audiences: ["Individual artists", "Writers", "Researchers"],
    type: ["Residencies"],
    fields: ["Visual Arts", "Interdisciplinary", "Research"],
    rewards: ["Funding", "Accommodation", "Travel", "Production"],
    rewardSummary: "Artist fee, accommodation, workspace and travel support",
    applicationFee: "See website",
    tags: ["RESIDENCY", "FUNDED", "RESEARCH", "UNITED KINGDOM"],
    intro: ["Supported time in rural Scotland for research, creative development and new work, across art forms and career stages. Placements last from two weeks to three months between May 2027 and December 2028."],
    sections: [
      { title: "Who can apply", items: ["Artists and creative practitioners based in the UK, Central or South America; Central/South American diaspora in Europe or North America; or applicants born in Scotland living abroad.", "People currently enrolled in formal full-time or part-time education cannot apply. Teaching staff and eligible former residents may apply."] },
      { title: "Support", items: ["Artist fee, self-catering accommodation, workspace and travel funding.", "Materials, access and visa support when required; confirm individual arrangements with Cove Park.", "Meals are not provided. The application access-support bursary is currently oversubscribed."] },
      { title: "Dates and funding", items: ["Two weeks to three months, May 2027–December 2028; dates and duration are discussed at interview.", "Residencies from 1 April 2028 are contingent on continued funding."] },
      { title: "Application", items: ["Apply by 11 December 2026 using the organiser’s form. Read the linked guidelines and FAQ for eligibility and application requirements."] },
    ],
    applyUrl: "https://covepark.org/awarded-residencies-2027-2028/",
  },
  {
    slug: "frankfurt-moves-2027",
    organizer: "Frankfurt LAB × KfW Stiftung",
    title: "Frankfurt Moves! 2027",
    deadline: "7 December 2026, 23:59 CET",
    deadlineDate: "2026-12-07",
    deadlineAt: "2026-12-07T23:59:00+01:00",
    deadlineTimeZone: "Europe/Berlin",
    location: "Frankfurt am Main, Germany",
    audience: "Emerging performing artists trained in Africa, Asia, Latin America or WANA; solo artists or teams of up to two. Applicants must not be students and must have graduated within the past ten years.",
    audiences: ["Individual artists", "Collectives / groups", "Emerging / young artists"],
    type: ["Residencies", "Grants & Stipends"],
    fields: ["Performance", "Dance", "Theatre", "Music", "Interdisciplinary"],
    rewards: ["Funding", "Accommodation", "Travel", "Production"],
    rewardSummary: "€2,750 gross per person, plus travel, housing and production support",
    applicationFee: "FREE",
    tags: ["RESIDENCY", "PERFORMING ARTS", "GERMANY", "FUNDED"],
    intro: ["Four residencies support new performing-arts research through four weeks at Frankfurt LAB, followed by four weeks developing the project in the artist’s home context. Priority is given to applicants living and working in the eligible regions."],
    sections: [
      { title: "Eligibility", items: ["Training in Africa, Asia, Latin America or WANA; solo practitioners or teams of up to two.", "Not currently studying; graduation within ten years; initial professional experience with no more than one international co-production.", "A future-oriented project idea, availability for both phases, and communication in English or German."] },
      { title: "Funding and facilities", items: ["€2,000 gross for the Frankfurt phase and €750 gross for the remote phase, per person.", "Four weeks’ accommodation and return travel for one or two residents.", "Up to €800 gross per artist/team for artistic work, professional documentation, rehearsal space, technical and dramaturgical support."] },
      { title: "Dates", items: ["26 July–22 August 2027 in Frankfurt; 23 August–19 September 2027 remotely, including two virtual workshops."] },
      { title: "How to apply", items: ["Email the official application form and a motivational video of up to three minutes to residencies@frankfurt-lab.de by 7 December 2026, 23:59 CET.", "An optional project description or portfolio may be supplied as a PDF of up to two pages. No application fee; results expected around March 2027."] },
    ],
    applyUrl: "https://frankfurt-lab.de/en/frankfurt-moves-stipend-for-international-performing-artists/",
  },
  // Paid residency editorial handoff, November 2026; no invented deadlines.
  {
    "slug": "studio-kura-artist-residency",
    "organizer": "Studio Kura",
    "title": "Studio Kura — Artist Residency",
    "deadline": "Availability and dates unconfirmed",
    "deadlineDate": "",
    "availability": "unconfirmed",
    "location": "Itoshima, Japan",
    "audience": "Artists and creative practitioners; check the organizer’s eligibility requirements",
    "audiences": [
      "Individual artists"
    ],
    "type": [
      "Residencies"
    ],
    "fields": [
      "Visual Arts",
      "Research"
    ],
    "rewards": [
      "Other"
    ],
    "rewardSummary": "Self-funded residency; participation costs are paid by the artist.",
    "applicationFee": "See website",
    "participationFee": "JPY 140,000 per four weeks",
    "tags": [
      "RESIDENCY",
      "PAID PARTICIPATION"
    ],
    "intro": [
      "Self-funded artist residency. Accommodation, studio space and a final exhibition."
    ],
    "sections": [
      {
        "title": "Participation cost",
        "items": [
          "JPY 140,000 per four weeks",
          "These are participation costs, not an application fee or an artist grant. No separate application fee has been verified; consult the organizer."
        ]
      },
      {
        "title": "Facilities and programme",
        "items": [
          "Accommodation, studio space and a final exhibition.",
          "Meals, transport, art supplies and FabLab charges are additional. Confirm available dates directly; the published 2027 calendar currently shows full slots."
        ]
      },
      {
        "title": "Availability and terms",
        "items": [
          "Current intake, dates and availability must be confirmed directly.",
          "Rates and inclusions can change. Historical and individually quoted prices are reference information, not a reservation or a guaranteed offer."
        ]
      }
    ],
    "applyUrl": "https://studiokura.info/en/"
  },
  {
    "slug": "arcus-research-2027-2028",
    "organizer": "ARCUS Project",
    "title": "ARCUS Research Summer 2027 / Winter 2028",
    "deadline": "16 December 2026, 23:59:59 JST",
    "deadlineDate": "2026-12-16",
    "deadlineAt": "2026-12-16T23:59:59+09:00",
    "deadlineTimeZone": "Asia/Tokyo",
    "location": "Moriya, Japan",
    "audience": "Artists, curators, researchers and cultural professionals; see eligibility",
    "audiences": [
      "Individual artists"
    ],
    "type": [
      "Residencies"
    ],
    "fields": [
      "Visual Arts",
      "Research"
    ],
    "rewards": [
      "Other"
    ],
    "rewardSummary": "Self-funded residency; participation costs are paid by the artist.",
    "applicationFee": "See website",
    "participationFee": "JPY 270,000 for one month; JPY 520,000 for two months; JPY 400,000 for six weeks",
    "tags": [
      "RESIDENCY",
      "PAID PARTICIPATION"
    ],
    "intro": [
      "Self-funded artist residency. Accommodation, studio space, orientation and an optional Show & Tell presentation."
    ],
    "sections": [
      {
        "title": "Participation cost",
        "items": [
          "JPY 270,000 for one month; JPY 520,000 for two months; JPY 400,000 for six weeks",
          "These are participation costs, not an application fee or an artist grant. No separate application fee has been verified; consult the organizer."
        ]
      },
      {
        "title": "Facilities and programme",
        "items": [
          "Accommodation, studio space, orientation and an optional Show & Tell presentation.",
          "Summer sessions run June–August 2027; the six-week winter session is 14 January–24 February 2028. Research-focused; specialist equipment is not provided. Cultural professionals must be able to communicate in English; students other than PhD candidates are ineligible."
        ]
      },
      {
        "title": "Availability and terms",
        "items": [
          "16 December 2026, 23:59:59 JST",
          "Rates and inclusions can change. Historical and individually quoted prices are reference information, not a reservation or a guaranteed offer."
        ]
      }
    ],
    "applyUrl": "https://www.arcus-project.com/en/open-call/"
  },
  {
    "slug": "6okken-artist-residency",
    "organizer": "6okken",
    "title": "6okken — Artist Residency",
    "deadline": "Rolling applications — confirm available dates",
    "deadlineDate": "",
    "availability": "rolling",
    "location": "Fujikawaguchiko, Japan",
    "audience": "Artists and creative practitioners; check the organizer’s eligibility requirements",
    "audiences": [
      "Individual artists"
    ],
    "type": [
      "Residencies"
    ],
    "fields": [
      "Visual Arts",
      "Research"
    ],
    "rewards": [
      "Other"
    ],
    "rewardSummary": "Self-funded residency; participation costs are paid by the artist.",
    "applicationFee": "See website",
    "participationFee": "JPY 280,000 per 26-night term; JPY 320,000 for summer terms",
    "tags": [
      "RESIDENCY",
      "PAID PARTICIPATION"
    ],
    "intro": [
      "Self-funded artist residency. A house and access to shared workspaces in a small village near Lake Kawaguchi."
    ],
    "sections": [
      {
        "title": "Participation cost",
        "items": [
          "JPY 280,000 per 26-night term; JPY 320,000 for summer terms",
          "These are participation costs, not an application fee or an artist grant. No separate application fee has been verified; consult the organizer."
        ]
      },
      {
        "title": "Facilities and programme",
        "items": [
          "A house and access to shared workspaces in a small village near Lake Kawaguchi.",
          "Apply at least 60 days before the requested term. Several 2027 terms are waitlisted or full. Materials and specialist technical support are not included; winter kerosene is charged at cost."
        ]
      },
      {
        "title": "Availability and terms",
        "items": [
          "Applications are accepted on an ongoing basis, subject to selection and capacity.",
          "Rates and inclusions can change. Historical and individually quoted prices are reference information, not a reservation or a guaranteed offer."
        ]
      }
    ],
    "applyUrl": "https://www.6okken.org/residency"
  },
  {
    "slug": "shiro-oni-studio-residency-2027",
    "organizer": "Shiro Oni Studio",
    "title": "Shiro Oni Studio — Artist Residency",
    "deadline": "Applications closed — reference listing",
    "deadlineDate": "",
    "availability": "closed",
    "location": "Onishi, Japan",
    "audience": "Artists and creative practitioners; check the organizer’s eligibility requirements",
    "audiences": [
      "Individual artists"
    ],
    "type": [
      "Residencies"
    ],
    "fields": [
      "Visual Arts",
      "Research"
    ],
    "rewards": [
      "Other"
    ],
    "rewardSummary": "Self-funded residency; participation costs are paid by the artist.",
    "applicationFee": "See website",
    "participationFee": "JPY 450,000 for six weeks (2027 rate)",
    "tags": [
      "RESIDENCY",
      "PAID PARTICIPATION",
      "CLOSED"
    ],
    "intro": [
      "Self-funded artist residency. A private room, studio, woodworking and ceramics facilities, translation support and a final presentation."
    ],
    "sections": [
      {
        "title": "Participation cost",
        "items": [
          "JPY 450,000 for six weeks (2027 rate)",
          "These are participation costs, not an application fee or an artist grant. No separate application fee has been verified; consult the organizer."
        ]
      },
      {
        "title": "Facilities and programme",
        "items": [
          "A private room, studio, woodworking and ceramics facilities, translation support and a final presentation.",
          "Applications for the 2027 programme have closed. Materials are additional. Retained as a reference listing, not an active call."
        ]
      },
      {
        "title": "Availability and terms",
        "items": [
          "Closed or fully booked programme; retained for reference.",
          "Rates and inclusions can change. Historical and individually quoted prices are reference information, not a reservation or a guaranteed offer."
        ]
      }
    ],
    "applyUrl": "https://shirooni.com/contact/application-artist/"
  },
  {
    "slug": "instinc-air-singapore",
    "organizer": "INSTINC",
    "title": "INSTINC — Artist Residency",
    "deadline": "Availability and dates unconfirmed",
    "deadlineDate": "",
    "availability": "unconfirmed",
    "location": "Singapore",
    "audience": "Artists and creative practitioners; check the organizer’s eligibility requirements",
    "audiences": [
      "Individual artists"
    ],
    "type": [
      "Residencies"
    ],
    "fields": [
      "Visual Arts",
      "Research"
    ],
    "rewards": [
      "Other"
    ],
    "rewardSummary": "Self-funded residency; participation costs are paid by the artist.",
    "applicationFee": "See website",
    "participationFee": "SGD 4,300 for six weeks",
    "tags": [
      "RESIDENCY",
      "PAID PARTICIPATION"
    ],
    "intro": [
      "Self-funded artist residency. Five weeks in a shared production studio followed by one exhibition week."
    ],
    "sections": [
      {
        "title": "Participation cost",
        "items": [
          "SGD 4,300 for six weeks",
          "These are participation costs, not an application fee or an artist grant. No separate application fee has been verified; consult the organizer."
        ]
      },
      {
        "title": "Facilities and programme",
        "items": [
          "Five weeks in a shared production studio followed by one exhibition week.",
          "Accommodation is not included. INSTINC takes a 35% commission on exhibition sales. Materials, external fabrication and project-specific technical arrangements should be agreed separately."
        ]
      },
      {
        "title": "Availability and terms",
        "items": [
          "Current intake, dates and availability must be confirmed directly.",
          "Rates and inclusions can change. Historical and individually quoted prices are reference information, not a reservation or a guaranteed offer."
        ]
      }
    ],
    "applyUrl": "https://www.instinc.com/artistresidencies/instincair"
  },
  {
    "slug": "artudio-international-artist-residency",
    "organizer": "Artudio",
    "title": "Artudio — Artist Residency",
    "deadline": "Rolling applications — confirm available dates",
    "deadlineDate": "",
    "availability": "rolling",
    "location": "Kathmandu and Patan, Nepal",
    "audience": "Artists and creative practitioners; check the organizer’s eligibility requirements",
    "audiences": [
      "Individual artists"
    ],
    "type": [
      "Residencies"
    ],
    "fields": [
      "Visual Arts",
      "Research"
    ],
    "rewards": [
      "Other"
    ],
    "rewardSummary": "Self-funded residency; participation costs are paid by the artist.",
    "applicationFee": "See website",
    "participationFee": "USD 750 for one month; USD 1,400 for two months",
    "tags": [
      "RESIDENCY",
      "PAID PARTICIPATION"
    ],
    "intro": [
      "Self-funded artist residency. Accommodation, shared studio facilities, cultural visits and presentation support."
    ],
    "sections": [
      {
        "title": "Participation cost",
        "items": [
          "USD 750 for one month; USD 1,400 for two months",
          "These are participation costs, not an application fee or an artist grant. No separate application fee has been verified; consult the organizer."
        ]
      },
      {
        "title": "Facilities and programme",
        "items": [
          "Accommodation, shared studio facilities, cultural visits and presentation support.",
          "The organizer advertises ongoing applications for 2027/28 and asks artists to apply at least three months ahead. Meals, materials, specialist production and some exhibition expenses are additional."
        ]
      },
      {
        "title": "Availability and terms",
        "items": [
          "Applications are accepted on an ongoing basis, subject to selection and capacity.",
          "Rates and inclusions can change. Historical and individually quoted prices are reference information, not a reservation or a guaranteed offer."
        ]
      }
    ],
    "applyUrl": "https://artudio.net/art-residency-2/"
  },
  {
    "slug": "kala-yatra-artist-residency",
    "organizer": "Kala Yatra",
    "title": "Kala Yatra — Artist Residency",
    "deadline": "Availability and dates unconfirmed",
    "deadlineDate": "",
    "availability": "unconfirmed",
    "location": "Kathmandu Valley, Nepal",
    "audience": "Artists and creative practitioners; check the organizer’s eligibility requirements",
    "audiences": [
      "Individual artists"
    ],
    "type": [
      "Residencies"
    ],
    "fields": [
      "Visual Arts",
      "Research"
    ],
    "rewards": [
      "Other"
    ],
    "rewardSummary": "Self-funded residency; participation costs are paid by the artist.",
    "applicationFee": "See website",
    "participationFee": "EUR 200 for 14 days; EUR 400 for 30 days",
    "tags": [
      "RESIDENCY",
      "PAID PARTICIPATION"
    ],
    "intro": [
      "Self-funded artist residency. A private room, shared workspace and opportunities to engage with the local art community."
    ],
    "sections": [
      {
        "title": "Participation cost",
        "items": [
          "EUR 200 for 14 days; EUR 400 for 30 days",
          "These are participation costs, not an application fee or an artist grant. No separate application fee has been verified; consult the organizer."
        ]
      },
      {
        "title": "Facilities and programme",
        "items": [
          "A private room, shared workspace and opportunities to engage with the local art community.",
          "Meals and materials are additional. Public presentation arrangements and specialist production facilities must be confirmed with the host. Ask for current dates before booking."
        ]
      },
      {
        "title": "Availability and terms",
        "items": [
          "Current intake, dates and availability must be confirmed directly.",
          "Rates and inclusions can change. Historical and individually quoted prices are reference information, not a reservation or a guaranteed offer."
        ]
      }
    ],
    "applyUrl": "https://kalayatra.org/artist-residency"
  },
  {
    "slug": "air-mcube-international-residency",
    "organizer": "Gallery Mcube",
    "title": "Gallery Mcube — Artist Residency",
    "deadline": "Rolling applications — confirm available dates",
    "deadlineDate": "",
    "availability": "rolling",
    "location": "Lalitpur, Nepal",
    "audience": "Artists and creative practitioners; check the organizer’s eligibility requirements",
    "audiences": [
      "Individual artists"
    ],
    "type": [
      "Residencies"
    ],
    "fields": [
      "Visual Arts",
      "Research"
    ],
    "rewards": [
      "Other"
    ],
    "rewardSummary": "Self-funded residency; participation costs are paid by the artist.",
    "applicationFee": "See website",
    "participationFee": "USD 800 / 1,400 / 1,800 for one / two / three months",
    "tags": [
      "RESIDENCY",
      "PAID PARTICIPATION"
    ],
    "intro": [
      "Self-funded artist residency. Private accommodation, shared studio facilities, gallery support and a five-day gallery exhibition."
    ],
    "sections": [
      {
        "title": "Participation cost",
        "items": [
          "USD 800 / 1,400 / 1,800 for one / two / three months",
          "These are participation costs, not an application fee or an artist grant. No separate application fee has been verified; consult the organizer."
        ]
      },
      {
        "title": "Facilities and programme",
        "items": [
          "Private accommodation, shared studio facilities, gallery support and a five-day gallery exhibition.",
          "Applications are accepted year-round. Food, materials, transport and optional tours are additional."
        ]
      },
      {
        "title": "Availability and terms",
        "items": [
          "Applications are accepted on an ongoing basis, subject to selection and capacity.",
          "Rates and inclusions can change. Historical and individually quoted prices are reference information, not a reservation or a guaranteed offer."
        ]
      }
    ],
    "applyUrl": "https://gallerymcube.com/artistsresidencyprogram/"
  },
  {
    "slug": "banyan-hearts-studios-residency",
    "organizer": "Banyan Hearts Studios",
    "title": "Banyan Hearts Studios — Artist Residency",
    "deadline": "Availability and dates unconfirmed",
    "deadlineDate": "",
    "availability": "unconfirmed",
    "location": "Hyderabad, India",
    "audience": "Artists and creative practitioners; check the organizer’s eligibility requirements",
    "audiences": [
      "Individual artists"
    ],
    "type": [
      "Residencies"
    ],
    "fields": [
      "Visual Arts",
      "Research"
    ],
    "rewards": [
      "Other"
    ],
    "rewardSummary": "Self-funded residency; participation costs are paid by the artist.",
    "applicationFee": "See website",
    "participationFee": "INR 5,000 per day — previous individual quote, not a current public tariff",
    "tags": [
      "RESIDENCY",
      "PAID PARTICIPATION"
    ],
    "intro": [
      "Self-funded artist residency. A four-to-eight-week studio-based residency for painting, printmaking, sculpture and terracotta, with accommodation for visiting artists."
    ],
    "sections": [
      {
        "title": "Participation cost",
        "items": [
          "INR 5,000 per day — previous individual quote, not a current public tariff",
          "These are participation costs, not an application fee or an artist grant. No separate application fee has been verified; consult the organizer."
        ]
      },
      {
        "title": "Facilities and programme",
        "items": [
          "A four-to-eight-week studio-based residency for painting, printmaking, sculpture and terracotta, with accommodation for visiting artists.",
          "The editorial quote included workshop access, raw materials and ceramics support; request a written itemized offer. Current dates are to be announced by the organizer. No individual discount or booking is implied."
        ]
      },
      {
        "title": "Availability and terms",
        "items": [
          "Current intake, dates and availability must be confirmed directly.",
          "Rates and inclusions can change. Historical and individually quoted prices are reference information, not a reservation or a guaranteed offer."
        ]
      }
    ],
    "applyUrl": "https://www.banyanhearts.in/learn"
  },
  {
    "slug": "art-ichol-artist-residency",
    "organizer": "Art Ichol",
    "title": "Art Ichol — Artist Residency",
    "deadline": "Availability and dates unconfirmed",
    "deadlineDate": "",
    "availability": "unconfirmed",
    "location": "Maihar, Madhya Pradesh, India",
    "audience": "Artists and creative practitioners; check the organizer’s eligibility requirements",
    "audiences": [
      "Individual artists"
    ],
    "type": [
      "Residencies"
    ],
    "fields": [
      "Visual Arts",
      "Research"
    ],
    "rewards": [
      "Other"
    ],
    "rewardSummary": "Self-funded residency; participation costs are paid by the artist.",
    "applicationFee": "See website",
    "participationFee": "INR 7,500 per day — previous editorial quote; current tariff on request",
    "tags": [
      "RESIDENCY",
      "PAID PARTICIPATION"
    ],
    "intro": [
      "Self-funded artist residency. Accommodation, meals, studio access and local transport were included in the editorial offer."
    ],
    "sections": [
      {
        "title": "Participation cost",
        "items": [
          "INR 7,500 per day — previous editorial quote; current tariff on request",
          "These are participation costs, not an application fee or an artist grant. No separate application fee has been verified; consult the organizer."
        ]
      },
      {
        "title": "Facilities and programme",
        "items": [
          "Accommodation, meals, studio access and local transport were included in the editorial offer.",
          "Materials and specialist production require a separate estimate. No personal discount is advertised here; confirm inclusions, dates and the current public rate directly."
        ]
      },
      {
        "title": "Availability and terms",
        "items": [
          "Current intake, dates and availability must be confirmed directly.",
          "Rates and inclusions can change. Historical and individually quoted prices are reference information, not a reservation or a guaranteed offer."
        ]
      }
    ],
    "applyUrl": "https://artichol.in/"
  },
  {
    "slug": "near-lucban-project-space-pilipinas",
    "organizer": "Project Space Pilipinas",
    "title": "Project Space Pilipinas — Artist Residency",
    "deadline": "Availability and dates unconfirmed",
    "deadlineDate": "",
    "availability": "unconfirmed",
    "location": "Lucban, Philippines",
    "audience": "Artists and creative practitioners; check the organizer’s eligibility requirements",
    "audiences": [
      "Individual artists"
    ],
    "type": [
      "Residencies"
    ],
    "fields": [
      "Visual Arts",
      "Research"
    ],
    "rewards": [
      "Other"
    ],
    "rewardSummary": "Self-funded residency; participation costs are paid by the artist.",
    "applicationFee": "See website",
    "participationFee": "USD 1,200 per month — previous invitation-based quote, not a current public tariff",
    "tags": [
      "RESIDENCY",
      "PAID PARTICIPATION"
    ],
    "intro": [
      "Self-funded artist residency. A separate apartment and studio, team support and an agreed open studio or presentation were included in the editorial offer."
    ],
    "sections": [
      {
        "title": "Participation cost",
        "items": [
          "USD 1,200 per month — previous invitation-based quote, not a current public tariff",
          "These are participation costs, not an application fee or an artist grant. No separate application fee has been verified; consult the organizer."
        ]
      },
      {
        "title": "Facilities and programme",
        "items": [
          "A separate apartment and studio, team support and an agreed open studio or presentation were included in the editorial offer.",
          "Invitation-based programme for international artists. Food, materials, fabrication and transport are additional. Current availability must be confirmed with the organizer; the linked organizer archive is background information, not a current open-call form."
        ]
      },
      {
        "title": "Availability and terms",
        "items": [
          "Current intake, dates and availability must be confirmed directly.",
          "Rates and inclusions can change. Historical and individually quoted prices are reference information, not a reservation or a guaranteed offer."
        ]
      }
    ],
    "applyUrl": "https://projectspacepilipinas.blogspot.com/"
  },
  {
    "slug": "aurora-artist-residency-aarps",
    "organizer": "Aurora Artist Residency Program and Space",
    "title": "Aurora Artist Residency Program and Space — Artist Residency",
    "deadline": "Availability and dates unconfirmed",
    "deadlineDate": "",
    "availability": "unconfirmed",
    "location": "Dingalan, Philippines",
    "audience": "Artists and creative practitioners; check the organizer’s eligibility requirements",
    "audiences": [
      "Individual artists"
    ],
    "type": [
      "Residencies"
    ],
    "fields": [
      "Visual Arts",
      "Research"
    ],
    "rewards": [
      "Other"
    ],
    "rewardSummary": "Self-funded residency; participation costs are paid by the artist.",
    "applicationFee": "See website",
    "participationFee": "Price on request",
    "tags": [
      "RESIDENCY",
      "PAID PARTICIPATION"
    ],
    "intro": [
      "Self-funded artist residency. Accommodation, workspace, two meals a day and a local coordinator were described in the programme information."
    ],
    "sections": [
      {
        "title": "Participation cost",
        "items": [
          "Price on request",
          "These are participation costs, not an application fee or an artist grant. No separate application fee has been verified; consult the organizer."
        ]
      },
      {
        "title": "Facilities and programme",
        "items": [
          "Accommodation, workspace, two meals a day and a local coordinator were described in the programme information.",
          "Historically offered stays of one week, one month or three months. Current dates, pricing and availability are unconfirmed; contact the organizer before planning travel."
        ]
      },
      {
        "title": "Availability and terms",
        "items": [
          "Current intake, dates and availability must be confirmed directly.",
          "Rates and inclusions can change. Historical and individually quoted prices are reference information, not a reservation or a guaranteed offer."
        ]
      }
    ],
    "applyUrl": "https://thebeachhouseproject.wordpress.com/casita-aurora-artist-residency/"
  },
  {
    "slug": "stateless-house-artist-residency",
    "organizer": "Stateless Mind",
    "title": "Stateless Mind — Artist Residency",
    "deadline": "Availability and dates unconfirmed",
    "deadlineDate": "",
    "availability": "unconfirmed",
    "location": "Langkawi, Malaysia",
    "audience": "Artists and creative practitioners; check the organizer’s eligibility requirements",
    "audiences": [
      "Individual artists"
    ],
    "type": [
      "Residencies"
    ],
    "fields": [
      "Visual Arts",
      "Research"
    ],
    "rewards": [
      "Other"
    ],
    "rewardSummary": "Self-funded residency; participation costs are paid by the artist.",
    "applicationFee": "See website",
    "participationFee": "MYR 2,500 / 14 days; MYR 3,500 / 21 days; MYR 4,500 / 28 days — reconfirm current quote",
    "tags": [
      "RESIDENCY",
      "PAID PARTICIPATION"
    ],
    "intro": [
      "Self-funded artist residency. A private bedroom, working areas, shared kitchen and connections with the local art community."
    ],
    "sections": [
      {
        "title": "Participation cost",
        "items": [
          "MYR 2,500 / 14 days; MYR 3,500 / 21 days; MYR 4,500 / 28 days — reconfirm current quote",
          "These are participation costs, not an application fee or an artist grant. No separate application fee has been verified; consult the organizer."
        ]
      },
      {
        "title": "Facilities and programme",
        "items": [
          "A private bedroom, working areas, shared kitchen and connections with the local art community.",
          "A self-directed setting for research and artistic exchange. Food and excursions are additional; an exhibition and specialist fabrication facilities are not guaranteed. Confirm available dates with the host."
        ]
      },
      {
        "title": "Availability and terms",
        "items": [
          "Current intake, dates and availability must be confirmed directly.",
          "Rates and inclusions can change. Historical and individually quoted prices are reference information, not a reservation or a guaranteed offer."
        ]
      }
    ],
    "applyUrl": "https://www.statelessmind.com/stateless-house"
  },
  {
    "slug": "rimbun-dahan-international-open-residency",
    "organizer": "Rimbun Dahan",
    "title": "Rimbun Dahan — Artist Residency",
    "deadline": "Availability and dates unconfirmed",
    "deadlineDate": "",
    "availability": "unconfirmed",
    "location": "Selangor, Malaysia",
    "audience": "Artists and creative practitioners; check the organizer’s eligibility requirements",
    "audiences": [
      "Individual artists"
    ],
    "type": [
      "Residencies"
    ],
    "fields": [
      "Visual Arts",
      "Research"
    ],
    "rewards": [
      "Other"
    ],
    "rewardSummary": "Self-funded residency; participation costs are paid by the artist.",
    "applicationFee": "See website",
    "participationFee": "2026 rates: MYR 5,000 or MYR 7,000 per month, plus 8% SST; 2027 rates unconfirmed",
    "tags": [
      "RESIDENCY",
      "PAID PARTICIPATION"
    ],
    "intro": [
      "Self-funded artist residency. Living and working space in a garden setting for projects engaging Southeast Asian botany, environment, textiles or heritage."
    ],
    "sections": [
      {
        "title": "Participation cost",
        "items": [
          "2026 rates: MYR 5,000 or MYR 7,000 per month, plus 8% SST; 2027 rates unconfirmed",
          "These are participation costs, not an application fee or an artist grant. No separate application fee has been verified; consult the organizer."
        ]
      },
      {
        "title": "Facilities and programme",
        "items": [
          "Living and working space in a garden setting for projects engaging Southeast Asian botany, environment, textiles or heritage.",
          "The organizer states that all 2026 residencies are full. Do not assume 2027 availability or the same tariff. This international paid programme is for artists from outside ASEAN/Southeast Asia; an exhibition is not organized."
        ]
      },
      {
        "title": "Availability and terms",
        "items": [
          "Current intake, dates and availability must be confirmed directly.",
          "Rates and inclusions can change. Historical and individually quoted prices are reference information, not a reservation or a guaranteed offer."
        ]
      }
    ],
    "applyUrl": "https://rimbundahan.org/arts/residencies/open-residencies-for-international-artists/"
  },
  {
    "slug": "afarm-studio-track-vietnam",
    "organizer": "MoT+++ / +a.Farm",
    "title": "MoT+++ / +a.Farm — Artist Residency",
    "deadline": "Availability and dates unconfirmed",
    "deadlineDate": "",
    "availability": "unconfirmed",
    "location": "Ho Chi Minh City, Vietnam",
    "audience": "Artists and creative practitioners; check the organizer’s eligibility requirements",
    "audiences": [
      "Individual artists"
    ],
    "type": [
      "Residencies"
    ],
    "fields": [
      "Visual Arts",
      "Research"
    ],
    "rewards": [
      "Other"
    ],
    "rewardSummary": "Self-funded residency; participation costs are paid by the artist.",
    "applicationFee": "See website",
    "participationFee": "USD 3,000 per month",
    "tags": [
      "RESIDENCY",
      "PAID PARTICIPATION"
    ],
    "intro": [
      "Self-funded artist residency. Living and working alongside a hosting artist, community exchange and help locating local resources."
    ],
    "sections": [
      {
        "title": "Participation cost",
        "items": [
          "USD 3,000 per month",
          "These are participation costs, not an application fee or an artist grant. No separate application fee has been verified; consult the organizer."
        ]
      },
      {
        "title": "Facilities and programme",
        "items": [
          "Living and working alongside a hosting artist, community exchange and help locating local resources.",
          "One-month minimum, with priority given to three-month stays. Materials are additional. Host pairings depend on practice, timing and fit; confirm the full agreement before committing."
        ]
      },
      {
        "title": "Availability and terms",
        "items": [
          "Current intake, dates and availability must be confirmed directly.",
          "Rates and inclusions can change. Historical and individually quoted prices are reference information, not a reservation or a guaranteed offer."
        ]
      }
    ],
    "applyUrl": "https://motplusplusplus.com/afarm/"
  },
  {
    "slug": "mabiang-seni-art-residency",
    "organizer": "Mabiang Seni",
    "title": "Mabiang Seni — Artist Residency",
    "deadline": "Availability and dates unconfirmed",
    "deadlineDate": "",
    "availability": "unconfirmed",
    "location": "Bali, Indonesia",
    "audience": "Artists and creative practitioners; check the organizer’s eligibility requirements",
    "audiences": [
      "Individual artists"
    ],
    "type": [
      "Residencies"
    ],
    "fields": [
      "Visual Arts",
      "Research"
    ],
    "rewards": [
      "Other"
    ],
    "rewardSummary": "Self-funded residency; participation costs are paid by the artist.",
    "applicationFee": "See website",
    "participationFee": "IDR 8,000,000 Day Studio or IDR 20,000,000 Night Studio, per person for 30 days",
    "tags": [
      "RESIDENCY",
      "PAID PARTICIPATION"
    ],
    "intro": [
      "Self-funded artist residency. Accommodation and workspace for an independent, process-based practice."
    ],
    "sections": [
      {
        "title": "Participation cost",
        "items": [
          "IDR 8,000,000 Day Studio or IDR 20,000,000 Night Studio, per person for 30 days",
          "These are participation costs, not an application fee or an artist grant. No separate application fee has been verified; consult the organizer."
        ]
      },
      {
        "title": "Facilities and programme",
        "items": [
          "Accommodation and workspace for an independent, process-based practice.",
          "Both studio types can be used around the clock; their names do not restrict working hours. Artist visits can be requested. An exhibition is not guaranteed; confirm materials, support and current availability."
        ]
      },
      {
        "title": "Availability and terms",
        "items": [
          "Current intake, dates and availability must be confirmed directly.",
          "Rates and inclusions can change. Historical and individually quoted prices are reference information, not a reservation or a guaranteed offer."
        ]
      }
    ],
    "applyUrl": "https://mabiangseni.com/"
  },
  {
    "slug": "sac-gallery-residency",
    "organizer": "SAC Gallery",
    "title": "SAC Gallery — Artist Residency",
    "deadline": "Availability and dates unconfirmed",
    "deadlineDate": "",
    "availability": "unconfirmed",
    "location": "Bangkok and Chiang Mai, Thailand",
    "audience": "Artists and creative practitioners; check the organizer’s eligibility requirements",
    "audiences": [
      "Individual artists"
    ],
    "type": [
      "Residencies"
    ],
    "fields": [
      "Visual Arts",
      "Research"
    ],
    "rewards": [
      "Other"
    ],
    "rewardSummary": "Self-funded residency; participation costs are paid by the artist.",
    "applicationFee": "See website",
    "participationFee": "Price on request — paid participation from October 2026",
    "tags": [
      "RESIDENCY",
      "PAID PARTICIPATION"
    ],
    "intro": [
      "Self-funded artist residency. Studios and connections with Thai artists, researchers, craftspeople and fabricators."
    ],
    "sections": [
      {
        "title": "Participation cost",
        "items": [
          "Price on request — paid participation from October 2026",
          "These are participation costs, not an application fee or an artist grant. No separate application fee has been verified; consult the organizer."
        ]
      },
      {
        "title": "Facilities and programme",
        "items": [
          "Studios and connections with Thai artists, researchers, craftspeople and fabricators.",
          "Bangkok emphasizes networking and research; Chiang Mai includes printmaking and ceramics facilities. Request a written quote for accommodation, workshop access, materials and technical support."
        ]
      },
      {
        "title": "Availability and terms",
        "items": [
          "Current intake, dates and availability must be confirmed directly.",
          "Rates and inclusions can change. Historical and individually quoted prices are reference information, not a reservation or a guaranteed offer."
        ]
      }
    ],
    "applyUrl": "https://sac.gallery/residency/"
  },
  {
    "slug": "acentricspace-artist-residency",
    "organizer": "ACENTRICSPACE",
    "title": "ACENTRICSPACE — Artist Residency",
    "deadline": "Rolling applications — confirm available dates",
    "deadlineDate": "",
    "availability": "rolling",
    "location": "Shanghai, China",
    "audience": "Artists and creative practitioners; check the organizer’s eligibility requirements",
    "audiences": [
      "Individual artists"
    ],
    "type": [
      "Residencies"
    ],
    "fields": [
      "Visual Arts",
      "Research"
    ],
    "rewards": [
      "Other"
    ],
    "rewardSummary": "Self-funded residency; participation costs are paid by the artist.",
    "applicationFee": "See website",
    "participationFee": "English page: RMB 7,700 / 15,000 / 22,000 for one / two / three months",
    "tags": [
      "RESIDENCY",
      "PAID PARTICIPATION"
    ],
    "intro": [
      "Self-funded artist residency. Accommodation, an individual studio and shared living facilities in Zhujiajiao, with optional exhibition participation."
    ],
    "sections": [
      {
        "title": "Participation cost",
        "items": [
          "English page: RMB 7,700 / 15,000 / 22,000 for one / two / three months",
          "These are participation costs, not an application fee or an artist grant. No separate application fee has been verified; consult the organizer."
        ]
      },
      {
        "title": "Facilities and programme",
        "items": [
          "Accommodation, an individual studio and shared living facilities in Zhujiajiao, with optional exhibition participation.",
          "The Chinese version lists RMB 6,600 / 13,000 / 19,000 for the same lengths. Obtain a written quote applicable to your application. Food, travel and materials are additional; a finished project or exhibition is not mandatory."
        ]
      },
      {
        "title": "Availability and terms",
        "items": [
          "Applications are accepted on an ongoing basis, subject to selection and capacity.",
          "Rates and inclusions can change. Historical and individually quoted prices are reference information, not a reservation or a guaranteed offer."
        ]
      }
    ],
    "applyUrl": "https://www.acentricspace.com/residency/"
  },
  {
    "slug": "space-of-time-artist-residency",
    "organizer": "Space of Time Gallery",
    "title": "Space of Time Gallery — Artist Residency",
    "deadline": "Applications closed — reference listing",
    "deadlineDate": "",
    "availability": "closed",
    "location": "Beijing, China",
    "audience": "Artists and creative practitioners; check the organizer’s eligibility requirements",
    "audiences": [
      "Individual artists"
    ],
    "type": [
      "Residencies"
    ],
    "fields": [
      "Visual Arts",
      "Research"
    ],
    "rewards": [
      "Other"
    ],
    "rewardSummary": "Self-funded residency; participation costs are paid by the artist.",
    "applicationFee": "See website",
    "participationFee": "USD 370 per week — historical 2026 rate",
    "tags": [
      "RESIDENCY",
      "PAID PARTICIPATION",
      "CLOSED"
    ],
    "intro": [
      "Self-funded artist residency. A room, small studio, basic meals and Beijing Capital airport transfer were described for two-to-four-week stays."
    ],
    "sections": [
      {
        "title": "Participation cost",
        "items": [
          "USD 370 per week — historical 2026 rate",
          "These are participation costs, not an application fee or an artist grant. No separate application fee has been verified; consult the organizer."
        ]
      },
      {
        "title": "Facilities and programme",
        "items": [
          "A room, small studio, basic meals and Beijing Capital airport transfer were described for two-to-four-week stays.",
          "The organizer states that the 2026 programme is fully booked. A new intake and its terms have not been confirmed. Reference listing only."
        ]
      },
      {
        "title": "Availability and terms",
        "items": [
          "Closed or fully booked programme; retained for reference.",
          "Rates and inclusions can change. Historical and individually quoted prices are reference information, not a reservation or a guaranteed offer."
        ]
      }
    ],
    "applyUrl": "https://www.space-of-time.com/artist-residency"
  },
  {
    "slug": "red-corner-nomadic-residency-2027",
    "organizer": "Nomadic Red Corner",
    "title": "Red Corner: A Journey Through Time and Space 2027",
    "deadline": "31 March 2027, or earlier if full",
    "deadlineDate": "2027-03-31",
    "location": "Ulaanbaatar and countryside, Mongolia",
    "audience": "Artists and cultural practitioners with at least three years of professional experience",
    "audiences": [
      "Individual artists"
    ],
    "type": [
      "Residencies"
    ],
    "fields": [
      "Visual Arts",
      "Research"
    ],
    "rewards": [
      "Other"
    ],
    "rewardSummary": "Self-funded residency; participation costs are paid by the artist.",
    "applicationFee": "See website",
    "participationFee": "USD 1,900 for 14 days",
    "tags": [
      "RESIDENCY",
      "PAID PARTICIPATION"
    ],
    "intro": [
      "Self-funded artist residency. Accommodation, programme meals, airport pick-up, organized journeys and meetings with the local art community."
    ],
    "sections": [
      {
        "title": "Participation cost",
        "items": [
          "USD 1,900 for 14 days",
          "These are participation costs, not an application fee or an artist grant. No separate application fee has been verified; consult the organizer."
        ]
      },
      {
        "title": "Facilities and programme",
        "items": [
          "Accommodation, programme meals, airport pick-up, organized journeys and meetings with the local art community.",
          "Cohorts: 14–27 July or 1–14 August 2027. International flights are additional. Research and travel programme; a production studio or exhibition is not guaranteed. At least three years of professional experience and English communication are required. Applications may close early when full."
        ]
      },
      {
        "title": "Availability and terms",
        "items": [
          "31 March 2027, or earlier if full",
          "Rates and inclusions can change. Historical and individually quoted prices are reference information, not a reservation or a guaranteed offer."
        ]
      }
    ],
    "applyUrl": "https://redcorner-mongolia.com/9294-2/"
  },
  {
    "slug": "pada-studios-international-residency",
    "organizer": "PADA Studios",
    "title": "PADA Studios — Artist Residency",
    "deadline": "Availability and dates unconfirmed",
    "deadlineDate": "",
    "availability": "unconfirmed",
    "location": "Barreiro, Portugal",
    "audience": "Artists and creative practitioners; check the organizer’s eligibility requirements",
    "audiences": [
      "Individual artists"
    ],
    "type": [
      "Residencies"
    ],
    "fields": [
      "Visual Arts",
      "Research"
    ],
    "rewards": [
      "Other"
    ],
    "rewardSummary": "Self-funded residency; participation costs are paid by the artist.",
    "applicationFee": "See website",
    "participationFee": "EUR 1,550 per month — editorial reference rate; reconfirm current tariff",
    "tags": [
      "RESIDENCY",
      "PAID PARTICIPATION"
    ],
    "intro": [
      "Self-funded artist residency. A room, shared studios, access to wood and metal workshops, open studios and a group presentation."
    ],
    "sections": [
      {
        "title": "Participation cost",
        "items": [
          "EUR 1,550 per month — editorial reference rate; reconfirm current tariff",
          "These are participation costs, not an application fee or an artist grant. No separate application fee has been verified; consult the organizer."
        ]
      },
      {
        "title": "Facilities and programme",
        "items": [
          "A room, shared studios, access to wood and metal workshops, open studios and a group presentation.",
          "One-to-two-month stays were described in the editorial handoff. Flights, meals and materials are additional. Check the current programme for application rounds and dates."
        ]
      },
      {
        "title": "Availability and terms",
        "items": [
          "Current intake, dates and availability must be confirmed directly.",
          "Rates and inclusions can change. Historical and individually quoted prices are reference information, not a reservation or a guaranteed offer."
        ]
      }
    ],
    "applyUrl": "https://www.padastudios.com/international-residency"
  },
  {
    "slug": "compeung-artist-in-residence",
    "organizer": "ComPeung",
    "title": "ComPeung — Artist Residency",
    "deadline": "Applications closed — reference listing",
    "deadlineDate": "",
    "availability": "closed",
    "location": "Chiang Mai, Thailand",
    "audience": "Artists and creative practitioners; check the organizer’s eligibility requirements",
    "audiences": [
      "Individual artists"
    ],
    "type": [
      "Residencies"
    ],
    "fields": [
      "Visual Arts",
      "Research"
    ],
    "rewards": [
      "Other"
    ],
    "rewardSummary": "Self-funded residency; participation costs are paid by the artist.",
    "applicationFee": "See website",
    "participationFee": "USD 1,090 per month — historical rate, not a current offer",
    "tags": [
      "RESIDENCY",
      "PAID PARTICIPATION",
      "CLOSED"
    ],
    "intro": [
      "Self-funded artist residency. A rural artist-residency setting with accommodation, workspace and meals described in historical programme information."
    ],
    "sections": [
      {
        "title": "Participation cost",
        "items": [
          "USD 1,090 per month — historical rate, not a current offer",
          "These are participation costs, not an application fee or an artist grant. No separate application fee has been verified; consult the organizer."
        ]
      },
      {
        "title": "Facilities and programme",
        "items": [
          "A rural artist-residency setting with accommodation, workspace and meals described in historical programme information.",
          "The organizer marks the artist-in-residence programme as temporarily closed. Register interest directly for future opportunities; do not treat this as an active call or book at the historical rate."
        ]
      },
      {
        "title": "Availability and terms",
        "items": [
          "Closed or fully booked programme; retained for reference.",
          "Rates and inclusions can change. Historical and individually quoted prices are reference information, not a reservation or a guaranteed offer."
        ]
      }
    ],
    "applyUrl": "https://compeung.org/main/artist-in-residence/"
  },
  {
    "slug": "vinyasa-earth-artist-escape",
    "organizer": "Vinyasa Earth",
    "title": "Vinyasa Earth — Artist Residency",
    "deadline": "Availability and dates unconfirmed",
    "deadlineDate": "",
    "availability": "unconfirmed",
    "location": "Jaipur, Rajasthan, India",
    "audience": "Artists and creative practitioners; check the organizer’s eligibility requirements",
    "audiences": [
      "Individual artists"
    ],
    "type": [
      "Residencies"
    ],
    "fields": [
      "Visual Arts",
      "Research"
    ],
    "rewards": [
      "Other"
    ],
    "rewardSummary": "Self-funded residency; participation costs are paid by the artist.",
    "applicationFee": "See website",
    "participationFee": "Historical Artist Escape meal contribution: INR 900/day for short stays or INR 750/day for longer stays; reconfirm current terms",
    "tags": [
      "RESIDENCY",
      "PAID PARTICIPATION"
    ],
    "intro": [
      "Self-funded artist residency. A creative-stay setting with shared accommodation, meals and space for independent practice, subject to the chosen programme."
    ],
    "sections": [
      {
        "title": "Participation cost",
        "items": [
          "Historical Artist Escape meal contribution: INR 900/day for short stays or INR 750/day for longer stays; reconfirm current terms",
          "These are participation costs, not an application fee or an artist grant. No separate application fee has been verified; consult the organizer."
        ]
      },
      {
        "title": "Facilities and programme",
        "items": [
          "A creative-stay setting with shared accommodation, meals and space for independent practice, subject to the chosen programme.",
          "Artist Escape is a hybrid creative stay and retreat. The organizer also offers separate residency and sponsored formats; their eligibility, duration and costs differ. Request the exact current programme and full quote."
        ]
      },
      {
        "title": "Availability and terms",
        "items": [
          "Current intake, dates and availability must be confirmed directly.",
          "Rates and inclusions can change. Historical and individually quoted prices are reference information, not a reservation or a guaranteed offer."
        ]
      }
    ],
    "applyUrl": "https://www.vinyasa.earth/artist-escape"
  },
  {
    "slug": "sanskriti-kendra-artist-residency",
    "organizer": "Sanskriti Foundation",
    "title": "Sanskriti Foundation — Artist Residency",
    "deadline": "Rolling applications — confirm available dates",
    "deadlineDate": "",
    "availability": "rolling",
    "location": "New Delhi, India",
    "audience": "Artists and creative practitioners; check the organizer’s eligibility requirements",
    "audiences": [
      "Individual artists"
    ],
    "type": [
      "Residencies"
    ],
    "fields": [
      "Visual Arts",
      "Research"
    ],
    "rewards": [
      "Other"
    ],
    "rewardSummary": "Self-funded residency; participation costs are paid by the artist.",
    "applicationFee": "See website",
    "participationFee": "Current full tariff on request; self-funded programme",
    "tags": [
      "RESIDENCY",
      "PAID PARTICIPATION"
    ],
    "intro": [
      "Self-funded artist residency. Accommodation, vegetarian meals and studio/workspace on a campus with collections of everyday art, terracotta and textiles."
    ],
    "sections": [
      {
        "title": "Participation cost",
        "items": [
          "Current full tariff on request; self-funded programme",
          "These are participation costs, not an application fee or an artist grant. No separate application fee has been verified; consult the organizer."
        ]
      },
      {
        "title": "Facilities and programme",
        "items": [
          "Accommodation, vegetarian meals and studio/workspace on a campus with collections of everyday art, terracotta and textiles.",
          "Applications are received year-round; the handbook asks for four-to-five months notice and describes two-to-twelve-week stays. Confirm current rates, workshop access and materials separately. Travel is self-funded."
        ]
      },
      {
        "title": "Availability and terms",
        "items": [
          "Applications are accepted on an ongoing basis, subject to selection and capacity.",
          "Rates and inclusions can change. Historical and individually quoted prices are reference information, not a reservation or a guaranteed offer."
        ]
      }
    ],
    "applyUrl": "https://www.sanskritifoundation.org/sanskriti-residency-handbook.pdf"
  },

  // Import: user-supplied editorial dataset, 16 November 2026.
  {
    "slug": "archaive-ai-cultural-memory-residencies-2027",
    "organizer": "ARCHAIVE",
    "title": "ARCHAIVE: Artist Residencies on AI and Cultural Memory 2027",
    "deadline": "07 December 2026, 23:55 Europe/Berlin",
    "deadlineDate": "2026-12-07",
    "location": "Germany, Italy, Netherlands, Portugal and Spain",
    "audience": "Emerging and mid-career artists aged 18 or over who are nationals of, or resident in, a Creative Europe participating country. Projects must engage critically or creatively with AI. Applications in English.",
    "audiences": [
      "Individual artists"
    ],
    "type": [
      "Residencies"
    ],
    "fields": [
      "Digital",
      "Research",
      "Visual Arts"
    ],
    "rewards": [
      "Funding"
    ],
    "rewardSummary": "EUR 5,000 artist fee per selected artist, paid in instalments. Travel and accommodation arrangements have not yet been confirmed.",
    "applicationFee": "See website",
    "tags": [
      "RESIDENCY",
      "DIGITAL",
      "RESEARCH"
    ],
    "intro": [
      "ARCHAIVE will select 18 artists to explore generative AI through cultural memory and media-art archives. Participants work with one of five European partner institutions through in-person or hybrid residencies, supported by curatorial guidance, technical mentoring and archival access. Each artist develops a documented digital artwork and contributes to a public showcase. The EUR 5,000 artist fee is confirmed; travel and accommodation support remains unconfirmed."
    ],
    "sections": [
      {
        "title": "Who can apply",
        "items": [
          "Emerging and mid-career artists aged 18 or over who are nationals of, or resident in, a Creative Europe participating country. Projects must engage critically or creatively with AI. Applications in English."
        ]
      },
      {
        "title": "What you get",
        "items": [
          "EUR 5,000 artist fee per selected artist, paid in instalments. Travel and accommodation arrangements have not yet been confirmed."
        ]
      },
      {
        "title": "Programme dates",
        "items": [
          "Residencies take place in 2027; timing and length vary by host."
        ]
      },
      {
        "title": "Application",
        "items": [
          "Deadline: 07 December 2026, 23:55 Europe/Berlin",
          "Application fee: Not verified; check the official call"
        ]
      }
    ],
    "applyUrl": "https://archaive.eu/news/international-open-call-for-artists/"
  },
  {
    "slug": "ehin-dirty-lab-artist-residencies-2027-2028",
    "organizer": "European Hybrid Intelligence Network",
    "title": "EHIN Dirty Lab Artist Residencies 2027–2028",
    "deadline": "04 December 2026, 23:59 Europe/Berlin",
    "deadlineDate": "2026-12-04",
    "location": "Belgium, Croatia, Germany, Serbia, Slovenia and Spain",
    "audience": "Established individual artists or collectives with professional exhibition/project experience, resident or tax-resident in the EU or an eligible non-EU country under the official guide. A fiscal identification number and ability to travel are required. Applicants must not be affiliated with consortium partners.",
    "audiences": [
      "Individual artists",
      "Collectives / groups"
    ],
    "type": [
      "Residencies"
    ],
    "fields": [
      "Digital",
      "Interdisciplinary"
    ],
    "rewards": [
      "Funding",
      "Production"
    ],
    "rewardSummary": "Up to EUR 25,000 per residency for fees and production. Artist fees may not exceed 35% of the grant. Travel and accommodation are arranged separately with the hosts. Any additional second-phase co-production funding is conditional.",
    "applicationFee": "See website",
    "tags": [
      "RESIDENCY",
      "DIGITAL",
      "INTERDISCIPLINARY"
    ],
    "intro": [
      "EHIN offers six cross-institutional residencies connecting artists with scientists and environmental practitioners. Projects investigate living systems, interspecies communication and biocomputing through field research and artistic production. Each artist works with a first host and a second partner institution, shares the process through public events and develops exhibition-ready work. Funding supports both artist fees and production, rather than an unrestricted EUR 25,000 personal award."
    ],
    "sections": [
      {
        "title": "Who can apply",
        "items": [
          "Established individual artists or collectives with professional exhibition/project experience, resident or tax-resident in the EU or an eligible non-EU country under the official guide. A fiscal identification number and ability to travel are required. Applicants must not be affiliated with consortium partners."
        ]
      },
      {
        "title": "What you get",
        "items": [
          "Up to EUR 25,000 per residency for fees and production. Artist fees may not exceed 35% of the grant. Travel and accommodation are arranged separately with the hosts. Any additional second-phase co-production funding is conditional."
        ]
      },
      {
        "title": "Programme dates",
        "items": [
          "February 2027–January 2028; final group exhibition and symposium planned for October 2028."
        ]
      },
      {
        "title": "Application",
        "items": [
          "Deadline: 04 December 2026, 23:59 Europe/Berlin",
          "Application fee: Not verified; check the official call"
        ]
      }
    ],
    "applyUrl": "https://europeanhybridintelligencenetwork.eu/open-call/"
  },
  {
    "slug": "les-factotum-petites-ecuries-residency-2027",
    "organizer": "Les Factotum / Les Petites Écuries",
    "title": "Les Factotum / Les Petites Écuries Research and Creation Residency 2027",
    "deadline": "01 December 2026",
    "deadlineDate": "2026-12-01",
    "location": "Nantes, France",
    "audience": "Professional visual artists; practices crossing into craft and design are welcome. Priority is given to artists based outside the local département. Applicants must identify the Atelier Petite Métallerie craft practitioners with whom they wish to collaborate.",
    "audiences": [
      "Individual artists"
    ],
    "type": [
      "Residencies"
    ],
    "fields": [
      "Visual Arts",
      "Applied Arts",
      "Design"
    ],
    "rewards": [
      "Funding",
      "Production",
      "Accommodation",
      "Travel"
    ],
    "rewardSummary": "EUR 2,000 residency grant; EUR 1,500 production budget; EUR 500 exhibition-rights payment. Accommodation and a 20 m² workspace provided; one return journey reimbursed up to EUR 220.",
    "applicationFee": "See website",
    "tags": [
      "RESIDENCY",
      "VISUAL ARTS",
      "APPLIED ARTS"
    ],
    "intro": [
      "This research and production residency invites a professional visual artist to collaborate with metalworking practitioners in the Factotum network. The selected artist receives accommodation, workspace, technical and artistic support, a residency grant and a separate production budget. New work will be presented at Les Petites Écuries during the Wave visual-arts biennial, with an additional exhibition-rights payment. Art, craft and design approaches are welcome."
    ],
    "sections": [
      {
        "title": "Who can apply",
        "items": [
          "Professional visual artists; practices crossing into craft and design are welcome. Priority is given to artists based outside the local département. Applicants must identify the Atelier Petite Métallerie craft practitioners with whom they wish to collaborate."
        ]
      },
      {
        "title": "What you get",
        "items": [
          "EUR 2,000 residency grant; EUR 1,500 production budget; EUR 500 exhibition-rights payment. Accommodation and a 20 m² workspace provided; one return journey reimbursed up to EUR 220."
        ]
      },
      {
        "title": "Programme dates",
        "items": [
          "One month between mid-May and early July 2027; exhibition in autumn 2027."
        ]
      },
      {
        "title": "Application",
        "items": [
          "Deadline: 01 December 2026",
          "Application fee: Not verified; check the official call"
        ]
      }
    ],
    "applyUrl": "https://lespetitesecuriesnantes.fr/2027_appel-a-residence-petite-metallerie"
  },
  {
    "slug": "hordaland-nordic-baltic-residency-2027-2028",
    "organizer": "Hordaland Kunstsenter",
    "title": "Hordaland Kunstsenter Nordic and Baltic Residency 2027/2028",
    "deadline": "01 December 2026",
    "deadlineDate": "2026-12-01",
    "location": "Bergen, Norway",
    "audience": "Artists with a permanent address in an eligible Nordic or Baltic country or territory, excluding Norway. Citizenship is not required. Full-time students and artists enrolled in an artistic PhD programme are ineligible.",
    "audiences": [
      "Individual artists"
    ],
    "type": [
      "Residencies"
    ],
    "fields": [
      "Visual Arts",
      "Research"
    ],
    "rewards": [
      "Funding",
      "Accommodation",
      "Travel",
      "Studio Space"
    ],
    "rewardSummary": "NOK 30,000 stipend for the full two-month residency; accommodation covered and organised; travel support up to EUR 500. Dedicated desk/workspace and project-room access when available. Visa costs are the artist’s responsibility.",
    "applicationFee": "See website",
    "tags": [
      "RESIDENCY",
      "VISUAL ARTS",
      "RESEARCH"
    ],
    "intro": [
      "Hordaland Kunstsenter offers two-month research residencies in central Bergen for artists based in eligible Nordic and Baltic countries. The programme welcomes diverse and interdisciplinary practices, providing a stipend, accommodation, travel support and connections to local production networks. Residents develop their work without a requirement to deliver a finished object, but share their research through a public presentation or conversation during the stay."
    ],
    "sections": [
      {
        "title": "Who can apply",
        "items": [
          "Artists with a permanent address in an eligible Nordic or Baltic country or territory, excluding Norway. Citizenship is not required. Full-time students and artists enrolled in an artistic PhD programme are ineligible."
        ]
      },
      {
        "title": "What you get",
        "items": [
          "NOK 30,000 stipend for the full two-month residency; accommodation covered and organised; travel support up to EUR 500. Dedicated desk/workspace and project-room access when available. Visa costs are the artist’s responsibility."
        ]
      },
      {
        "title": "Programme dates",
        "items": [
          "Two-month periods in spring 2027, autumn 2027, winter 2027 or spring 2028."
        ]
      },
      {
        "title": "Application",
        "items": [
          "Deadline: 01 December 2026",
          "Application fee: Not verified; check the official call"
        ]
      }
    ],
    "applyUrl": "https://kunstsenter.no/triangle/5"
  },
  {
    "slug": "bibliothek-andreas-zuest-studio-residency-2027",
    "organizer": "Bibliothek Andreas Züst",
    "title": "Bibliothek Andreas Züst Studio Residency 2027",
    "deadline": "15 December 2026",
    "deadlineDate": "2026-12-15",
    "location": "Switzerland",
    "audience": "Duos and collectives of up to five cultural practitioners from Switzerland and elsewhere in Europe, across visual art, literature, new media, music, performance, design, architecture, film, photography and related disciplines.",
    "audiences": [
      "Collectives / groups"
    ],
    "type": [
      "Residencies"
    ],
    "fields": [
      "Interdisciplinary",
      "Research"
    ],
    "rewards": [
      "Accommodation",
      "Travel",
      "Meals",
      "Studio Space"
    ],
    "rewardSummary": "Accommodation, shared workspace, basic groceries and travel costs covered. An additional CHF 750 living-cost subsidy may be requested.",
    "applicationFee": "See website",
    "tags": [
      "RESIDENCY",
      "INTERDISCIPLINARY",
      "RESEARCH"
    ],
    "intro": [
      "The Bibliothek Andreas Züst invites duos and collectives to spend six weeks working at the Alpenhof in eastern Switzerland. Residents have access to the library, a shared studio, individual bedrooms and quiet working areas throughout the building. The programme supports cross-disciplinary cultural practice and collaborative research, with travel, accommodation and basic groceries covered. An additional living-cost subsidy is available by request."
    ],
    "sections": [
      {
        "title": "Who can apply",
        "items": [
          "Duos and collectives of up to five cultural practitioners from Switzerland and elsewhere in Europe, across visual art, literature, new media, music, performance, design, architecture, film, photography and related disciplines."
        ]
      },
      {
        "title": "What you get",
        "items": [
          "Accommodation, shared workspace, basic groceries and travel costs covered. An additional CHF 750 living-cost subsidy may be requested."
        ]
      },
      {
        "title": "Programme dates",
        "items": [
          "4 July–15 August 2027, six weeks."
        ]
      },
      {
        "title": "Application",
        "items": [
          "Deadline: 15 December 2026",
          "Application fee: Not verified; check the official call"
        ]
      }
    ],
    "applyUrl": "https://bibliothekandreaszuest.net/stipendium/"
  },
  {
    "slug": "art-circle-austria-wolfgangsee-2027",
    "organizer": "ART CIRCLE International",
    "title": "ART CIRCLE Austria: Wolfgangsee 2027",
    "deadline": "15 December 2026",
    "deadlineDate": "2026-12-15",
    "location": "St. Wolfgang, Austria",
    "audience": "Professional working artists from all fields, with a focus on visual arts and particular interest in performance. Students are excluded except PhD researchers. Workspaces have no specialist equipment. Partners, family members and pets cannot accompany residents.",
    "audiences": [
      "Individual artists"
    ],
    "type": [
      "Residencies"
    ],
    "fields": [
      "Visual Arts",
      "Performance"
    ],
    "rewards": [
      "Funding",
      "Production",
      "Accommodation",
      "Meals",
      "Exhibition"
    ],
    "rewardSummary": "EUR 500 artist stipend, materials up to EUR 400 per artist, free single-room hotel accommodation and meals, and a final group exhibition. Artists pay their own travel.",
    "applicationFee": "See website",
    "tags": [
      "RESIDENCY",
      "VISUAL ARTS",
      "PERFORMANCE"
    ],
    "intro": [
      "ART CIRCLE brings professional artists to Wolfgangsee for a short residency combining independent making, public studio hours and a final group exhibition. Participants stay in local hotels and work in informal spaces in and around them. The programme provides an artist stipend, a materials allowance, accommodation and meals, while travel remains the artist’s responsibility. Performance artists are especially encouraged in this edition."
    ],
    "sections": [
      {
        "title": "Who can apply",
        "items": [
          "Professional working artists from all fields, with a focus on visual arts and particular interest in performance. Students are excluded except PhD researchers. Workspaces have no specialist equipment. Partners, family members and pets cannot accompany residents."
        ]
      },
      {
        "title": "What you get",
        "items": [
          "EUR 500 artist stipend, materials up to EUR 400 per artist, free single-room hotel accommodation and meals, and a final group exhibition. Artists pay their own travel."
        ]
      },
      {
        "title": "Programme dates",
        "items": [
          "11–19 April 2027, according to the official call PDF."
        ]
      },
      {
        "title": "Application",
        "items": [
          "Deadline: 15 December 2026",
          "Application fee: Not verified; check the official call"
        ]
      }
    ],
    "applyUrl": "https://artcircle.si/en/open-call/"
  },
  {
    "slug": "radical-sabbatical-2027",
    "organizer": "Eastside Projects and University Collections, University of Birmingham",
    "title": "Radical Sabbatical 2027",
    "deadline": "20 November 2026, 23:59 Europe/London",
    "deadlineDate": "2026-11-20",
    "location": "Birmingham, United Kingdom",
    "audience": "Artists based in the United Kingdom. Proposals should connect the applicant’s practice with the touch theme and one or more of the academics listed in the call.",
    "audiences": [
      "Individual artists"
    ],
    "type": [
      "Residencies"
    ],
    "fields": [
      "Interdisciplinary",
      "Research"
    ],
    "rewards": [
      "Funding",
      "Production"
    ],
    "rewardSummary": "GBP 3,500 artist fee plus GBP 500 production budget per artist. Two artists selected.",
    "applicationFee": "See website",
    "tags": [
      "RESIDENCY",
      "INTERDISCIPLINARY",
      "RESEARCH"
    ],
    "intro": [
      "Radical Sabbatical pairs two UK-based artists with academics at the University of Birmingham for six months of research and development. The 2027 theme is touch, opening routes into sensory experience, digital technology, materiality, memory, accessibility and embodied knowledge. Artists receive a fee and separate production support, with regular conversations and a final sharing event rather than a prescribed exhibition format."
    ],
    "sections": [
      {
        "title": "Who can apply",
        "items": [
          "Artists based in the United Kingdom. Proposals should connect the applicant’s practice with the touch theme and one or more of the academics listed in the call."
        ]
      },
      {
        "title": "What you get",
        "items": [
          "GBP 3,500 artist fee plus GBP 500 production budget per artist. Two artists selected."
        ]
      },
      {
        "title": "Programme dates",
        "items": [
          "Six-month residencies beginning January 2027; final sharing and evaluation in June/July 2027."
        ]
      },
      {
        "title": "Application",
        "items": [
          "Deadline: 20 November 2026, 23:59 Europe/London",
          "Application fee: Not verified; check the official call"
        ]
      }
    ],
    "applyUrl": "https://eastsideprojects.org/projects/apply-now-radical-sabbatical-2027-residencies/"
  },
  {
    "slug": "studio-voltaire-tender-living-residency-2027",
    "organizer": "Studio Voltaire",
    "title": "Studio Voltaire: Tender Living Residency 2027",
    "deadline": "22 November 2026, 23:59 Europe/London",
    "deadlineDate": "2026-11-22",
    "location": "London, United Kingdom",
    "audience": "Emerging trans, non-binary and gender-questioning visual artists based in the UK outside London. Individual applications only, not collectives. The call lists exclusions for applicants primarily working in music, dance, architecture, fashion, theatre, craft or design.",
    "audiences": [
      "Individual artists",
      "Collectives / groups"
    ],
    "type": [
      "Residencies"
    ],
    "fields": [
      "Visual Arts"
    ],
    "rewards": [
      "Funding",
      "Accommodation",
      "Travel",
      "Studio Space"
    ],
    "rewardSummary": "GBP 300 weekly living stipend for ten weeks, accessible private live/work studio, one return journey to London, London zones 1–2 travel card, mentoring and professional-development support.",
    "applicationFee": "See website",
    "tags": [
      "RESIDENCY",
      "VISUAL ARTS"
    ],
    "intro": [
      "Tender Living offers an emerging trans, non-binary or gender-questioning visual artist ten weeks of supported living and working at Studio Voltaire in London. The self-directed residency includes a private accessible live/work studio, a weekly stipend, travel support and mentoring within an established artist community. Applicants must live elsewhere in the UK. Research and outcomes are shared through collaboratively developed open studios or public events."
    ],
    "sections": [
      {
        "title": "Who can apply",
        "items": [
          "Emerging trans, non-binary and gender-questioning visual artists based in the UK outside London. Individual applications only, not collectives. The call lists exclusions for applicants primarily working in music, dance, architecture, fashion, theatre, craft or design."
        ]
      },
      {
        "title": "What you get",
        "items": [
          "GBP 300 weekly living stipend for ten weeks, accessible private live/work studio, one return journey to London, London zones 1–2 travel card, mentoring and professional-development support."
        ]
      },
      {
        "title": "Programme dates",
        "items": [
          "3 February–14 April 2027."
        ]
      },
      {
        "title": "Application",
        "items": [
          "Deadline: 22 November 2026, 23:59 Europe/London",
          "Application fee: Not verified; check the official call"
        ]
      }
    ],
    "applyUrl": "https://studiovoltaire.org/residencies/open-call-tender-living-residency/"
  },
  {
    "slug": "cryptic-nights-2027-2028",
    "organizer": "Cryptic",
    "title": "Cryptic Nights 2027/28 Open Call",
    "deadline": "19 November 2026, 12:00 Europe/London",
    "deadlineDate": "2026-11-19",
    "location": "Glasgow, United Kingdom",
    "audience": "Emerging artists based in Scotland developing existing projects that combine original sound or music with performance, installation, screen-based art or technology.",
    "audiences": [
      "Individual artists"
    ],
    "type": [
      "Residencies"
    ],
    "fields": [
      "Sound Art",
      "Performance",
      "Installation",
      "Video",
      "Digital"
    ],
    "rewards": [
      "Funding",
      "Publication"
    ],
    "rewardSummary": "GBP 800 fee for solo artists or up to GBP 2,000 for groups, one mentoring session, up to two residency days plus a performance/presentation, and professional photo/video documentation.",
    "applicationFee": "See website",
    "tags": [
      "RESIDENCY",
      "SOUND ART",
      "PERFORMANCE"
    ],
    "intro": [
      "Cryptic Nights invites emerging Scotland-based artists to develop existing work that combines sound or music with other art forms. Selected projects receive a fee, a short development residency, mentoring and a public presentation, with professional documentation. The opportunity suits interdisciplinary performance, installation, screen and technology practices seeking a supported next stage for a work already in development."
    ],
    "sections": [
      {
        "title": "Who can apply",
        "items": [
          "Emerging artists based in Scotland developing existing projects that combine original sound or music with performance, installation, screen-based art or technology."
        ]
      },
      {
        "title": "What you get",
        "items": [
          "GBP 800 fee for solo artists or up to GBP 2,000 for groups, one mentoring session, up to two residency days plus a performance/presentation, and professional photo/video documentation."
        ]
      },
      {
        "title": "Programme dates",
        "items": [
          "Presentation opportunities in the 2027/28 programme; individual dates to be agreed."
        ]
      },
      {
        "title": "Application",
        "items": [
          "Deadline: 19 November 2026, 12:00 Europe/London",
          "Application fee: Not verified; check the official call"
        ]
      }
    ],
    "applyUrl": "https://www.cryptic.org.uk/cryptic-nights-2027-28-open-call/"
  },
  {
    "slug": "mfah-core-residency-2027-2029",
    "organizer": "The Museum of Fine Arts, Houston / Glassell School of Art",
    "title": "Core Residency Program 2027–2029",
    "deadline": "08 January 2027",
    "deadlineDate": "2027-01-08",
    "location": "Houston, United States",
    "audience": "Emerging artists and critical writers, including international applicants. The program welcomes alternative educational pathways; a graduate degree is not required. Fellows must reside in Houston during the residency.",
    "audiences": [
      "Individual artists"
    ],
    "type": [
      "Residencies"
    ],
    "fields": [
      "Visual Arts",
      "Writing"
    ],
    "rewards": [
      "Funding"
    ],
    "rewardSummary": "USD 100,000 over the 23-month residency, described by the organizer as USD 50,000 per year, plus a health-care stipend. Do not assume housing is provided.",
    "applicationFee": "See website",
    "tags": [
      "RESIDENCY",
      "VISUAL ARTS",
      "WRITING"
    ],
    "intro": [
      "The Glassell School of Art offers an intensive residency for emerging artists and critical writers seeking to develop a sustainable practice. Fellows join a community centered on artistic development, critical exchange and engagement with Houston. The 23-month award provides substantial financial support. International applications are welcome, making this a particularly compelling opportunity for practitioners ready for an extended commitment to their work."
    ],
    "sections": [
      {
        "title": "Who can apply",
        "items": [
          "Emerging artists and critical writers, including international applicants. The program welcomes alternative educational pathways; a graduate degree is not required. Fellows must reside in Houston during the residency."
        ]
      },
      {
        "title": "What you get",
        "items": [
          "USD 100,000 over the 23-month residency, described by the organizer as USD 50,000 per year, plus a health-care stipend. Do not assume housing is provided."
        ]
      },
      {
        "title": "Programme dates",
        "items": [
          "2027–2029; 23 months."
        ]
      },
      {
        "title": "Application",
        "items": [
          "Deadline: 08 January 2027",
          "Application fee: Not verified; check the official call"
        ]
      }
    ],
    "applyUrl": "https://www.mfah.org/events/core-residency-program-info-session"
  },
  {
    "slug": "kent-cultural-alliance-service-residency-2027",
    "organizer": "Kent Cultural Alliance",
    "title": "SFW Resident Artist Program: SERVICE, Spring 2027",
    "deadline": "01 December 2026, 17:00 America/New_York",
    "deadlineDate": "2026-12-01",
    "location": "Chestertown, United States",
    "audience": "Career artists from the United States. International artists may apply only if they already hold a visa permitting legal work in the United States; tourist visas are not accepted. Current degree candidates are ineligible. Community engagement is mandatory.",
    "audiences": [
      "Individual artists"
    ],
    "type": [
      "Residencies"
    ],
    "fields": [
      "Visual Arts",
      "Social Practice"
    ],
    "rewards": [
      "Funding",
      "Travel",
      "Production",
      "Accommodation",
      "Studio Space"
    ],
    "rewardSummary": "USD 7,500 artist stipend; travel reimbursement up to USD 1,000; studio and gallery expense reimbursement up to USD 1,500; on-site private en-suite accommodation and studio.",
    "applicationFee": "FREE",
    "tags": [
      "RESIDENCY",
      "VISUAL ARTS",
      "SOCIAL PRACTICE"
    ],
    "intro": [
      "This six-week live-in residency explores service through collaboration with community organizations in Chestertown, Maryland. Selected artists develop work responding to local needs, lead educational activities and share their practice through public events and an exhibition. The program combines an artist stipend with housing, studio access and capped reimbursements for travel and production, supporting practitioners whose work involves civic or social engagement."
    ],
    "sections": [
      {
        "title": "Who can apply",
        "items": [
          "Career artists from the United States. International artists may apply only if they already hold a visa permitting legal work in the United States; tourist visas are not accepted. Current degree candidates are ineligible. Community engagement is mandatory."
        ]
      },
      {
        "title": "What you get",
        "items": [
          "USD 7,500 artist stipend; travel reimbursement up to USD 1,000; studio and gallery expense reimbursement up to USD 1,500; on-site private en-suite accommodation and studio."
        ]
      },
      {
        "title": "Programme dates",
        "items": [
          "March 14–April 24, 2027."
        ]
      },
      {
        "title": "Application",
        "items": [
          "Deadline: 01 December 2026, 17:00 America/New_York",
          "Application fee: Free to apply"
        ]
      }
    ],
    "applyUrl": "https://kentculture.org/residency/"
  },
  {
    "slug": "daisy-lane-print-book-residency-2027",
    "organizer": "Bainbridge Island Museum of Art",
    "title": "Daisy Lane Print & Book Artist Residency 2027",
    "deadline": "01 December 2026",
    "deadlineDate": "2026-12-01",
    "location": "Bainbridge Island, United States",
    "audience": "Artists living in the United States or its territories, regardless of citizenship, at any career stage. Applicants should be familiar with at least one available printmaking or book-art process and able to work independently.",
    "audiences": [
      "Individual artists"
    ],
    "type": [
      "Residencies"
    ],
    "fields": [
      "Printmaking",
      "Visual Arts"
    ],
    "rewards": [
      "Funding",
      "Production",
      "Accommodation",
      "Meals"
    ],
    "rewardSummary": "USD 350 per week unrestricted stipend, USD 500 materials budget, housing for non-local residents, several round-trip ferry tickets and USD 125 per week expense account at the museum bistro. No travel stipend; other expenses remain the artist’s responsibility.",
    "applicationFee": "USD 0; optional USD 25 contribution.",
    "tags": [
      "RESIDENCY",
      "PRINTMAKING",
      "VISUAL ARTS"
    ],
    "intro": [
      "Daisy Lane supports printmakers and book artists through focused residencies at a newly renovated studio near Bainbridge Island Museum of Art. Artists can work with letterpress, screenprinting, Risograph and related practices while connecting with a museum community. Each two-to-four-week residency combines studio access, a weekly stipend and project materials support. Non-local residents receive nearby accommodation, although travel to the residency is not funded."
    ],
    "sections": [
      {
        "title": "Who can apply",
        "items": [
          "Artists living in the United States or its territories, regardless of citizenship, at any career stage. Applicants should be familiar with at least one available printmaking or book-art process and able to work independently."
        ]
      },
      {
        "title": "What you get",
        "items": [
          "USD 350 per week unrestricted stipend, USD 500 materials budget, housing for non-local residents, several round-trip ferry tickets and USD 125 per week expense account at the museum bistro. No travel stipend; other expenses remain the artist’s responsibility."
        ]
      },
      {
        "title": "Programme dates",
        "items": [
          "Two to four consecutive weeks during 2027."
        ]
      },
      {
        "title": "Application",
        "items": [
          "Deadline: 01 December 2026",
          "Application fee: USD 0; optional USD 25 contribution."
        ]
      }
    ],
    "applyUrl": "https://www.biartmuseum.org/daisy-lane/"
  },
  {
    "slug": "mmfa-impressions-artist-residency-2027",
    "organizer": "Montreal Museum of Fine Arts / Conseil des arts de Montréal",
    "title": "Impressions Artist Residency 2027",
    "deadline": "02 December 2026, 17:00 America/Toronto",
    "deadlineDate": "2026-12-02",
    "location": "Montréal, Canada",
    "audience": "Professional independent visual artists from an immigrant background who belong to a cultural community or visible minority; Canadian citizens or permanent residents; resident on the island of Montreal for at least one year; fewer than seven years of professional experience in Quebec. Additional exclusions apply, including artists already represented in the museum collection.",
    "audiences": [
      "Individual artists"
    ],
    "type": [
      "Residencies"
    ],
    "fields": [
      "Visual Arts",
      "Research"
    ],
    "rewards": [
      "Funding"
    ],
    "rewardSummary": "CAD 9,000 total: CAD 6,000 honorarium and CAD 3,000 allowance, equivalent to CAD 375 per week over eight weeks. Includes eight hours of curatorial guidance and access to museum research resources.",
    "applicationFee": "See website",
    "tags": [
      "RESIDENCY",
      "VISUAL ARTS",
      "RESEARCH"
    ],
    "intro": [
      "The Impressions residency invites a Montreal-based visual artist to research the collections of the Montreal Museum of Fine Arts and develop a fresh perspective on their holdings. The eight-week program emphasizes research rather than on-site production, providing an honorarium, weekly allowance, curatorial guidance and archive access. It specifically supports eligible artists from immigrant backgrounds at an early stage of their professional practice in Quebec."
    ],
    "sections": [
      {
        "title": "Who can apply",
        "items": [
          "Professional independent visual artists from an immigrant background who belong to a cultural community or visible minority; Canadian citizens or permanent residents; resident on the island of Montreal for at least one year; fewer than seven years of professional experience in Quebec. Additional exclusions apply, including artists already represented in the museum collection."
        ]
      },
      {
        "title": "What you get",
        "items": [
          "CAD 9,000 total: CAD 6,000 honorarium and CAD 3,000 allowance, equivalent to CAD 375 per week over eight weeks. Includes eight hours of curatorial guidance and access to museum research resources."
        ]
      },
      {
        "title": "Programme dates",
        "items": [
          "March 22–May 14, 2027; changes may be agreed with the museum."
        ]
      },
      {
        "title": "Application",
        "items": [
          "Deadline: 02 December 2026, 17:00 America/Toronto",
          "Application fee: Not verified; check the official call"
        ]
      }
    ],
    "applyUrl": "https://www.mbam.qc.ca/en/news/call-for-applications-impressions-artist-residency-2026-2027/"
  },
  {
    "slug": "khn-residency-2027-session-2",
    "organizer": "Kimmel Harding Nelson Center for the Arts",
    "title": "Kimmel Harding Nelson Residency: 2027 Session 2",
    "deadline": "01 March 2027",
    "deadlineDate": "2027-03-01",
    "location": "Nebraska City, United States",
    "audience": "Visual and interdisciplinary artists, writers and composers from the United States and internationally. Selection is based on discipline-specific review of work samples and statements. A number of transitional residencies are reserved for recent graduates.",
    "audiences": [
      "Individual artists"
    ],
    "type": [
      "Residencies"
    ],
    "fields": [
      "Visual Arts",
      "Interdisciplinary",
      "Writing",
      "Sound Art"
    ],
    "rewards": [
      "Funding",
      "Accommodation",
      "Studio Space"
    ],
    "rewardSummary": "USD 175 weekly food stipend, housing with a private bedroom and bathroom, and private studio space. Travel is the artist’s responsibility except cab fare from Omaha or Lincoln on arrival or departure.",
    "applicationFee": "USD 35; non-waivable.",
    "tags": [
      "RESIDENCY",
      "VISUAL ARTS",
      "INTERDISCIPLINARY"
    ],
    "intro": [
      "The Kimmel Harding Nelson Center for the Arts offers self-directed residencies for artists, writers and composers in Nebraska City. Residents receive accommodation, a private studio and a weekly food stipend, with stays lasting two to eight weeks. An anonymous review process focuses on the quality of submitted work and project intentions. The second 2027 session welcomes international applicants seeking uninterrupted time to develop their practice."
    ],
    "sections": [
      {
        "title": "Who can apply",
        "items": [
          "Visual and interdisciplinary artists, writers and composers from the United States and internationally. Selection is based on discipline-specific review of work samples and statements. A number of transitional residencies are reserved for recent graduates."
        ]
      },
      {
        "title": "What you get",
        "items": [
          "USD 175 weekly food stipend, housing with a private bedroom and bathroom, and private studio space. Travel is the artist’s responsibility except cab fare from Omaha or Lincoln on arrival or departure."
        ]
      },
      {
        "title": "Programme dates",
        "items": [
          "July 12–December 17, 2027; individual residencies last two to eight weeks."
        ]
      },
      {
        "title": "Application",
        "items": [
          "Deadline: 01 March 2027",
          "Application fee: USD 35; non-waivable."
        ]
      }
    ],
    "applyUrl": "https://www.khncenterforthearts.org/residencyresident-application/application-information"
  },
  {
    "slug": "jentel-summer-fall-residency-2027",
    "organizer": "Jentel Artist Residency",
    "title": "Jentel Artist Residency: Summer/Fall 2027",
    "deadline": "15 January 2027, 12:00 America/Denver",
    "deadlineDate": "2027-01-15",
    "location": "Banner, Wyoming, United States",
    "audience": "Visual artists, writers and composers aged at least 25 who are US citizens or reside in the United States during the residency year. Established and emerging practitioners may apply. Full-time degree students are ineligible; applicants should check the current form for enrollment restrictions.",
    "audiences": [
      "Individual artists"
    ],
    "type": [
      "Residencies"
    ],
    "fields": [
      "Visual Arts",
      "Writing",
      "Sound Art"
    ],
    "rewards": [
      "Funding",
      "Accommodation",
      "Studio Space"
    ],
    "rewardSummary": "USD 300 total stipend, distributed as USD 100 at the end of each of three weeks, plus a private bedroom and separate studio. Residents cover travel, food, materials and other personal or production expenses. USD 100 reservation deposit required if selected; late cancellation restrictions apply.",
    "applicationFee": "USD 30; non-refundable and non-waivable.",
    "tags": [
      "RESIDENCY",
      "VISUAL ARTS",
      "WRITING"
    ],
    "intro": [
      "Jentel offers focused residencies in the foothills of Wyoming’s Bighorn Mountains for visual artists, writers and composers. Each resident has a private bedroom and separate studio within a small creative community. Three-week stays include a modest living-expense stipend and an opportunity to introduce work through Jentel Presents. Applicants should budget separately for travel, food and materials and review the program’s citizenship or residence requirements."
    ],
    "sections": [
      {
        "title": "Who can apply",
        "items": [
          "Visual artists, writers and composers aged at least 25 who are US citizens or reside in the United States during the residency year. Established and emerging practitioners may apply. Full-time degree students are ineligible; applicants should check the current form for enrollment restrictions."
        ]
      },
      {
        "title": "What you get",
        "items": [
          "USD 300 total stipend, distributed as USD 100 at the end of each of three weeks, plus a private bedroom and separate studio. Residents cover travel, food, materials and other personal or production expenses. USD 100 reservation deposit required if selected; late cancellation restrictions apply."
        ]
      },
      {
        "title": "Programme dates",
        "items": [
          "Summer/Fall 2027 sessions run May 15–December 7; each residency starts on the 15th and ends on the 7th of the following month."
        ]
      },
      {
        "title": "Application",
        "items": [
          "Deadline: 15 January 2027, 12:00 America/Denver",
          "Application fee: USD 30; non-refundable and non-waivable."
        ]
      }
    ],
    "applyUrl": "https://www.jentelarts.org/apply"
  },
  {
    "slug": "fresh-arts-space-taking-residency-2027",
    "organizer": "Fresh Arts",
    "title": "Space Taking Artist Residency 2027",
    "deadline": "23 November 2026, 23:59 America/Chicago",
    "deadlineDate": "2026-11-23",
    "location": "Houston, United States",
    "audience": "Houston-area multidisciplinary artists, creatives, collectives and curators developing public programs or exhibitions. The program welcomes emerging and mid-career practitioners and focuses on traditionally underrepresented artists.",
    "audiences": [
      "Individual artists",
      "Collectives / groups",
      "Curators"
    ],
    "type": [
      "Residencies"
    ],
    "fields": [
      "Interdisciplinary",
      "Curating",
      "Social Practice"
    ],
    "rewards": [
      "Funding",
      "Exhibition"
    ],
    "rewardSummary": "USD 3,600 per project, inclusive of artist fees and all project costs; additional creative-services funding amount to be determined. Includes mentorship, marketing support and six weeks of gallery access. The organizer’s estimated total resource value is not a cash grant.",
    "applicationFee": "See website",
    "tags": [
      "RESIDENCY",
      "INTERDISCIPLINARY",
      "CURATING"
    ],
    "intro": [
      "Fresh Arts invites Houston-area practitioners to transform gallery space through exhibitions, performances, workshops and other public activities. Two artists or teams will receive mentor-guided project development followed by six weeks of access to a gallery at Winter Street Studios. The award supports artist time and production within a single project budget. Residents lead planning, installation and activation, with additional promotional and professional-development support."
    ],
    "sections": [
      {
        "title": "Who can apply",
        "items": [
          "Houston-area multidisciplinary artists, creatives, collectives and curators developing public programs or exhibitions. The program welcomes emerging and mid-career practitioners and focuses on traditionally underrepresented artists."
        ]
      },
      {
        "title": "What you get",
        "items": [
          "USD 3,600 per project, inclusive of artist fees and all project costs; additional creative-services funding amount to be determined. Includes mentorship, marketing support and six weeks of gallery access. The organizer’s estimated total resource value is not a cash grant."
        ]
      },
      {
        "title": "Programme dates",
        "items": [
          "Residency activations in March–April and July–August 2027, preceded by mentorship."
        ]
      },
      {
        "title": "Application",
        "items": [
          "Deadline: 23 November 2026, 23:59 America/Chicago",
          "Application fee: Not verified; check the official call"
        ]
      }
    ],
    "applyUrl": "https://fresharts.submittable.com/submit/27c1634b-783e-4d11-ad6f-a85993c2c667/2027-space-taking-artist-residency-call-for-proposals"
  },
  {
    "slug": "bronx-su-casa-artist-residency-2027",
    "organizer": "Bronx Council on the Arts",
    "title": "SU-CASA Artist Residency 2027: Bronx",
    "deadline": "06 December 2026, 23:59 America/New_York",
    "deadlineDate": "2026-12-06",
    "location": "New York City — Bronx, United States",
    "audience": "Individual artists aged 18 or older who reside in the Bronx and are not currently enrolled full-time in a degree-granting institution. Artists may apply through only one local arts council in one borough. No fiscal sponsor is required. A minimum of 20 contact hours is expected.",
    "audiences": [
      "Individual artists"
    ],
    "type": [
      "Residencies"
    ],
    "fields": [
      "Visual Arts",
      "Social Practice"
    ],
    "rewards": [
      "Funding",
      "Production"
    ],
    "rewardSummary": "USD 6,000 artist stipend plus USD 2,000 materials and supplies budget, with access to Materials for the Arts resources.",
    "applicationFee": "See website",
    "tags": [
      "RESIDENCY",
      "VISUAL ARTS",
      "SOCIAL PRACTICE"
    ],
    "intro": [
      "SU-CASA connects artists with older adult centers to create participatory arts experiences for local communities. Bronx-based artists can propose a project or series of cultural activities, followed by a public presentation such as an exhibition, reading or performance. The residency provides a separate artist stipend and materials budget. Selected practitioners work with their assigned center to refine the project and coordinate a suitable activity schedule."
    ],
    "sections": [
      {
        "title": "Who can apply",
        "items": [
          "Individual artists aged 18 or older who reside in the Bronx and are not currently enrolled full-time in a degree-granting institution. Artists may apply through only one local arts council in one borough. No fiscal sponsor is required. A minimum of 20 contact hours is expected."
        ]
      },
      {
        "title": "What you get",
        "items": [
          "USD 6,000 artist stipend plus USD 2,000 materials and supplies budget, with access to Materials for the Arts resources."
        ]
      },
      {
        "title": "Programme dates",
        "items": [
          "January–June 30, 2027."
        ]
      },
      {
        "title": "Application",
        "items": [
          "Deadline: 06 December 2026, 23:59 America/New_York",
          "Application fee: Not verified; check the official call"
        ]
      }
    ],
    "applyUrl": "https://bronxcouncilonthearts.submittable.com/submit"
  },
  {
    "slug": "smack-mellon-artist-studio-2027-2028",
    "organizer": "Smack Mellon",
    "title": "Smack Mellon Artist Studio Program 2027–2028",
    "deadline": "01 December 2026",
    "deadlineDate": "2026-12-01",
    "location": "New York City — Brooklyn, United States",
    "audience": "Emerging or early-career artists within the first two to ten years of their public careers; aged 18 or older; US citizens or permanent residents. Applicants must have been legal NYC residents filing NYC taxes for at least one year before the deadline, remain NYC-based throughout, not be degree students and demonstrate studio need.",
    "audiences": [
      "Individual artists"
    ],
    "type": [
      "Residencies"
    ],
    "fields": [
      "Visual Arts"
    ],
    "rewards": [
      "Studio Space",
      "Equipment"
    ],
    "rewardSummary": "Free private studio and shared production facilities for eleven months. A stipend is funding-dependent and neither its availability nor amount is guaranteed. No living accommodation is provided.",
    "applicationFee": "See website",
    "tags": [
      "RESIDENCY",
      "VISUAL ARTS"
    ],
    "intro": [
      "Smack Mellon provides six early-career New York City artists with private workspace and access to shared production facilities in Dumbo, Brooklyn. The eleven-month program also creates opportunities for curator visits and public open studios. It addresses the cost of maintaining an artistic practice in the city. Applicants should treat free studio space as the confirmed benefit: any cash stipend depends on funding, and housing is not included."
    ],
    "sections": [
      {
        "title": "Who can apply",
        "items": [
          "Emerging or early-career artists within the first two to ten years of their public careers; aged 18 or older; US citizens or permanent residents. Applicants must have been legal NYC residents filing NYC taxes for at least one year before the deadline, remain NYC-based throughout, not be degree students and demonstrate studio need."
        ]
      },
      {
        "title": "What you get",
        "items": [
          "Free private studio and shared production facilities for eleven months. A stipend is funding-dependent and neither its availability nor amount is guaranteed. No living accommodation is provided."
        ]
      },
      {
        "title": "Programme dates",
        "items": [
          "September 8, 2027–August 8, 2028."
        ]
      },
      {
        "title": "Application",
        "items": [
          "Deadline: 01 December 2026",
          "Application fee: Not verified; check the official call"
        ]
      }
    ],
    "applyUrl": "https://www.smackmellon.org/opportunities/artist-studio-program-2027-28/"
  },
  {
    "slug": "sado-island-galaxy-art-festival-2027",
    "organizer": "Sado International Art Promotion Organization",
    "title": "Sado Island Galaxy Art Festival 2027 Open Call",
    "deadline": "5 January 2027, 17:00 (Asia/Tokyo)",
    "deadlineDate": "2027-01-05",
    "deadlineAt": "2027-01-05T17:00:00+09:00",
    "deadlineTimeZone": "Asia/Tokyo",
    "location": "Sado, Japan",
    "audience": "Individuals and groups of all nationalities, aged 18 or over. Applicants must be able to research, produce, install, present and remove their projects on Sado Island, respecting local communities and the environment. Up to two proposals may be submitted.",
    "audiences": [
      "Individual artists",
      "Collectives / groups"
    ],
    "type": [
      "Commissions"
    ],
    "fields": [
      "Public Art",
      "Installation"
    ],
    "rewards": [
      "Production"
    ],
    "rewardSummary": "Production grant of up to JPY 2,000,000 per selected project, subject to budget review. This is a total project budget, not an unrestricted personal award. The organiser assists with accommodation arrangements, research and installation coordination; accommodation is not stated to be separately paid.",
    "applicationFee": "JPY 1,500 per project proposal",
    "tags": [
      "COMMISSION",
      "PUBLIC ART",
      "INSTALLATION"
    ],
    "intro": [
      "Create a site-responsive artwork or public project for Sado Island Galaxy Art Festival in Japan. The call welcomes installations, performances, community collaborations and other experimental proposals engaging with the island’s environment and cultural heritage. Approximately four or five projects will be selected. Applicants must submit an achievable plan and itemised budget covering the full production lifecycle, from research and installation to removal and site restoration."
    ],
    "sections": [
      {
        "title": "Who can apply",
        "items": [
          "Individuals and groups of all nationalities, aged 18 or over. Applicants must be able to research, produce, install, present and remove their projects on Sado Island, respecting local communities and the environment. Up to two proposals may be submitted."
        ]
      },
      {
        "title": "What you get",
        "items": [
          "Production grant of up to JPY 2,000,000 per selected project, subject to budget review. This is a total project budget, not an unrestricted personal award. The organiser assists with accommodation arrangements, research and installation coordination; accommodation is not stated to be separately paid."
        ]
      },
      {
        "title": "Programme dates",
        "items": [
          "Festival: 17 July–7 November 2027. Installation completed by 10 July 2027; dismantling and site restoration completed by late November 2027."
        ]
      },
      {
        "title": "Application",
        "items": [
          "Deadline: 5 January 2027, 17:00 (Asia/Tokyo)",
          "Application fee: JPY 1,500 per project proposal"
        ]
      }
    ],
    "sourceUrl": "https://sado-art.com/en/news/4582/",
    "applyUrl": "https://sado-art.com/en/news/4499/"
  },
  {
    "slug": "i-light-singapore-2027-open-call",
    "organizer": "i Light Singapore",
    "title": "i Light Singapore 2027 Open Call",
    "deadline": "01 December 2026, 23:59 Asia/Singapore",
    "deadlineDate": "2026-12-01",
    "location": "Singapore",
    "audience": "Artists and creatives across Asia proposing light-art installations for Marina Bay. Proposals must respond to the theme Resonance and meet the technical and installation requirements in the official guidelines.",
    "audiences": [
      "Individual artists"
    ],
    "type": [
      "Commissions"
    ],
    "fields": [
      "Public Art",
      "Installation",
      "Digital"
    ],
    "rewards": [
      "Production",
      "Travel",
      "Accommodation"
    ],
    "rewardSummary": "Artwork budget capped at SGD 18,000, including artist/design fees, production and specified project expenses. The festival separately covers specified transport and insurance costs, including return sea freight where applicable, and airfare and accommodation for one artist for up to five days/four nights for installation and the opening. Overseas payments may be subject to withholding tax.",
    "applicationFee": "See website",
    "tags": [
      "COMMISSION",
      "PUBLIC ART",
      "INSTALLATION"
    ],
    "intro": [
      "Propose a light-art installation for Marina Bay at the thirteenth edition of i Light Singapore. Under the theme Resonance, the festival invites artists to explore connections and responses through light, sound and movement. Selected proposals receive an artwork budget and defined logistical support. Designs must account for public interaction, outdoor conditions and maintenance throughout the festival, with technical drawings and a detailed budget required."
    ],
    "sections": [
      {
        "title": "Who can apply",
        "items": [
          "Artists and creatives across Asia proposing light-art installations for Marina Bay. Proposals must respond to the theme Resonance and meet the technical and installation requirements in the official guidelines."
        ]
      },
      {
        "title": "What you get",
        "items": [
          "Artwork budget capped at SGD 18,000, including artist/design fees, production and specified project expenses. The festival separately covers specified transport and insurance costs, including return sea freight where applicable, and airfare and accommodation for one artist for up to five days/four nights for installation and the opening. Overseas payments may be subject to withholding tax."
        ]
      },
      {
        "title": "Programme dates",
        "items": [
          "June 2027; exact festival dates should be checked with the organiser."
        ]
      },
      {
        "title": "Application",
        "items": [
          "Deadline: 01 December 2026, 23:59 Asia/Singapore",
          "Application fee: Not verified; check the official call"
        ]
      }
    ],
    "applyUrl": "https://www.ilightsingapore.gov.sg/about/2027-open-call/"
  },
  {
    "slug": "down-the-lane-artist-residency-2027",
    "organizer": "Down the Lane Studios and Culture Focus",
    "title": "Down the Lane Artist Residency 2027",
    "deadline": "20 December 2026",
    "deadlineDate": "2026-12-20",
    "location": "Melbourne, Australia",
    "audience": "Practising artists worldwide, at any career stage and working in any medium. Writers, playwrights and directors may also apply. Applicants must submit in English and be available for the full month in Melbourne.",
    "audiences": [
      "Individual artists"
    ],
    "type": [
      "Residencies"
    ],
    "fields": [
      "Visual Arts"
    ],
    "rewards": [
      "Travel",
      "Accommodation",
      "Studio Space",
      "Production"
    ],
    "rewardSummary": "Return airfare, private accommodation, a private studio and workshop access, plus an AUD 500 production budget. The published package does not explicitly include food or a daily living allowance.",
    "applicationFee": "AUD 50, non-refundable",
    "tags": [
      "RESIDENCY",
      "VISUAL ARTS"
    ],
    "intro": [
      "Spend a month developing new work in Melbourne through a residency for one practising artist. Down the Lane combines private accommodation and a dedicated studio with introductions to local artists, curators and galleries. Applicants should demonstrate a consistent practice and propose a realistic project suited to the available space and production budget. The resident is expected to work independently and participate in an open studio."
    ],
    "sections": [
      {
        "title": "Who can apply",
        "items": [
          "Practising artists worldwide, at any career stage and working in any medium. Writers, playwrights and directors may also apply. Applicants must submit in English and be available for the full month in Melbourne."
        ]
      },
      {
        "title": "What you get",
        "items": [
          "Return airfare, private accommodation, a private studio and workshop access, plus an AUD 500 production budget. The published package does not explicitly include food or a daily living allowance."
        ]
      },
      {
        "title": "Programme dates",
        "items": [
          "One month in March 2027."
        ]
      },
      {
        "title": "Application",
        "items": [
          "Deadline: 20 December 2026",
          "Application fee: AUD 50, non-refundable"
        ]
      }
    ],
    "applyUrl": "https://www.culturefocus.com.au/down-the-lane-residency-2027"
  },
  {
    "slug": "yao-residency-02-2027-2028",
    "organizer": "YÁO Alternative Space",
    "title": "YÁO Residency #02, 2027–2028",
    "deadline": "31 December 2026",
    "deadlineDate": "2026-12-31",
    "location": "Taiwan",
    "audience": "Artists, makers, researchers and interdisciplinary practitioners aged 18 or over, of any nationality, with an ongoing creative practice and an interest in research, exchange and local engagement.",
    "audiences": [
      "Individual artists"
    ],
    "type": [
      "Residencies"
    ],
    "fields": [
      "Research",
      "Interdisciplinary"
    ],
    "rewards": [
      "Funding",
      "Production",
      "Travel",
      "Accommodation"
    ],
    "rewardSummary": "Research phase: accommodation, up to NTD 20,000 production reimbursement, NTD 10,000 total living stipend, and travel support including up to NTD 20,000 reimbursement for one international round trip. Exhibition phase: accommodation, NTD 10,000 living stipend and travel support including up to NTD 20,000 international round-trip reimbursement. Also includes venues and specified documentation and presentation support.",
    "applicationFee": "NTD 300 for Taiwan-based applicants; USD 10 for international applicants; non-refundable",
    "tags": [
      "RESIDENCY",
      "RESEARCH",
      "INTERDISCIPLINARY"
    ],
    "intro": [
      "YÁO invites practitioners to develop their work through encounters with everyday life, materials and local environments in Taiwan. The programme begins with a research residency and Open Studio, followed by a later exhibition phase after time for reflection and development. Applicants need a clear research direction rather than a fully resolved exhibition proposal. Support includes accommodation, capped travel and production reimbursements, and a modest total living stipend."
    ],
    "sections": [
      {
        "title": "Who can apply",
        "items": [
          "Artists, makers, researchers and interdisciplinary practitioners aged 18 or over, of any nationality, with an ongoing creative practice and an interest in research, exchange and local engagement."
        ]
      },
      {
        "title": "What you get",
        "items": [
          "Research phase: accommodation, up to NTD 20,000 production reimbursement, NTD 10,000 total living stipend, and travel support including up to NTD 20,000 reimbursement for one international round trip. Exhibition phase: accommodation, NTD 10,000 living stipend and travel support including up to NTD 20,000 international round-trip reimbursement. Also includes venues and specified documentation and presentation support."
        ]
      },
      {
        "title": "Programme dates",
        "items": [
          "Research residency: 21 August–21 November 2027. Open Studio: 27 October–16 November 2027. Final exhibition in 2028, with dates agreed with the selected artist."
        ]
      },
      {
        "title": "Application",
        "items": [
          "Deadline: 31 December 2026",
          "Application fee: NTD 300 for Taiwan-based applicants; USD 10 for international applicants; non-refundable"
        ]
      }
    ],
    "applyUrl": "https://docs.google.com/forms/d/e/1FAIpQLSfQ5-RBrfPckf4O9A5LeDrAzbFlXHzBkYrpPyTiy3HeKc8BkQ/viewform"
  },
  {
    "slug": "mophradat-new-agents-2027",
    "organizer": "Mophradat",
    "title": "Mophradat New Agents 2027",
    "deadline": "06 December 2026",
    "deadlineDate": "2026-12-06",
    "location": "Multiple locations / online",
    "audience": "Artists, curators and researchers with at least five years of active arts practice, completed projects, significant firsthand experience living in the Arab world, strong Arabic and basic English. Applicants must reside within GMT−1 to GMT+3 and commit to all collective activities. The organiser’s general eligibility criteria also apply.",
    "audiences": [
      "Individual artists",
      "Collectives / groups",
      "Curators"
    ],
    "type": [
      "Grants & Stipends"
    ],
    "fields": [
      "Interdisciplinary"
    ],
    "rewards": [
      "Funding",
      "Travel"
    ],
    "rewardSummary": "USD 6,000 discretionary stipend, paid in three instalments of USD 2,500, USD 2,500 and USD 1,000. Mophradat also covers retreat travel and a budget for the group’s public event.",
    "applicationFee": "See website",
    "tags": [
      "FELLOWSHIP",
      "INTERDISCIPLINARY"
    ],
    "intro": [
      "New Agents brings together experienced arts practitioners for a collective curatorial process rather than a series of individual projects. Participants exchange ideas through online workshops and seminars, attend a retreat in Athens, and jointly develop a public event in Brussels. The programme provides a discretionary stipend alongside shared project support. It is intended for practitioners with substantial experience of the Arab world and a willingness to commit fully to collaborative work."
    ],
    "sections": [
      {
        "title": "Who can apply",
        "items": [
          "Artists, curators and researchers with at least five years of active arts practice, completed projects, significant firsthand experience living in the Arab world, strong Arabic and basic English. Applicants must reside within GMT−1 to GMT+3 and commit to all collective activities. The organiser’s general eligibility criteria also apply."
        ]
      },
      {
        "title": "What you get",
        "items": [
          "USD 6,000 discretionary stipend, paid in three instalments of USD 2,500, USD 2,500 and USD 1,000. Mophradat also covers retreat travel and a budget for the group’s public event."
        ]
      },
      {
        "title": "Programme dates",
        "items": [
          "Ten months from 1 March 2027. Online work, a one-week Athens retreat in July 2027, and a concluding public event in Brussels."
        ]
      },
      {
        "title": "Application",
        "items": [
          "Deadline: 06 December 2026",
          "Application fee: Not verified; check the official call"
        ]
      }
    ],
    "applyUrl": "https://mophradat.org/program/new-agents/"
  },
  {
    "slug": "nesr-art-foundation-residency-2027",
    "organizer": "NESR Art Foundation",
    "title": "NESR Art Foundation Residency 2027",
    "deadline": "20 November 2026, 23:30 Africa/Luanda",
    "deadlineDate": "2026-11-20",
    "location": "Luanda, Angola",
    "audience": "Emerging artists who are both citizens and residents of Angola, Cape Verde, Guinea-Bissau, Mozambique or São Tomé and Príncipe. Artists without previous international exhibitions or institutional support are prioritised. Artist collectives cannot apply.",
    "audiences": [
      "Individual artists",
      "Collectives / groups"
    ],
    "type": [
      "Residencies"
    ],
    "fields": [
      "Visual Arts"
    ],
    "rewards": [
      "Funding",
      "Production",
      "Travel",
      "Accommodation",
      "Studio Space"
    ],
    "rewardSummary": "Furnished artist studio, shared accommodation, a living-expenses stipend paid in local currency, a foundation-managed production grant, mentoring, travel to and from Angola for non-Angolan artists, and an Angola visa. Monetary amounts are not published; costs not listed remain the artist’s responsibility.",
    "applicationFee": "See website",
    "tags": [
      "RESIDENCY",
      "VISUAL ARTS"
    ],
    "intro": [
      "NESR Art Foundation offers emerging artists from five Portuguese-speaking African countries a supported period of practice in Luanda. Residents receive studio space, shared accommodation, mentoring and financial support for living and production, with international travel support for eligible non-Angolan participants. Selection prioritises artists who have not yet benefited from international exhibitions or institutional backing. Applications may be submitted in English or Portuguese."
    ],
    "sections": [
      {
        "title": "Who can apply",
        "items": [
          "Emerging artists who are both citizens and residents of Angola, Cape Verde, Guinea-Bissau, Mozambique or São Tomé and Príncipe. Artists without previous international exhibitions or institutional support are prioritised. Artist collectives cannot apply."
        ]
      },
      {
        "title": "What you get",
        "items": [
          "Furnished artist studio, shared accommodation, a living-expenses stipend paid in local currency, a foundation-managed production grant, mentoring, travel to and from Angola for non-Angolan artists, and an Angola visa. Monetary amounts are not published; costs not listed remain the artist’s responsibility."
        ]
      },
      {
        "title": "Programme dates",
        "items": [
          "Sessions in February–April, May–July and October–December 2027."
        ]
      },
      {
        "title": "Application",
        "items": [
          "Deadline: 20 November 2026, 23:30 Africa/Luanda",
          "Application fee: Not verified; check the official call"
        ]
      }
    ],
    "applyUrl": "https://www.nesrartfoundation.com/"
  },
  {
    "slug": "iaspis-mmca-changdong-seoul-2027",
    "organizer": "Swedish Arts Grants Committee / IASPIS and MMCA Changdong",
    "title": "IASPIS Residency at MMCA Changdong, Seoul 2027",
    "deadline": "02 December 2026, 14:00 (organizer local time; timezone not specified)",
    "deadlineDate": "2026-12-02",
    "location": "Seoul, South Korea",
    "audience": "Professional visual artists based in Sweden. The programme welcomes varied materials, methods and artistic approaches. Facilities include workspace but no workshops.",
    "audiences": [
      "Individual artists"
    ],
    "type": [
      "Residencies"
    ],
    "fields": [
      "Visual Arts"
    ],
    "rewards": [
      "Funding"
    ],
    "rewardSummary": "SEK 60,000 grant intended to cover international travel, living expenses and certain material costs during the residency.",
    "applicationFee": "See website",
    "tags": [
      "RESIDENCY",
      "VISUAL ARTS"
    ],
    "intro": [
      "IASPIS offers Sweden-based visual artists a residency at MMCA Changdong in Seoul. The programme provides a working context for developing artistic practice and building relationships with Korean and international artists, curators and researchers. A grant contributes to travel, living and material expenses. Applicants should assess whether the facilities suit their work: the residency offers workspace, but specialist production workshops are not available."
    ],
    "sections": [
      {
        "title": "Who can apply",
        "items": [
          "Professional visual artists based in Sweden. The programme welcomes varied materials, methods and artistic approaches. Facilities include workspace but no workshops."
        ]
      },
      {
        "title": "What you get",
        "items": [
          "SEK 60,000 grant intended to cover international travel, living expenses and certain material costs during the residency."
        ]
      },
      {
        "title": "Programme dates",
        "items": [
          "30 September–9 December 2027."
        ]
      },
      {
        "title": "Application",
        "items": [
          "Deadline: 02 December 2026, 14:00 (organizer local time; timezone not specified)",
          "Application fee: Not verified; check the official call"
        ]
      }
    ],
    "applyUrl": "https://www.konstnarsnamnden.se/en/news/apply-to-iaspis-residency-in-seoul-at-mmca-changdong/"
  },
  {
    "slug": "yamanashi-media-arts-award-2026-27",
    "organizer": "Yamanashi Prefecture",
    "title": "Yamanashi Media Arts Award 2026–27",
    "deadline": "19 November 2026, 17:00 Asia/Tokyo",
    "deadlineDate": "2026-11-19",
    "location": "Japan",
    "audience": "Individuals and groups of any nationality, age and professional level. Applicants must live in Japan or have a Japan-based collaborator for the judging process. Minors require guardian consent. Previous award winners are excluded, though previous shortlisted entrants may apply.",
    "audiences": [
      "Individual artists",
      "Collectives / groups"
    ],
    "type": [
      "Awards & Prizes"
    ],
    "fields": [
      "Digital",
      "Interdisciplinary"
    ],
    "rewards": [
      "Cash Prize",
      "Production"
    ],
    "rewardSummary": "Y-GOLD: JPY 500,000 for one winner; Y-SILVER: JPY 200,000 each for two winners; Y-CRYSTAL: JPY 500,000 for one winner. Selected works may receive up to JPY 150,000 each toward presentation costs, including installation, removal and transport.",
    "applicationFee": "FREE",
    "tags": [
      "AWARD",
      "DIGITAL",
      "INTERDISCIPLINARY"
    ],
    "intro": [
      "Yamanashi Media Arts Award recognises experimental expression engaging with media and technology. Eligible work spans moving image, animation, installation, performance, interactive art, games and other approaches that can be assessed online. Entry is free, and cash prizes accompany a selected-work exhibition. International applicants are welcome, but those living outside Japan must have a local collaborator to support the judging process."
    ],
    "sections": [
      {
        "title": "Who can apply",
        "items": [
          "Individuals and groups of any nationality, age and professional level. Applicants must live in Japan or have a Japan-based collaborator for the judging process. Minors require guardian consent. Previous award winners are excluded, though previous shortlisted entrants may apply."
        ]
      },
      {
        "title": "What you get",
        "items": [
          "Y-GOLD: JPY 500,000 for one winner; Y-SILVER: JPY 200,000 each for two winners; Y-CRYSTAL: JPY 500,000 for one winner. Selected works may receive up to JPY 150,000 each toward presentation costs, including installation, removal and transport."
        ]
      },
      {
        "title": "Programme dates",
        "items": [
          "Selected-work exhibition planned for 6–28 March 2027; awards announced in mid-March 2027."
        ]
      },
      {
        "title": "Application",
        "items": [
          "Deadline: 19 November 2026, 17:00 Asia/Tokyo",
          "Application fee: Free to apply"
        ]
      }
    ],
    "applyUrl": "https://y-artaward.jp/"
  },
  {
    "slug": "tobe-maki-art-activity-grant-2027",
    "organizer": "Tobe Maki Foundation",
    "title": "Tobe Maki Foundation Art Activity Grant 2027",
    "deadline": "01 December 2026, 23:59 (organizer local time; timezone not specified)",
    "deadlineDate": "2026-12-01",
    "location": "Japan",
    "audience": "Individual artists and small arts organisations organising eligible in-person exhibitions or performances in Japan. The individual organiser or organisation representative must be aged 40 or under on 1 April 2027. Supporting documentation includes a residence certificate for individual applicants and a recommendation. Merely exhibiting in another organiser’s event is not eligible.",
    "audiences": [
      "Individual artists",
      "Organizations & non-profits"
    ],
    "type": [
      "Grants & Stipends"
    ],
    "fields": [
      "Visual Arts",
      "Performance"
    ],
    "rewards": [
      "Funding"
    ],
    "rewardSummary": "JPY 200,000–1,000,000 per project, assessed against the event budget deficit and proposal scale. Supports eligible presentation costs such as venue hire, transport, fees and publicity, not artwork production or rehearsal costs. Refunds may be required if actual income substantially exceeds projections.",
    "applicationFee": "See website",
    "tags": [
      "GRANT",
      "VISUAL ARTS",
      "PERFORMANCE"
    ],
    "intro": [
      "This grant helps younger artists and small cultural organisations present exhibitions and performances in Japan. Funding is directed toward the costs of organising a public event, rather than creating the artwork itself. Visual art, design and specified music-based programmes are eligible, including combinations of these disciplines. Applicants need a concrete event plan, a budget, supporting records and an independent recommendation."
    ],
    "sections": [
      {
        "title": "Who can apply",
        "items": [
          "Individual artists and small arts organisations organising eligible in-person exhibitions or performances in Japan. The individual organiser or organisation representative must be aged 40 or under on 1 April 2027. Supporting documentation includes a residence certificate for individual applicants and a recommendation. Merely exhibiting in another organiser’s event is not eligible."
        ]
      },
      {
        "title": "What you get",
        "items": [
          "JPY 200,000–1,000,000 per project, assessed against the event budget deficit and proposal scale. Supports eligible presentation costs such as venue hire, transport, fees and publicity, not artwork production or rehearsal costs. Refunds may be required if actual income substantially exceeds projections."
        ]
      },
      {
        "title": "Programme dates",
        "items": [
          "Supported events must take place between April 2027 and the end of March 2028."
        ]
      },
      {
        "title": "Application",
        "items": [
          "Deadline: 01 December 2026, 23:59 (organizer local time; timezone not specified)",
          "Application fee: Not verified; check the official call"
        ]
      }
    ],
    "applyUrl": "https://tobe-maki.or.jp/artact/"
  },
  {
    "slug": "acc-visual-arts-residency-2027",
    "organizer": "Asia Culture Center",
    "title": "ACC Visual Arts Residency 2027",
    "deadline": "26 November 2026, 18:00 Asia/Seoul",
    "deadlineDate": "2026-11-26",
    "location": "Gwangju, South Korea",
    "audience": "The inaugural pilot is restricted to artists based in the Jeonnam–Gwangju Special Metropolitan City region. Visual art fields include painting, photography, sculpture and installation. Six teams are expected to be selected.",
    "audiences": [
      "Individual artists",
      "Collectives / groups"
    ],
    "type": [
      "Residencies"
    ],
    "fields": [
      "Visual Arts",
      "Photography",
      "Sculpture",
      "Installation"
    ],
    "rewards": [
      "Production",
      "Studio Space",
      "Equipment",
      "Exhibition"
    ],
    "rewardSummary": "KRW 10,000,000 in production funding per selected team, an individual workroom, access to ACC production equipment, critical and expert programmes, and a final exhibition.",
    "applicationFee": "See website",
    "tags": [
      "RESIDENCY",
      "VISUAL ARTS",
      "PHOTOGRAPHY"
    ],
    "intro": [
      "The Asia Culture Center’s new visual arts residency supports artists working in the Jeonnam–Gwangju region. Its inaugural edition explores the theme House: Places That Hold Memories, inviting interpretations of home through memory, identity and community. Selected teams receive production funding, workspace and access to the centre’s creative infrastructure. The programme combines research, experimentation, production and critique before a final presentation."
    ],
    "sections": [
      {
        "title": "Who can apply",
        "items": [
          "The inaugural pilot is restricted to artists based in the Jeonnam–Gwangju Special Metropolitan City region. Visual art fields include painting, photography, sculpture and installation. Six teams are expected to be selected."
        ]
      },
      {
        "title": "What you get",
        "items": [
          "KRW 10,000,000 in production funding per selected team, an individual workroom, access to ACC production equipment, critical and expert programmes, and a final exhibition."
        ]
      },
      {
        "title": "Programme dates",
        "items": [
          "Approximately six months beginning in January 2027."
        ]
      },
      {
        "title": "Application",
        "items": [
          "Deadline: 26 November 2026, 18:00 Asia/Seoul",
          "Application fee: Not verified; check the official call"
        ]
      }
    ],
    "applyUrl": "https://www.acc.go.kr/main/board/board.do?PID=0701&action=Read&boardID=NOTICE&idx=2886"
  },

  {
    slug: "darkoum-residencies-2027-morocco",
    organizer: "Institut français du Maroc",
    title: "DARKOUM Residencies 2027",
    deadline: "30 November 2026",
    deadlineDate: "2026-11-30",
    location: "Morocco (9 cities)",
    audience: "French-speaking artists aged 18+ residing in Morocco, France or a Francophone African country, with more than five years of professional or artistic activity in one of these countries; solo or duo applications.",
    audiences: ["Individual artists"],
    type: ["Residencies"],
    fields: ["Visual Arts", "Interdisciplinary"],
    rewards: ["Accommodation", "Travel", "Other"],
    rewardSummary: "~1-month residency in one of nine Moroccan cities, March–December 2027",
    applicationFee: "FREE",
    tags: ["RESIDENCY", "MOROCCO", "FUNDED"],
    intro: [
      "A one-month residency programme run by the Institut français du Maroc across a network of nine Moroccan cities, supporting artists developing a creation project between March and December 2027.",
    ],
    sections: [
      { title: "Who can apply", items: ["French-speaking artists aged 18 or over", "Resident in Morocco, France or a Francophone African country", "More than five years of professional or artistic activity in one of these countries", "Solo or duo applications; available for the full residency"] },
      { title: "What you get", items: ["Residency of roughly one month between March and December 2027", "One of nine Moroccan cities", "Results announced mid-January 2027"] },
    ],
    applyUrl: "https://if-maroc.org/casablanca/projets/residences-darkoum-2027/",
  },
  {
    slug: "rencontres-arles-curatorial-research-fellowship-2027",
    organizer: "Les Rencontres d'Arles",
    title: "Curatorial Research Fellowship 2027",
    deadline: "30 November 2026",
    deadlineDate: "2026-11-30",
    location: "Arles, France",
    audience: "Curators with an original exhibition project on image or photography",
    audiences: ["Curators"],
    type: ["Grants", "Fellowships"],
    fields: ["Curating", "Photography", "Research"],
    rewards: ["Funding", "Production"],
    rewardSummary: "Up to €20,000 (€5,000 research grant + €15,000 production budget)",
    applicationFee: "FREE",
    tags: ["FELLOWSHIP", "CURATING", "PHOTOGRAPHY", "FRANCE", "FUNDED"],
    intro: [
      "A curatorial research fellowship from the Rencontres d'Arles supporting one curator developing an original exhibition project on image or photography, from a six-month research phase through to production.",
    ],
    sections: [
      { title: "Who can apply", items: ["Open to all exhibition curators", "Original project focused on image or photography"] },
      { title: "What you get", items: ["€5,000 gross royalties on selection for a six-month research phase", "€15,000 production budget if the exhibition is approved", "Winner announced end of February 2027"] },
    ],
    applyUrl: "https://www.rencontres-arles.com/en/bourse-de-recherche-curatoriale-2027",
  },
  {
    slug: "hengshan-calligraphy-award-2026",
    organizer: "Taoyuan Museum of Fine Arts",
    title: "3rd Hengshan Calligraphy Award",
    deadline: "30 November 2026",
    deadlineDate: "2026-11-30",
    location: "Taoyuan, Taiwan",
    audience: "Individuals or groups aged 18+ (any nationality)",
    audiences: ["Individual artists", "Collectives"],
    type: ["Awards / Prizes", "Commissions"],
    fields: ["Visual Arts", "Calligraphy"],
    rewards: ["Funding", "Commission", "Exhibition"],
    rewardSummary: "NT$300,000 + exhibition commission (up to NT$2,000,000 budget)",
    applicationFee: "FREE",
    tags: ["AWARD", "COMMISSION", "TAIWAN", "CALLIGRAPHY"],
    intro: [
      "An international calligraphy award organised by Taoyuan Museum of Fine Arts, offering a cash prize and a commissioned exhibition at the Hengshan Calligraphy Art Center to one winner, with five finalists also recognised.",
    ],
    sections: [
      { title: "Who can apply", items: ["Applicants of all nationalities", "Individuals or groups", "18+ (under 18 requires guardian's written consent)", "English proposal required"] },
      { title: "What you get", items: ["Winner: NT$300,000 cash prize", "Commission for a new exhibition at Hengshan Calligraphy Art Center within three years (exhibition budget up to NT$2,000,000 tax included)", "Up to five finalists receive NT$30,000 each", "Finalists announced March 2027 (tentative); winner June 2027 (tentative)"] },
    ],
    applyUrl: "https://www.tmofa-hengshanawards.com.tw/w/HengshanCalligraphyAwardEN/News_26061510051993644",
  },
  {
    slug: "taichung-between-art-museum-library-residency-2027",
    organizer: "Taichung Art Museum",
    title: "Between the Art Museum and the Library — Artist-in-Residence 2027",
    deadline: "30 November 2026",
    deadlineDate: "2026-11-30",
    location: "Taichung, Taiwan",
    audience: "Practitioners of all nationalities and ages",
    audiences: ["Individual artists", "Collectives", "Researchers"],
    type: ["Residencies"],
    fields: ["Visual Arts", "Performance", "Sound", "Writing", "Film / Video", "Interdisciplinary"],
    rewards: ["Funding", "Travel", "Exhibition"],
    rewardSummary: "Up to NT$600,000 project budget (includes per diem) + travel for non-Taiwan residents",
    applicationFee: "FREE",
    tags: ["RESIDENCY", "TAIWAN", "INTERDISCIPLINARY", "FUNDED"],
    intro: [
      "An artist-in-residence programme at the Taichung Green Museumbrary, with outcomes shown in an exhibition at the end of 2027. Note: the NT$600,000 is a project budget covering production and per diem — not a personal grant.",
    ],
    sections: [
      { title: "Who can apply", items: ["Applicants of all nationalities and ages", "Practitioners in visual art, performing arts, sound, music, literature, moving image or interdisciplinary research", "One individual or group will be selected"] },
      { title: "What you get", items: ["Creative production funding of up to NT$600,000, including the residency per diem (project budget, not a personal grant)", "International travel support for residents based outside Taiwan", "Residency April–September 2027, at least 2 consecutive months", "Outcomes presented in an exhibition at end of 2027"] },
    ],
    applyUrl: "https://www.tcam.museum/en/news/taichung-art-museum-launches-open-call-for-the-between-the-art-museum-and-the-library-residency-program",
  },
  {
    slug: "elles-cite-2027-paris",
    organizer: "Cité internationale des arts",
    title: "Elles & Cité 2027",
    deadline: "16 December 2026",
    deadlineDate: "2026-12-16",
    location: "Paris, France",
    audience: "Women photographers residing in France outside Île-de-France, 10+ years' experience",
    audiences: ["Individual artists"],
    type: ["Residencies"],
    fields: ["Photography"],
    rewards: ["Funding", "Accommodation", "Travel", "Production"],
    rewardSummary: "3-month Paris residency, €2,000/month + €1,500 production + €800 copyright + travel",
    applicationFee: "FREE",
    tags: ["RESIDENCY", "PHOTOGRAPHY", "PARIS", "WOMEN", "FUNDED"],
    intro: [
      "A three-month photographer-in-residence programme at the Cité internationale des arts (Marais site, Paris), reserved for women photographers from the French scene with substantial professional experience outside the Paris region.",
    ],
    sections: [
      { title: "Who can apply", items: ["Women photographers of all nationalities", "At least 10 years' professional photography experience", "Residing in France (mainland or overseas) outside Île-de-France", "Not represented by a Paris gallery"] },
      { title: "What you get", items: ["Three-month residency in Paris (Marais site), one of two periods: 2 April–28 June 2027 or 3 September–29 November 2027", "€2,000 net per month living allowance", "€1,500 research and production assistance (incl. VAT)", "€800 gross copyright transfer (incl. VAT)", "Return travel reimbursed", "Live-in studio for one adult plus one child under 10", "Five residencies per year", "Results announced January 2027"] },
    ],
    applyUrl: "https://www.citeinternationaledesarts.fr/en/appels-a-candidature/elles-cite/",
  },
  {
    slug: "a4-international-residency-fellowship-2028-chengdu",
    organizer: "A4 Art Museum",
    title: "A4 International Residency Fellowship 2028",
    deadline: "31 December 2026",
    deadlineDate: "2026-12-31",
    location: "Chengdu, China",
    audience: "Multidisciplinary artists, curators, designers and interdisciplinary practitioners",
    audiences: ["Individual artists", "Curators", "Designers / Architects", "Researchers"],
    type: ["Residencies", "Fellowships"],
    fields: ["Visual Arts", "Curating", "Design", "Interdisciplinary"],
    rewards: ["Funding", "Accommodation", "Travel", "Production"],
    rewardSummary: "8+ week residency, studio, housing and travel; up to RMB 10,000 reimbursed for approved project expenses",
    applicationFee: "FREE",
    tags: ["RESIDENCY", "CHINA", "FELLOWSHIP", "FUNDED"],
    intro: [
      "The International Residency Fellowship 2028 at A4 Art Museum in Chengdu offers at least eight weeks with a private studio, accommodation, travel support and reimbursement of approved project expenses during Spring or Autumn 2028. The 31 December 2026 deadline applies to these 2028 placements; the self-funded Light Version is a separate programme.",
    ],
    sections: [
      { title: "Who can apply", items: ["Multidisciplinary artists, curators, designers, and others with interdisciplinary backgrounds", "No general nationality restrictions", "International applicants may submit in English only; Chinese translations are encouraged but not mandatory. Applications in Chinese are also accepted.", "Email the application form, CV, portfolio, project proposal and personal photo to a4residency@a4am.cn"] },
      { title: "What you get", items: ["Residency of not less than 8 weeks", "Private studio and accommodation", "Round-trip economy airfare or 2nd-class train within a set budget", "Up to RMB 10,000 per project reimbursed against valid invoices for research, materials and production expenses approved by A4 in advance", "2028 cycles: Spring (April–June) or Autumn (July–October). The Autumn 2027 application round closed on 30 June 2026."] },
      { title: "Funding conditions", items: ["The RMB 10,000 ceiling is not a guaranteed cash payment, an advance lump sum or a living stipend. Some approved expenses may need to be paid upfront by the artist before reimbursement.", "No daily or monthly living stipend, meal allowance or additional personal artist fee is provided. Meals, everyday living costs, personal local transport, visas and personal travel or health insurance are the artist’s responsibility."] },
    ],
    sourceUrl: "https://www.a4artmuseum.com/en/a4-residencyartcenter/residing/qa/",
    applyUrl: "https://www.a4artmuseum.com/en/a4-residencyartcenter/residing/latest-recruitment/",
  },
  {
    slug: "sony-world-photography-awards-2027-series",
    organizer: "World Photography Organisation",
    title: "Sony World Photography Awards 2027 — Series Competition",
    deadline: "12 January 2027",
    deadlineDate: "2027-01-12",
    location: "International",
    audience: "Photographers aged 18+ (any nationality)",
    audiences: ["Individual artists"],
    type: ["Awards / Prizes", "Competitions"],
    fields: ["Photography"],
    rewards: ["Funding", "Equipment", "Exhibition", "Publication"],
    rewardSummary: "Photographer of the Year: $25,000 USD + London solo presentation; category winners receive equipment and exhibition inclusion",
    applicationFee: "FREE",
    tags: ["AWARD", "PHOTOGRAPHY", "INTERNATIONAL", "FREE"],
    intro: [
      "The Professional / Series competition of the Sony World Photography Awards, open to series of 5–10 images per category. Note: only the overall Photographer of the Year receives the $25,000 prize; category winners and placings receive Sony equipment and exhibition inclusion.",
    ],
    sections: [
      { title: "Who can apply", items: ["Anyone over 18", "Any nationality", "Series of 5–10 images per category", "Work published between 1 January 2026 and 12 January 2027, or unpublished", "Real names only; no pseudonyms"] },
      { title: "What you get", items: ["Overall Photographer of the Year: $25,000 (USD) and a solo presentation at the London exhibition the following year (travel and accommodation not covered)", "Category winners and placings: Sony equipment, trophy, certificate and inclusion in the exhibition and book", "No cash alternatives for prize winners"] },
    ],
    applyUrl: "https://www.worldphoto.org/sony-world-photography-awards/series",
  },
  {
    slug: "upe-foundation-curatorial-fellowship-2027-2028",
    organizer: "Gasworks and Upė Foundation",
    title: "Upė Foundation Curatorial Fellowship 2027–2028",
    deadline: "09 November 2026",
    deadlineDate: "2026-11-09",
    location: "London, United Kingdom",
    audience: "Early-career curators with a connection to the Baltic region (Lithuania, Latvia, Estonia or diaspora)",
    audiences: ["Curators", "Emerging / young artists"],
    type: ["Fellowships", "Residencies"],
    fields: ["Curating", "Research", "Visual Arts"],
    rewards: ["Funding", "Mentorship", "Travel", "Other"],
    rewardSummary: "12–18 month paid fellowship at Gasworks",
    applicationFee: "FREE",
    tags: ["FELLOWSHIP", "CURATING", "LONDON", "FUNDED"],
    intro: [
      "A 12–18 month, full-time paid fellowship at Gasworks offering an early-career curator professional development through exhibitions, residencies, public programmes and commissions, with a particular focus on artists and perspectives connected to the Baltic region.",
    ],
    sections: [
      { title: "Who can apply", items: ["Early-career curators with a connection to the Baltic region (Lithuania, Latvia, Estonia or diaspora)", "Interested in developing curatorial practice within an international contemporary arts organisation"] },
      { title: "What you get", items: ["Full-time paid position within Gasworks' curatorial team", "Structured professional development", "Experience across artistic programmes", "International networking", "Opportunities for research, travel and engagement with Upė Foundation's wider fellowship programme"] },
    ],
    applyUrl: "https://gasworks.org.uk/opportunities/upe-foundation-curatorial-fellow",
  },
  {
    slug: "asian-cultural-council-fellowships-grants-2027",
    organizer: "Asian Cultural Council (ACC)",
    title: "Asian Cultural Council Fellowships and Grants 2027",
    deadline: "10 November 2026",
    deadlineDate: "2026-11-10",
    location: "Asia / New York, International",
    audience: "Artists, scholars, arts professionals, graduate students and arts organisations",
    audiences: ["Individual artists", "Curators", "Researchers", "Organisations", "Students"],
    type: ["Fellowships", "Grants", "Residencies"],
    fields: ["Visual Arts", "Writing", "Research", "Curating", "Interdisciplinary", "Performance"],
    rewards: ["Funding", "Travel", "Accommodation"],
    rewardSummary: "Fellowships from one month to six months + organisation grants",
    applicationFee: "FREE",
    tags: ["FELLOWSHIP", "GRANT", "ASIA", "FUNDED"],
    intro: [
      "ACC offers fellowships and grants supporting immersive cultural exchange between Asia and the United States and within Asia, enabling artists, scholars, arts professionals and organisations to undertake research, cultural immersion and cross-border exchange.",
    ],
    sections: [
      { title: "Who can apply", items: ["Artists, scholars, arts professionals, graduate students and arts organisations meeting ACC's eligibility requirements", "Opportunities: New York Fellowship, Individual Fellowship, Graduate Fellowship, Organization Grant", "Applicants may apply to only one programme per cycle"] },
      { title: "What you get", items: ["Six-month New York fellowships", "One-to-six-month individual fellowships", "Graduate study support", "Organisation grants", "Supported activities must take place between 1 August 2027 and 31 December 2028"] },
    ],
    applyUrl: "https://www.asianculturalcouncil.org/grant-opportunities#how-to-apply",
  },
  {
    slug: "lewisham-arthouse-graduate-studio-2027",
    organizer: "Lewisham Arthouse",
    title: "Graduate Studio Award 2027",
    deadline: "16 November 2026",
    deadlineDate: "2026-11-16",
    location: "London, United Kingdom",
    audience: "Recent art school graduates or non-accredited course graduates 2023–2026",
    audiences: ["Individual artists", "Emerging / young artists"],
    type: ["Awards & Prizes", "Studio Programmes"],
    fields: ["Visual Arts", "Interdisciplinary"],
    rewards: ["Accommodation", "Funding", "Mentorship", "Production"],
    rewardSummary: "Free 9-month studio + £500 stipend + £1,000 mentoring + £1,000 production",
    applicationFee: "FREE",
    tags: ["AWARD", "STUDIO", "LONDON", "FREE"],
    intro: [
      "Lewisham Arthouse offers a free studio for 9 months beginning March 2027 to a recent graduate joining the artists' cooperative.",
    ],
    sections: [
      { title: "Who can apply", items: ["Recent art school graduates (2023–2026)", "Graduates of non-accredited courses also eligible"] },
      { title: "What you get", items: ["Free studio for 9 months at Lewisham Arthouse", "£500 stipend", "£1,000 towards a mentoring programme", "£1,000 production budget for an end-of-residency event"] },
    ],
    applyUrl: "https://www.lewishamarthouse.org.uk/graduate-studio-award-2027",
  },
  {
    slug: "hopper-prize-fall-2026",
    organizer: "The Hopper Prize",
    title: "The Hopper Prize Fall 2026",
    deadline: "17 November 2026",
    deadlineDate: "2026-11-17",
    location: "Online, International",
    audience: "Visual artists aged 18 and over, worldwide, working in any visual medium",
    audiences: ["Individual artists", "Emerging / young artists", "Mid-career / established artists"],
    type: ["Awards & Prizes"],
    fields: ["Visual Arts", "Digital", "Video", "Interdisciplinary"],
    rewards: ["Cash Prize", "Publication", "Marketing"],
    rewardSummary: "$13,000 in artist grants + Journal and Instagram exposure",
    applicationFee: "Entry fee applies",
    tags: ["AWARD", "GRANT", "ONLINE", "VISUAL ARTS"],
    intro: [
      "The Hopper Prize invites visual artists worldwide to apply for $13,000 in artist grants. Six artists receive funding, and 30 additional artists are shortlisted with opportunities for further exposure through the Hopper Prize Journal and Instagram.",
    ],
    sections: [
      { title: "Who can apply", items: ["Visual artists aged 18 and over, worldwide", "Any visual medium", "No restrictions on genre, style or subject matter"] },
      { title: "What you get", items: ["Six grants totalling $13,000: two artists at $4,500 each, four at $1,000 each", "Thirty artists shortlisted", "Additional exposure through the Hopper Prize Journal and Instagram"] },
    ],
    applyUrl: "https://hopperprize.org",
  },
  {
    slug: "pastel-society-open-call-2027",
    organizer: "Mall Galleries",
    title: "The Pastel Society Open Call 2027",
    deadline: "20 November 2026",
    deadlineDate: "2026-11-20",
    location: "London, United Kingdom",
    audience: "Artists aged 18+ worldwide, working in pastel or dry media",
    audiences: ["Individual artists"],
    type: ["Awards & Prizes", "Open Calls", "Exhibitions"],
    fields: ["Visual Arts", "Painting / Drawing"],
    rewards: ["Cash Prize", "Exhibition"],
    rewardSummary: "£5,000+ in prizes + Mall Galleries exhibition",
    applicationFee: "Entry fee applies",
    tags: ["OPEN CALL", "EXHIBITION", "LONDON", "PRIZE"],
    intro: [
      "The Pastel Society invites artists worldwide to submit original pastel and dry-medium artworks for its 2027 Annual Exhibition at Mall Galleries, London. The theme is 'Drawn to Colour'.",
    ],
    sections: [
      { title: "Who can apply", items: ["Artists aged 18+ worldwide", "Each artist may submit up to six original artworks", "Works no larger than 2.4m along the longest dimension"] },
      { title: "What you get", items: ["Exhibition at Mall Galleries, London", "Opportunities for sales and commissions", "Over £5,000 in prizes and awards available", "Including The Caran d'Ache Prize of £1,000"] },
    ],
    applyUrl: "https://www.mallgalleries.org.uk/open-calls/pastel-society",
  },
  {
    slug: "talents-contemporains-water-2026",
    availability: "closed",
    organizer: "Fondation François Schneider",
    title: "Talents Contemporains — Water Competition, 16th Edition",
    deadline: "22 November 2026",
    deadlineDate: "2026-11-22",
    location: "Wattwiller, France",
    audience: "Visual artists worldwide — emerging, established, or art-school graduates",
    audiences: ["Individual artists", "Emerging / young artists", "Mid-career / established artists"],
    type: ["Awards & Prizes", "Exhibitions"],
    fields: ["Visual Arts", "Painting / Drawing", "Sculpture", "Photography", "Video"],
    rewards: ["Cash Prize", "Exhibition", "Production", "Publication"],
    rewardSummary: "€15,000 per winner + up to €50,000 production for installations",
    applicationFee: "FREE",
    tags: ["AWARD", "WATER", "FRANCE", "FUNDED"],
    intro: [
      "Organised by the François Schneider Foundation, the Contemporary Talents competition supports international artistic creation focused on the theme of water. Each year, four to seven winners receive €15,000. Sculpture and installation projects can also secure a production budget of up to €50,000. Winning artworks join the Foundation's collection and feature in a dedicated group exhibition at the Wattwiller Art Center.",
    ],
    sections: [
      { title: "Who can apply", items: ["Visual artists worldwide of any nationality", "Emerging or established professionals, or art-school graduates", "Disciplines: painting, drawing, sculpture, installation, photography, video, textile, visual arts (performing arts and music excluded)", "Existing works accepted for all visual disciplines; projects to be produced only for sculpture/installation requiring production funds", "Proposed work must fundamentally relate to the theme of water"] },
      { title: "What you get", items: ["€15,000 award per winner", "Up to €50,000 in production funding for sculpture/installation projects", "Permanent collection entry", "Group exhibition at Wattwiller Art Center", "Bilingual booklet and video portrait"] },
    ],
    applyUrl: "https://www.fondationfrancoisschneider.org/en/contemporary-talents-competition/contemporary-talents-competition-water-wattwiller/",
  },
  {
    slug: "eulsukdo-busan-land-ecological-art-2026",
    organizer: "Busan Metropolitan City, Urban Parks Division",
    title: "Open Call for Land-Ecological Art on Eulsukdo, Busan",
    deadline: "22 November 2026",
    deadlineDate: "2026-11-22",
    location: "Busan, South Korea",
    audience: "Individuals or teams professionally active in art, landscape architecture, architecture or design",
    audiences: ["Individual artists", "Collectives / groups"],
    type: ["Commissions", "Awards & Prizes"],
    fields: ["Visual Arts", "Interdisciplinary", "Research"],
    rewards: ["Funding", "Production", "Other"],
    rewardSummary: "KRW 380M production + KRW 20M artist fee",
    applicationFee: "FREE",
    tags: ["COMMISSION", "ECOLOGY", "SOUTH KOREA", "FUNDED"],
    intro: [
      "Busan Metropolitan City invites individuals or teams worldwide to propose a site-responsive land-ecological artwork for Eulsukdo, an estuarine island and major migratory bird habitat at the mouth of the Nakdong River, South Korea's longest river.",
      "The competition seeks an original proposal responding to Eulsukdo's ecology, landscape, history and changing environment while minimising ecological disturbance and demonstrating environmental responsibility throughout the artwork's life cycle.",
    ],
    sections: [
      { title: "Who can apply", items: ["Individuals or teams professionally active in art, landscape architecture, architecture, design or related fields worldwide", "Interdisciplinary teams welcome"] },
      { title: "What you get", items: ["KRW 380 million in artwork production and support", "KRW 20 million artist fee", "Technical and safety reviews", "Insurance support"] },
    ],
    applyUrl: "https://eulsukdo-ecoart.com/en/",
  },
  {
    slug: "beam-camp-project-2027",
    organizer: "Beam Center",
    title: "2027 Beam Camp Project Open Call",
    deadline: "30 November 2026",
    deadlineDate: "2026-11-30",
    location: "Strafford, New Hampshire, USA",
    audience: "Artists and architects proposing ambitious public artworks for collaborative build",
    audiences: ["Individual artists", "Collectives / groups"],
    type: ["Open Calls", "Commissions"],
    fields: ["Visual Arts", "Design", "Interdisciplinary"],
    rewards: ["Cash Prize", "Production"],
    rewardSummary: "$5,000 award + $15,000 fabrication budget",
    applicationFee: "FREE",
    tags: ["COMMISSION", "SCULPTURE", "USA", "FUNDED"],
    intro: [
      "Beam Center seeks design proposals for an ambitious public artwork brought to life through collaborations between youth, Beam Camp staff and the selected proposer. Beam Camp is a specialised summer camp for building and collaboration in Strafford, NH. The Beam Project Team works with the winning designers to translate their vision into a real construction crafted by 100 campers and 20+ staff.",
    ],
    sections: [
      { title: "Who can apply", items: ["Artists", "Architects"] },
      { title: "What you get", items: ["$5,000 award", "$15,000 fabrication budget"] },
    ],
    applyUrl: "https://www.beamcenter.org/events/2027-beam-camp-project-call-3bpb9",
  },
  {
    slug: "rencontres-arles-curatorial-research-2027",
    organizer: "Les Rencontres d'Arles",
    title: "Les Rencontres d'Arles Curatorial Research Grant 2027",
    deadline: "30 November 2026",
    deadlineDate: "2026-11-30",
    location: "Arles, France",
    audience: "Exhibition curators proposing an original project related to photography or the image",
    audiences: ["Curators"],
    type: ["Grants", "Fellowships"],
    fields: ["Curating", "Photography", "Research", "Visual Arts"],
    rewards: ["Funding", "Production", "Exhibition"],
    rewardSummary: "Up to €20,000 (€5k research fee + €15k exhibition production)",
    applicationFee: "FREE",
    tags: ["GRANT", "CURATING", "PHOTOGRAPHY", "FUNDED"],
    intro: [
      "A curatorial research grant supporting an original exhibition project related to photography and the image. The selected project begins with a six-month research phase and may progress to production and presentation with Les Rencontres d'Arles.",
    ],
    sections: [
      { title: "Who can apply", items: ["Exhibition curators proposing an original project related to photography or the image", "Co-curators or curatorial collectives also eligible", "Proposals in French or English — ideally both"] },
      { title: "What you get", items: ["Up to €20,000 total", "€5,000 curator's fee", "€15,000 exhibition production budget (subject to approval after research phase)", "Exhibition design, communications, installation and supervision costs covered"] },
    ],
    applyUrl: "https://www.rencontres-arles.com/fr/bourse-de-recherche-curatoriale-2027",
  },
  {
    slug: "material-works-art-award-2026",
    organizer: "Material Works Art",
    title: "MATERIAL WORKS ART AWARD 2026",
    deadline: "06 December 2026",
    deadlineDate: "2026-12-06",
    location: "Online, International",
    audience: "Visual artists worldwide with contemporary art practices",
    audiences: ["Individual artists", "Emerging / young artists", "Mid-career / established artists"],
    type: ["Awards & Prizes"],
    fields: ["Visual Arts", "Painting / Drawing", "Photography", "Sculpture"],
    rewards: ["Cash Prize", "Exhibition", "Marketing"],
    rewardSummary: "$2,500 one-time award (in exchange for an original artwork)",
    applicationFee: "FREE",
    tags: ["AWARD", "COLLECTION", "ONLINE", "VISUAL ARTS"],
    intro: [
      "The Material Works Art Award supports artists through a one-time $2,500 award in exchange for an original artwork joining Material Works' growing contemporary art collection. The award recognises artistic excellence and aims to promote career advancement through increased visibility.",
    ],
    sections: [
      { title: "Who can apply", items: ["Visual artists worldwide with contemporary practices", "Painting, photography, installation, sculpture, drawing, printmaking, mixed-media, experimental and conceptual art"] },
      { title: "What you get", items: ["$2,500 USD award based on portfolio merit", "Award exchanged for an original artwork of similar monetary value", "Artwork joins MW collection and is considered for future exhibition opportunities", "MW covers shipping costs", "Artist interview, archived online profile and social media feature"] },
    ],
    applyUrl: "https://materialworksart.com/main",
  },
  {
    slug: "qiankun-2027",
    organizer: "Association Esthétique de l'Est",
    title: "QIANKUN 2027",
    deadline: "31 December 2026",
    deadlineDate: "2026-12-31",
    location: "Paris, France",
    audience: "Artists aged 18+ of any nationality, country of residence or professional status",
    audiences: ["Individual artists", "Collectives / groups", "Emerging / young artists", "Mid-career / established artists"],
    type: ["Open Calls", "Exhibitions"],
    fields: ["Visual Arts", "Interdisciplinary", "Photography", "Video", "Performance"],
    rewards: ["Exhibition", "Marketing", "Publication"],
    rewardSummary: "Public exhibition in central Paris + opening + media promotion",
    applicationFee: "FREE",
    tags: ["OPEN CALL", "EXHIBITION", "PARIS", "FREE"],
    intro: [
      "QIANKUN 2027 is an international open call for artists in contemporary art. The exhibition explores gender, identity, the body, culture and the diversity of living beings through the philosophical perspective of Yin and Yang from the Yi Jing.",
    ],
    sections: [
      { title: "Who can apply", items: ["Artists aged 18+ from any nationality and country of residence", "No restrictions on artistic education, professional status or level of experience", "Professional artists, emerging artists, independent creators, art students, researchers, designers, photographers, video artists, performers, dancers and sound artists", "Individual artists and collectives eligible"] },
      { title: "What you get", items: ["Exhibition in a public cultural venue in central Paris", "Invitation to the opening reception", "Participation in artist meetings, guided tours and cultural discussions", "Participation certificate and exhibition documentation (photographs)", "Possible sale of selected works during the exhibition", "Editorial and media promotion in France and internationally"] },
      { title: "Application and participation costs", items: ["The initial application and selection phase is free of charge.", "After selection, shipping, insurance, customs, framing, technical equipment or installation costs may apply depending on the work. The organiser agrees the applicable arrangements with each artist and provides details before any payment.", "Service costs already incurred are generally non-refundable if an artist withdraws or cannot deliver the work as required."] },
    ],
    applyUrl: "https://www.asso-ede.com/pages/qiankun-2027-open-call.html",
  },
  {
    slug: "working-class-creative-grant",
    organizer: "Karim Boumjimar",
    title: "Working-Class Creative Grant",
    deadline: "Rolling applications — no fixed deadline",
    deadlineDate: "",
    availability: "rolling",
    location: "Online, International",
    audience: "Anyone of any nationality, any level of expertise, working in any medium",
    audiences: ["Individual artists", "Collectives / groups", "Emerging / young artists", "Mid-career / established artists"],
    type: ["Grants"],
    fields: ["Visual Arts", "Interdisciplinary", "Writing", "Design"],
    rewards: ["Funding"],
    rewardSummary: "€500 grant (rolling, awarded throughout the year)",
    applicationFee: "FREE",
    tags: ["GRANT", "ACCESS", "ONLINE", "FUNDED"],
    intro: [
      "A €500 grant awarded throughout the year to a different working-class creative anywhere in the world, funded directly from Karim Boumjimar's income as an artist. Created to share a portion of his earnings with other working-class creatives who receive little or no institutional support.",
    ],
    sections: [
      { title: "Who can apply", items: ["Anyone, of any nationality", "Any level of expertise", "Working in any medium"] },
      { title: "What you get", items: ["€500 grant with no strings attached and no expectation of return", "Funds can be used freely: materials, equipment, rent, research, travel, studio costs or living expenses", "Rolling applications; new recipients selected throughout the year"] },
      { title: "When and how to apply", items: ["Applications are accepted throughout the year with no fixed closing date. They are reviewed periodically, with new recipients selected during the year.", "Email karim@karimboumjimar.com with the subject Grant: [Your Name], a brief personal introduction, a work sample or description of your interests and situation, and contact information."] },
    ],
    applyUrl: "https://karimboumjimar.com/grant",
  },
  {
    slug: "rsba-open-call-2027",
    organizer: "Mall Galleries",
    title: "The Royal Society of British Artists Open Call 2027",
    deadline: "08 January 2027",
    deadlineDate: "2027-01-08",
    location: "London, United Kingdom",
    audience: "Artists aged 18+ worldwide",
    audiences: ["Individual artists"],
    type: ["Awards & Prizes", "Open Calls", "Exhibitions"],
    fields: ["Visual Arts", "Painting / Drawing", "Sculpture"],
    rewards: ["Cash Prize", "Exhibition"],
    rewardSummary: "£15,000 in prizes + Mall Galleries exhibition",
    applicationFee: "Entry fee applies",
    tags: ["OPEN CALL", "PRIZE", "LONDON", "EXHIBITION"],
    intro: [
      "The Royal Society of British Artists invites artists worldwide to submit original artwork for its 2027 Annual Exhibition at Mall Galleries, London, with opportunities for sales, commissions and £15,000 worth of prizes and awards.",
    ],
    sections: [
      { title: "Who can apply", items: ["Artists aged 18+ worldwide", "Each artist may submit up to six original works in painting, sculpture, drawing or original prints (excluding photography)", "Works must not exceed 2.4m along the longest dimension"] },
      { title: "What you get", items: ["Exhibition at Mall Galleries, London", "Opportunities for sales and commissions", "£15,000 worth of prizes and awards", "Including the £10,000 Huaicun Zhang Award for Excellence"] },
    ],
    applyUrl: "https://www.mallgalleries.org.uk/open-calls/royal-society-british-artists",
  },
  {
    slug: "design-festa-gallery-harajuku-2027",
    organizer: "Huge Gallery",
    title: "Open Call: Design Festa Gallery Harajuku West, Tokyo",
    deadline: "20 January 2027",
    deadlineDate: "2027-01-20",
    location: "Tokyo, Japan",
    audience: "Emerging and established artists worldwide across all disciplines",
    audiences: ["Individual artists", "Emerging / young artists", "Mid-career / established artists"],
    type: ["Open Calls", "Exhibitions"],
    fields: ["Visual Arts", "Design", "Photography", "Interdisciplinary"],
    rewards: ["Exhibition", "Marketing"],
    rewardSummary: "3-day exhibition in Harajuku, Tokyo (5–7 March 2027)",
    applicationFee: "From £50",
    tags: ["OPEN CALL", "EXHIBITION", "TOKYO", "DESIGN"],
    intro: [
      "HUGE Gallery invites artists from all disciplines to showcase their work at a three-day contemporary art exhibition in Harajuku, Tokyo. Artists can reach an international audience, connect with creatives and present their artistic vision.",
    ],
    sections: [
      { title: "Who can apply", items: ["Emerging and established artists in painting, photography, sculpture, illustration, digital art, mixed media, installation, fashion, design and other disciplines"] },
      { title: "What you get", items: ["Opportunity to exhibit at Design Festa Gallery Harajuku WEST, 5–7 March 2027", "Showcase to an international audience", "Connect with fellow creatives"] },
    ],
    applyUrl: "https://www.huge.gallery/open-calls",
  },
  {
    slug: "ri-water-colours-open-call-2027",
    organizer: "Mall Galleries",
    title: "Royal Institute of Painters in Water Colours Open Call 2027",
    deadline: "22 January 2027",
    deadlineDate: "2027-01-22",
    location: "London, United Kingdom",
    audience: "Artists aged 18+ worldwide working in water-based media",
    audiences: ["Individual artists"],
    type: ["Awards & Prizes", "Open Calls", "Exhibitions"],
    fields: ["Visual Arts", "Painting / Drawing"],
    rewards: ["Cash Prize", "Exhibition"],
    rewardSummary: "£10,000+ in prizes + Mall Galleries exhibition",
    applicationFee: "Entry fee applies",
    tags: ["OPEN CALL", "PRIZE", "LONDON", "EXHIBITION"],
    intro: [
      "The Royal Institute of Painters in Water Colours invites artists worldwide to submit original water-based artworks for its 2027 Annual Exhibition at Mall Galleries, London, with opportunities for sales, commissions and over £10,000 in prizes and awards.",
    ],
    sections: [
      { title: "Who can apply", items: ["Artists aged 18+ worldwide", "Each artist may submit up to six original works", "No larger than 2.4m along the longest dimension"] },
      { title: "What you get", items: ["Exhibition at Mall Galleries, London", "Opportunities for sales and commissions", "Over £10,000 in prizes and awards available", "Including the Winsor & Newton Prize"] },
    ],
    applyUrl: "https://www.mallgalleries.org.uk/open-calls/royal-institute-painters-water-colours",
  },
  // --- Curated batch 2026-11-01: six residencies/prizes from the user's shortlist ---
  {
    slug: "mensch-maschine-visit-energy-ghosts-2027",
    organizer: "E-WERK Luckenwalde × VISIT / E.ON Foundation",
    title: "Mensch Maschine VISIT 2027 — Energy Ghosts",
    deadline: "1 December 2026, 23:59",
    deadlineDate: "2026-12-01",
    location: "Luckenwalde / Berlin, Germany",
    audience: "Artists worldwide working at the intersection of technology, ecology and energy; must live and work on site for at least 75% of the residency",
    audiences: ["Individual artists", "Interdisciplinary practitioners"],
    type: ["Residencies", "Grants & Stipends", "Open Calls"],
    fields: ["Interdisciplinary", "Visual Arts", "Performance", "Film", "Sound Art", "Installation"],
    rewards: ["Funding", "Accommodation", "Production", "Travel"],
    rewardSummary: "€20,000 grant + 3-month residency",
    applicationFee: "FREE",
    tags: ["RESIDENCY", "ART & SCIENCE", "ENERGY", "ECOLOGY", "FUNDED"],
    intro: [
      "An annual fellowship produced by E-WERK Luckenwalde in partnership with Junge Akademie / Akademie der Künste, Ujazdowski Castle (Warsaw) and VISIT, the E.ON Foundation's artist-in-residence programme. The 2027 edition — Energy Ghosts — invites projects that examine energy as material, political, ecological and spiritual force, drawing on myth, cosmology or speculative fiction to question dominant narratives of technological progress and envision more-than-human, pluriversal relationships with digital technologies.",
    ],
    sections: [
      { title: "Who can apply", items: ["Artists from any country, any career stage", "Work at the intersection of technology, ecology and energy", "Able to live and work on site for ≥75% of the residency period"] },
      { title: "What you get", items: ["€20,000 grant for artist fees and the production costs of a new work", "Three months of studio space and accommodation in Berlin or Luckenwalde", "Work-in-progress presentation at a symposium at Akademie der Künste on 5–6 November 2027", "Partnership programming with Ujazdowski Castle in Warsaw (August 2027 retreat)"] },
    ],
    applyUrl: "https://visit-energy.com/en/apply",
  },
  {
    slug: "mamidakis-art-prize-2027",
    organizer: "G. & A. Mamidakis Foundation",
    title: "G. & A. Mamidakis Art Prize 2027",
    deadline: "30 December 2026, 23:59 (Greek time)",
    deadlineDate: "2026-12-30",
    location: "Agios Nikolaos, Crete, Greece",
    audience: "Greek and international visual artists working in sculpture, installation, land art or ecological/environmental practice",
    audiences: ["Individual artists", "Collectives / groups"],
    type: ["Awards & Prizes", "Commissions", "Open Calls"],
    fields: ["Sculpture", "Installation", "Public Art", "Interdisciplinary"],
    rewards: ["Cash Prize", "Production", "Exhibition"],
    rewardSummary: "€15,000 + full production + permanent installation",
    applicationFee: "FREE",
    tags: ["PRIZE", "SCULPTURE", "LAND ART", "GREECE", "FUNDED"],
    intro: [
      "The G. & A. Mamidakis Foundation (established 2019) invites proposals for its 2027 Art Prize — a site-specific commission for a large-scale permanent outdoor work that joins the Foundation's collection on Crete. Proposals are judged on originality, site-specificity and feasibility.",
    ],
    sections: [
      { title: "Who can apply", items: ["Greek and international visual artists", "Working in sculpture, installation, sound installation, mixed media, land, environmental or ecological art", "Open to practices combining art and nature in open-air settings"] },
      { title: "What you get", items: ["€15,000 cash award", "Full production and installation costs covered by the Foundation", "Creation period: February — May 2027", "Public unveiling: June 2027, then permanent display in the Foundation collection"] },
    ],
    applyUrl: "https://gnamamidakisfoundation.org/en/vraveio-technis/",
  },
  {
    slug: "traces-art-science-sion-2027",
    organizer: "FDDM × EPFL-Valais × Energypolis",
    title: "TRACES Art & Science Residency 2027",
    deadline: "22 November 2026, 23:59 CET — closed",
    deadlineDate: "2026-11-22",
    deadlineAt: "2026-11-22T23:59:00+01:00",
    deadlineTimeZone: "Europe/Zurich",
    availability: "closed",
    location: "Sion, Switzerland",
    audience: "Professional visual artists aged 25+ with at least two years of established practice; main working language English",
    audiences: ["Individual artists", "Mid-career / established artists"],
    type: ["Residencies", "Open Calls"],
    fields: ["Interdisciplinary", "Research", "Installation", "Sculpture", "Digital", "Performance", "Photography"],
    rewards: ["Funding", "Accommodation", "Travel"],
    rewardSummary: "CHF 6,000 grant + housing + travel",
    applicationFee: "FREE",
    tags: ["RESIDENCY", "ART & SCIENCE", "RESEARCH", "SWITZERLAND", "FUNDED"],
    intro: [
      "A pilot art & science residency on the Energypolis campus in Sion, Valais. The three-month programme pairs an international visual artist with EPFL-Valais's Laboratory for Energy Materials (Prof. Sascha Feldmann), which studies light–matter interactions in flexible soft semiconductors used in solar cells, screens and quantum technologies. Residency dates: 11 January – 18 April 2027.",
      "Applications closed on 22 November 2026 at 23:59 Swiss time (CET), as specified in the official open-call document. Late applications are not accepted.",
    ],
    sections: [
      { title: "Who can apply", items: ["Confirmed professional international visual artist, aged 25+", "At least two years of established practice", "Comfortable working mainly in English", "All visual disciplines welcome, including installation, sculpture, digital media, visual performance and photography"] },
      { title: "What you get", items: ["CHF 2,000 monthly grant (CHF 6,000 total over three months)", "Housing and travel expenses covered", "Privileged access to the Energy Materials laboratory and scientific support", "Public presentation of the completed work"] },
    ],
    applyUrl: "https://www.traces-opencall.ch/en/postuler",
  },
  {
    slug: "villa-perochon-rencontres-2027",
    availability: "closed",
    organizer: "La Villa Pérochon (Pour l'Instant)",
    title: "Encounters of Young International Photography 2027",
    deadline: "15 November 2026, 23:59",
    deadlineDate: "2026-11-15",
    location: "Niort, France",
    audience: "Emerging international photographers at any age or background; individual applications only",
    audiences: ["Individual artists", "Emerging / young artists"],
    type: ["Residencies", "Exhibitions", "Open Calls"],
    fields: ["Photography"],
    rewards: ["Accommodation", "Funding", "Travel", "Production", "Exhibition"],
    rewardSummary: "€800 fees + residency + museum exhibition",
    applicationFee: "FREE",
    tags: ["PHOTOGRAPHY", "RESIDENCY", "EMERGING ARTISTS", "FRANCE"],
    intro: [
      "An annual residency and group exhibition at La Villa Pérochon in Niort, France. Six emerging international photographers spend roughly two weeks working on site with mentorship from Simon Brodbeck and Lucie de Barbuat, who also chair the selection jury. The residency closes with a group exhibition at Niort's Bernard d'Agesci Museum (10 April – 31 May 2027).",
    ],
    sections: [
      { title: "Who can apply", items: ["Emerging photographers, any age or background", "Any photographic style welcome", "Individual applicants only"] },
      { title: "What you get", items: ["€400 residency grant + €400 exhibition fees", "Round-trip travel, lodging, breakfast and dinner covered", "Black-and-white film darkroom + digital workshop access", "Printing support from two Picto lab printers (skills-based sponsorship)", "Residency: 26 March — 12 April 2027; exhibition: 10 April — 31 May 2027"] },
    ],
    applyUrl: "https://www.cacp-villaperochon.com/en/agenda/call-for-applications-encounters-of-young-international-photography/",
  },
  {
    slug: "l-air-himeji-residency-2027",
    organizer: "L-AIR General Incorporated Association",
    title: "L-AIR Himeji Artist-in-Residence 2027",
    deadline: "30 November 2026, 23:59 JST (Season 2)",
    deadlineDate: "2026-11-30",
    location: "Himeji, Japan",
    audience: "Artists, designers and creators of any discipline, individuals or duos; any nationality or background; no prior leather experience required",
    audiences: ["Individual artists", "Collectives / groups", "Interdisciplinary practitioners"],
    type: ["Residencies", "Open Calls"],
    fields: ["Interdisciplinary", "Applied Arts", "Sculpture", "Design"],
    rewards: ["Funding", "Accommodation", "Production", "Travel"],
    rewardSummary: "Up to JPY 150,000/month + accommodation + travel",
    applicationFee: "FREE",
    tags: ["RESIDENCY", "LEATHER", "CRAFT", "JAPAN"],
    intro: [
      "A two- to three-month residency in Takagi, Hanada-cho — a Himeji town known for its leather industry. Up to two artists per season across four seasons in 2027. Selected artists explore new forms of expression using leather, engaging with local craftspeople and residents; works made with the provided leather are donated to L-AIR's archive exhibitions.",
    ],
    sections: [
      { title: "Who can apply", items: ["No restrictions on age, nationality or cultural background", "No prior leather experience required", "Must communicate in Japanese or English", "Must engage with local craftspeople and share the creative process publicly"] },
      { title: "What you get", items: ["Production grant up to JPY 150,000/month (international) or JPY 250,000/month (Japanese artists)", "Free accommodation at the residency building", "Free open studio access + leather and production materials", "Reimbursement for one round-trip journey (receipt-based, after arrival)", "Staff support as bridge to the local community"] },
      { title: "Season deadlines (rolling)", items: ["Season 1 (Jan 4 – Mar 28 2027): closed 30 September 2026", "Season 2 (Apr 1 – Jun 27 2027): 30 November 2026", "Season 3 (Jul 1 – Sep 26 2027): 1 March 2027", "Season 4 (Oct 1 – Dec 19 2027): 31 May 2027"] },
    ],
    applyUrl: "https://l-air.or.jp/artist_apply/",
  },
  {
    slug: "bernheim-arboretum-residency-2027",
    organizer: "Bernheim Forest and Arboretum",
    title: "Bernheim 2027 Artist in Residence",
    deadline: "30 November 2026, 23:59 EST",
    deadlineDate: "2026-11-30",
    location: "Clermont, Kentucky, United States",
    audience: "Regional, national and international visual and mixed-media artists; one slot reserved for a Kentucky / Southern Indiana regional artist; one slot reserved for an artist whose work addresses environmental issues and climate change",
    audiences: ["Individual artists", "Collectives / groups", "Interdisciplinary practitioners"],
    type: ["Residencies", "Open Calls"],
    fields: ["Visual Arts", "Interdisciplinary", "Sound Art", "Performance", "Social Practice"],
    rewards: ["Funding", "Accommodation", "Production"],
    rewardSummary: "$2,500 stipend + housing + studio",
    applicationFee: "See website",
    tags: ["RESIDENCY", "ECOLOGY", "KENTUCKY", "ARBORETUM"],
    intro: [
      "The Bernheim Artist in Residence programme — established 1980, the centrepiece of Bernheim's Arts in Nature initiative — supports artists exploring the relationship between people and the natural environment. Four residency slots awarded annually, each 6–8 weeks on site at the Bernheim Arboretum in Clermont, Kentucky.",
    ],
    sections: [
      { title: "Who can apply", items: ["Regional, national and international visual / mixed-media artists", "Any medium welcome, including sound and performance art", "Focus on multi-disciplinary work about our relationship with the natural environment", "One slot for a Kentucky / Clark or Floyd County (Southern Indiana) artist", "One slot for an artist addressing environmental issues and climate change"] },
      { title: "What you get", items: ["Four residency slots awarded annually", "$2,500 stipend per residency", "Comfortable rustic housing on site", "Studio space + financial and staff support for developing new work"] },
      { title: "Obligations", items: ["Create a site-inspired artwork, temporary installation or project donated to the Bernheim Foundation", "Engage the public through demonstrations, workshops, lectures or Bernheim events"] },
    ],
    applyUrl: "https://bernheim.slideroom.com/#/login/program/91457/KgcqN2GQZJ",
  },
  // --- Organiser calls checked 2026-11-01: 23 new residencies, prizes, jobs and open calls not already in the list ---
  {
    slug: "cica-11th-new-media-art-2026", organizer: "CICA Museum", title: "11th CICA New Media Art Conference & Exhibitions 2026",
    deadline: "4 November 2026", deadlineDate: "2026-11-04", location: "Gimpo, South Korea",
    audience: "Writers, scholars, researchers and artists worldwide; accepted on-site presenters must attend in person",
    audiences: ["Individual artists", "Writers", "Researchers"], type: ["Open Calls", "Awards & Prizes", "Exhibitions"],
    fields: ["New Media", "Digital", "Research"], rewards: ["Publication", "Exhibition"],
    rewardSummary: "Conference + exhibition + feature in New Media Art 2028 book", applicationFee: "$430 on acceptance",
    tags: ["CONFERENCE", "NEW MEDIA", "PUBLICATION", "KOREA"],
    intro: ["The 11th CICA New Media Art Conference & Exhibitions in Gimpo, South Korea. On-site presenters and exhibitors are featured in New Media Art 2028, scheduled for December 2027 and distributed internationally."],
    sections: [
      { title: "Who can apply", items: ["Writers, scholars, researchers and artists worldwide", "Accepted on-site presenters must attend in person"] },
      { title: "What you get", items: ["Conference presentation + exhibition opportunity", "Feature in New Media Art 2028 book (Dec 2027)", "International distribution through CICA Press and Korean bookstores"] },
    ],
    applyUrl: "https://cicamuseum.com/nmaconference/",
  },
  {
    slug: "est-nord-est-residency-2027-2028", organizer: "Est-Nord-Est", title: "Est-Nord-Est Artist Residency 2027–2028",
    deadline: "8 November 2026", deadlineDate: "2026-11-08", location: "Saint-Jean-Port-Joli, Québec, Canada",
    audience: "Professional visual artists at emerging or established stages, from Québec, Canada or internationally; collectives eligible; Summer 2027 prioritises artists of African descent",
    audiences: ["Individual artists", "Collectives / groups", "Mid-career / established artists"], type: ["Residencies", "Open Calls"],
    fields: ["Visual Arts", "Interdisciplinary"], rewards: ["Funding", "Accommodation", "Production"],
    rewardSummary: "CAD $2,080 honorarium + studio-workshop + technical support", applicationFee: "FREE",
    tags: ["RESIDENCY", "QUEBEC", "CANADA", "FUNDED"],
    intro: ["Est-Nord-Est offers artist residencies at its workshop in Saint-Jean-Port-Joli, Québec. The 2027–2028 programme provides residents with workshop access, specialised equipment and support to develop new work."],
    sections: [
      { title: "Who can apply", items: ["Professional visual artists at emerging or established stages", "From Québec, Canada or internationally", "Collectives eligible", "Summer 2027: priority for artists of African descent"] },
      { title: "What you get", items: ["CAD $2,080 honorarium (+ $300 for a selected community workshop proposal)", "Studio-workshop accommodation", "Specialised equipment and documentation access", "Technical and logistical support", "Opportunities to share research publicly"] },
    ],
    applyUrl: "https://estnordest.org/en/artist-residency/artist-residency-regular/",
  },
  {
    deadlineTimeZone: "Asia/Riyadh",
    deadlineAt: "2026-12-06T23:59:00+03:00",
    slug: "tuwaiq-sculpture-2027", organizer: "Riyadh Art", title: "Tuwaiq Sculpture 2027 — Open Call for Artists",
    deadline: "6 December 2026, 23:59 GMT+3", deadlineDate: "2026-12-06", location: "Riyadh, Saudi Arabia",
    audience: "Sculptors with ≥3 years of professional practice, 3+ completed sculptural commissions and public exhibition experience; from Saudi Arabia and abroad",
    audiences: ["Individual artists", "Mid-career / established artists"], type: ["Open Calls", "Commissions"],
    fields: ["Sculpture", "Public Art"], rewards: ["Funding", "Travel", "Accommodation", "Production"],
    rewardSummary: "Honorarium + full travel and accommodation", applicationFee: "FREE",
    tags: ["SCULPTURE", "PUBLIC ART", "SAUDI ARABIA", "COMMISSION"],
    intro: ["Riyadh Art presents Tuwaiq Sculpture 2027 — a public-art symposium bringing together sculptors from Saudi Arabia and abroad to produce new work on site in Riyadh."],
    sections: [
      { title: "Who can apply", items: ["Sculptors from Saudi Arabia and abroad", "At least 3 years of professional practice", "3+ completed sculptural commissions", "Public exhibition experience"] },
      { title: "What you get", items: ["Honorarium", "Full travel and accommodation support", "On-site production in Riyadh"] },
    ],
    applyUrl: "https://riyadhart.rcrc.gov.sa/en/opencall/tuwaiq-sculpture-2027-open-call/",
  },
  {
    slug: "camden-art-centre-director-2026", organizer: "Camden Art Centre", title: "Director, Camden Art Centre",
    deadline: "8 November 2026", deadlineDate: "2026-11-08", location: "London, United Kingdom",
    audience: "Senior leaders with contemporary visual art programming, artist engagement, fundraising, financial and capital project experience; applications from under-represented backgrounds especially welcome",
    audiences: ["Organizations & non-profits", "Curators"], type: ["Jobs"],
    fields: ["Visual Arts", "Curating"], rewards: ["Other"],
    rewardSummary: "Senior leadership role (salary not stated)", applicationFee: "FREE",
    tags: ["JOB", "LEADERSHIP", "LONDON"],
    intro: ["Camden Art Centre is recruiting a Director — a senior leadership position overseeing a team of around 25 and the Centre's contemporary visual art programme."],
    sections: [
      { title: "Who can apply", items: ["Experience in contemporary visual art programming", "Artist engagement, fundraising and income generation", "Financial and capital project experience", "Applications from under-represented backgrounds especially welcome"] },
      { title: "What you get", items: ["Director role at a leading London art centre", "Leadership of a team of ~25", "Salary not publicly stated — contact Camden Art Centre"] },
    ],
    applyUrl: "https://camdenartcentre.org/about-us/careers",
  },
  {
    slug: "black-white-gallery-red-dot-miami-2026", organizer: "The Black & White Gallery", title: "The Black & White Gallery at Red Dot Miami 2026",
    deadline: "10 November 2026", deadlineDate: "2026-11-10", location: "Miami, United States",
    audience: "Contemporary visual artists, photographers and sculptors at any career stage, worldwide",
    audiences: ["Individual artists"], type: ["Open Calls", "Exhibitions"],
    fields: ["Visual Arts", "Photography", "Sculpture"], rewards: ["Exhibition", "Commercial"],
    rewardSummary: "Red Dot Miami booth + Artsy Partner profile", applicationFee: "$45–55",
    tags: ["EXHIBITION", "ART FAIR", "MIAMI", "PHOTOGRAPHY"],
    intro: ["The Black & White Gallery exhibits selected artists at Red Dot Miami during Miami Art Week, with Artsy platform representation. Open to visual artists, photographers and sculptors at any career stage, with no geographic restrictions."],
    sections: [
      { title: "Who can apply", items: ["Contemporary visual artists, photographers and sculptors", "Any career stage", "No geographic restrictions"] },
      { title: "What you get", items: ["Physical exhibition space at Red Dot Miami", "Curatorial management on site", "Commercial gallery representation", "Artsy Partner platform profile"] },
    ],
    applyUrl: "https://theblackandwhite.gallery/open-call-the-black-white-gallery/",
  },
  {
    slug: "spira9-common-things-2026", organizer: "spira9art × OTHERING", title: "COMMON THINGS — SPIRA9 ART & OTHERING",
    deadline: "13 November 2026", deadlineDate: "2026-11-13", location: "London, United Kingdom",
    audience: "Artists and creative practitioners in any medium — painting, sculpture, sound, digital, performance, interdisciplinary",
    audiences: ["Individual artists", "Interdisciplinary practitioners"], type: ["Open Calls", "Exhibitions"],
    fields: ["Visual Arts", "Interdisciplinary", "Sound Art", "Performance", "Digital"], rewards: ["Exhibition", "Marketing"],
    rewardSummary: "Central London exhibition + 90% artwork sales", applicationFee: "From £30",
    tags: ["EXHIBITION", "LONDON", "INTERDISCIPLINARY"],
    intro: ["SPIRA9 ART and OTHERING present COMMON THINGS, a curated group exhibition in central London featuring artists across painting, sculpture, sound, digital and interdisciplinary practice."],
    sections: [
      { title: "Who can apply", items: ["Artists and creative practitioners in any medium"] },
      { title: "What you get", items: ["Exhibition in central London", "Programme + website listing", "Permanent online artist profile", "Pre-exhibition feature + press promotion", "Professional photography + installation support", "90% commission on artwork sales"] },
    ],
    applyUrl: "https://forms.gle/yBwxYWAqvHQ2t3LY9",
  },
  {
    slug: "visarts-solo-exhibitions-2027", organizer: "VisArts", title: "VisArts Solo Exhibitions 2027",
    deadline: "13 November 2026", deadlineDate: "2026-11-13", location: "Rockville, United States",
    audience: "Local, national and international artists working in all media; not eligible if a solo at VisArts in the past 3 years",
    audiences: ["Individual artists"], type: ["Open Calls", "Exhibitions"],
    fields: ["Visual Arts"], rewards: ["Exhibition"],
    rewardSummary: "Solo exhibition at VisArts (Gibbs Street / Common Ground / Concourse)", applicationFee: "FREE",
    tags: ["EXHIBITION", "SOLO SHOW", "USA"],
    intro: ["VisArts offers solo exhibitions in Rockville, Maryland in three galleries — Gibbs Street, Common Ground and Concourse. Open to local, national and international artists working in all media."],
    sections: [
      { title: "Who can apply", items: ["Local, national and international artists", "All media welcome", "Artists with a solo at VisArts in the past 3 years are not eligible"] },
      { title: "What you get", items: ["Solo exhibition at VisArts in Gibbs Street, Common Ground, or Concourse Gallery"] },
    ],
    applyUrl: "https://visarts.submittable.com/submit",
  },
  {
    slug: "marlborough-supergraphics-commission-2026", organizer: "Bankside Open Spaces Trust", title: "£10,000 Supergraphics Commission — Marlborough Sports Garden",
    deadline: "13 November 2026", deadlineDate: "2026-11-13", location: "London, United Kingdom",
    audience: "Emerging and established artists/designers in public art, large-scale graphics, illustration, mural or surface design; Southwark connection encouraged",
    audiences: ["Individual artists"], type: ["Commissions", "Open Calls"],
    fields: ["Public Art", "Design", "Illustration"], rewards: ["Funding", "Production"],
    rewardSummary: "£10,000 artist fee + £50,000 fabrication/installation", applicationFee: "FREE",
    tags: ["COMMISSION", "PUBLIC ART", "LONDON", "FUNDED"],
    intro: ["Bankside Open Spaces Trust commissions a supergraphics piece for Marlborough Sports Garden in Southwark, London, developed with Cullinan Studio and BOST and the local community."],
    sections: [
      { title: "Who can apply", items: ["Emerging and established artists and designers", "Public art, large-scale graphics, illustration, mural, surface design", "Southwark connection encouraged", "No age, residency or nationality restrictions"] },
      { title: "What you get", items: ["£10,000 artist fee", "£50,000 separate budget for fabrication and installation", "Collaboration with Cullinan Studio, BOST and local communities", "Networking and promotion"] },
    ],
    applyUrl: "https://bost.org.uk/artist-open-call",
  },
  {
    slug: "kccuk-emerging-korean-2027", organizer: "Korean Cultural Centre UK", title: "2027 KCCUK Open Call for Emerging Korean Artists",
    deadline: "15 November 2026", deadlineDate: "2026-11-15", location: "London, United Kingdom",
    audience: "Emerging Korean or Korean-heritage artists aged 18+; UK art-school graduates (BA/MA/PhD) or UK-based, with at least one past exhibition",
    audiences: ["Individual artists", "Emerging / young artists"], type: ["Open Calls", "Exhibitions"],
    fields: ["Visual Arts"], rewards: ["Exhibition", "Funding"],
    rewardSummary: "KCCUK exhibition + £250 support fee", applicationFee: "FREE",
    tags: ["EXHIBITION", "KOREAN", "LONDON", "EMERGING ARTISTS"],
    intro: ["The Korean Cultural Centre UK supports emerging Korean and Korean-heritage artists based in or trained in the UK, with an annual open call for a KCCUK exhibition."],
    sections: [
      { title: "Who can apply", items: ["Emerging Korean / Korean-heritage artists aged 18+", "UK art-school graduates (BA, MA, PhD) OR UK-based", "At least one past exhibition"] },
      { title: "What you get", items: ["Exhibition space at KCCUK", "Invigilation + opening event", "Certificate of participation", "£250 participant support fee", "Promotion through KCCUK channels"] },
    ],
    applyUrl: "https://uk.korean-culture.org/en/2123/board/1737/read/149139",
  },
  {
    slug: "deep-focus-temperature-check-2026", organizer: "Deep Focus", title: "Deep Focus Open Call — Temperature Check",
    deadline: "15 November 2026", deadlineDate: "2026-11-15", location: "United Kingdom",
    audience: "Open to everyone",
    audiences: ["Individual artists"], type: ["Open Calls"],
    fields: ["Film", "Video"], rewards: ["Exhibition", "Marketing"],
    rewardSummary: "Screening slot + marketing exposure", applicationFee: "See website",
    tags: ["FILM", "VIDEO", "SCREENING", "UK"],
    intro: ["Deep Focus curates film screenings in the UK; Temperature Check is the current open call — a screening slot for selected works, with networking and marketing exposure."],
    sections: [
      { title: "Who can apply", items: ["Open to everyone"] },
      { title: "What you get", items: ["Screening slot in the UK", "Networking", "Marketing exposure"] },
    ],
    applyUrl: "https://linktr.ee/deepfocusarts",
  },
  {
    slug: "don-bachardy-fellowship-rds-2027", organizer: "Royal Drawing School", title: "The Don Bachardy Fellowship in London 2027",
    deadline: "19 November 2026", deadlineDate: "2026-11-19", location: "London, United Kingdom",
    audience: "Emerging international artists with MA-level study and a commitment to observational drawing; UK artists / UK-educated / previous RDS students NOT eligible",
    audiences: ["Individual artists", "Emerging / young artists"], type: ["Residencies", "Open Calls"],
    fields: ["Drawing", "Visual Arts"], rewards: ["Funding", "Travel", "Accommodation"],
    rewardSummary: "$7,500 stipend + 10-week Summer Term placement", applicationFee: "FREE",
    tags: ["FELLOWSHIP", "DRAWING", "LONDON", "RESIDENCY"],
    intro: ["Named after Don Bachardy, this fellowship brings a non-UK, MA-level artist to the Royal Drawing School in London for a Summer Term placement, drawing alongside postgraduate and public programme students."],
    sections: [
      { title: "Who can apply", items: ["Emerging international artists with MA-level study", "Commitment to observational drawing", "NOT eligible: UK artists, UK-educated artists, previous Royal Drawing School students"] },
      { title: "What you get", items: ["$7,500 stipend toward travel and accommodation", "10-week Summer Term placement (April–July)", "Three days per week drawing with postgraduate and public programme students", "Access to 60+ drawing courses and lectures"] },
    ],
    applyUrl: "https://royaldrawingschool.org/alumni-opportunities/residencies#don-bachardy",
  },
  {
    slug: "dumfries-house-rds-residency-2027", organizer: "Royal Drawing School", title: "The Dumfries House Residency in Scotland 2027",
    deadline: "19 November 2026", deadlineDate: "2026-11-19", location: "Dumfries House, Scotland, United Kingdom",
    audience: "Alumni of RDS Drawing Year / Online Drawing Development Year, Scottish artists, or artists nominated by partner US art schools; printmaking slots require printmaking proficiency",
    audiences: ["Individual artists"], type: ["Residencies", "Open Calls"],
    fields: ["Drawing", "Printmaking"], rewards: ["Accommodation", "Production"],
    rewardSummary: "Private studio + estate accommodation + 24h studios", applicationFee: "FREE",
    tags: ["RESIDENCY", "DRAWING", "SCOTLAND", "FUNDED"],
    intro: ["The Royal Drawing School's funded residency at the Dumfries House Estate in East Ayrshire, Scotland. Residents get a private studio, estate accommodation and 24-hour access to four shared studios, with etching facilities for printmakers."],
    sections: [
      { title: "Who can apply", items: ["Alumni of The Drawing Year and Online Drawing Development Year", "Scottish artists (living/working in Scotland or Scottish art-school alumni)", "Artists nominated by partner US art schools", "Printmaking residencies: proficient printmakers only"] },
      { title: "What you get", items: ["Funded residency at Dumfries House Estate", "Private studio + self-catering accommodation", "24-hour access to four shared studios", "Etching facilities (printmakers)"] },
    ],
    applyUrl: "https://royaldrawingschool.org/alumni-opportunities/residencies#scotland",
  },
  {
    slug: "art-in-manufacturing-lancashire-2027", organizer: "National Festival of Making", title: "Art in Manufacturing — Crown Paints & Fox's Burton's Residencies 2027",
    deadline: "23 November 2026", deadlineDate: "2026-11-23", location: "Lancashire, United Kingdom",
    audience: "Artists and makers based in UK or Ireland, any art form, individually or as collectives",
    audiences: ["Individual artists", "Collectives / groups"], type: ["Residencies", "Commissions", "Open Calls"],
    fields: ["Interdisciplinary", "Social Practice"], rewards: ["Funding", "Production", "Travel"],
    rewardSummary: "£8,000 per residency + up to £600 travel", applicationFee: "FREE",
    tags: ["RESIDENCY", "MANUFACTURING", "LANCASHIRE", "FUNDED"],
    intro: ["Two Art in Manufacturing residencies pair selected artists with Lancashire manufacturers — Crown Paints and Fox's Burton's Companies UK — to develop new work, as part of the National Festival of Making."],
    sections: [
      { title: "Who can apply", items: ["Artists and makers based in the UK or Ireland", "Any art form welcome", "Individuals or collectives"] },
      { title: "What you get", items: ["£8,000 commission budget per residency (artist fee + making + VAT where applicable)", "Up to £600 for travel and accommodation", "Residency with Crown Paints OR Fox's Burton's Companies UK"] },
    ],
    applyUrl: "https://festivalofmaking.co.uk/news/art-in-manufacturing-open-call-crown-paints-foxs-burtons-companies-uk/",
  },
  {
    slug: "shoeburyness-commission-2026", organizer: "Essex Cultural Diversity Project", title: "Shoeburyness Commission — Call for Proposals",
    deadline: "24 November 2026", deadlineDate: "2026-11-24", location: "Shoeburyness, United Kingdom",
    audience: "Creative professionals in any media, any career stage; must be available for face-to-face sessions on site",
    audiences: ["Individual artists", "Collectives / groups", "Interdisciplinary practitioners"], type: ["Commissions", "Open Calls"],
    fields: ["Social Practice", "Visual Arts", "Interdisciplinary"], rewards: ["Funding"],
    rewardSummary: "£10,000 commission budget", applicationFee: "FREE",
    tags: ["COMMISSION", "COMMUNITY", "ESSEX", "FUNDED"],
    intro: ["Essex Cultural Diversity Project commissions a creative professional to develop a project in Shoeburyness, near Southend, with on-site engagement throughout."],
    sections: [
      { title: "Who can apply", items: ["Open to all creative professionals", "Any media and any career stage", "Must be available for face-to-face sessions on site"] },
      { title: "What you get", items: ["£10,000 commission budget"] },
    ],
    applyUrl: "https://essexcdp.com/commission/shoeburynesscallforproposals/",
  },
  {
    slug: "artells-media-awards-2026", organizer: "Artells Media", title: "Artells Media Awards 2026",
    deadline: "30 November 2026 (rolling monthly)", deadlineDate: "2026-11-30", location: "International, Online",
    audience: "Photographers and visual creators aged 18+, any career stage; AI-generated work not eligible",
    audiences: ["Individual artists"], type: ["Awards & Prizes", "Open Calls"],
    fields: ["Photography", "Visual Arts"], rewards: ["Publication"],
    rewardSummary: "Magazine cover + feature + badges", applicationFee: "FREE",
    tags: ["AWARD", "PHOTOGRAPHY", "PUBLICATION"],
    intro: ["Artells Media runs monthly rolling awards for photographers and visual creators, with magazine covers, social features and an annual Creator of the Year final."],
    sections: [
      { title: "Who can apply", items: ["Photographers and visual creators aged 18+", "Any career stage", "No AI-generated work"] },
      { title: "What you get", items: ["1st: Artells magazine front cover, printed copy, medal", "2nd: Artego cover; 3rd: Figgi / Quadro / Marika cover", "4th–10th: Editors' Pick + social features", "Top 20% of each round: Creator of the Year final"] },
    ],
    applyUrl: "https://artellsmedia.com/awards",
  },
  {
    slug: "porthmeor-freelands-two-together-2027", organizer: "Freelands Foundation × Porthmeor Studios", title: "Two Together: Porthmeor Studios Residencies 2027",
    deadline: "30 November 2026", deadlineDate: "2026-11-30", location: "St Ives, United Kingdom",
    audience: "UK-based visual artists with ≥5 years professional practice; one of each pair must be based in Devon/Cornwall; current students and existing partners ineligible as a pair",
    audiences: ["Individual artists", "Mid-career / established artists"], type: ["Residencies", "Open Calls"],
    fields: ["Visual Arts"], rewards: ["Funding", "Accommodation", "Travel"],
    rewardSummary: "£2,000 per artist + Porthmeor Studio 5 + travel", applicationFee: "FREE",
    tags: ["RESIDENCY", "COLLABORATION", "ST IVES", "FUNDED"],
    intro: ["Freelands Foundation's Two Together residency places two collaborating UK artists at Porthmeor Studios in St Ives — shared Studio 5, shared accommodation, travel and a £2,000 stipend per artist."],
    sections: [
      { title: "Who can apply", items: ["UK-based visual artists", "At least 5 years of professional practice", "A collaborator required; one of each pair based in Devon or Cornwall", "NOT eligible: current students or existing partners applying together"] },
      { title: "What you get", items: ["Shared use of Studio 5 at Porthmeor Studios", "Shared accommodation", "Travel covered", "£2,000 stipend per artist"] },
    ],
    applyUrl: "https://freelandsfoundation.co.uk/engage/apply/residencies/two-together-porthmeor-studios-residencies-2027",
  },
  {
    slug: "two-minutes-for-peace-2026", organizer: "Storytellers for Peace", title: "2 Minutes for Peace — International Short Video Open Call",
    deadline: "1 December 2026", deadlineDate: "2026-12-01", location: "International, Online",
    audience: "Anyone worldwide — filmmakers, artists, students, activists",
    audiences: ["Individual artists", "Collectives / groups"], type: ["Open Calls"],
    fields: ["Film", "Video", "Social Practice"], rewards: ["Marketing", "Publication"],
    rewardSummary: "International exposure + Storytellers for Peace feature", applicationFee: "FREE",
    tags: ["VIDEO", "PEACE", "SHORT FILM", "INTERNATIONAL"],
    intro: ["2 Minutes for Peace invites short videos from anyone worldwide for a collective peace storytelling project by Storytellers for Peace."],
    sections: [
      { title: "Who can apply", items: ["Open to anyone worldwide", "Filmmakers, artists, students, activists"] },
      { title: "What you get", items: ["International exposure", "Participation in a collective peace storytelling project", "Possible feature in Storytellers for Peace channels"] },
    ],
    applyUrl: "https://www.storytellersforpeace.com/2-minutes-for-peace",
  },
  {
    slug: "magic-lantern-society-awards-2026", organizer: "The Magic Lantern Society", title: "The Magic Lantern Society Awards 2026",
    deadline: "6 December 2026", deadlineDate: "2026-12-06", location: "International, with United Kingdom focus",
    audience: "Open to all with a connection to the Magic Lantern",
    audiences: ["Individual artists", "Researchers"], type: ["Awards & Prizes", "Open Calls"],
    fields: ["Research", "Visual Arts", "Interdisciplinary"], rewards: ["Cash Prize", "Publication"],
    rewardSummary: "Two £300 awards + Magic Lantern Society books", applicationFee: "FREE",
    tags: ["AWARD", "MAGIC LANTERN", "HERITAGE"],
    intro: ["The Magic Lantern Society Awards support work connected to the magic lantern — a pre-cinema optical instrument and its cultural histories."],
    sections: [
      { title: "Who can apply", items: ["Open to all with a connection to the Magic Lantern"] },
      { title: "What you get", items: ["Two cash awards of £300 each", "Books from the Magic Lantern Society"] },
    ],
    applyUrl: "https://www.magiclantern.org.uk/awards/",
  },
  {
    slug: "royal-academy-schools-october-2027", organizer: "Royal Academy Schools", title: "Royal Academy Schools — Applications for October 2027",
    deadline: "14 December 2026", deadlineDate: "2026-12-14", location: "London, United Kingdom",
    audience: "Artists with a committed, evolving contemporary fine art practice, able to study full-time for three years",
    audiences: ["Individual artists"], type: ["Education", "Open Calls"],
    fields: ["Visual Arts"], rewards: ["Education", "Funding"],
    rewardSummary: "No course fees + £4,000+/yr bursary (3 years)", applicationFee: "$46",
    tags: ["POSTGRADUATE", "LONDON", "FUNDED"],
    intro: ["The Royal Academy Schools offer a three-year fully-funded postgraduate programme for artists with a committed contemporary fine art practice."],
    sections: [
      { title: "Who can apply", items: ["Artists with a committed, evolving contemporary fine art practice", "Able to study full-time for three years", "Engage critically with their own and others' work"] },
      { title: "What you get", items: ["No course fees for offered places", "Annual bursary of at least £4,000 (three term installments)", "Need-based additional bursaries"] },
    ],
    applyUrl: "https://www.royalacademy.org.uk/page/ra-schools-how-to-apply",
  },
  {
    slug: "decagon-the-room-next-door-2026", organizer: "Decagon Gallery", title: "THE ROOM NEXT DOOR — Photography Open Call",
    deadline: "15 December 2026", deadlineDate: "2026-12-15", location: "International, Online",
    audience: "Photographers worldwide at any experience level, any photographic process or style; must hold rights to submitted images",
    audiences: ["Individual artists"], type: ["Awards & Prizes", "Exhibitions", "Open Calls"],
    fields: ["Photography"], rewards: ["Cash Prize", "Exhibition", "Publication"],
    rewardSummary: "$1,000 cash prizes + online exhibition + catalog", applicationFee: "$25 (up to 4 images) + $5 extra",
    tags: ["PHOTOGRAPHY", "AWARD", "ONLINE", "EXHIBITION"],
    intro: ["Decagon Gallery's juried photography open call THE ROOM NEXT DOOR. Winners receive cash prizes, an online exhibition and catalog publication. Photographers retain all rights to their work."],
    sections: [
      { title: "Who can apply", items: ["Photographers worldwide, any experience level", "Any photographic process or style", "Entrants must hold the rights to their images"] },
      { title: "What you get", items: ["$1,000 cash prize pool (1st $500, 2nd $250, 3rd $150)", "Two $50 Honorable Mentions", "Human Presence Award — free entry to a future Decagon exhibition", "Online exhibition (10 Jan – 10 Mar 2027)", "Catalog publication, digital badges and certificates", "Photographers keep all rights"] },
    ],
    applyUrl: "https://decagongallery.com/the-room-next-door-entry",
  },
  // --- Telegram digest 2026-11-01 (Helena Nikonole channel): 5 active entries from a 33-item digest; the other 28 were already expired. All deadlines ≥ today, no RF organisers. ---
  {
    slug: "piksel-26-festival-bergen", organizer: "Piksel", title: "Piksel 26 — Call for AV Performances & Presentations",
    deadline: "5 November 2026, 23:59 CET", deadlineDate: "2026-11-05", location: "Bergen, Norway",
    audience: "Artists working with audiovisual performance using free software and/or open / DIY hardware",
    audiences: ["Individual artists", "Interdisciplinary practitioners"], type: ["Open Calls", "Exhibitions"],
    fields: ["New Media", "Digital", "Sound Art", "Performance"], rewards: ["Exhibition"],
    rewardSummary: "Festival performance / presentation slot (hybrid)", applicationFee: "FREE",
    tags: ["FESTIVAL", "FREE SOFTWARE", "AV PERFORMANCE", "NORWAY"],
    intro: ["Piksel's 24th edition in Bergen, Norway (19–22 November 2026, hybrid) calls for AV performances and artist presentations made with free software and/or open/DIY hardware. The festival combines workshops, performances and discussions on the aesthetics and politics of art and free technology."],
    sections: [
      { title: "Who can apply", items: ["Artists working with audiovisual performance", "Must use free software and/or open / DIY hardware", "Participants from more than a dozen countries have joined previously"] },
      { title: "What you get", items: ["Performance or presentation slot at Piksel 26", "Bergen, Norway, 19–22 November 2026", "Hybrid online component"] },
    ],
    applyUrl: "https://pretalx.com/piksel26/submit/",
  },
  {
    slug: "emap-media-art-platform-residencies-2027", organizer: "European Media Art Platform (EMAP)", title: "EMAP Residencies 2027 — European Media Art Platform",
    deadline: "6 November 2026, 14:00 CET", deadlineDate: "2026-11-06", location: "Europe (14 host organisations)",
    audience: "Artists, duos, collectives working in digital/media/robotic/bio art; EU residents or residents of Creative Europe-eligible countries (incl. Norway, Ukraine)",
    audiences: ["Individual artists", "Collectives / groups", "Interdisciplinary practitioners"], type: ["Residencies", "Grants & Stipends", "Open Calls"],
    fields: ["Digital", "New Media", "Interdisciplinary", "Research"], rewards: ["Funding", "Accommodation", "Travel", "Production"],
    rewardSummary: "€4,000 artist fee + €4,000 project + €2,000 collaborator + travel + residency", applicationFee: "FREE",
    tags: ["RESIDENCY", "MEDIA ART", "EUROPE", "FUNDED"],
    intro: ["EMAP (European Media Art Platform) invites artists, duos and collectives working in digital, media, robotic and bio art to apply for a two-month production residency in 2027 at one of 14 host organisations across Europe. The programme emphasises collaboration — applicants must apply as a duo or collective, or propose a project with a partner."],
    sections: [
      { title: "Who can apply", items: ["Artists, duos, collectives working in digital, media, robotic or bio art", "EU residents / taxpayers OR residents of Albania, Armenia, Bosnia, Georgia, Iceland, Kosovo, Liechtenstein, Moldova, Montenegro, N. Macedonia, Norway, Serbia, Tunisia or Ukraine", "Must apply as a duo/collective or propose a project with a partner", "NOT eligible: BA / MA students (PhD candidates and emerging artists welcome)"] },
      { title: "What you get", items: ["€4,000 grant for the applying artist (incl. subsistence)", "€2,000 grant per collaborating artist (€6,000 for a duo)", "€4,000 project budget", "Accommodation provided by the host", "Travel covered within EU ceilings", "Access to technical facilities and media labs", "Possible exhibition tours with EMAP partners"] },
      { title: "Host organisations", items: ["Ars Electronica (Linz)", "Chroniques (Marseille)", "CIKE (Košice)", "gnration (Braga)", "iMAL (Brussels)", "IMPAKT (Utrecht)", "Kersnikova / Kapelica Gallery (Ljubljana)", "KONTEJNER (Zagreb)", "LABoral (Gijón)", "MEET (Milan)", "NeMe (Limassol)", "Onassis (Athens)", "RIXC (Riga)", "werkleitz (Halle)", "WRO Art Center (Wrocław)"] },
    ],
    applyUrl: "https://call.emare.eu/",
  },
  {
    slug: "adaf-athens-digital-art-festival-2027", organizer: "ADAF (Athens Digital Arts Festival)", title: "ADAF 2027 — It's Alive, 23rd edition",
    deadline: "10 November 2026", deadlineDate: "2026-11-10", location: "Athens, Greece",
    audience: "Artists, researchers, intellectuals and organisations",
    audiences: ["Individual artists", "Researchers", "Organizations & non-profits"], type: ["Open Calls", "Exhibitions"],
    fields: ["Digital", "New Media", "Video", "Performance", "Visual Arts"], rewards: ["Exhibition"],
    rewardSummary: "ADAF 2027 festival programming", applicationFee: "See website",
    tags: ["FESTIVAL", "DIGITAL", "ATHENS", "NEW MEDIA"],
    intro: ["The 23rd Athens Digital Arts Festival — It's Alive — draws on Frankenstein's moment of first signs of life applied to our relationship with technology today. Open to artists, researchers, intellectuals and organisations across video art, installations, performance, animation, games, web art, AR/VR/XR, music and workshops."],
    sections: [
      { title: "Who can apply", items: ["Artists, researchers, intellectuals and organisations"] },
      { title: "What you get", items: ["Programming in ADAF 2027 across video art, installations, performances, animation, digital image, games, web art, AR/VR/XR, music, talks, workshops and Adaf Kids"] },
    ],
    applyUrl: "https://2027.adaf.gr/its-alive/",
  },
  {
    slug: "culture-helps-solidarity-collaboration-round-2-2026", organizer: "Culture Helps Solidarity (European Cultural Foundation)", title: "Culture Helps Solidarity — Collaboration Grants, Round 2",
    deadline: "10 November 2026", deadlineDate: "2026-11-10", location: "Europe & Ukraine",
    audience: "Cultural partnerships led by Ukrainian organisations, in Ukraine or in exile, especially those working with organisations in neighbouring Creative Europe countries",
    audiences: ["Organizations & non-profits", "Collectives / groups"], type: ["Grants & Stipends", "Open Calls"],
    fields: ["Social Practice", "Interdisciplinary"], rewards: ["Funding"],
    rewardSummary: "Collaboration grant (amount not published)", applicationFee: "FREE",
    tags: ["GRANT", "UKRAINE", "COLLABORATION", "SOLIDARITY"],
    intro: ["A Creative Europe-funded programme run by the European Cultural Foundation. Collaboration Grants fund cultural projects that improve access to culture and support inclusion and well-being for internally displaced people and refugees from Ukraine. The second application round closes 10 November 2026."],
    sections: [
      { title: "Who can apply", items: ["Partnerships led by Ukrainian organisations", "Based in Ukraine or in exile", "Priority: partnerships with organisations in neighbouring Creative Europe countries", "Vulnerable groups (incl. veterans) considered"] },
      { title: "What you get", items: ["Collaboration grant funding", "Programme support for cultural projects serving displaced people and refugees from Ukraine", "Round 2 closes 10 November 2026"] },
    ],
    applyUrl: "https://culturehelpssolidarity.eu/collaboration-grants/",
  },
  {
    slug: "code-art-palo-alto-2027", organizer: "City of Palo Alto Public Art Program", title: "Code:ART 2027 — Interactive Media Installations",
    deadline: "16 November 2026, 23:59 PST", deadlineDate: "2026-11-16", location: "Palo Alto, United States",
    audience: "Individual artists and artist teams, nationally and internationally; Santa Clara / San Mateo county applicants especially encouraged",
    audiences: ["Individual artists", "Collectives / groups"], type: ["Commissions", "Open Calls"],
    fields: ["New Media", "Digital", "Public Art", "Installation"], rewards: ["Funding", "Production", "Exhibition"],
    rewardSummary: "Up to $9,000 per installation × up to 5 installations", applicationFee: "FREE",
    tags: ["COMMISSION", "PUBLIC ART", "DIGITAL", "USA"],
    intro: ["The City of Palo Alto commissions up to five temporary outdoor installations using light, sound, motion and technology to activate downtown spaces during the Code:ART festival (13–16 October 2027, 6–10 pm nightly). Artists may propose existing work or submit qualifications with a new concept."],
    sections: [
      { title: "Who can apply", items: ["Individual artists and artist teams", "Open to artists nationally and internationally", "Applicants in Santa Clara and San Mateo counties especially encouraged"] },
      { title: "What you get", items: ["Up to $9,000 commission per installation", "Up to five installations selected", "Temporary outdoor exhibition during Code:ART (13–16 October 2027, 6–10 pm nightly)"] },
    ],
    applyUrl: "https://cpapublicart.slideroom.com/",
  },
  // --- reviewedbyartists.com ingest 2026-11-04: 40 new residencies/fellowships/jobs/prizes with direct applyUrls ---
  {
    slug: "aveiro-portugal-christmas-2026", organizer: "City of Aveiro (CreArt)", title: "Artists Residency Aveiro 2026 — Boas Festas",
    deadline: "4 November 2026", deadlineDate: "2026-11-04", location: "Aveiro, Portugal",
    audience: "Two artists invited to create work for Aveiro's Christmas/New Year cultural programme",
    audiences: ["Individual artists"], type: ["Residencies", "Open Calls"],
    fields: ["Visual Arts", "Interdisciplinary", "Performance"], rewards: ["Production", "Exhibition"],
    rewardSummary: "Public-space presentation across Aveiro (23 Nov – 11 Dec 2026)", applicationFee: "FREE",
    tags: ["RESIDENCY", "PUBLIC ART", "PORTUGAL"],
    intro: ["The City of Aveiro invites two artists to create work for its Boas Festas Christmas and New Year cultural programme, presented across public spaces and cultural venues alongside concerts, performances and installations."],
    sections: [
      { title: "Who can apply", items: ["Two artists invited to work in Aveiro's public programme"] },
      { title: "What you get", items: ["Residency: 23 November – 11 December 2026", "Work presented across Aveiro's public spaces and cultural venues", "No application fee"] },
    ],
    applyUrl: "https://creart2-eu.org/open-calls/",
  },
  {
    slug: "casa-na-ilha-ilhabela-2027", organizer: "Casa na Ilha", title: "Casa na Ilha — Ilhabela Rainforest Residency 2027",
    deadline: "4 November 2026", deadlineDate: "2026-11-04", location: "Ilhabela, Brazil",
    audience: "Artists across disciplines (visual arts, writing, research) with an environmental focus",
    audiences: ["Individual artists", "Writers", "Researchers"], type: ["Residencies", "Open Calls"],
    fields: ["Visual Arts", "Writing", "Research", "Interdisciplinary"], rewards: ["Accommodation", "Education"],
    rewardSummary: "Self-guided rainforest retreat + resident tutor", applicationFee: "$1,950–$3,690 residency fee",
    tags: ["RESIDENCY", "BRAZIL", "ECOLOGY", "ISLAND"],
    intro: ["A self-guided rainforest retreat on Ilhabela where artists from multiple disciplines develop projects with on-site tutor support and peer exchange, with a strong emphasis on community and natural-environment engagement."],
    sections: [
      { title: "Who can apply", items: ["Artists across disciplines (visual arts, writing, research)", "Environmental focus welcomed"] },
      { title: "What you get", items: ["February or March 2027 session", "On-site tutor support", "Peer exchange with simultaneous residents", "Community and natural-environment engagement"] },
    ],
    applyUrl: "https://www.casanailha.org/apply-now/",
  },
  {
    slug: "trillium-arts-blue-ridge-2027", organizer: "Trillium Arts", title: "Trillium Arts Individual Artists Residency 2027",
    deadline: "4 November 2026", deadlineDate: "2026-11-04", location: "Blue Ridge Mountains, United States",
    audience: "Literary artists, photographers, visual artists and arts administrators at any career stage",
    audiences: ["Individual artists", "Writers"], type: ["Residencies", "Open Calls"],
    fields: ["Visual Arts", "Photography", "Writing"], rewards: ["Funding", "Accommodation"],
    rewardSummary: "$700 stipend + 7–10 day secluded stay", applicationFee: "FREE",
    tags: ["RESIDENCY", "USA", "WRITING", "FUNDED"],
    intro: ["Trillium Arts runs a secluded residency centre in the Blue Ridge Mountains for artists who need quiet time to make new work, with studio space and a financial stipend."],
    sections: [
      { title: "Who can apply", items: ["Literary artists, photographers, visual artists and arts administrators", "Any career stage", "English required"] },
      { title: "What you get", items: ["7–10 day residency", "$700 total stipend", "Studio space in a remote setting", "No residency or application fee"] },
    ],
    applyUrl: "https://www.trilliumartsnc.org/artist-residencies",
  },
  {
    slug: "harry-ransom-center-fellowships-2027-2028", organizer: "Harry Ransom Center (UT Austin)", title: "Harry Ransom Center Fellowships 2027–2028",
    deadline: "6 November 2026", deadlineDate: "2026-11-06", location: "Austin, United States",
    audience: "PhD / terminal-degree holders, graduate students, academic faculty and independent researchers, including journalists and artists needing archival research",
    audiences: ["Researchers", "Writers", "Individual artists"], type: ["Residencies", "Grants & Stipends", "Open Calls"],
    fields: ["Research", "Writing", "Interdisciplinary"], rewards: ["Funding"],
    rewardSummary: "Up to $3,500/mo postdoctoral stipend", applicationFee: "FREE",
    tags: ["FELLOWSHIP", "RESEARCH", "ARCHIVES", "USA"],
    intro: ["The Ransom Center at UT Austin funds research fellowships for projects that depend on its archival collections across many disciplines — literature, photography, performing arts, film, and more."],
    sections: [
      { title: "Who can apply", items: ["PhD or terminal-degree holders", "Graduate students, academic faculty, independent researchers", "Journalists and artists whose projects require archival research"] },
      { title: "What you get", items: ["Postdoctoral fellowships: $3,500/month", "Dissertation fellowships: $2,500/month", "Lower tier: $2,000/month", "Stays from 1 week to 2 months", "No application fee"] },
    ],
    applyUrl: "https://www.hrc.utexas.edu/fellowships/submit-application/",
  },
  {
    slug: "sound-art-lab-struer-2027", organizer: "Sound Art Lab", title: "Sound Art Lab Residency 2027",
    deadline: "6 November 2026", deadlineDate: "2026-11-06", location: "Struer, Denmark",
    audience: "Artists working with sound, listening and related practices, including international artists",
    audiences: ["Individual artists", "Interdisciplinary practitioners"], type: ["Residencies", "Open Calls"],
    fields: ["Sound Art", "New Media", "Interdisciplinary"], rewards: ["Accommodation", "Production"],
    rewardSummary: "Specialised facilities + technical guidance", applicationFee: "See website",
    tags: ["RESIDENCY", "SOUND ART", "DENMARK"],
    intro: ["Sound Art Lab is an artist-run residency in Struer, Denmark, supporting international artists whose work involves sound and listening. Residents develop projects independently with technical guidance, and can join public presentations."],
    sections: [
      { title: "Who can apply", items: ["Artists working with sound, listening and related practices", "International artists welcome"] },
      { title: "What you get", items: ["Access to specialised sound facilities", "Technical guidance", "Exchange with other practitioners", "No finished work required"] },
    ],
    applyUrl: "https://soundartlab.org/residency/",
  },
  {
    slug: "skopelos-foundation-greece-2027", organizer: "Skopelos Foundation for the Arts", title: "Skopelos Foundation 2027 Residency",
    deadline: "6 November 2026", deadlineDate: "2026-11-06", location: "Skopelos, Greece",
    audience: "Painters, ceramists, printmakers, mixed media artists and sculptors who have completed a prior residency",
    audiences: ["Individual artists", "Mid-career / established artists"], type: ["Residencies", "Open Calls"],
    fields: ["Painting", "Sculpture", "Printmaking", "Applied Arts"], rewards: ["Production", "Exhibition"],
    rewardSummary: "Island residency + peer community", applicationFee: "See website",
    tags: ["RESIDENCY", "ISLAND", "GREECE"],
    intro: ["The Skopelos Foundation offers residencies on a Greek island for artists who want to work within a community of peers, with dedicated studio facilities and occasional chances to show work to the visiting public."],
    sections: [
      { title: "Who can apply", items: ["Painters, ceramists, printmakers, mixed-media artists, sculptors", "Must have completed a prior residency"] },
      { title: "What you get", items: ["2–3 week residency on Skopelos (confirm length)", "Dedicated studio facilities", "Peer community", "Occasional public presentation"] },
    ],
    applyUrl: "http://www.skopartfoundation.org/residency-application",
  },
  {
    slug: "rixc-latvia-emap-2027", organizer: "RIXC — Center for New Media Culture", title: "RIXC EMAP Residency 2027 — Riga",
    deadline: "6 November 2026", deadlineDate: "2026-11-06", location: "Riga, Latvia",
    audience: "Artists working in digital, media, robotic and bio art; collaborating partner required",
    audiences: ["Individual artists", "Collectives / groups"], type: ["Residencies", "Grants & Stipends", "Open Calls"],
    fields: ["Digital", "New Media", "Research", "Interdisciplinary"], rewards: ["Funding", "Accommodation", "Production"],
    rewardSummary: "$4,000 + €4,000 production budget + accommodation", applicationFee: "FREE",
    tags: ["RESIDENCY", "NEW MEDIA", "LATVIA", "FUNDED"],
    intro: ["RIXC in Riga is one of 14 European Media Art Platform (EMAP) hosts, offering a two-month production residency to artists working at the intersection of art, science and emerging technologies."],
    sections: [
      { title: "Who can apply", items: ["Artists working in digital, media, robotic or bio art", "Must have a collaborating partner (already on board or found along the way)"] },
      { title: "What you get", items: ["Two-month production residency in Riga", "$4,000 artist grant", "€4,000 production budget", "Accommodation + studio access", "Archiving and circulation through partner venues"] },
    ],
    applyUrl: "https://rixc.org/en/home___/0/open-call-emap-residencies-2027/",
  },
  {
    slug: "imera-sciences-po-aix-2027-2028", organizer: "Iméra (Aix-Marseille University)", title: "Iméra Sciences Po Aix Fellowship 2027–2028",
    deadline: "6 November 2026", deadlineDate: "2026-11-06", location: "Marseille, France",
    audience: "Tenured lecturers and researchers at Sciences Po Aix",
    audiences: ["Researchers"], type: ["Residencies", "Open Calls"],
    fields: ["Research", "Interdisciplinary"], rewards: ["Accommodation"],
    rewardSummary: "6-month research-leave fellowship", applicationFee: "See website",
    tags: ["FELLOWSHIP", "RESEARCH", "FRANCE"],
    intro: ["This research-leave fellowship at Iméra lets Sciences Po Aix faculty step back from teaching to examine their disciplinary practice alongside researchers from other fields, in one of four scientific programmes."],
    sections: [
      { title: "Who can apply", items: ["Tenured lecturers and researchers at Sciences Po Aix only"] },
      { title: "What you get", items: ["6-month research-leave fellowship", "Part-time on-site work in one of four scientific programmes", "Shared workspace", "Participation in seminars and workshops"] },
    ],
    applyUrl: "https://www.imera.fr/en/applications/core-call-for-applications-for-imera-2027-2028/",
  },
  {
    slug: "schaufler-residency-tu-dresden-2027", organizer: "TU Dresden × Schaufler Foundation", title: "Schaufler Residency TU Dresden 2027",
    deadline: "9 November 2026", deadlineDate: "2026-11-09", location: "Dresden, Germany",
    audience: "International media, conceptual and performance artists; collectives welcome",
    audiences: ["Individual artists", "Collectives / groups", "Interdisciplinary practitioners"], type: ["Residencies", "Grants & Stipends", "Open Calls"],
    fields: ["New Media", "Performance", "Research", "Interdisciplinary"], rewards: ["Funding", "Production"],
    rewardSummary: "€3,000/mo × 6 months + €10,000 project budget", applicationFee: "FREE",
    tags: ["RESIDENCY", "ART & SCIENCE", "ENERGY", "GERMANY", "FUNDED"],
    intro: ["The Schaufler Residency places international media, conceptual and performance artists in a TU Dresden research lab studying energy cultures and transitions, with a substantial stipend and project budget."],
    sections: [
      { title: "Who can apply", items: ["International artists and collectives", "Media, conceptual or performance practice"] },
      { title: "What you get", items: ["€3,000/month stipend × 6 months (€18,000 total)", "€10,000 project budget", "Lab access and academic exchange at TU Dresden", "No application fee"] },
    ],
    applyUrl: "https://tu-dresden.de/gsw/schauflerlab/einfuehrung/news/ausschreibung-der-schaufler-residency-tu-dresden-2027",
  },
  {
    slug: "kunstlerhaus-lauenburg-fellowship-2027", organizer: "Künstlerhaus Lauenburg", title: "Künstlerhaus Lauenburg Fellowship 2027",
    deadline: "10 November 2026", deadlineDate: "2026-11-10", location: "Lauenburg/Elbe, Germany",
    audience: "Professional contemporary visual artists, writers (publishing in German) and composers of any nationality; must have completed first degree",
    audiences: ["Individual artists", "Writers"], type: ["Residencies", "Open Calls"],
    fields: ["Visual Arts", "Writing", "Sound Art"], rewards: ["Accommodation"],
    rewardSummary: "~4-month residency (mid-May – mid-Sept)", applicationFee: "See website",
    tags: ["FELLOWSHIP", "GERMANY", "WRITING"],
    intro: ["A German residency, supported by regional government, offering fellowships in visual arts, literature, and composition — plus a fellowship for artists with children — with time and space to develop new projects."],
    sections: [
      { title: "Who can apply", items: ["Professional contemporary visual artists, writers or composers", "Any nationality", "Literature applicants: publishing in German", "First degree completed"] },
      { title: "What you get", items: ["~4-month residency (mid-May – mid-September)", "Time and space for new projects", "Public presentations and professional exchange"] },
    ],
    applyUrl: "https://kuenstlerhaus-lauenburg.de/faq-ausschreibung-de/",
  },
  {
    slug: "british-school-rome-awards-2027-2028", organizer: "British School at Rome", title: "Rome Awards 2027–2028",
    deadline: "13 November 2026", deadlineDate: "2026-11-13", location: "Rome, Italy",
    audience: "Early-career researchers",
    audiences: ["Researchers"], type: ["Residencies", "Open Calls"],
    fields: ["Research", "Interdisciplinary"], rewards: ["Accommodation"],
    rewardSummary: "3-month research residency", applicationFee: "FREE",
    tags: ["FELLOWSHIP", "RESEARCH", "ROME", "ITALY"],
    intro: ["The British School at Rome offers a three-month residency for early-career scholars to pursue independent research on Italian culture and history within a community of academics from different disciplines."],
    sections: [
      { title: "Who can apply", items: ["Early-career researchers"] },
      { title: "What you get", items: ["3-month term at the British School at Rome", "Research community across disciplines", "No application fee"] },
    ],
    applyUrl: "https://bsrome.slideroom.com/#/login/program/91482",
  },
  {
    slug: "provincetown-fawc-writing-fellowship-2027-2028", organizer: "Fine Arts Work Center in Provincetown", title: "Provincetown Writing Fellowship 2027–2028",
    deadline: "15 November 2026", deadlineDate: "2026-11-15", location: "Provincetown, United States",
    audience: "Emerging writers",
    audiences: ["Writers", "Emerging / young artists"], type: ["Residencies", "Grants & Stipends", "Open Calls"],
    fields: ["Writing"], rewards: ["Funding", "Accommodation"],
    rewardSummary: "Residential fellowship + monthly stipend", applicationFee: "$40",
    tags: ["FELLOWSHIP", "WRITING", "PROVINCETOWN", "USA"],
    intro: ["A residential fellowship at the Fine Arts Work Center in Provincetown gives emerging writers unstructured time for their literary practice, alongside a community of visual artists."],
    sections: [
      { title: "Who can apply", items: ["Emerging writers"] },
      { title: "What you get", items: ["Residential fellowship in Provincetown, MA", "Monthly stipend (amount not stated on listing)", "Community with visual-arts fellows", "No residency fee"] },
    ],
    applyUrl: "https://fawc.slideroom.com/#/login/program/91422",
  },
  {
    slug: "k11-art-foundation-prize-2026", organizer: "K11 Art Foundation", title: "K11 Art Foundation Artist Prize 2026 — Emerging Asian Artists",
    deadline: "15 November 2026", deadlineDate: "2026-11-15", location: "Hong Kong",
    audience: "Emerging Asian artists and collectives working in any discipline or medium",
    audiences: ["Individual artists", "Collectives / groups", "Emerging / young artists"], type: ["Awards & Prizes", "Open Calls"],
    fields: ["Visual Arts", "Interdisciplinary"], rewards: ["Mentorship", "Marketing"],
    rewardSummary: "Professional development + international connections", applicationFee: "FREE",
    tags: ["PRIZE", "EMERGING ARTISTS", "HONG KONG", "ASIA"],
    intro: ["The K11 Art Foundation Artist Prize supports emerging Asian artists and collectives across all disciplines with tailored professional development, connections to international cultural institutions, and expanded visibility for their practice."],
    sections: [
      { title: "Who can apply", items: ["Emerging Asian artists and collectives", "Any discipline or medium"] },
      { title: "What you get", items: ["Tailored professional development", "International cultural institution connections", "Expanded practice visibility"] },
    ],
    applyUrl: "https://artinfoland.com/opportunities/k11-art-foundation-artist-prize-2026/",
  },
  {
    "slug": "farm-studio-rajasthan-2027",
    "organizer": "Farm Studio International",
    "title": "Farm Studio Artist Residency India 2027",
    "deadline": "Availability and dates unconfirmed",
    "deadlineDate": "",
    "availability": "unconfirmed",
    "location": "Andore, Rajasthan, India",
    "audience": "Artists and creative practitioners; check the organizer’s eligibility requirements",
    "audiences": [
      "Individual artists"
    ],
    "type": [
      "Residencies"
    ],
    "fields": [
      "Visual Arts",
      "Research"
    ],
    "rewards": [
      "Other"
    ],
    "rewardSummary": "Self-funded residency; participation costs are paid by the artist.",
    "applicationFee": "See website",
    "participationFee": "USD 850 per session — previous editorial quote; reconfirm with organizer",
    "tags": [
      "RESIDENCY",
      "PAID PARTICIPATION"
    ],
    "intro": [
      "Self-funded artist residency. Accommodation, vegetarian meals, studio and outdoor workspaces, basic tools and presentation opportunities."
    ],
    "sections": [
      {
        "title": "Participation cost",
        "items": [
          "USD 850 per session — previous editorial quote; reconfirm with organizer",
          "These are participation costs, not an application fee or an artist grant. No separate application fee has been verified; consult the organizer."
        ]
      },
      {
        "title": "Facilities and programme",
        "items": [
          "Accommodation, vegetarian meals, studio and outdoor workspaces, basic tools and presentation opportunities.",
          "Published sessions: 3–28 October, 3–28 November and 3–28 December 2027. Materials and travel are additional. The current programme page does not publish an application deadline; the previous catalogue deadline is no longer used."
        ]
      },
      {
        "title": "Availability and terms",
        "items": [
          "Current intake, dates and availability must be confirmed directly.",
          "Rates and inclusions can change. Historical and individually quoted prices are reference information, not a reservation or a guaranteed offer."
        ]
      }
    ],
    "applyUrl": "https://farmstudioindia.org/art-residency-artist-residency/"
  },
  {
    slug: "jamfactory-215-magill-adelaide-2027", organizer: "JamFactory × Helpmann Academy", title: "215 Magill Residency 2027 — Adelaide",
    deadline: "24 November 2026", deadlineDate: "2026-11-24", location: "Adelaide, Australia",
    audience: "Emerging South Australian visual artists / designers; graduated within 7 years from Adelaide, Flinders, UniSA or University of Adelaide",
    audiences: ["Individual artists", "Emerging / young artists"], type: ["Residencies", "Open Calls"],
    fields: ["Visual Arts", "Design", "Applied Arts"], rewards: ["Production", "Mentorship", "Exhibition"],
    rewardSummary: "A$6,000 in-kind package + 12-month shared workshop", applicationFee: "FREE",
    tags: ["RESIDENCY", "AUSTRALIA", "EMERGING ARTISTS", "DESIGN"],
    intro: ["A 12-month shared-workshop residency for emerging South Australian artists and designers, ending in a group exhibition at a major Adelaide festival, with studio time, equipment training and mentorship."],
    sections: [
      { title: "Who can apply", items: ["Emerging South Australian visual artists and designers", "Graduated within 7 years from Adelaide, Flinders, UniSA or University of Adelaide"] },
      { title: "What you get", items: ["12-month residency", "A$6,000 in-kind package", "Shared workshop + equipment access + training", "Mentoring", "Group exhibition at a major Adelaide festival"] },
    ],
    applyUrl: "https://helpmannacademy.com.au/215-magill-residency-2/",
  },
  {
    slug: "baxter-st-camera-club-nyc-2027", organizer: "The Camera Club of New York (Baxter St)", title: "2027 Baxter St Artist-in-Residence",
    deadline: "25 November 2026", deadlineDate: "2026-11-25", location: "New York, United States",
    audience: "Emerging lens-based artists (photographers, filmmakers, photo-based) living in NYC, 18+, no prior NYC solo",
    audiences: ["Individual artists", "Emerging / young artists"], type: ["Residencies", "Grants & Stipends", "Open Calls"],
    fields: ["Photography", "Film", "Video"], rewards: ["Funding", "Production", "Exhibition", "Mentorship"],
    rewardSummary: "$1,000/mo + $750 materials + $3,000 production + solo show", applicationFee: "FREE",
    tags: ["RESIDENCY", "PHOTOGRAPHY", "NEW YORK", "FUNDED"],
    intro: ["A three-month workspace residency at the historic Camera Club of New York (Baxter St) with free facilities and equipment access, materials and production support, a solo show, public programming and mentorship for emerging NYC lens-based artists."],
    sections: [
      { title: "Who can apply", items: ["Emerging lens-based artists (photographers, filmmakers, photo-based)", "Living in NYC, 18+", "No prior solo exhibition in NYC"] },
      { title: "What you get", items: ["$1,000/month stipend", "$750 materials budget", "$3,000 production budget", "Solo exhibition", "Mentorship, public programming", "Free facilities and equipment access"] },
    ],
    applyUrl: "https://www.baxterst.org/artist-in-residence/",
  },
  {
    slug: "casa-de-velazquez-madrid-2027-2028", organizer: "Casa de Velázquez (French Academy in Madrid)", title: "Casa de Velázquez Artists in Residence 2027–2028",
    deadline: "27 November 2026", deadlineDate: "2026-11-27", location: "Madrid, Spain",
    audience: "Recent graduates and established artists with a higher artistic diploma or significant practice (drawing, sculpture, painting, architecture, photography, film or video)",
    audiences: ["Individual artists", "Mid-career / established artists"], type: ["Residencies", "Open Calls"],
    fields: ["Visual Arts", "Painting", "Sculpture", "Photography", "Film"], rewards: ["Accommodation"],
    rewardSummary: "1-year residency with studio + accommodation", applicationFee: "FREE",
    tags: ["RESIDENCY", "MADRID", "FRENCH ACADEMY"],
    intro: ["A French Academy programme in Madrid that supports artists developing creative projects across the Iberian Peninsula, with studio time and accommodation for one year."],
    sections: [
      { title: "Who can apply", items: ["Recent graduates or established artists", "Higher artistic diploma or significant artistic practice", "Drawing, sculpture, painting, architecture, photography, film or video"] },
      { title: "What you get", items: ["1-year residency at Casa de Velázquez", "Studio time", "Accommodation in Madrid"] },
    ],
    applyUrl: "https://www.casadevelazquez.org/que-pasa-en-la-casa/detail/appel-artistes-en-residence-2027-2028",
  },
  {
    slug: "sigg-fellowship-m-plus-hk-2027", organizer: "M+ Hong Kong", title: "Sigg Fellowship for Chinese Art Research 2027",
    deadline: "30 November 2026", deadlineDate: "2026-11-30", location: "Hong Kong",
    audience: "Individuals or research groups in visual arts, focused on Chinese artistic traditions and contemporary practice; all nationalities",
    audiences: ["Researchers", "Collectives / groups"], type: ["Residencies", "Open Calls"],
    fields: ["Research", "Writing"], rewards: ["Publication"],
    rewardSummary: "3–6 month M+ fellowship + published essay", applicationFee: "FREE",
    tags: ["FELLOWSHIP", "RESEARCH", "HONG KONG", "CHINA"],
    intro: ["A research fellowship at M+ in Hong Kong supporting projects on Chinese artistic traditions and their links to contemporary practice and global art systems."],
    sections: [
      { title: "Who can apply", items: ["Individuals or research groups in visual arts", "Focus on Chinese artistic traditions and contemporary practice", "All nationalities"] },
      { title: "What you get", items: ["3–6 month fellowship based at M+", "Access to collections, library materials and curatorial expertise", "Public lecture", "Published essay"] },
    ],
    applyUrl: "https://docs.google.com/forms/d/e/1FAIpQLSf_OddmpBOZCbm0JQ3eD7JaYbpPxjZ3fo1DR2szolHNJN2gpA/viewform?usp=send_form",
  },
  {
    slug: "acc-galerie-weimar-2027", organizer: "ACC Galerie Weimar", title: "ACC Galerie Weimar 33rd International Studio Programme 2027",
    deadline: "22 November 2026", deadlineDate: "2026-11-22", location: "Weimar, Germany",
    audience: "Visual artists worldwide",
    audiences: ["Individual artists"], type: ["Residencies", "Grants & Stipends", "Open Calls"],
    fields: ["Visual Arts", "Interdisciplinary"], rewards: ["Funding", "Accommodation", "Exhibition"],
    rewardSummary: "€1,100/mo × 4 months + studio + accommodation", applicationFee: "FREE",
    tags: ["RESIDENCY", "WEIMAR", "GERMANY", "FUNDED"],
    intro: ["A four-month international studio programme in historic Weimar inviting visual artists to explore themes of absence, loss and silence through experimental, critical or existential work."],
    sections: [
      { title: "Who can apply", items: ["Visual artists worldwide"] },
      { title: "What you get", items: ["Studio and accommodation", "€1,100/month stipend", "4-month residency", "Curatorial support + artist talk", "Possible inclusion in a group exhibition"] },
    ],
    applyUrl: "https://artinfoland.com/opportunities/33rd-international-studio-program-acc-galerie-weimar-2027/",
  },
  {
    slug: "sheldon-creative-residency-2027", organizer: "The Sheldon Creative Residency", title: "The Sheldon Creative Residency 2027",
    deadline: "28 February 2027", deadlineDate: "2027-02-28", location: "Eastbourne, United Kingdom",
    audience: "Artists, writers, makers and thinkers from any discipline and career stage with a genuine practice",
    audiences: ["Individual artists", "Writers", "Interdisciplinary practitioners"], type: ["Residencies", "Open Calls"],
    fields: ["Interdisciplinary", "Writing", "Visual Arts"], rewards: ["Accommodation"],
    rewardSummary: "Accommodation + breakfast; residency fee applies", applicationFee: "£350–£525/week residency fee",
    tags: ["RESIDENCY", "UK", "SELF-DIRECTED"],
    intro: ["A self-directed, interdisciplinary residency at a family-run B&B in Eastbourne, on England's south coast."],
    sections: [
      { title: "Who can apply", items: ["Artists, writers, makers and thinkers", "Any discipline and career stage", "Genuine practice and clear reason for dedicated time"] },
      { title: "What you get", items: ["Accommodation with ensuite + breakfast", "£350/week shared / £525/week private", "No stipend"] },
    ],
    applyUrl: "https://www.thesheldon.co.uk/creative-residency",
  },
  {
    slug: "fish-factory-iceland-q1-2027", organizer: "Fish Factory Creative Centre", title: "Fish Factory Q1 2027 Artist Residencies",
    deadline: "9 March 2027", deadlineDate: "2027-03-09", location: "Stöðvarfjörður, Iceland",
    audience: "Independent artists and creative practitioners whose projects suit the available spaces and facilities",
    audiences: ["Individual artists", "Interdisciplinary practitioners"], type: ["Residencies", "Open Calls"],
    fields: ["Visual Arts", "Interdisciplinary", "Sound Art", "Textile"], rewards: ["Accommodation"],
    rewardSummary: "Shared housing + studio + Iceland pickup", applicationFee: "Residency fee ISK 110K–160K/mo",
    tags: ["RESIDENCY", "ICELAND", "INTERDISCIPLINARY"],
    intro: ["Fish Factory Creative Centre offers a self-directed artist residency in a former fish factory in East Iceland, with Q1 2027 sessions open for application."],
    sections: [
      { title: "Who can apply", items: ["Independent artists and creative practitioners", "Rolling basis — early application recommended"] },
      { title: "What you get", items: ["Private bedroom in shared artist housing", "Shared studio and workshop access", "Internet, airport pickup/drop-off, weekly supermarket trips"] },
    ],
    applyUrl: "https://fishfactory.is/apply-fees/",
  },
  {
    slug: "nordic-analog-darkroom-exchange-2027", organizer: "Nordic Analog Network", title: "Darkroom Exchange — Nordic Analog Residencies 2027",
    deadline: "20 November 2026", deadlineDate: "2026-11-20", location: "Oslo, Norway (+ Nordic darkrooms)",
    audience: "Analog photographers living in the Nordic region",
    audiences: ["Individual artists"], type: ["Residencies", "Grants & Stipends", "Open Calls"],
    fields: ["Photography"], rewards: ["Funding", "Accommodation"],
    rewardSummary: "Stipend + housing (Feb 1 – Nov 30 2027)", applicationFee: "FREE",
    tags: ["RESIDENCY", "PHOTOGRAPHY", "NORDIC", "ANALOG"],
    intro: ["Nordic Analog Network's 2027 open call for supported residencies at six member darkrooms, for analog photographers living in the Nordic region."],
    sections: [
      { title: "Who can apply", items: ["Analog photographers living in the Nordic region"] },
      { title: "What you get", items: ["Stipend + housing", "Residency period: 1 February – 30 November 2027", "Residency at a member darkroom (6 locations)"] },
    ],
    applyUrl: "https://www.nordicanalognetwork.com/news/2026-112",
  },
  {
    slug: "tbilisi-air-2027", organizer: "Tbilisi AiR", title: "Tbilisi AiR 2027 — Open Call for Applications",
    deadline: "Rolling intake — apply at least 4 months before your preferred start date", deadlineDate: "", availability: "rolling", location: "Tbilisi, Georgia",
    audience: "Artists, curators and researchers, mainly individual; artistic duos can apply as a joint project",
    audiences: ["Individual artists", "Curators", "Researchers"], type: ["Residencies", "Open Calls"],
    fields: ["Interdisciplinary", "Research", "Curating"], rewards: ["Accommodation"],
    rewardSummary: "Studio, accommodation and local connections (self-funded)", applicationFee: "See website",
    participationFee: "€1,300/month, including studio and accommodation",
    tags: ["RESIDENCY", "GEORGIA", "RESEARCH"],
    intro: ["Tbilisi AiR is an artist-led residency in Tbilisi that supports interdisciplinary research, experimentation and exchange. Applications are accepted year-round; apply at least four months before your preferred start date."],
    sections: [
      { title: "Who can apply", items: ["Artists, curators and researchers (individual)", "Artistic duos as joint projects"] },
      { title: "What you get", items: ["Dedicated studio and accommodation", "Time and space to develop work", "Connections with local artists and the wider cultural scene", "Travel, daily living expenses, materials and production costs are paid separately"] },
    ],
    applyUrl: "https://tbilisiair.com/apply/",
  },
  {
    slug: "water-rock-thassos-2027", organizer: "Water & Rock Nature", title: "Water & Rock Nature Art Residency 2027 — Thassos",
    deadline: "1 April 2027", deadlineDate: "2027-04-01", location: "Thassos, Greece",
    audience: "Most sessions open to all creatives; dedicated sessions for writers and musicians",
    audiences: ["Individual artists", "Writers"], type: ["Residencies", "Open Calls"],
    fields: ["Writing", "Illustration", "Photography", "Interdisciplinary"], rewards: ["Accommodation"],
    rewardSummary: "Island residency (Apr–Dec 2027)", applicationFee: "€1,350–€1,750 residency fee",
    tags: ["RESIDENCY", "ISLAND", "GREECE", "NATURE"],
    intro: ["A nature-focused residency in a mountain village on Thassos, running from April to December 2027, that encourages creative work on the island's wildlife, plants and history."],
    sections: [
      { title: "Who can apply", items: ["All creatives (most sessions)", "Making Music session: musicians and producers", "Nature Writing + Autumn/Winter sessions: writers"] },
      { title: "What you get", items: ["Residency in Kazaviti, Thassos", "Island tours and local introductions", "Session choice from April to December 2027"] },
    ],
    applyUrl: "https://www.waterandrocknature.org/2027-art-residency-program.html",
  },
  {
    slug: "escola-normal-porto-2027", organizer: "Escola Normal", title: "Escola Normal Residency 2027 — Porto",
    deadline: "31 January 2027", deadlineDate: "2027-01-31", location: "Porto, Portugal",
    audience: "Artists from all disciplines and career stages, including those whose work resists definition",
    audiences: ["Individual artists", "Interdisciplinary practitioners"], type: ["Residencies", "Open Calls"],
    fields: ["Visual Arts", "Sound Art", "Photography", "Interdisciplinary"], rewards: ["Accommodation"],
    rewardSummary: "Artist-run house residency in historic Porto", applicationFee: "€30/day",
    tags: ["RESIDENCY", "PORTO", "ARTIST-RUN"],
    intro: ["Escola Normal is an artist-run residency in a historic Porto house where artists from any discipline live, make work and exchange ideas together."],
    sections: [
      { title: "Who can apply", items: ["Artists from all disciplines and career stages", "Including those whose work 'resists definition'"] },
      { title: "What you get", items: ["Access to music, photography, visual-arts and sewing studios", "Presentation spaces and house programme", "Shared meals and collaboration", "No mandatory outcomes"] },
    ],
    applyUrl: "https://escolanormal.com/contacto",
  },
  {
    slug: "kira-new-brunswick-2027", organizer: "Kingsbrae International Residence for the Arts (KIRA)", title: "2027 KIRA Artist in Residence — New Brunswick",
    deadline: "30 November 2026", deadlineDate: "2026-11-30", location: "Saint Andrews, Canada",
    audience: "Artists across visual arts, music/composition, writing, new media and interdisciplinary work; any career stage",
    audiences: ["Individual artists", "Writers", "Interdisciplinary practitioners"], type: ["Residencies", "Open Calls"],
    fields: ["Visual Arts", "Writing", "Sound Art", "Interdisciplinary"], rewards: ["Accommodation"],
    rewardSummary: "Private room + studio + 2 meals/day + Kingsbrae Garden", applicationFee: "FREE",
    tags: ["RESIDENCY", "CANADA", "ARCHITECTURE"],
    intro: ["KIRA selects six artists for a several-week stay in Saint Andrews by-the-Sea, giving them room to concentrate on their practice."],
    sections: [
      { title: "Who can apply", items: ["Artists across many disciplines", "Visual arts, music and composition, writing, new media, interdisciplinary", "Any career stage"] },
      { title: "What you get", items: ["Private room with ensuite bathroom", "Individual freestanding studio", "Two prepared meals a day", "Access to the 27-acre Kingsbrae Garden", "19 May – 9 June 2027"] },
    ],
    applyUrl: "https://www.kingsbraeartscentre.com/residencies",
  },
  {
    slug: "lemonade-press-bristol-2027", organizer: "The Lemonade Press", title: "The Lemonade Press Lithography Residency 2027 — Bristol",
    deadline: "18 December 2026", deadlineDate: "2026-12-18", location: "Bristol, United Kingdom",
    audience: "Visual artists from any discipline — no lithography experience required",
    audiences: ["Individual artists"], type: ["Residencies", "Open Calls"],
    fields: ["Printmaking", "Visual Arts", "Illustration"], rewards: ["Production"],
    rewardSummary: "Studio access (8 Mar – 5 Apr 2027)", applicationFee: "£60/day studio + £35/hr tech support",
    tags: ["RESIDENCY", "PRINTMAKING", "LITHOGRAPHY", "BRISTOL"],
    intro: ["The Lemonade Press Residency offers visual artists in Bristol a lithography studio for either collaborative print production or hands-on skill development."],
    sections: [
      { title: "Who can apply", items: ["Visual artists from any discipline", "No lithography experience required"] },
      { title: "What you get", items: ["Studio access 8 March – 5 April 2027", "Two tracks: collaborative production OR learning residency", "No stipend"] },
    ],
    applyUrl: "https://thelemonadepress.co.uk/artist-residencies-in-bristol/",
  },
  {
    slug: "kalanirvana-textile-india-2027", organizer: "Kalanirvana", title: "Textile India Residency KIAR 2027",
    deadline: "30 November 2026", deadlineDate: "2026-11-30", location: "Bhubaneswar, India",
    audience: "Textile and fashion designers, textile/fibre artists, researchers and creative practitioners",
    audiences: ["Individual artists", "Researchers"], type: ["Residencies", "Open Calls"],
    fields: ["Applied Arts", "Textile", "Research"], rewards: ["Accommodation"],
    rewardSummary: "Odisha textile immersion (2 weeks – 3 months)", applicationFee: "$425/week residency fee",
    tags: ["RESIDENCY", "TEXTILE", "INDIA", "CRAFT"],
    intro: ["An immersive residency in Bhubaneswar that invites textile and fashion practitioners to study Odisha's weaving, craft and textile traditions as a living culture."],
    sections: [
      { title: "Who can apply", items: ["Textile and fashion designers", "Textile and fibre artists", "Researchers and creative practitioners"] },
      { title: "What you get", items: ["Housing included", "2 weeks minimum / 3 months maximum stay"] },
    ],
    applyUrl: "https://kalanirvana.com/textile-india-residency",
  },
  {
    slug: "draw-to-perform-brighton-2027", organizer: "Draw to Perform (D2P)", title: "Draw to Perform Residency 2027 — Brighton",
    deadline: "3 April 2027", deadlineDate: "2027-04-03", location: "Brighton, United Kingdom",
    audience: "Emerging artists and art students interested in drawing as performance",
    audiences: ["Individual artists", "Emerging / young artists"], type: ["Residencies", "Open Calls"],
    fields: ["Drawing", "Performance", "Dance"], rewards: ["Accommodation", "Mentorship", "Exhibition"],
    rewardSummary: "15-day programme + mentoring + public performance", applicationFee: "£2,500 residency fee",
    tags: ["RESIDENCY", "DRAWING", "PERFORMANCE", "BRIGHTON"],
    intro: ["Led by artist and curator Ram Samocha, this 15-day Brighton residency helps emerging artists and students turn drawing into live performance."],
    sections: [
      { title: "Who can apply", items: ["Emerging artists", "Art students interested in drawing as performance"] },
      { title: "What you get", items: ["15-day programme (3–17 July 2027)", "Mentoring, tutorials, workshops, studio time, artist talks", "Guided trip to London", "Final public live performance", "Shared accommodation and studio"] },
    ],
    applyUrl: "https://drawtoperform.com/home/residency/",
  },
  {
    slug: "sankofa-westbrook-legacy-2027", organizer: "Westbrook Legacy Foundation", title: "2027 Sankofa Art Residency",
    deadline: "3 April 2027", deadlineDate: "2027-04-03", location: "Atlanta, United States",
    audience: "Artists worldwide can apply to USA-based cohorts; accessible and trauma-informed",
    audiences: ["Individual artists"], type: ["Residencies", "Open Calls"],
    fields: ["Visual Arts", "Interdisciplinary", "Social Practice"], rewards: ["Education"],
    rewardSummary: "Oct 6 – Nov 14 2027 Atlanta cohort", applicationFee: "FREE",
    tags: ["RESIDENCY", "ATLANTA", "USA", "COMMUNITY"],
    intro: ["The Sankofa Artist in Residence programme from Westbrook Legacy Foundation offers 2027 cohorts in the USA combining creative practice, cultural grounding and community connection."],
    sections: [
      { title: "Who can apply", items: ["Artists worldwide (USA-based cohorts)", "Every career stage", "Accessible and trauma-informed programme"] },
      { title: "What you get", items: ["Atlanta cohort: 6 October – 14 November 2027", "End ceremony 13–14 November in Atlanta, GA", "Brief finalist interview required"] },
    ],
    applyUrl: "https://forms.gle/8Ms45hAqZC5nJga1A",
  },
  {
    slug: "rentang-art-lab-batch-3-2027", organizer: "Rentang Art Lab", title: "Rentang Art Residency — Batch 3 (Surabaya)",
    deadline: "Dates under review", deadlineDate: "", availability: "on-hold", location: "Surabaya, Indonesia",
    audience: "Artists, designers, curators, writers, researchers and interdisciplinary practitioners — including Indonesian",
    audiences: ["Individual artists", "Curators", "Writers", "Researchers", "Interdisciplinary practitioners"], type: ["Residencies", "Open Calls"],
    fields: ["Interdisciplinary", "Research", "Curating", "Writing"], rewards: ["Accommodation", "Education"],
    rewardSummary: "Self-funded residency; current dates and application terms under review", applicationFee: "Not confirmed",
    participationFee: "$735/month ($635/month for Southeast Asian participants); current terms require confirmation",
    tags: ["RESIDENCY", "INDONESIA", "ASIA"],
    intro: ["Rentang Art Lab's third batch invites makers to spend time in Surabaya and turn its cultural layers into artistic research."],
    sections: [
      { title: "Who can apply", items: ["Artists, designers, curators, writers, researchers", "Interdisciplinary practitioners", "From anywhere, including Indonesia"] },
      { title: "What you get", items: ["Accommodation", "Curatorial support", "Tour of Surabaya's art ecosystem", "Residency assistant", "Venue for a public programme"] },
      { title: "Application status", items: ["Batch 3 dates and any separate application fee are being verified. This listing is on hold and is not accepting applications through FindArt.", "Monthly participation costs are separate from any application fee; a free application has not been confirmed."] },
    ],
    applyUrl: "https://rentang.art/residency/",
  },
  {
    slug: "vitral-guanajuato-2027", organizer: "Galería Vitral", title: "Vitral Residency 2027 — Guanajuato",
    deadline: "17 March 2027", deadlineDate: "2027-03-17", location: "Guanajuato, Mexico",
    audience: "Artists across visual arts, painting, sculpture, photography and writing (no explicit eligibility criteria)",
    audiences: ["Individual artists", "Writers"], type: ["Residencies", "Open Calls"],
    fields: ["Visual Arts", "Painting", "Sculpture", "Photography", "Writing"], rewards: ["Accommodation", "Mentorship"],
    rewardSummary: "Housing + workspace + mentorship", applicationFee: "20,000 MXN/mo residency fee",
    tags: ["RESIDENCY", "MEXICO", "GUANAJUATO"],
    intro: ["Vitral Residency is a programme from Galería Vitral in Guanajuato that gives artists housing, studio space and mentorship to develop a project within the local arts community."],
    sections: [
      { title: "Who can apply", items: ["Artists across many disciplines"] },
      { title: "What you get", items: ["Housing and workspace", "Mentorship", "Connections to Guanajuato's cultural scene", "Public sharing via Galería Vitral"] },
    ],
    applyUrl: "https://www.colectiva.mx/residencia-vitral",
  },
  {
    slug: "hub-feenix-finland-2027", organizer: "Hub Feenix", title: "Hub Feenix Artist Residency 2027",
    deadline: "1 February 2027", deadlineDate: "2027-02-01", location: "Karjaa, Finland",
    audience: "Visual artists, illustrators, animators, musicians, writers, designers, artisans, journalists, curators and translators",
    audiences: ["Individual artists", "Writers", "Curators"], type: ["Residencies", "Open Calls"],
    fields: ["Visual Arts", "Writing", "Design", "Applied Arts"], rewards: ["Accommodation"],
    rewardSummary: "Private bedroom + studio + Makerspace", applicationFee: "€800/mo residency fee",
    tags: ["RESIDENCY", "FINLAND", "MAKERSPACE"],
    intro: ["Hub Feenix is a non-profit creative and wellbeing centre in a converted former sanatorium in rural Finland, offering residents quiet workspaces, workshops and community events."],
    sections: [
      { title: "Who can apply", items: ["Visual artists, illustrators, animators, musicians, writers, designers", "Artisans, journalists, curators, translators"] },
      { title: "What you get", items: ["Residency 1 April – 31 December 2027", "Private 15m² bedroom + dedicated studio + Makerspace access", "Monthly Meet the Artists sessions", "Gallery exhibition opportunity", "Coordinator support for collaborations and workshops"] },
    ],
    applyUrl: "https://residency.hubfeenix.fi/how-to-apply-to-artist-residency",
  },
  {
    slug: "kalanirvana-one-world-india-2027", organizer: "Kalanirvana", title: "ONE WORLD Residency — Open Call (Bhubaneswar)",
    deadline: "30 November 2026", deadlineDate: "2026-11-30", location: "Bhubaneswar, India",
    audience: "International artists emerging to established — visual arts, photography, film, writing, performance, new media, design, curation, art history",
    audiences: ["Individual artists", "Curators", "Writers"], type: ["Residencies", "Open Calls"],
    fields: ["Visual Arts", "Photography", "Film", "Writing", "Performance", "Design", "Curating"], rewards: ["Accommodation"],
    rewardSummary: "15 days to 6 months; 25–50% fee support possible", applicationFee: "See website",
    tags: ["RESIDENCY", "INDIA", "INTERDISCIPLINARY"],
    intro: ["Kalanirvana's ONE WORLD residency is an artist-run programme in Odisha where international creatives live, work and exchange ideas with local culture and fellow practitioners."],
    sections: [
      { title: "Who can apply", items: ["International artists, emerging to established", "Visual arts, photography, film, writing, performance, new media, design, curation, art history"] },
      { title: "What you get", items: ["Housing included", "Shared studios, practice spaces, Wi-Fi, kitchen access", "Longer stays: open studios, talks, exhibition opportunities", "Project support and networking", "Invitation letter for funding applications", "25–50% residency-fee support possible"] },
    ],
    applyUrl: "https://kalanirvana.com/one-world-residency",
  },
  {
    slug: "seto-art-ako-japan-2027", organizer: "Seto Art Residency (Salt Road Studio)", title: "Seto Art Residency 2027 — Akō, Japan",
    deadline: "30 April 2027", deadlineDate: "2027-04-30", location: "Akō, Japan",
    audience: "International artists across disciplines (painting, mixed media, photography, film, sound, cyanotype, collage, 16mm film)",
    audiences: ["Individual artists"], type: ["Residencies", "Grants & Stipends", "Open Calls"],
    fields: ["Visual Arts", "Photography", "Film", "Sound Art"], rewards: ["Funding", "Accommodation", "Travel"],
    rewardSummary: "$1,000 stipend + roundtrip airfare + accommodation", applicationFee: "$25",
    tags: ["RESIDENCY", "JAPAN", "FULLY FUNDED", "FUNDED"],
    intro: ["Salt Road Studio's inaugural three-week, fully funded residency in Akō, Japan, gives three international artists uninterrupted time to develop new work in a coastal Inland Sea community."],
    sections: [
      { title: "Who can apply", items: ["International artists across disciplines", "Japanese ability not required"] },
      { title: "What you get", items: ["$1,000 stipend (food + local transport)", "Roundtrip airfare", "Accommodation", "No residency fee"] },
    ],
    applyUrl: "https://saltroadstudio.com/application/",
  },
  {
    slug: "a-cobert-moia-barcelona-2027", organizer: "A cobert", title: "A COBERT Art Residency 2027 — Moià",
    deadline: "6 February 2027", deadlineDate: "2027-02-06", location: "Moià, Spain",
    audience: "Artists, researchers and creative practitioners 18+; collectives welcome (no music projects)",
    audiences: ["Individual artists", "Collectives / groups", "Researchers"], type: ["Residencies", "Open Calls"],
    fields: ["Visual Arts", "Design", "Interdisciplinary"], rewards: ["Accommodation"],
    rewardSummary: "28m² working space with garden + private balcony", applicationFee: "€60.50/day residency fee",
    tags: ["RESIDENCY", "BARCELONA", "SPAIN", "RURAL"],
    intro: ["A small-scale residency in Moià, near Barcelona, offering a working studio and accommodation for creative practitioners across many disciplines."],
    sections: [
      { title: "Who can apply", items: ["Artists, researchers and creative practitioners 18+", "Collectives welcome", "No music projects"] },
      { title: "What you get", items: ["Housing included", "1–8 week stays (March–October)", "2–4 residents at a time", "28m² working space with garden access and private balcony", "15-day stay: 5% discount; 15+ days: 10%"] },
    ],
    applyUrl: "https://www.acobert.cat/residencies-de-pagament/",
  },
  {
    slug: "creekside-ou-gallery-vancouver-2027", organizer: "The Ou Gallery", title: "Creekside Residency 2027 — Vancouver Island",
    deadline: "17 December 2026", deadlineDate: "2026-12-17", location: "North Cowichan, Canada",
    audience: "Emerging and established writers, painters, photographers, textile and 2D artists",
    audiences: ["Individual artists", "Writers"], type: ["Residencies", "Open Calls"],
    fields: ["Painting", "Photography", "Textile", "Writing"], rewards: ["Accommodation"],
    rewardSummary: "Residency and writing retreat", applicationFee: "FREE",
    tags: ["RESIDENCY", "VANCOUVER ISLAND", "CANADA"],
    intro: ["A small, process-focused residency and writing retreat set in a historic boatbuilding workshop in the Cowichan Valley."],
    sections: [
      { title: "Who can apply", items: ["Emerging and established writers, painters, photographers, textile and 2D artists"] },
      { title: "What you get", items: ["Two- or four-week stay", "Up to four artists at a time", "No application fee"] },
    ],
    applyUrl: "https://www.theougallery.com/residencyretreat",
  },
  {
    slug: "arthaus-havana-2027", organizer: "Arthaus Residency", title: "Arthaus Self-Directed Residency — Havana, Cuba",
    deadline: "17 December 2026", deadlineDate: "2026-12-17", location: "Havana, Cuba",
    audience: "International artists across disciplines — visual arts, performance, music, writing, new media",
    audiences: ["Individual artists", "Writers"], type: ["Residencies", "Open Calls"],
    fields: ["Visual Arts", "Performance", "Writing", "Sound Art"], rewards: ["Accommodation", "Exhibition"],
    rewardSummary: "Private room + Casa Arthaus exhibition space", applicationFee: "€500 / 2 weeks or €650 / month",
    tags: ["RESIDENCY", "CUBA", "SELF-DIRECTED"],
    intro: ["Arthaus Residency is a self-directed art residency in Havana, founded in 2016, offering international artists private housing, a studio and an exhibition space for developing projects."],
    sections: [
      { title: "Who can apply", items: ["International artists across disciplines", "Up to four residents; partners allowed"] },
      { title: "What you get", items: ["Private room or independent studio", "Use of the 54m² Casa Arthaus exhibition space", "Final event (exhibition, talk, workshop or screening)", "Gallery and studio visits + curatorial support + portfolio review", "Airport transfer coordination", "Invitation letter for external funding"] },
    ],
    applyUrl: "https://linktr.ee/arthausartistresidencyhavana",
  },
  {
    slug: "we-che-patagonia-2027", organizer: "We-Che Art Residency", title: "We-Che Nature Art Residency — Patagonia",
    deadline: "17 December 2026", deadlineDate: "2026-12-17", location: "Trevelin, Argentina",
    audience: "International, nature-focused artists, writers and creative searchers — emerging or established",
    audiences: ["Individual artists", "Writers"], type: ["Residencies", "Open Calls"],
    fields: ["Writing", "Drawing", "Visual Arts", "Interdisciplinary"], rewards: ["Accommodation"],
    rewardSummary: "Patagonia residency with private facilities", applicationFee: "$350/week – $1,300/month",
    tags: ["RESIDENCY", "PATAGONIA", "ARGENTINA", "NATURE"],
    intro: ["An artist-run residency near Trevelin that describes itself as 'most austral Art Residency', offering a quiet, nature-focused workspace in Patagonia."],
    sections: [
      { title: "Who can apply", items: ["International, nature-focused artists, writers and creative searchers", "Emerging or established", "Any discipline that fits the residency's structures and facilities"] },
      { title: "What you get", items: ["Private room, private bathroom, private desk", "Shared kitchen, laundry, interior and exterior workspace, library", "Free wifi", "Up to 3 (max 4) artists at a time", "Book-project programme available at $1,600/month"] },
    ],
    applyUrl: "https://wecheartresidency.ovh/contact/",
  },
  {
    slug: "helene-wurlitzer-taos-2028", organizer: "Helene Wurlitzer Foundation", title: "Helene Wurlitzer Residency 2028 — Taos",
    deadline: "17 December 2026", deadlineDate: "2026-12-17", location: "Taos, United States",
    audience: "Visual, literary and musical artists",
    audiences: ["Individual artists", "Writers"], type: ["Residencies", "Open Calls"],
    fields: ["Visual Arts", "Writing", "Sound Art"], rewards: ["Accommodation"],
    rewardSummary: "3-month Taos residency with housing", applicationFee: "$30",
    tags: ["RESIDENCY", "TAOS", "USA"],
    intro: ["The Helene Wurlitzer Foundation offers a three-month residency in the high desert of Taos, where artists can focus on their work without performance expectations."],
    sections: [
      { title: "Who can apply", items: ["Visual, literary and musical artists"] },
      { title: "What you get", items: ["Three months in Taos, NM", "Housing included", "No performance expectations"] },
    ],
    applyUrl: "https://wurlitzerfoundation.org/apply",
  },
  // --- User curated batch 2026-11-09: 4 further prizes/awards/commissions ---
  {
    deadlineTimeZone: "Europe/London",
    deadlineAt: "2026-12-01T22:00:00Z",
    slug: "npg-herbert-smith-freehills-kramer-portrait-award-2027", organizer: "National Portrait Gallery (Herbert Smith Freehills Kramer)",
    title: "Herbert Smith Freehills Kramer Portrait Award 2027",
    deadline: "1 December 2026, 22:00 UK time", deadlineDate: "2026-12-01", location: "London, United Kingdom",
    audience: "Artists aged 18+ worldwide working in painting, specifically contemporary portraiture; works painted from life or photographic reference in the last year",
    audiences: ["Individual artists"], type: ["Awards & Prizes", "Exhibitions", "Open Calls"],
    fields: ["Painting", "Portrait"], rewards: ["Cash Prize", "Exhibition"],
    rewardSummary: "£35,000 First Prize + NPG exhibition", applicationFee: "£40; concessions and exemptions available",
    tags: ["PRIZE", "PORTRAIT", "PAINTING", "LONDON"],
    intro: ["The Herbert Smith Freehills Kramer Portrait Award is one of the most prestigious international portrait painting prizes, culminating in an annual exhibition at the National Portrait Gallery in London. The 2027 edition offers a £35,000 First Prize plus commission opportunities and additional awards."],
    sections: [
      { title: "Who can apply", items: ["Artists aged 18 or over, from any country", "Painters working in contemporary portraiture", "Works created in the past year (from life or photographic reference)"] },
      { title: "What you get", items: ["£35,000 First Prize", "Exhibition at the National Portrait Gallery, London", "Commission opportunities with the winner's sitter selection", "Additional prizes for runner-up positions"] },
    ],
    applyUrl: "https://www.npg.org.uk/whatson/exhibitions/2027/herbert-smith-freehills-kramer-portrait-award-2027",
  },
  {
    slug: "gottlieb-foundation-individual-support-grant-2027", organizer: "Adolph & Esther Gottlieb Foundation",
    title: "Gottlieb Foundation Individual Support Grant 2027",
    deadline: "15 January 2027", deadlineDate: "2027-01-15", location: "International",
    audience: "Mature painters, sculptors and printmakers with at least 20 years of committed studio practice in a mature phase of their work; demonstrated financial need",
    audiences: ["Individual artists", "Mid-career / established artists"], type: ["Grants & Stipends", "Open Calls"],
    fields: ["Painting", "Sculpture", "Printmaking"], rewards: ["Funding"],
    rewardSummary: "$25,000 unrestricted grant", applicationFee: "FREE",
    tags: ["GRANT", "MID-CAREER", "PAINTING", "SCULPTURE", "FUNDED"],
    intro: ["The Adolph & Esther Gottlieb Foundation awards unrestricted Individual Support Grants to mature painters, sculptors and printmakers whose studio practice spans at least 20 years. The grant is designed for artists in serious need of financial assistance while continuing to work in a mature phase of their practice."],
    sections: [
      { title: "Who can apply", items: ["Painters, sculptors and printmakers", "At least 20 years of committed studio practice", "Mature phase of work", "Demonstrated financial need"] },
      { title: "What you get", items: ["$25,000 unrestricted grant", "No restrictions on how funds are used", "Awarded annually to individuals worldwide"] },
    ],
    applyUrl: "https://www.gottliebfoundation.org/individual-support-grant-1",
  },
  {
    slug: "royal-society-sculptors-first-plinth-2027", organizer: "Royal Society of Sculptors",
    title: "First Plinth Public Art Award 2027",
    deadline: "12 January 2027, 17:00 GMT (London)", deadlineDate: "2027-01-12",
    deadlineAt: "2027-01-12T17:00:00+00:00", deadlineTimeZone: "Europe/London", location: "United Kingdom",
    audience: "Sculptors worldwide, of any age and nationality, who are not yet established in public art and have not won a public-space commission competition valued above £20,000",
    audiences: ["Individual artists", "Emerging / young artists"], type: ["Awards & Prizes", "Commissions", "Open Calls"],
    fields: ["Sculpture", "Public Art"], rewards: ["Funding", "Production", "Exhibition"],
    rewardSummary: "£20,000 production award + public plinth commission", applicationFee: "£34 (£24 for RSS members), non-refundable",
    tags: ["PRIZE", "SCULPTURE", "PUBLIC ART", "COMMISSION", "UK", "FUNDED"],
    intro: ["First Plinth is the Royal Society of Sculptors' flagship public art award, giving one artist a £20,000 production budget to realise a major new outdoor sculpture on a prominent public plinth in the UK. A platform for sculptors to make large-scale, publicly-sited work."],
    sections: [
      { title: "Who can apply", items: ["Artists working in three dimensions, of any age and nationality and based in any country; RSS members and non-members are eligible.", "Applicants must not yet be recognised as public-art practitioners and must not have won an open or closed competition for a public-space commission valued above £20,000.", "For applicants with formal training, at least three years of post-graduate experience is expected.", "Shortlisted artists must attend the interview and evening announcement on 24 April 2027."] },
      { title: "What you get", items: ["£20,000 production award", "Realisation of a major new public sculpture on the plinth", "Significant public visibility and press coverage", "Mentorship and curatorial support from the Royal Society of Sculptors"] },
      { title: "Application fee and deadline", items: ["The application fee is £34 for non-members or £24 for members of the Royal Society of Sculptors. The fee is non-refundable.", "Apply through CuratorSpace by 12 January 2027 at 17:00 London time (GMT / UTC+0)."] },
    ],
    sourceUrl: "https://sculptors.org.uk/awards/first-plinth-public-art-award",
    applyUrl: "https://www.curatorspace.com/opportunities/detail/first-plinth-public-art-award--royal-society-of-sculptors/11261?active=submit",
  },
  {
    slug: "code-art-palo-alto-lytton-plaza-2027", organizer: "City of Palo Alto Public Art Program",
    availability: "closed",
    title: "Code:ART 2027 — Lytton Plaza Installation",
    deadline: "16 November 2026, 23:59 PST", deadlineDate: "2026-11-16", location: "Palo Alto, United States",
    audience: "Individual artists and artist teams; artists aged 18+ (team: at least one 18+ able to contract with the City); no prior Code:ART commission in current cycle",
    audiences: ["Individual artists", "Collectives / groups"], type: ["Commissions", "Open Calls"],
    fields: ["New Media", "Digital", "Public Art", "Installation"], rewards: ["Funding", "Production", "Exhibition"],
    rewardSummary: "$20,000 project budget — single centrepiece commission", applicationFee: "FREE",
    tags: ["COMMISSION", "PUBLIC ART", "DIGITAL", "USA", "FUNDED"],
    intro: ["A separate, higher-budget Code:ART 2027 track from the City of Palo Alto: one centrepiece interactive installation at Lytton Plaza during the festival (13–16 October 2027, 6–10 pm nightly). Artists may propose existing work adaptable to the plaza or submit qualifications with a new concept for its specific site."],
    sections: [
      { title: "Who can apply", items: ["Individual artists and artist teams nationally and internationally", "Must be 18+ (for teams, at least one member 18+ able to contract with the City)", "Only one commission across the two Code:ART calls (Interactive Media + Lytton Plaza) per cycle"] },
      { title: "What you get", items: ["$20,000 project budget for the Lytton Plaza centrepiece installation", "Prime festival placement at Lytton Plaza in downtown Palo Alto", "Temporary exhibition during Code:ART (13–16 October 2027, 6–10 pm nightly)"] },
    ],
    applyUrl: "https://cpapublicart.slideroom.com/",
  },
];

type ImportedOpportunityKind =
  | "open-call"
  | "residency"
  | "grant"
  | "prize"
  | "commission"
  | "job"
  | "collaboration"
  | "fellowship"
  | "development";

const IMPORTED_OPPORTUNITY_PROFILES: Record<
  ImportedOpportunityKind,
  Pick<Opportunity, "type" | "fields" | "rewards" | "tags">
> = {
  "open-call": {
    type: ["Open Calls"],
    fields: ["Visual Arts"],
    rewards: ["Exhibition"],
    tags: ["OPEN CALL"],
  },
  residency: {
    type: ["Residencies", "Open Calls"],
    fields: ["Interdisciplinary"],
    rewards: ["Accommodation", "Production"],
    tags: ["RESIDENCY"],
  },
  grant: {
    type: ["Grants & Stipends", "Open Calls"],
    fields: ["Visual Arts"],
    rewards: ["Funding"],
    tags: ["GRANT"],
  },
  prize: {
    type: ["Awards & Prizes", "Open Calls"],
    fields: ["Visual Arts"],
    rewards: ["Cash Prize"],
    tags: ["AWARD"],
  },
  commission: {
    type: ["Commissions", "Open Calls"],
    fields: ["Interdisciplinary"],
    rewards: ["Funding", "Production"],
    tags: ["COMMISSION"],
  },
  job: {
    type: ["Jobs"],
    fields: ["Visual Arts"],
    rewards: ["Other"],
    tags: ["JOB"],
  },
  collaboration: {
    type: ["Collaborations", "Open Calls"],
    fields: ["Interdisciplinary"],
    rewards: ["Publication"],
    tags: ["COLLABORATION"],
  },
  fellowship: {
    type: ["Awards & Prizes", "Open Calls"],
    fields: ["Research"],
    rewards: ["Funding", "Mentorship"],
    tags: ["FELLOWSHIP"],
  },
  development: {
    type: ["Education", "Open Calls"],
    fields: ["Interdisciplinary"],
    rewards: ["Education", "Mentorship"],
    tags: ["PROFESSIONAL DEVELOPMENT"],
  },
};

function importedOpportunity(
  input: Pick<
    Opportunity,
    "slug" | "organizer" | "title" | "deadline" | "deadlineDate" | "location" | "audience" | "intro" | "applyUrl"
  > & {
    kind: ImportedOpportunityKind;
    availability?: Opportunity["availability"];
    audiences?: string[];
    applicationFee?: string;
    rewardSummary?: string;
    tags?: string[];
    fields?: string[];
  },
): Opportunity {
  const profile = IMPORTED_OPPORTUNITY_PROFILES[input.kind];
  return {
    slug: input.slug,
    organizer: input.organizer,
    title: input.title,
    deadline: input.deadline,
    deadlineDate: input.deadlineDate,
    availability: input.availability,
    location: input.location,
    audience: input.audience,
    audiences: input.audiences ?? ["Individual artists"],
    type: profile.type,
    fields: input.fields ?? profile.fields,
    rewards: profile.rewards,
    rewardSummary: input.rewardSummary ?? "See application details",
    applicationFee: input.applicationFee ?? "See website",
    tags: [...profile.tags, ...(input.tags ?? [])],
    intro: input.intro,
    sections: [
      { title: "Who can apply", items: [input.audience] },
      {
        title: "Application",
        items: [
          `Deadline: ${input.deadline}`,
          "Read the application page for full eligibility and submission requirements.",
        ],
      },
    ],
    applyUrl: input.applyUrl,
  };
}

// Additional organiser calls. Existing matching records above are excluded.
const IMPORTED_OPPORTUNITIES: Opportunity[] = [
  importedOpportunity({ slug: "francois-daulte-research-grant-2026", organizer: "Fabre Museum", title: "François Daulte Research Grant 2026", deadline: "30 November 2026", deadlineDate: "2026-11-30", location: "Montpellier, France", audience: "Postdoctoral researchers working in art history and related fields", kind: "grant", tags: ["RESEARCH", "ART HISTORY"], fields: ["Research", "Writing"], rewardSummary: "€10,000 research grant", applicationFee: "FREE", intro: ["The Fabre Museum supports original postdoctoral art-historical research engaging its collections and archives."], applyUrl: "https://www.museefabre.fr/appel-candidature-bourse-francois-daulte" }),
  importedOpportunity({
    availability: "rolling", slug: "saikoneon-artist-residence-2026", organizer: "SAIKONEON", title: "SAIKONEON Artist-in-Residence 2026", deadline: "Rolling applications throughout the year", deadlineDate: "", location: "Yamanashi, Japan", audience: "Individuals and groups across visual art, design, literature, performance, music and manga", audiences: ["Individual artists", "Collectives / groups"], kind: "residency", tags: ["ASIA", "INTERDISCIPLINARY"], applicationFee: "See website", intro: ["A year-round residency near Lake Saiko and Mount Fuji supporting research, creation and exchange across disciplines."], applyUrl: "https://saikoneon.com/apply/" }),
  importedOpportunity({ slug: "global-open-call-season-4-belonging", organizer: "Art Coordinate", title: "Global open call- Season 4 Belonging", deadline: "1 December 2026", deadlineDate: "2026-12-01", location: "International", audience: "Teenagers aged 13–17 working across art, culture and innovation", kind: "prize", tags: ["YOUTH", "EDUCATION", "PERFORMANCE"], fields: ["Visual Arts", "Performance", "Digital"], intro: ["An international open call around belonging for young artists, with education, workshops, exhibitions, awards and public dialogue."], applyUrl: "https://teenartawards.com/" }),
  importedOpportunity({ slug: "future-focus-artist-call-out-2026", organizer: "Positive Life Workshops CIC", title: "Artist Call-Out: Future Focus", deadline: "20 December 2026", deadlineDate: "2026-12-20", location: "St Helens, United Kingdom", audience: "Artists and community groups able to lead inclusive creative workshops", audiences: ["Individual artists", "Collectives / groups"], kind: "collaboration", tags: ["COMMUNITY", "SOCIAL PRACTICE"], fields: ["Social Practice", "Interdisciplinary"], rewardSummary: "£750 for three sessions", intro: ["Positive Life Workshops seeks artists to lead creative workshops exploring wellbeing, resilience and community connection."], applyUrl: "https://forms.gle/StgcyHH92Ut2asxP9" }),
  importedOpportunity({ slug: "nars-international-residency-2026", organizer: "NARS Foundation", title: "NARS International Residency Program", deadline: "31 December 2026", deadlineDate: "2026-12-31", location: "Brooklyn, United States", audience: "Emerging and mid-career artists working in any discipline", kind: "residency", tags: ["STUDIO SPACE", "MENTORSHIP", "EXHIBITION"], rewardSummary: "Studio, curatorial support and public programming", applicationFee: "US$35", intro: ["NARS Foundation offers three-, six- and twelve-month residencies with studio access, studio visits and an international artistic community."], applyUrl: "https://www.narsfoundation.org/residencies" }),
  importedOpportunity({ slug: "nicola-arts-open-call-2026", organizer: "NICOLA Arts", title: "Open Call for Artists", deadline: "31 December 2026", deadlineDate: "2026-12-31", location: "United Kingdom", audience: "Artists and creatives proposing workshops, talks, performances, readings and participatory events", kind: "open-call", tags: ["COMMUNITY", "PERFORMANCE", "WORKSHOPS"], fields: ["Performance", "Social Practice"], intro: ["NICOLA Arts invites proposals for intimate creative and participatory events in its gallery space."], applyUrl: "https://docs.google.com/forms/d/e/1FAIpQLScIAvU10bkVmU6kS3BBxELNpqLby-dbD_PwSxKE5dhiEi-mIw/viewform?usp=publish-editor" }),
  // Pollock-Krasner accepts applications year-round — there is no fixed
  // submission deadline per the foundation's own `how-to-apply` page.
  importedOpportunity({
    availability: "rolling", slug: "pollock-krasner-artist-grants", organizer: "Pollock-Krasner Foundation", title: "Pollock-Krasner Foundation Artist Grants", deadline: "Rolling applications — no fixed deadline", deadlineDate: "", location: "International", audience: "Professional visual artists working in painting, sculpture or works on paper with an active exhibition record", kind: "grant", tags: ["PAINTING", "SCULPTURE", "FUNDING", "ROLLING"], fields: ["Painting", "Sculpture"], rewardSummary: "Grants up to $50,000", applicationFee: "FREE", intro: ["Pollock-Krasner Foundation provides unrestricted grants for professional visual artists' materials, studios, exhibitions and living expenses. Applications are accepted on a rolling basis throughout the year — there is no fixed submission deadline."], applyUrl: "https://www.pkf.org/how-to-apply/" }),
  importedOpportunity({ slug: "revart-artist-interview-2026", organizer: "RevArt", title: "RevArt Artist Interview 2026", deadline: "31 December 2026", deadlineDate: "2026-12-31", location: "Online", audience: "Artists of all backgrounds and career stages", kind: "collaboration", tags: ["PUBLICATION", "EDITORIAL"], fields: ["Writing", "Visual Arts"], rewardSummary: "Featured interview and promotion", intro: ["RevArt invites artists to share their creative journeys through a featured interview on its website, newsletter and social channels."], applyUrl: "https://airtable.com/appVBqyF9L6JTM6EI/pagh1TfE1JhIXQEjV/form" }),
  importedOpportunity({ slug: "international-mute-photo-festival-2027", organizer: "Photonisos Arts & Culture NPO", title: "International Mute Photo Festival", deadline: "30 April 2027", deadlineDate: "2027-04-30", location: "Europe", audience: "Photographers worldwide working with children's thermal print cameras", kind: "open-call", tags: ["PHOTOGRAPHY", "EXHIBITION"], fields: ["Photography"], intro: ["The first International Mute Photo Festival invites photographic series made exclusively with children's thermal print cameras under the theme Nature ate the pixels."], applyUrl: "https://linktr.ee/mutephotofestival" }),
  // --- Additional organiser batch 2026-09-11 (7 new records from artist-opportunities index) ---
  // --- Additional organiser batch 2 (13 records, Sep 28 – Oct 31 2026 deadlines) ---
];

export const OPPORTUNITIES: Opportunity[] = [
  ...DECEMBER_30_OPPORTUNITIES,
  ...DECEMBER_21_OPPORTUNITIES,
  ...DECEMBER_18_OPPORTUNITIES,
  ...DECEMBER_14_OPPORTUNITIES,
  ...CURATED_OPPORTUNITIES,
  ...IMPORTED_OPPORTUNITIES,
  ...ORGANIZER_OPPORTUNITIES,
];
