"use client";

import { december21IndexEntries } from "@/data/indexDecember21";

import { useMemo, useState } from "react";
import { Header } from "./Header";
import { IndexImageCarousel } from "./IndexImageCarousel";
import { LazyBannerVideo } from "./LazyBannerVideo";
import { LayoutGlyphs, LayoutSection, MobileFilterSheet } from "./MobileFilterSheet";
import { HeartIcon, useSavedExhibitions } from "./SavedExhibitions";

type ViewMode = "grid" | "list";
type Density = "normal" | "dense";

type IndexEntry = {
  name: string;
  href: string;
  subtitle: string;
  kind: "video" | "carousel";
  media: string | string[];
  poster?: string;
  fit?: "cover" | "contain";
};

const ENTRIES: IndexEntry[] = [
  ...december21IndexEntries,
  {"name":"KARIM BOUMJIMAR","href":"https://karimboumjimar.com/","subtitle":"karimboumjimar.com","kind":"video","media":"/directory/karim-boumjimar-20261221.web.mp4","poster":"/directory/karim-boumjimar-20261221.poster.webp"},
  {
    name: "OLAFUR ELIASSON",
    href: "https://olafureliasson.net/",
    subtitle: "olafureliasson.net",
    kind: "video",
    media: "/directory/olafur-eliasson.web.mp4",
    poster: "/directory/olafur-eliasson.webp",
  },
  {
    name: "HOLLY HENDRY",
    href: "https://hollyhendry.com/",
    subtitle: "hollyhendry.com",
    kind: "video",
    media: "/directory/holly-hendry.web.mp4",
    poster: "/directory/holly-hendry.webp",
  },
  {
    name: "CHIHARU SHIOTA",
    href: "https://www.chiharu-shiota.com/",
    subtitle: "chiharu-shiota.com",
    kind: "video",
    media: "/directory/chiharu-shiota.web.mp4",
    poster: "/directory/chiharu-shiota.webp",
  },
  {
    name: "NIKA NEELOVA",
    href: "https://www.nikaneelova.com/",
    subtitle: "nikaneelova.com",
    kind: "video",
    media: "/directory/nika-neelova.web.mp4",
    poster: "/directory/nika-neelova.webp",
  },
  {
    name: "GEUMHYUNG JEONG",
    href: "https://geumhyungjeong.com/",
    subtitle: "geumhyungjeong.com",
    kind: "video",
    media: "/directory/geumhyung-jeong.web.mp4",
    poster: "/directory/geumhyung-jeong.webp",
  },
  {
    name: "CARLIER | GEBAUER",
    href: "https://www.carliergebauer.com/",
    subtitle: "carliergebauer.com",
    kind: "video",
    media: "/directory/carlier-gebauer.web.mp4",
    poster: "/directory/carlier-gebauer.webp",
  },
  {
    name: "MOTHER’S TANKSTATION",
    href: "https://www.motherstankstation.com/",
    subtitle: "motherstankstation.com",
    kind: "video",
    media: "/directory/mothers-tankstation.web.mp4",
    poster: "/directory/mothers-tankstation.webp",
  },
  {
    name: "MARGUERITE HUMEAU",
    href: "https://margueritehumeau.com/",
    subtitle: "margueritehumeau.com",
    kind: "video",
    media: "/directory/marguerite-humeau.web.mp4",
    poster: "/directory/marguerite-humeau.webp",
  },
  {
    name: "KATJA NOVITSKOVA",
    href: "https://www.katjanovitskova.com/",
    subtitle: "katjanovitskova.com",
    kind: "video",
    media: "/directory/katja-novitskova.web.mp4",
    poster: "/directory/katja-novitskova.webp",
  },
  {
    name: "SOFT OPENING",
    href: "https://www.softopening.london/",
    subtitle: "softopening.london",
    kind: "video",
    media: "/directory/soft-opening.web.mp4",
    poster: "/directory/soft-opening.webp",
  },
  {
    name: "SOFIA CRESPO",
    href: "https://sofiacrespo.com/",
    subtitle: "sofiacrespo.com",
    kind: "video",
    media: "/directory/sofia-crespo.web.mp4",
    poster: "/directory/sofia-crespo.webp",
  },
  {
    name: "THEO TRIANTAFYLLIDIS",
    href: "https://slimetech.org/",
    subtitle: "slimetech.org",
    kind: "video",
    media: "/directory/slimetech.web.mp4",
    poster: "/directory/slimetech.webp",
  },
  {
    name: "JENNA SUTELA",
    href: "https://jennasutela.com/",
    subtitle: "jennasutela.com",
    kind: "video",
    media: "/directory/jenna-sutela.web.mp4",
    poster: "/directory/jenna-sutela.webp",
  },
  {
    name: "ALEXANDRA DAISY GINSBERG",
    href: "https://www.daisyginsberg.com/",
    subtitle: "daisyginsberg.com",
    kind: "video",
    media: "/directory/daisy-ginsberg.web.mp4",
    poster: "/directory/daisy-ginsberg.webp",
  },
  {
    name: "IRENE MOLINA",
    href: "https://irenemolina.xyz/",
    subtitle: "irenemolina.xyz",
    kind: "video",
    media: "/directory/irenemolina.web.mp4",
    poster: "/directory/irenemolina.poster.webp",
  },
  {
    name: "STINE DEJA",
    href: "https://stinedeja.com/",
    subtitle: "stinedeja.com",
    kind: "video",
    media: "/directory/stinedeja.web.mp4",
    poster: "/directory/stinedeja.poster.webp",
  },
  {
    name: "INSIDE JOB",
    href: "https://ulalucinska.com/",
    subtitle: "ulalucinska.com",
    kind: "video",
    media: "/directory/inside-job.web.mp4",
    poster: "/directory/inside-job.poster.webp",
  },
  {
    name: "NATHAN CARÊME",
    href: "https://nathancareme.fr/",
    subtitle: "nathancareme.fr",
    kind: "video",
    media: "/directory/nathancareme.web.mp4",
    poster: "/directory/nathancareme.poster.webp",
  },
  {
    name: "RUBY CHEN",
    href: "https://www.rubyljchen.com/",
    subtitle: "rubyljchen.com",
    kind: "video",
    media: "/directory/rubychen.web.mp4",
    poster: "/directory/rubychen.poster.webp",
  },
  {
    name: "IVANA BASIC",
    href: "https://www.ivanabasic.com/",
    subtitle: "ivanabasic.com",
    kind: "carousel",
    fit: "contain",
    media: [
      "/directory/ivana.webp",
      "/directory/ivana1.webp",
      "/directory/ivana2.webp",
      "/directory/ivana3.webp",
      "/directory/ivana4.webp",
    ],
  },
  {
    name: "JULIA BELOVA",
    href: "https://www.juliabelova.com/",
    subtitle: "juliabelova.com",
    kind: "video",
    media: "/directory/juliabelova.web.mp4",
    poster: "/directory/juliabelova.poster.webp",
  },
  {
    name: "ANDREA FERRERO",
    href: "https://www.andrea-ferrero.com/",
    subtitle: "andrea-ferrero.com",
    kind: "video",
    media: "/directory/andrea-ferrero.web.mp4",
    poster: "/directory/andrea-ferrero.poster.webp",
  },
  {
    name: "ANGELIKA PUFF",
    href: "https://angelikapuff.com/",
    subtitle: "angelikapuff.com",
    kind: "video",
    media: "/directory/angelikapuff.web.mp4",
    poster: "/directory/angelikapuff.poster.webp",
  },
  {
    name: "TAEWON AHN",
    href: "https://irupp.kr/",
    subtitle: "irupp.kr",
    kind: "video",
    media: "/directory/taewon.web.mp4",
    poster: "/directory/taewon.poster.webp",
  },
  {
    name: "AGNES QUESTIONMARK",
    href: "https://www.agnesquestionmark.com/",
    subtitle: "agnesquestionmark.com",
    kind: "video",
    media: "/directory/agnesquestionmark.web.mp4",
    poster: "/directory/agnesquestionmark.poster.webp",
  },
];

