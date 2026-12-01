"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Header } from "./Header";
import { resources, RESOURCE_FILTERS, type ResourceFilter } from "@/data/resources";

export function ResourcesArchiveView({ initialCategory = "all" }: { initialCategory?: ResourceFilter }) {
  const [category, setCategory] = useState<ResourceFilter>(initialCategory);
  const visible = resources.filter(resource => category === "all" || resource.category === category);

  return (
    <main className="min-h-screen bg-white px-5 pb-24 pt-[65px] text-neutral-900 md:px-8 lg:px-12">
      <Header />
      <div className="mx-auto max-w-[1440px]">
        <header className="pb-10 pt-12 md:pb-14 md:pt-20">
          <p className="text-[13px] uppercase tracking-[0.18em] text-neutral-500">Resources</p>
          <h1 className="editorial-serif mt-4 max-w-[960px] text-[clamp(2.1rem,4.5vw,4.5rem)] leading-[1.08] tracking-[-0.03em]">Resources for your artistic practice</h1>
          <p className="mt-6 max-w-[760px] text-[16px] leading-7 text-neutral-600 md:text-[18px] md:leading-8">Digital tools, practical resources and curatorial guidance for artists working internationally.</p>
        </header>
        <div role="group" aria-label="Resource category" className="flex flex-wrap gap-x-8 gap-y-4 border-b border-neutral-200 pb-5">
          {RESOURCE_FILTERS.map(item => (
            <button key={item.value} type="button" aria-pressed={category === item.value} onClick={() => setCategory(item.value)} aria-controls="resources-grid"
              className={`min-h-11 border-b py-2 text-[14px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 ${category === item.value ? "border-neutral-900 text-neutral-900" : "border-transparent text-neutral-500 hover:text-neutral-900"}`}>
              {item.label}
            </button>
          ))}
        </div>
        <div id="resources-grid" className="mt-9 grid grid-cols-1 gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-9">
          {visible.map(resource => (
            <article key={resource.slug} className="group min-w-0" data-resource-card={resource.slug}>
              <Link href={`/resources/${resource.slug}`} scroll={false} className="block focus-visible:outline-2 focus-visible:outline-offset-4">
                <div className={`relative aspect-[4/3] overflow-hidden ${resource.category === "digital-products" ? "bg-white" : "bg-neutral-100"}`}>
                  <Image src={resource.image.src} alt={resource.image.alt} fill sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, calc(100vw - 40px)"
                    className={`object-cover transition-transform duration-500 group-hover:scale-[1.02]`} />
                </div>
                <div className="pt-5">
                  <p className="text-[12px] leading-5 text-neutral-500">Art Curatorial Nomads</p>
                  <h2 className="editorial-serif mt-2 text-[26px] leading-tight tracking-[-0.02em]">{resource.title}</h2>
                  <p className="mt-3 text-[16px] leading-7 text-neutral-600">{resource.summary}</p>
                  <div className="mt-5 flex flex-wrap items-baseline justify-between gap-x-5 gap-y-3 text-[14px] leading-6">
                    <span>{resource.price}</span><span className="underline decoration-neutral-400 underline-offset-4">View details</span>
                  </div>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
