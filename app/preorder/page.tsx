import type { Metadata } from "next";
import Link from "next/link";
import { EmailCapture } from "@/components/EmailCapture";

export const metadata: Metadata = {
  title: "Join the First Drop",
  description:
    "Join the Scent Scout list for new discovery sets, restocks, and the first live checkout.",
};

export default function PreorderPage() {
  return (
    <div className="mx-auto w-full max-w-4xl px-5 py-16 sm:px-8 sm:py-24">
      <div className="text-center">
        <p className="text-[0.62rem] font-semibold uppercase tracking-[0.26em] text-clay">
          Checkout preview
        </p>
        <h1 className="mx-auto mt-4 max-w-2xl font-display text-6xl font-semibold leading-[0.86] tracking-[-0.02em] sm:text-7xl">
          The boxes are almost ready.
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-ink/55">
          Live payment isn&apos;t switched on yet. Leave your email and
          we&apos;ll send the first drop—plus a note when your cart can become a
          real order.
        </p>
      </div>

      <div className="mx-auto mt-10 max-w-xl rounded-[1.75rem] border border-ink/10 bg-cream/45 p-6 sm:p-8">
        <EmailCapture />
        <p className="mt-4 text-center text-[0.62rem] uppercase tracking-[0.14em] text-ink/35">
          No daily email. Unsubscribe whenever.
        </p>
      </div>

      <div className="mx-auto mt-10 grid max-w-2xl gap-3 sm:grid-cols-3">
        {[
          ["01", "We pack", "Three 5 ml atomizers, labeled and dated."],
          ["02", "You test", "One sample per day. Keep notes on the drydown."],
          ["03", "You decide", "Full bottle only if you still reach for it."],
        ].map(([number, title, copy]) => (
          <div
            key={number}
            className="rounded-2xl border border-ink/10 bg-parchment/60 p-5"
          >
            <p className="font-display text-2xl font-semibold text-clay/70">
              {number}
            </p>
            <p className="mt-3 text-sm font-semibold">{title}</p>
            <p className="mt-1 text-xs leading-5 text-ink/45">{copy}</p>
          </div>
        ))}
      </div>

      <div className="mt-10 text-center">
        <Link
          href="/quiz"
          className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-ink/40 transition-colors hover:text-ink"
        >
          ← Back to the Scent Finder
        </Link>
      </div>
    </div>
  );
}
