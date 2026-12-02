import Link from "next/link";
import { BottleTrio } from "@/components/BottleArt";
import { getSetFragrances } from "@/data/catalog";
import type { DiscoverySet } from "@/lib/types";
import { formatPrice } from "@/lib/utils";

export function SetCard({
  set,
  index = 0,
}: {
  set: DiscoverySet;
  index?: number;
}) {
  const perfumes = getSetFragrances(set);
  const colors = perfumes.map(({ color, liquid, accent }) => ({
    color,
    liquid,
    accent,
  }));

  return (
    <Link
      href={`/sets/${set.slug}`}
      className="group relative flex flex-col overflow-hidden rounded-[1.6rem] border border-ink/10 bg-parchment/55 transition-all duration-500 hover:-translate-y-1 hover:border-ink/20 hover:shadow-[0_24px_60px_-32px_rgba(33,27,22,0.35)]"
      style={{ animationDelay: `${index * 70}ms` }}
    >
      <div
        className="relative flex h-64 items-end justify-center overflow-hidden px-6 pb-0 pt-8"
        style={{
          background: `radial-gradient(circle at 50% 10%, rgba(255,255,255,0.75), transparent 55%), linear-gradient(155deg, ${set.color}, #f3ebdf)`,
        }}
      >
        <span className="absolute left-5 top-5 rounded-full border border-ink/10 bg-parchment/70 px-3 py-1.5 text-[0.58rem] font-semibold uppercase tracking-[0.16em] text-ink/65 backdrop-blur">
          {set.badge}
        </span>
        <BottleTrio
          colors={colors}
          size="sm"
          className="translate-y-5 scale-[1.08] transition-transform duration-700 group-hover:translate-y-3 group-hover:scale-[1.14]"
        />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[0.58rem] font-semibold uppercase tracking-[0.2em] text-ink/40">
              3 × 5 ml
            </p>
            <h3 className="mt-1.5 font-display text-[1.7rem] font-semibold leading-[0.95]">
              {set.name}
            </h3>
          </div>
          <div className="shrink-0 text-right">
            <p className="font-display text-2xl font-semibold">
              {formatPrice(set.price)}
            </p>
            <p className="text-xs text-ink/35 line-through">
              {formatPrice(set.compareAt)}
            </p>
          </div>
        </div>
        <p className="mt-3 text-sm leading-6 text-ink/55">{set.tagline}</p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {perfumes.map((perfume) => (
            <span
              key={perfume.id}
              className="rounded-full border border-ink/10 bg-white/35 px-2.5 py-1 text-[0.62rem] text-ink/55"
            >
              {perfume.name}
            </span>
          ))}
        </div>

        <div className="mt-auto flex items-center justify-between pt-5">
          <span className="text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-ink/45">
            Explore the set
          </span>
          <span className="grid size-8 place-items-center rounded-full border border-ink/15 text-ink transition-all duration-300 group-hover:border-clay group-hover:bg-clay group-hover:text-parchment">
            →
          </span>
        </div>
      </div>
    </Link>
  );
}
