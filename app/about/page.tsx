import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Scent Scout",
  description:
    "Scent Scout is a sample-first fragrance shop built around three 5 ml travel atomizers and a quiz that asks how you actually live.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto w-full max-w-5xl px-5 py-14 sm:px-8 sm:py-20">
      <div className="max-w-3xl">
        <p className="text-[0.62rem] font-semibold uppercase tracking-[0.26em] text-clay">
          About Scent Scout
        </p>
        <h1 className="mt-4 font-display text-6xl font-semibold leading-[0.86] tracking-[-0.02em] sm:text-8xl">
          Fragrance should be tested, not guessed.
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-8 text-ink/55">
          Scent Scout is a sample-first fragrance shop. We independently decant
          authentic fragrance into 5 ml travel atomizers, then build small
          themed boxes so you can live with a scent before committing to a full
          bottle.
        </p>
      </div>

      <div className="mt-12 grid gap-4 md:grid-cols-3">
        {[
          [
            "The problem",
            "A full bottle can cost $150–$350. Most of us decide after one spray at a counter, in a room full of other smells.",
          ],
          [
            "The format",
            "Three 5 ml atomizers. Enough for 20–30 wears each—enough to test across weather, mood, and skin chemistry.",
          ],
          [
            "The method",
            "A short quiz, a deliberately mixed box, and a simple rule: wear first, buy the bottle later.",
          ],
        ].map(([title, copy]) => (
          <div
            key={title}
            className="rounded-[1.5rem] border border-ink/10 bg-cream/40 p-6"
          >
            <p className="text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-clay">
              {title}
            </p>
            <p className="mt-3 text-sm leading-6 text-ink/55">{copy}</p>
          </div>
        ))}
      </div>

      <div className="mt-14 grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <p className="text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-clay">
            Our standards
          </p>
          <h2 className="mt-3 font-display text-5xl font-semibold leading-[0.9]">
            Small batch. Clear labels. No mystery juice.
          </h2>
        </div>
        <div className="space-y-6">
          {[
            [
              "Authentic sourcing",
              "We buy full retail bottles from authorised retailers and track the source. We do not buy from marketplaces, and we do not refill bottles.",
            ],
            [
              "Tamper-evident packing",
              "Every atomizer is labeled with the fragrance name, volume, and decant date. Boxes ship sealed and tracked.",
            ],
            [
              "Honest recommendations",
              "The quiz is designed to mix families, not to push the most expensive sample. If a $40 scent is the better match, that is what gets recommended.",
            ],
            [
              "No brand affiliation",
              "We are an independent reseller of decanted fragrance. We are not affiliated with, endorsed by, or sponsored by the original houses.",
            ],
          ].map(([title, copy]) => (
            <div key={title} className="border-t border-ink/10 pt-5">
              <h3 className="text-sm font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-ink/50">{copy}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-14 rounded-[1.75rem] border border-ink/10 bg-ink px-7 py-9 text-parchment sm:px-10">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-gold">
              Start here
            </p>
            <h2 className="mt-2 font-display text-4xl font-semibold leading-[0.92]">
              Let the quiz choose your first three.
            </h2>
          </div>
          <Link
            href="/quiz"
            className="shrink-0 rounded-full bg-parchment px-6 py-3.5 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-ink transition-colors hover:bg-gold"
          >
            Take the quiz →
          </Link>
        </div>
      </div>
    </div>
  );
}
