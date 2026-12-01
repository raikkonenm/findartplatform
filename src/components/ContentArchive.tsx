import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArchiveGridLayout } from "./ArchiveGridLayout";

type ArchiveVariant = "editorial" | "resources";
type ArchiveTabItem = {
  id: string;
  label: string;
  active: boolean;
  count?: number;
} & ({ href: string; onSelect?: never } | { href?: never; onSelect: () => void });

export function ArchiveLead({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <h1 className={`editorial-serif content-archive-lead text-neutral-800 ${className}`}>{children}</h1>;
}

export function ArchiveTabs({ items, label, controls }: { items: ArchiveTabItem[]; label: string; controls?: string }) {
  const Wrapper = items.every(item => item.href !== undefined) ? "nav" : "div";
  return (
    <Wrapper className="content-archive-tabs border-neutral-200" aria-label={label} role={Wrapper === "div" ? "group" : undefined}>
      {items.map(item => {
        const className = `content-archive-tab transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 ${item.active ? "text-neutral-900 underline underline-offset-[6px]" : "text-neutral-500 hover:text-neutral-900"}`;
        const content = <>{item.label}{item.count !== undefined && <span className="content-archive-tab__count text-neutral-400">{item.count}</span>}</>;
        // Category links need document navigation to bypass the article interceptor.
        return item.href !== undefined ? (
          <a key={item.id} href={item.href} aria-current={item.active ? "page" : undefined} className={className}>{content}</a>
        ) : (
          <button key={item.id} type="button" aria-pressed={item.active} aria-controls={controls} onClick={item.onSelect} className={className}>{content}</button>
        );
      })}
    </Wrapper>
  );
}

export function ArchiveGrid({ variant, children, id, className = "" }: {
  variant: ArchiveVariant;
  children: ReactNode;
  id?: string;
  className?: string;
}) {
  return <ArchiveGridLayout layout="rows" id={id} className={`content-archive-grid--${variant} ${className}`}>{children}</ArchiveGridLayout>;
}

export function ArchiveCard({ variant, href, title, image, sizes, meta, description, footer, attribution, imageBackground = "bg-neutral-100", resourceSlug, mobileLabel }: {
  variant: ArchiveVariant;
  href: string;
  title: string;
  image: { src: string; alt: string };
  sizes: string;
  meta: ReactNode;
  description: string;
  footer?: ReactNode;
  attribution?: ReactNode;
  imageBackground?: string;
  resourceSlug?: string;
  mobileLabel?: string;
}) {
  return (
    <article className={`group content-archive-card content-archive-card--${variant}`} data-resource-card={resourceSlug}>
      <Link href={href} scroll={false} className="block focus-visible:outline-2 focus-visible:outline-offset-4">
        <div className={`archive-card-media content-archive-card__media ${imageBackground}`}>
          <Image src={image.src} alt={image.alt} width={1200} height={variant === "editorial" ? 1500 : 900} sizes={sizes}
            className="content-archive-card__image transition-transform duration-500 ease-out group-hover:scale-[1.02]" />
        </div>
        <div className="content-archive-card__copy">
          {mobileLabel && <p className="content-archive-card__mobile-label text-neutral-500">{mobileLabel}</p>}
          <h2 className="editorial-serif content-archive-card__title">{title}</h2>
          <p className={`content-archive-card__meta text-neutral-500 ${variant === "editorial" ? "content-archive-card__label" : "content-archive-meta"}`}>{meta}</p>
          <p className="content-archive-card__description text-neutral-600">{description}</p>
          {footer && <div className="content-archive-card__footer text-neutral-600">{footer}</div>}
        </div>
      </Link>
      {attribution && <p className="content-archive-card__attribution content-archive-meta mt-2 text-neutral-500">{attribution}</p>}
    </article>
  );
}
