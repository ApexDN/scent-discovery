"use client";

import Link from "next/link";
import { useMemo, useState, useSyncExternalStore } from "react";
import { BottleArt } from "@/components/BottleArt";
import { fragrances } from "@/data/catalog";
import { useCart } from "@/lib/cart";
import {
  quizStorageKey,
  scoreFragrance,
  type RankedFragrance,
  type Recommendation,
} from "@/lib/quiz";
import type { CartItem } from "@/lib/types";
import { formatPrice } from "@/lib/utils";

const answerLabels = {
  weather: {
    hot: "Hot & humid",
    mild: "Mild & in-between",
    cold: "Cold & crisp",
  },
  occasion: {
    gym: "Gym & everyday",
    office: "Office & close quarters",
    date: "Date night",
    night: "Late night out",
    formal: "Dressed up",
  },
  preference: {
    fresh: "Fresh & clean",
    sweet: "Sweet & warm",
    woody: "Woody & grounded",
    spicy: "Spicy & bold",
  },
  intensity: {
    subtle: "Close to the skin",
    balanced: "Balanced",
    loud: "Make a statement",
  },
  personality: {
    classic: "Classic crowd-pleaser",
    adventurous: "Adventurous & unexpected",
  },
} as const;

const quizEvent = "scent-scout-quiz-change";

function getQuizSnapshot(): string | null {
  try {
    return window.localStorage.getItem(quizStorageKey);
  } catch {
    return null;
  }
}

function getQuizServerSnapshot(): undefined {
  return undefined;
}

function subscribeQuiz(onChange: () => void): () => void {
  const onStorage = (event: StorageEvent) => {
    if (event.key === quizStorageKey || event.key === null) onChange();
  };
  window.addEventListener("storage", onStorage);
  window.addEventListener(quizEvent, onChange);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(quizEvent, onChange);
  };
}

