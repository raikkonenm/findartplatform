"use client";

import { useCallback, useEffect, useState } from "react";

/** Keep archive filters in the URL without turning static pages into dynamic routes. */
export function useArchiveTypeFilter<T extends string>(initialValue: T, values: readonly T[], paths: readonly string[]) {
  const [value, setValue] = useState(initialValue);
  useEffect(() => {
    const sync = () => {
      // An intercepted article can sit above this archive. Keep the background
      // filter while its detail URL is open; restore from the URL on back/forward.
      if (!paths.includes(window.location.pathname)) return;
      const type = new URLSearchParams(window.location.search).get("type");
      setValue(values.includes(type as T) ? type as T : initialValue);
    };
    sync();
    window.addEventListener("popstate", sync);
    window.addEventListener("archive-type-change", sync);
    return () => {
      window.removeEventListener("popstate", sync);
      window.removeEventListener("archive-type-change", sync);
    };
  }, [initialValue, values, paths]);

  const select = useCallback((next: T) => {
    const url = new URL(window.location.href);
    if (next === "all" && initialValue === "all") url.searchParams.delete("type");
    else url.searchParams.set("type", next);
    window.history.pushState(null, "", `${url.pathname}${url.search}${url.hash}`);
    setValue(next);
    window.dispatchEvent(new Event("archive-type-change"));
  }, [initialValue]);
  return [value, select] as const;
}
