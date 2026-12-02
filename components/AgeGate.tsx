"use client";

import { useSyncExternalStore } from "react";

const storageKey = "scent-scout-age-confirmed";
const ageEvent = "scent-scout-age-change";
let sessionConfirmed = false;

function getSnapshot(): boolean {
  if (sessionConfirmed) return true;
  try {
    return window.localStorage.getItem(storageKey) === "true";
  } catch {
    return false;
  }
}

function getServerSnapshot(): boolean {
  // Don't render the gate in server HTML; reveal it after hydration if needed.
  return true;
}

function subscribe(onChange: () => void): () => void {
  const onStorage = (event: StorageEvent) => {
    if (event.key === storageKey || event.key === null) onChange();
  };
  window.addEventListener("storage", onStorage);
  window.addEventListener(ageEvent, onChange);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(ageEvent, onChange);
  };
}

export function AgeGate() {
  const confirmed = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  if (confirmed) return null;

  function confirm() {
    sessionConfirmed = true;
    try {
      window.localStorage.setItem(storageKey, "true");
    } catch {
      // If storage is unavailable, dismiss for this session only.
    }
    window.dispatchEvent(new Event(ageEvent));
  }

  return (
    <div className="fixed inset-0 z-[60] grid place-items-center bg-ink/55 p-5 backdrop-blur-md">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="age-gate-title"
        className="w-full max-w-md overflow-hidden rounded-[1.75rem] border border-ink/10 bg-parchment shadow-2xl"
      >
        <div className="relative overflow-hidden px-7 pb-8 pt-9 text-center">
          <div className="absolute inset-x-0 top-0 h-24 bg-[radial-gradient(circle_at_top,rgba(181,93,61,0.18),transparent_70%)]" />
          <span className="relative mx-auto grid size-14 place-items-center rounded-full border border-clay/25 bg-clay/10 text-2xl text-clay">
            ✦
          </span>
          <p className="relative mt-5 text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-ink/45">
            A note before you enter
          </p>
          <h2
            id="age-gate-title"
            className="relative mt-2 font-display text-4xl font-semibold leading-[0.95]"
          >
            Fragrance is for grown-ups.
          </h2>
          <p className="relative mx-auto mt-4 max-w-sm text-sm leading-6 text-ink/60">
            This store sells fragrance samples intended for adults. Confirm you
            are 21 or older to continue.
          </p>
          <button
            type="button"
            onClick={confirm}
            className="relative mt-6 w-full rounded-full bg-ink px-6 py-3.5 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-parchment transition-colors hover:bg-clay"
          >
            I&apos;m 21 or older
          </button>
          <a
            href="https://www.google.com"
            className="relative mt-4 inline-block text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-ink/40 transition-colors hover:text-ink"
          >
            Leave site
          </a>
        </div>
      </div>
    </div>
  );
}
