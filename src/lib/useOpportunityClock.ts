"use client";

import { useSyncExternalStore } from "react";

let timestamp = 0;
let interval: ReturnType<typeof setInterval> | undefined;
const listeners = new Set<() => void>();
const snapshot = () => timestamp;
function refresh() {
  timestamp = Date.now();
  listeners.forEach(listener => listener());
}
function subscribe(listener: () => void) {
  listeners.add(listener);
  if (listeners.size === 1) {
    refresh();
    interval = setInterval(refresh, 30_000);
    window.addEventListener("focus", refresh);
    document.addEventListener("visibilitychange", refresh);
  }
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) {
      clearInterval(interval);
      interval = undefined;
      window.removeEventListener("focus", refresh);
      document.removeEventListener("visibilitychange", refresh);
    }
  };
}

/** Share one clock across opportunity lists; hydrate from the server snapshot. */
export function useOpportunityClock(initialNow = 0) {
  return useSyncExternalStore(subscribe, snapshot, () => initialNow);
}