function DensityToggle({ density, onCycle }: { density: Density; onCycle: () => void }) {
  const isActive = density === "dense";
  return (
    <button
      type="button"
      onClick={onCycle}
      aria-label={`Feed density: ${density}. Tap to cycle.`}
      className={`flex h-11 w-11 shrink-0 items-center justify-center transition duration-200 ease-out ${
        isActive ? "text-neutral-900" : "text-neutral-500 hover:text-neutral-700"
      }`}
    >
      <svg
        width={16}
        height={16}
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="square"
        aria-hidden="true"
        className={`transition-transform duration-300 ease-out ${density === "dense" ? "rotate-90" : "rotate-0"}`}
      >
        <line x1="3" y1="3" x2="3" y2="13" />
        <line x1="8" y1="3" x2="8" y2="13" />
        <line x1="13" y1="3" x2="13" y2="13" />
      </svg>
    </button>
  );
}

export function DirectoryArchiveView() {
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [density, setDensity] = useState<Density>("normal");
  const [query, setQuery] = useState("");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return ENTRIES;
    return ENTRIES.filter((entry) =>
      entry.name.toLowerCase().includes(q) || entry.subtitle.toLowerCase().includes(q)
    );
  }, [query]);

  const gridColsClass =
    density === "dense"
      ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-2"
      : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3";

  return (
    <main className="min-h-screen overflow-x-hidden bg-white pt-[65px]">
      <Header />
      <section className="px-5 pb-24 pt-6 md:px-8 md:pt-6 lg:px-12">
        <div className="mb-6 flex items-baseline justify-between gap-5 md:mb-8">
          <h1 className="editorial-serif max-w-3xl break-words text-[clamp(1rem,2vw,1.4rem)] leading-[1.15] tracking-[-0.02em] text-neutral-800">
            Discover how artists, galleries and institutions present their work online.
          </h1>
          <div className="hidden shrink-0 md:block">
            <DensityToggle
              density={density}
              onCycle={() =>
                setDensity((current) => (current === "normal" ? "dense" : "normal"))
              }
            />
          </div>
        </div>

        {visible.length === 0 ? (
          <p className="py-24 text-center text-[11px] uppercase tracking-[0.2em] text-neutral-500">
            Nothing matches this search
          </p>
        ) : viewMode === "grid" ? (
          <div className={`mt-10 grid gap-x-8 gap-y-14 ${gridColsClass}`}>
            {visible.map((entry, index) => (
              <DirectoryCard key={entry.name} entry={entry} priority={index < 3} />
            ))}
          </div>
        ) : (
          <div className="mt-8 border-t border-[var(--border)]">
            {visible.map((entry) => (
              <DirectoryRow key={entry.name} entry={entry} />
            ))}
          </div>
        )}
      </section>
      <MobileFilterSheet
        open={mobileFiltersOpen}
        onClose={() => setMobileFiltersOpen(false)}
        searchValue={query}
        onSearchChange={setQuery}
        searchPlaceholder="Search websites"
        onClearAll={() => {
          setQuery("");
          setDensity("normal");
          setViewMode("grid");
        }}
        resultCount={visible.length}
      >
        <LayoutSection<Density>
          value={density}
          onChange={setDensity}
          options={[
            { id: "normal", label: "Comfortable grid", glyph: LayoutGlyphs.gridNormal },
            { id: "dense", label: "Dense grid", glyph: LayoutGlyphs.gridDense },
          ]}
        />
      </MobileFilterSheet>
    </main>
  );
}

