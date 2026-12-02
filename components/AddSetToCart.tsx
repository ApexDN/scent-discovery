"use client";

import { useCart } from "@/lib/cart";
import type { DiscoverySet } from "@/lib/types";
import { formatPrice } from "@/lib/utils";

export function AddSetToCart({ set }: { set: DiscoverySet }) {
  const { addItem } = useCart();

  return (
    <button
      type="button"
      onClick={() =>
        addItem({
          id: set.id,
          name: set.name,
          subtitle: `3 × 5 ml · ${set.tagline}`,
          price: set.price,
          kind: "set",
          color: set.color,
          accent: set.accent,
        })
      }
      className="flex w-full items-center justify-center gap-2 rounded-full bg-ink px-6 py-4 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-parchment transition-colors hover:bg-clay"
    >
      Add the set · {formatPrice(set.price)}
      <span aria-hidden="true">→</span>
    </button>
  );
}
