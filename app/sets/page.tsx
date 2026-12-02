import type { Metadata } from "next";
import Link from "next/link";
import { SetCard } from "@/components/SetCard";
import { sets } from "@/data/catalog";

export const metadata: Metadata = {
  title: "Discovery Sets",
  description:
    "Curated 3 × 5 ml fragrance discovery sets for the gym, the office, date night, cold weather, and everything in between.",
};

export default function SetsPage() {
  return (
    <div className="mx-auto w-full max-w-7xl px-5 py-12 sm:px-8 sm:py-20">
      <div className="max-w-2xl">
        <p className="text-[0.62rem] font-semibold uppercase tracking-[0.26em] text-clay">
          Discovery sets
        </p>
        <h1 className="mt-3 font-display text-6xl font-semibold leading-[0.86] tracking-[-0.01em] sm:text-7xl">
          Start with a mood.
        </h1>
        <p className="mt-5 text-base leading-8 text-ink/55">
          Every set holds three 5 ml travel atomizers—enough for several wears
          each. Pick a pre-built box or let the Scent Finder build one around
          your answers.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/quiz"
            className="rounded-full bg-ink px-6 py-3.5 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-parchment transition-colors hover:bg-clay"
          >
            Take the quiz
          </Link>
          <span className="rounded-full border border-ink/10 bg-cream/45 px-5 py-3.5 text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-ink/45">
            3 × 5 ml · $28
          </span>
        </div>
      </div>

      <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {sets.map((set, index) => (
          <SetCard key={set.id} set={set} index={index} />
        ))}
      </div>
    </div>
  );
}