export function ResultView() {
  const { addItem } = useCart();
  const storedResult = useSyncExternalStore(
    subscribeQuiz,
    getQuizSnapshot,
    getQuizServerSnapshot,
  );
  const [swappedPicks, setSwappedPicks] = useState<RankedFragrance[] | null>(
    null,
  );
  const [hasSwapped, setHasSwapped] = useState(false);

  const loaded = storedResult !== undefined;

  const result = useMemo<Recommendation | null>(() => {
    if (!storedResult) return null;
    try {
      const parsed = JSON.parse(storedResult) as Recommendation;
      return parsed?.picks?.length ? parsed : null;
    } catch {
      return null;
    }
  }, [storedResult]);

  const picks = swappedPicks ?? result?.picks ?? [];

  function swapPick(index: number) {
    if (!result) return;
    const usedIds = new Set(picks.map((pick) => pick.fragrance.id));
    const sameFamily = fragrances
      .filter(
        (fragrance) =>
          fragrance.family === picks[index].fragrance.family &&
          !usedIds.has(fragrance.id),
      )
      .sort(
        (a, b) =>
          scoreFragrance(b, result.answers).score -
          scoreFragrance(a, result.answers).score,
      );
    const fallback = fragrances
      .filter((fragrance) => !usedIds.has(fragrance.id))
      .sort(
        (a, b) =>
          scoreFragrance(b, result.answers).score -
          scoreFragrance(a, result.answers).score,
      );
    const replacement = sameFamily[0] ?? fallback[0];
    if (!replacement) return;

    const next = [...picks];
    next[index] = scoreFragrance(replacement, result.answers);
    setSwappedPicks(next);
    setHasSwapped(true);
  }

  if (!loaded) {
    return (
      <div className="mx-auto flex min-h-[55vh] max-w-3xl flex-col items-center justify-center px-5 text-center">
        <span className="thinking-notes" aria-hidden="true">
          <span>✦</span>
          <span>◌</span>
          <span>✧</span>
        </span>
        <p className="mt-8 text-sm text-ink/50">Opening your result…</p>
      </div>
    );
  }

  if (!result || picks.length < 3) {
    return (
      <div className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-5 py-20 text-center">
        <span className="grid size-16 place-items-center rounded-full border border-clay/20 bg-clay/10 text-2xl text-clay">
          ✦
        </span>
        <h1 className="mt-6 font-display text-5xl font-semibold leading-[0.92]">
          No result yet.
        </h1>
        <p className="mt-4 max-w-md text-sm leading-7 text-ink/55">
          The Scent Finder needs five quick answers before it can build your
          three-piece box.
        </p>
        <Link
          href="/quiz"
          className="mt-7 rounded-full bg-ink px-7 py-3.5 text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-parchment transition-colors hover:bg-clay"
        >
          Take the quiz
        </Link>
      </div>
    );
  }

  const exactSet =
    result.set &&
    picks.every((pick) => result.set?.fragranceIds.includes(pick.fragrance.id))
      ? result.set
      : null;
  const closestSet = result.set && !exactSet ? result.set : null;

  const box: Omit<CartItem, "quantity"> = exactSet
    ? {
        id: exactSet.id,
        name: exactSet.name,
        subtitle: `3 × 5 ml · ${exactSet.tagline}`,
        price: exactSet.price,
        kind: "set",
        color: exactSet.color,
        accent: exactSet.accent,
      }
    : {
        id: `custom-${picks.map((pick) => pick.fragrance.id).join("-")}`,
        name: "Custom 3-Piece Discovery Box",
        subtitle: picks.map((pick) => pick.fragrance.name).join(" · "),
        price: 28,
        kind: "custom",
        color: "#dfe8dc",
        accent: "#6f7d63",
      };

  return (
    <div className="pb-20">
      <div className="mx-auto w-full max-w-7xl px-5 pt-8 sm:px-8 lg:pt-12">
        <div className="flex flex-wrap items-center gap-2 text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-ink/35">
          <Link href="/quiz" className="transition-colors hover:text-ink">
            Scent Finder
          </Link>
          <span>/</span>
          <span className="text-ink/60">Your result</span>
        </div>

        <div className="mt-6 grid gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:items-end">
          <div>
            <p className="text-[0.62rem] font-semibold uppercase tracking-[0.26em] text-clay">
              Your three, chosen
            </p>
            <h1 className="mt-3 max-w-2xl font-display text-5xl font-semibold leading-[0.9] tracking-[-0.015em] sm:text-7xl">
              Built for{" "}
              <span className="text-ink/40">
                {answerLabels.occasion[result.answers.occasion].toLowerCase()}.
              </span>
            </h1>
            <p className="mt-5 max-w-xl text-sm leading-7 text-ink/55">
              We matched your weather, occasion, note preference, and intensity
              against the full sample catalog—then made sure the three picks
              weren&apos;t variations of the same scent.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {(
                [
                  ["Weather", answerLabels.weather[result.answers.weather]],
                  ["Occasion", answerLabels.occasion[result.answers.occasion]],
                  ["Notes", answerLabels.preference[result.answers.preference]],
                  ["Intensity", answerLabels.intensity[result.answers.intensity]],
                  ["Vibe", answerLabels.personality[result.answers.personality]],
                ] as const
              ).map(([label, value]) => (
                <span
                  key={label}
                  className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white/35 px-3 py-1.5 text-[0.62rem] text-ink/55"
                >
                  <span className="font-semibold uppercase tracking-[0.12em] text-ink/35">
                    {label}
                  </span>
                  {value}
                </span>
              ))}
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[1.75rem] border border-ink/10 bg-[radial-gradient(circle_at_50%_10%,rgba(255,255,255,0.8),transparent_58%),linear-gradient(155deg,#efe4d3,#f7f1e8)] p-6">
            <div className="flex items-end justify-center gap-2 pb-2 pt-6">
              {picks.map((pick, index) => (
                <BottleArt
                  key={pick.fragrance.id}
                  color={pick.fragrance.color}
                  liquid={pick.fragrance.liquid}
                  accent={pick.fragrance.accent}
                  size="md"
                  className={
                    index === 1
                      ? "-translate-y-5"
                      : index === 0
                        ? "rotate-[-7deg]"
                        : "rotate-[7deg]"
                  }
                />
              ))}
            </div>
            <div className="mt-4 flex items-center justify-between gap-4 border-t border-ink/10 pt-4">
              <div>
                <p className="text-[0.58rem] font-semibold uppercase tracking-[0.18em] text-ink/40">
                  Your box
                </p>
                <p className="mt-1 font-display text-2xl font-semibold">
                  {exactSet ? exactSet.name : "Custom three-piece"}
                </p>
              </div>
              <p className="font-display text-2xl font-semibold">
                {formatPrice(box.price)}
              </p>
            </div>
            <button
              type="button"
              onClick={() => addItem(box)}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-ink px-5 py-3.5 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-parchment transition-colors hover:bg-clay"
            >
              Add box to cart <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>

        {exactSet ? (
          <div className="mt-8 flex flex-col gap-3 rounded-2xl border border-sage/25 bg-sage/10 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm leading-6 text-ink/65">
              Your picks map exactly to our{" "}
              <span className="font-semibold text-ink">{exactSet.name}</span>{" "}
              box. Same three samples, already packed.
            </p>
            <Link
              href={`/sets/${exactSet.slug}`}
              className="shrink-0 text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-clay transition-colors hover:text-clay-dark"
            >
              View the set →
            </Link>
          </div>
        ) : closestSet ? (
          <div className="mt-8 flex flex-col gap-3 rounded-2xl border border-ink/10 bg-white/35 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm leading-6 text-ink/65">
              Your picks are closest to the{" "}
              <span className="font-semibold text-ink">{closestSet.name}</span>{" "}
              box. We&apos;ll pack the custom trio above unless you prefer the
              pre-built set.
            </p>
            <Link
              href={`/sets/${closestSet.slug}`}
              className="shrink-0 text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-clay transition-colors hover:text-clay-dark"
            >
              See the set →
            </Link>
          </div>
        ) : null}

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {picks.map((pick, index) => (
            <article
              key={pick.fragrance.id}
              className="flex flex-col overflow-hidden rounded-[1.5rem] border border-ink/10 bg-parchment/65"
            >
              <div
                className="relative flex h-56 items-end justify-center overflow-hidden px-6 pt-6"
                style={{
                  background: `radial-gradient(circle at 50% 10%, rgba(255,255,255,0.75), transparent 58%), linear-gradient(155deg, ${pick.fragrance.color}, #f7f1e8)`,
                }}
              >
                <span className="absolute left-4 top-4 rounded-full border border-ink/10 bg-parchment/80 px-2.5 py-1 text-[0.58rem] font-semibold uppercase tracking-[0.14em] text-ink/55 backdrop-blur">
                  {pick.match}% match
                </span>
                <span className="absolute right-4 top-4 text-[0.58rem] font-semibold uppercase tracking-[0.14em] text-ink/35">
                  0{index + 1}
                </span>
                <BottleArt
                  color={pick.fragrance.color}
                  liquid={pick.fragrance.liquid}
                  accent={pick.fragrance.accent}
                  size="md"
                  className="translate-y-5"
                />
              </div>

              <div className="flex flex-1 flex-col p-5">
                <p className="text-[0.58rem] font-semibold uppercase tracking-[0.18em] text-clay">
                  {pick.fragrance.familyLabel}
                </p>
                <p className="mt-2 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-ink/35">
                  {pick.fragrance.brand}
                </p>
                <h2 className="mt-1 font-display text-3xl font-semibold leading-[0.95]">
                  {pick.fragrance.name}
                </h2>
                <p className="mt-2 text-sm leading-6 text-ink/50">
                  {pick.fragrance.tagline}
                </p>

                <div className="mt-4 space-y-1.5 border-t border-ink/10 pt-4 text-xs leading-5 text-ink/55">
                  <p>
                    <span className="font-semibold text-ink/70">Top:</span>{" "}
                    {pick.fragrance.notes.top}
                  </p>
                  <p>
                    <span className="font-semibold text-ink/70">Heart:</span>{" "}
                    {pick.fragrance.notes.middle}
                  </p>
                  <p>
                    <span className="font-semibold text-ink/70">Base:</span>{" "}
                    {pick.fragrance.notes.base}
                  </p>
                </div>

                <ul className="mt-4 space-y-2">
                  {pick.reasons.map((reason) => (
                    <li
                      key={reason}
                      className="flex gap-2 text-xs leading-5 text-ink/55"
                    >
                      <span className="mt-2 size-1 shrink-0 rounded-full bg-clay" />
                      {reason}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto flex items-center justify-between gap-3 border-t border-ink/10 pt-4">
                  <span className="text-xs font-semibold">
                    {formatPrice(pick.fragrance.samplePrice)} / 10 ml
                  </span>
                  <button
                    type="button"
                    onClick={() => swapPick(index)}
                    className="text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-ink/40 transition-colors hover:text-clay"
                  >
                    Swap this one
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 grid gap-5 rounded-[1.5rem] border border-ink/10 bg-cream/45 p-6 sm:grid-cols-3 sm:p-8">
          <div>
            <p className="text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-clay">
              How to wear it
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold leading-[0.95]">
              Start smaller than you think.
            </h2>
          </div>
          <div className="space-y-4 sm:col-span-2 sm:grid sm:grid-cols-2 sm:space-y-0 sm:gap-5">
            <p className="text-sm leading-6 text-ink/55">
              One spray on skin, not clothing. Let it settle for ten minutes
              before you decide—top notes lie.
            </p>
            <p className="text-sm leading-6 text-ink/55">
              Wear one sample per day. Your nose recalibrates fast, and you want
              to judge the drydown, not the first thirty seconds.
            </p>
            <p className="text-sm leading-6 text-ink/55">
              Keep the card. Note the date and what you thought after four hours.
              That&apos;s how you find a full bottle worth buying.
            </p>
            <p className="text-sm leading-6 text-ink/55">
              {hasSwapped
                ? "You've swapped a pick. Add the box when the trio feels right."
                : "Not quite right? Swap any sample for another from the same family."}
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-[1.5rem] border border-ink/10 bg-ink px-6 py-6 text-parchment sm:flex-row sm:px-8">
          <div>
            <p className="font-display text-3xl font-semibold leading-[0.95]">
              Ready to test them on skin?
            </p>
            <p className="mt-1 text-sm text-parchment/55">
              Three 5 ml atomizers. Enough for several wears each.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              href="/quiz"
              className="rounded-full border border-parchment/25 px-5 py-3 text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-parchment transition-colors hover:bg-parchment/10"
            >
              Retake quiz
            </Link>
            <button
              type="button"
              onClick={() => addItem(box)}
              className="rounded-full bg-parchment px-5 py-3 text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-ink transition-colors hover:bg-gold"
            >
              Add box · {formatPrice(box.price)}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