function DirectoryCard({ entry, priority }: { entry: IndexEntry; priority: boolean }) {
  const savedKey = `directory:${entry.href}`;
  const { isSaved, toggleSaved } = useSavedExhibitions();
  const saved = isSaved(savedKey);
  return (
    <article className="group relative min-w-0">
      <a
        href={entry.href}
        target="_blank"
        rel="noopener noreferrer"
        className="block"
      >
        <div className="relative aspect-[2/1] overflow-hidden rounded bg-neutral-100 md:rounded-none">
          {entry.kind === "video" ? (
            <LazyBannerVideo
              src={entry.media as string}
              poster={entry.poster!}
              alt={`${entry.name} website preview`}
              priority={priority}
              visibleRatio={0.5}
              fit={entry.fit ?? "cover"}
              className={entry.fit === "contain" ? undefined : "transition-transform duration-500 ease-out md:group-hover:scale-[1.025]"}
            />
          ) : (
            <IndexImageCarousel
              images={entry.media as string[]}
              alt={entry.name}
              fit={entry.fit ?? "cover"}
            />
          )}
        </div>
        <div className="archive-card-copy pt-5">
          <h2 className="editorial-serif break-words text-[clamp(0.9rem,4vw,1.3rem)] leading-[1.08] tracking-[-0.035em] md:text-[clamp(1rem,1.7vw,1.65rem)] md:leading-[1.02]">
            {entry.name}
            <span className="ml-2 inline-block align-[0.15em] text-[0.6em]">&#8599;</span>
          </h2>
          <p className="mt-2 text-[0.85em] uppercase tracking-[0.2em] text-[#888] md:text-[11px] md:tracking-[0.18em] md:text-neutral-500">
            {entry.subtitle}
          </p>
        </div>
      </a>
      <button
        type="button"
        aria-label={saved ? `Remove ${entry.name} from saved` : `Save ${entry.name}`}
        aria-pressed={saved}
        onClick={(event) => {
          event.preventDefault();
          event.stopPropagation();
          toggleSaved(savedKey);
        }}
        className={`absolute right-3 top-3 z-10 hidden h-9 w-9 items-center justify-center rounded-md border border-neutral-300 bg-white/85 text-neutral-900 shadow-sm backdrop-blur-sm transition-opacity duration-200 focus-visible:opacity-100 focus-visible:outline-none md:flex ${
          saved ? "opacity-100" : "opacity-0 group-hover:opacity-100"
        }`}
      >
        <HeartIcon filled={saved} className="h-4 w-4" />
      </button>
    </article>
  );
}

function DirectoryRow({ entry }: { entry: IndexEntry }) {
  return (
    <a
      href={entry.href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex items-baseline justify-between gap-6 border-b border-[var(--border)] px-2 py-6 transition-colors duration-200 hover:bg-neutral-50 md:px-3"
    >
      <h3 className="editorial-serif break-words text-[clamp(1rem,2.4vw,1.5rem)] leading-[1.05] tracking-[-0.02em] transition-opacity group-hover:opacity-70">
        {entry.name}
        <span className="ml-2 inline-block align-[0.15em] text-[0.55em] text-neutral-500">&#8599;</span>
      </h3>
      <span className="shrink-0 text-[11px] uppercase tracking-[0.18em] text-neutral-500">
        {entry.subtitle}
      </span>
    </a>
  );
}
