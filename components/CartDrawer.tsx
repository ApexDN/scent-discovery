"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/lib/cart";
import { formatPrice } from "@/lib/utils";

export function CartDrawer() {
  const {
    isOpen,
    closeCart,
    items,
    subtotal,
    itemCount,
    updateQuantity,
    removeItem,
  } = useCart();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  if (!isOpen) return null;

  async function handleCheckout() {
    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items }),
      });
      const data = (await response.json()) as {
        url?: string;
        error?: string;
      };
      if (!response.ok || !data.url) {
        throw new Error(data.error ?? "Checkout is not available yet.");
      }
      window.location.assign(data.url);
    } catch (checkoutError) {
      setError(
        checkoutError instanceof Error
          ? checkoutError.message
          : "Checkout is not available yet.",
      );
      setLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50">
      <button
        type="button"
        className="absolute inset-0 bg-black/65 backdrop-blur-sm"
        onClick={closeCart}
        aria-label="Close cart"
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Your sample box"
        className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col border-l border-ink/10 bg-parchment shadow-2xl"
      >
        <div className="flex items-start justify-between border-b border-ink/10 px-6 py-5">
          <div>
            <p className="text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-ink/45">
              Your selection
            </p>
            <h2 className="mt-1 font-display text-3xl font-semibold">
              Sample box
              {itemCount > 0 ? (
                <span className="ml-2 align-middle font-sans text-sm font-medium text-ink/45">
                  {itemCount} item{itemCount === 1 ? "" : "s"}
                </span>
              ) : null}
            </h2>
          </div>
          <button
            type="button"
            onClick={closeCart}
            className="grid size-9 place-items-center rounded-full border border-ink/15 text-ink transition-colors hover:bg-cream"
            aria-label="Close cart"
          >
            <svg viewBox="0 0 24 24" fill="none" className="size-4">
              <path
                d="m6 6 12 12M18 6 6 18"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <span className="grid size-16 place-items-center rounded-full bg-cream text-2xl text-clay">
                ✦
              </span>
              <h3 className="mt-5 font-display text-2xl font-semibold">
                Your box is empty
              </h3>
              <p className="mt-2 max-w-xs text-sm leading-6 text-ink/55">
                Take the scent quiz and we&apos;ll choose three samples for the
                way you actually live.
              </p>
              <Link
                href="/quiz"
                onClick={closeCart}
                className="mt-6 rounded-full bg-ink px-6 py-3 text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-parchment transition-colors hover:bg-clay"
              >
                Take the quiz
              </Link>
            </div>
          ) : (
            <ul className="space-y-5">
              {items.map((item) => (
                <li key={item.id} className="flex gap-4">
                  <span
                    className="mt-1 grid h-16 w-12 shrink-0 place-items-center rounded-xl border border-ink/10 text-[0.55rem] font-semibold uppercase tracking-[0.12em] text-ink/50"
                    style={{
                      background: `linear-gradient(145deg, ${item.color ?? "#e8e2d6"}, ${item.accent ?? "#6f7d63"})`,
                    }}
                  >
                    3 × 5
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-sm font-semibold leading-5">
                          {item.name}
                        </p>
                        {item.subtitle ? (
                          <p className="mt-0.5 line-clamp-2 text-xs leading-5 text-ink/50">
                            {item.subtitle}
                          </p>
                        ) : null}
                      </div>
                      <p className="shrink-0 text-sm font-semibold">
                        {formatPrice(item.price * item.quantity)}
                      </p>
                    </div>
                    <div className="mt-3 flex items-center gap-3">
                      <div className="inline-flex items-center rounded-full border border-ink/15">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.id, item.quantity - 1)
                          }
                          className="grid size-7 place-items-center text-ink/60 transition-colors hover:text-ink"
                          aria-label={`Decrease quantity of ${item.name}`}
                        >
                          −
                        </button>
                        <span className="min-w-6 text-center text-xs font-semibold">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.id, item.quantity + 1)
                          }
                          className="grid size-7 place-items-center text-ink/60 transition-colors hover:text-ink"
                          aria-label={`Increase quantity of ${item.name}`}
                        >
                          +
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        className="text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-ink/40 transition-colors hover:text-clay"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 ? (
          <div className="border-t border-ink/10 bg-cream/45 px-6 py-5">
            <div className="flex items-center justify-between text-sm">
              <span className="text-ink/60">Subtotal</span>
              <span className="font-display text-2xl font-semibold">
                {formatPrice(subtotal)}
              </span>
            </div>
            <p className="mt-1 text-xs leading-5 text-ink/45">
              Shipping calculated at checkout. Samples ship ground-only.
            </p>
            {error ? (
              <p className="mt-3 rounded-xl bg-clay/10 px-3 py-2 text-xs leading-5 text-clay-dark">
                {error}
              </p>
            ) : null}
            <button
              type="button"
              onClick={handleCheckout}
              disabled={loading}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-ink px-6 py-4 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-parchment transition-colors hover:bg-clay disabled:cursor-wait disabled:opacity-70"
            >
              {loading ? "Opening checkout…" : "Checkout"}
              {!loading ? <span aria-hidden="true">→</span> : null}
            </button>
            <p className="mt-3 text-center text-[0.62rem] uppercase tracking-[0.16em] text-ink/35">
              Secure checkout via Stripe
            </p>
          </div>
        ) : null}
      </aside>
    </div>
  );
}
