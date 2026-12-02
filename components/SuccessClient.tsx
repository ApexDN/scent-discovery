"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useCart } from "@/lib/cart";

export function SuccessClient() {
  const { clearCart } = useCart();

  useEffect(() => {
    clearCart();
  }, [clearCart]);

  return (
    <div className="mx-auto flex min-h-[65vh] max-w-2xl flex-col items-center justify-center px-5 py-20 text-center">
      <span className="grid size-16 place-items-center rounded-full border border-sage/25 bg-sage/10 text-2xl text-sage">
        ✓
      </span>
      <p className="mt-6 text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-clay">
        Order confirmed
      </p>
      <h1 className="mt-3 font-display text-6xl font-semibold leading-[0.86] tracking-[-0.02em]">
        Your box is on its way.
      </h1>
      <p className="mt-5 max-w-md text-sm leading-7 text-ink/55">
        Stripe will send the receipt. We&apos;ll pack your three 5 ml atomizers,
        label them with the scent name and decant date, and ship ground-only.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/sets"
          className="rounded-full bg-ink px-6 py-3.5 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-parchment transition-colors hover:bg-clay"
        >
          Browse more sets
        </Link>
        <Link
          href="/quiz"
          className="rounded-full border border-ink/15 px-6 py-3.5 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-ink transition-colors hover:bg-cream/60"
        >
          Retake the quiz
        </Link>
      </div>
      <p className="mt-8 text-[0.62rem] uppercase tracking-[0.14em] text-ink/30">
        21+ signature required on delivery
      </p>
    </div>
  );
}
