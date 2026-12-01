import type { ReactNode } from "react";

/** Exhibitions grid frame, with a row layout for Editorial and Resources. */
export function ArchiveGridLayout({ children, layout = "masonry", className = "", id }: {
  children: ReactNode;
  layout?: "masonry" | "rows";
  className?: string;
  id?: string;
}) {
  return layout === "masonry"
    ? <div id={id} className={`archive-card-grid masonry-rows ${className}`}>{children}</div>
    : <ul id={id} className={`content-archive-grid ${className}`}>{children}</ul>;
}
