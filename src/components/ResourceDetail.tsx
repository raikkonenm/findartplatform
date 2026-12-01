import Image from "next/image";
import type { Resource } from "@/data/resources";
import { RESOURCE_CATEGORIES } from "@/data/resources";

export function ResourceDetail({ resource }: { resource: Resource }) {
  const isGuidance = resource.category === "individual-guidance";
  return (
    <article className="bg-white px-5 pb-20 pt-16 text-neutral-900 md:px-10 md:pt-20 lg:px-14">
      <div className="mx-auto max-w-[780px]">
        <header>
          <p className="text-[12px] uppercase tracking-[0.16em] text-neutral-500">{RESOURCE_CATEGORIES.find(item => item.value === resource.category)?.label}</p>
          <h1 className="editorial-serif mt-4 text-[clamp(2rem,4vw,3rem)] leading-[1.08] tracking-[-0.025em]">{resource.title}</h1>
          <p className="mt-4 text-[14px] text-neutral-500">By Art Curatorial Nomads</p>
          <p className="mt-6 text-[17px] leading-8 text-neutral-700">{resource.summary}</p>
        </header>
        <figure className="mt-8">
          <Image src={resource.image.src} alt={resource.image.alt} width={resource.image.width} height={resource.image.height} sizes="(min-width: 768px) 720px, calc(100vw - 40px)" priority
            className={`w-full ${isGuidance ? "aspect-[4/3] object-cover" : "h-auto object-contain"}`} />
          <figcaption className="mt-3 text-[12px] leading-5 text-neutral-500">{resource.image.caption} {resource.image.credit}</figcaption>
        </figure>
        <dl className="mt-8 grid gap-6 border-y border-neutral-200 py-7 text-[16px] leading-7 sm:grid-cols-2">
          <div><dt className="text-[13px] text-neutral-500">Price</dt><dd className="mt-1">{resource.price}</dd></div>
          <div><dt className="text-[13px] text-neutral-500">Format</dt><dd className="mt-1">{resource.format}</dd></div>
          <div className="sm:col-span-2"><dt className="text-[13px] text-neutral-500">{isGuidance ? "Timeline" : "Access"}</dt><dd className="mt-1">{resource.delivery}</dd></div>
        </dl>
        <section className="mt-8"><h2 className="editorial-serif text-[24px]">Who it’s for</h2><p className="mt-3 text-[16px] leading-8 text-neutral-700">{resource.audience}</p></section>
        <section className="mt-8"><h2 className="editorial-serif text-[24px]">{isGuidance ? "What’s included" : "Inside Workflow.art"}</h2>
          <ul className="mt-4 list-disc space-y-3 pl-5 text-[16px] leading-7 text-neutral-700">{resource.includes.map(item => <li key={item}>{item}</li>)}</ul>
          {resource.note && <p className="mt-5 text-[15px] leading-7 text-neutral-600">{resource.note}</p>}
        </section>
        {resource.preparation && <section className="mt-8"><h2 className="editorial-serif text-[24px]">What to prepare</h2><p className="mt-3 text-[16px] leading-8 text-neutral-700">{resource.preparation}</p></section>}
        {resource.preparation && <p className="mt-8 text-[15px] leading-7 text-neutral-600">Your materials are personally reviewed by Eugene Sheidlin and Maria Raikkonen.</p>}
        <footer className="mt-9 border-t border-neutral-200 pt-8">
          <p className="mb-5 text-[15px] leading-7 text-neutral-600">{isGuidance ? "Visit Art Curatorial Nomads’ practice page for the full service information and to discuss your project." : "Visit Art Curatorial Nomads for full product information and access to Workflow.art."}</p>
          <a href={resource.sourceUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center border border-neutral-900 px-6 py-3 text-[14px] transition-colors hover:bg-neutral-900 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4">{resource.cta}</a>
        </footer>
      </div>
    </article>
  );
}
