import Image from "next/image";
import Link from "next/link";
import type { InterviewEditorialSelection } from "@/data/editorialSelections";
import { editorialEssayCredits } from "@/data/editorialCredits";
import { EditorialCreditText } from "./EditorialCreditText";

export function EditorialInterviewArticle({ selection }: { selection: InterviewEditorialSelection }) {
  const image = selection.coverImage;
  const credits = editorialEssayCredits[selection.slug] ?? [];
  const people = credits.flatMap(credit => credit.entities ?? []);
  return (
    <article className="bg-white px-5 pb-24 pt-14 text-neutral-900 md:px-8 md:pb-32 md:pt-20 lg:px-12">
      <div className="mx-auto max-w-[860px]">
        <header className="max-w-[760px]">
          <p className="text-[10px] uppercase tracking-[0.28em] text-neutral-500">{selection.format} · {selection.publisher}</p>
          <h1 className="editorial-serif mt-4 break-words text-[clamp(1.8rem,4vw,2.8rem)] leading-[1.08] tracking-[-0.02em]">{selection.title}</h1>
          <p className="mt-5 text-[15px] leading-7 text-neutral-600"><EditorialCreditText text={selection.interviewees.join(" and ")} entities={people} /></p>
          <p className="mt-3 max-w-[680px] text-[15px] leading-7 text-neutral-600">{selection.subtitle}</p>
        </header>
        <figure className="mx-auto mt-10 max-w-[680px] md:mt-12">
          <Image src={image.src} alt={image.alt} width={image.width} height={image.height} priority sizes="(min-width: 768px) 600px, calc(100vw - 40px)" className="mx-auto h-auto max-h-[42rem] w-auto max-w-full" />
          <figcaption className="mt-3 text-[11px] leading-5 text-neutral-500">
            {image.caption} <EditorialCreditText text={image.credit} entities={people} />
          </figcaption>
        </figure>
        <div className="mx-auto mt-10 max-w-[680px] space-y-7 text-[15px] leading-[1.85] text-neutral-800 md:mt-12 md:text-[16px]">
          {selection.intro.split(/\n\n+/).map(paragraph => <p key={paragraph}>{paragraph}</p>)}
        </div>
        <footer className="mx-auto mt-10 max-w-[680px] border-t border-neutral-200 pt-8 md:mt-12">
          <a href={selection.sourceUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center gap-4 border border-neutral-900 px-6 py-3 text-[12px] uppercase tracking-[0.16em] transition-colors hover:bg-neutral-900 hover:text-white">
            Read the full {selection.format.toLowerCase()} <span aria-hidden="true">↗</span>
          </a>
          <p className="mt-4 text-[12px] leading-6 text-neutral-600">Published by {selection.publisher} · {selection.sourcePublishedAtDisplay}</p>
          {credits.length > 0 && <dl aria-label="Credits" className="mt-7 space-y-2 text-[12px] leading-6 text-neutral-600">
            {credits.map(credit => <div key={credit.label}><dt className="inline font-medium">{credit.label}: </dt><dd className="inline"><EditorialCreditText text={credit.value} entities={credit.entities} /></dd></div>)}
          </dl>}
          <Link href="/editorial" className="mt-9 inline-block text-[12px] leading-6 text-neutral-600 transition-opacity hover:opacity-60">← Back to Editorial</Link>
        </footer>
      </div>
    </article>
  );
}
