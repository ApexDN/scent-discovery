import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AddSetToCart } from "@/components/AddSetToCart";
import { BottleArt, BottleTrio } from "@/components/BottleArt";
import { SetCard } from "@/components/SetCard";
import { getSet, getSetFragrances, sets } from "@/data/catalog";
import { formatPrice } from "@/lib/utils";

type SetPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return sets.map((set) => ({ slug: set.slug }));
}

export async function generateMetadata({
  params,
}: SetPageProps): Promise<Metadata> {
  const { slug } = await params;
  const set = getSet(slug);
  if (!set) return { title: "Discovery Set" };
  return {
    title: set.name,
    description: `${set.description} Three 5 ml samples for ${formatPrice(set.price)}.`,
  };
}

export default async function SetPage({ params }: SetPageProps) {
  const { slug } = await params;
  const set = getSet(slug);
  if (!set) notFound();

  const perfumes = getSetFragrances(set);
  const colors = perfumes.map(({ color, liquid, accent }) => ({
    color,
    liquid,
    accent,
  }));
  const related = sets.filter((entry) => entry.id !== set.id).slice(0, 3);

  return (
    <div className="pb-20">
      <div className="mx-auto w-full max-w-7xl px-5 pt-8 sm:px-8 lg:pt-12">
        <div className="flex flex-wrap items-center gap-2 text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-ink/35">
          <Link href="/" className="transition-colors hover:text-ink">
            Home
          </Link>
          <span>/</span>
          <Link href="/sets" className="transition-colors hover:text-ink">
            Discovery sets
          </Link>
          <span>/</span>
          <span className="text-ink/60">{set.name}</span>
        </div>

        <div className="mt-7 grid gap-8 lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:gap-14">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-clay/20 bg-clay/10 px-3 py-1.5 text-[0.58rem] font-semibold uppercase tracking-[0.16em] text-clay">
                {set.badge}
              </span>
              <span className="text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-ink/35">
                3 × 5 ml travel atomizers
              </span>
            </div>
            <h1 className="mt-5 max-w-2xl font-display text-6xl font-semibold leading-[0.86] tracking-[-0.02em] sm:text-7xl lg:text-8xl">
              {set.name}
            </h1>
            <p className="mt-5 max-w-xl font-display text-2xl font-medium leading-tight text-clay">
              {set.tagline}
            </p>
            <p className="mt-5 max-w-xl text-sm leading-7 text-ink/55">
              {set.description}
            </p>

            <div className="mt-7 flex flex-wrap items-end gap-4">
              <p className="font-display text-5xl font-semibold leading-none">
                {formatPrice(set.price)}
              </p>
              <p className="pb-1 text-sm text-ink/35 line-through">
                {formatPrice(set.compareAt)}
              </p>
              <span className="mb-1 rounded-full border border-sage/25 bg-sage/10 px-3 py-1 text-[0.58rem] font-semibold uppercase tracking-[0.14em] text-sage">
                Save {formatPrice(set.compareAt - set.price)}
              </span>
            </div>

            <div className="mt-6 max-w-md">
              <AddSetToCart set={set} />
            </div>

            <div className="mt-5 grid max-w-md gap-2 text-xs leading-5 text-ink/45 sm:grid-cols-2">
              <p className="flex gap-2">
                <span className="text-clay">✓</span> Authentic fragrance,
                independently decanted
              </p>
              <p className="flex gap-2">
                <span className="text-clay">✓</span> Labeled with scent name and
                decant date
              </p>
              <p className="flex gap-2">
                <span className="text-clay">✓</span> Ground-only shipping due to
                alcohol content
              </p>
              <p className="flex gap-2">
                <span className="text-clay">✓</span> 21+ signature required on
                delivery
              </p>
            </div>

            <div className="mt-7 flex flex-wrap gap-1.5">
              {perfumes.map((perfume) => (
                <span
                  key={perfume.id}
                  className="rounded-full border border-ink/10 bg-white/35 px-3 py-1.5 text-[0.62rem] text-ink/55"
                >
                  {perfume.name}
                </span>
              ))}
            </div>
          </div>

          <div
            className="relative overflow-hidden rounded-[2rem] border border-ink/10 p-6 shadow-[0_40px_90px_-55px_rgba(33,27,22,0.55)] sm:p-8"
            style={{
              background: `radial-gradient(circle at 50% 5%, rgba(255,255,255,0.85), transparent 55%), linear-gradient(155deg, ${set.color}, #f7f1e8 72%)`,
            }}
          >
            <div className="relative flex items-center justify-between">
              <p className="text-[0.58rem] font-semibold uppercase tracking-[0.2em] text-ink/45">
                The box
              </p>
              <p className="rounded-full border border-ink/10 bg-parchment/70 px-3 py-1 text-[0.55rem] font-semibold uppercase tracking-[0.14em] text-ink/45">
                {set.badge}
              </p>
            </div>
            <div className="relative mt-6 flex h-[21rem] items-end justify-center sm:h-[25rem]">
              <div className="absolute inset-x-8 bottom-0 h-20 rounded-[50%] bg-ink/10 blur-2xl" />
              <BottleTrio
                colors={colors}
                size="lg"
                className="relative z-10 scale-[1.08]"
              />
            </div>
            <div className="relative mt-4 rounded-2xl border border-ink/10 bg-parchment/70 p-4 backdrop-blur">
              <p className="text-[0.58rem] font-semibold uppercase tracking-[0.18em] text-clay">
                What you get
              </p>
              <p className="mt-1 font-display text-2xl font-semibold leading-none">
                Three 5 ml atomizers
              </p>
              <p className="mt-2 text-xs leading-5 text-ink/45">
                Enough for 20–30 wears each. Enough to know if you actually love
                it.
              </p>
            </div>
          </div>
        </div>
      </div>

      <section className="mx-auto w-full max-w-7xl px-5 pt-16 sm:px-8 sm:pt-24">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-clay">
              What&apos;s inside
            </p>
            <h2 className="mt-2 font-display text-5xl font-semibold leading-[0.9]">
              Three different directions.
            </h2>
          </div>
          <p className="max-w-sm text-xs leading-5 text-ink/45">
            Chosen so you can compare families, not just collect three versions
            of the same idea.
          </p>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {perfumes.map((perfume, index) => (
            <article
              key={perfume.id}
              className="flex flex-col overflow-hidden rounded-[1.5rem] border border-ink/10 bg-parchment/60"
            >
              <div
                className="relative flex h-52 items-end justify-center overflow-hidden px-6 pt-5"
                style={{
                  background: `radial-gradient(circle at 50% 8%, rgba(255,255,255,0.8), transparent 60%), linear-gradient(155deg, ${perfume.color}, #f7f1e8)`,
                }}
              >
                <span className="absolute left-4 top-4 text-[0.58rem] font-semibold uppercase tracking-[0.16em] text-ink/35">
                  0{index + 1} / {perfume.familyLabel}
                </span>
                <BottleArt
                  color={perfume.color}
                  liquid={perfume.liquid}
                  accent={perfume.accent}
                  size="md"
                  className="translate-y-4"
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <p className="text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-ink/35">
                  {perfume.brand}
                </p>
                <h3 className="mt-1 font-display text-3xl font-semibold leading-[0.95]">
                  {perfume.name}
                </h3>
                <p className="mt-2 text-sm leading-6 text-ink/50">
                  {perfume.tagline}
                </p>
                <p className="mt-3 text-xs leading-5 text-ink/45">
                  {perfume.description}
                </p>
                <div className="mt-4 space-y-1 border-t border-ink/10 pt-4 text-[0.68rem] leading-5 text-ink/50">
                  <p>
                    <span className="font-semibold text-ink/70">Top:</span>{" "}
                    {perfume.notes.top}
                  </p>
                  <p>
                    <span className="font-semibold text-ink/70">Heart:</span>{" "}
                    {perfume.notes.middle}
                  </p>
                  <p>
                    <span className="font-semibold text-ink/70">Base:</span>{" "}
                    {perfume.notes.base}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-5 pt-14 sm:px-8 sm:pt-20">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-[1.5rem] border border-ink/10 bg-cream/45 p-7 sm:p-9">
            <p className="text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-clay">
              Who it&apos;s for
            </p>
            <h2 className="mt-3 font-display text-4xl font-semibold leading-[0.92]">
              {set.audience}
            </h2>
            <p className="mt-4 text-sm leading-7 text-ink/55">
              This is a discovery box, not a signature-scent promise. Wear one
              sample per day, keep notes, and let the drydown make the decision.
            </p>
          </div>
          <div className="rounded-[1.5rem] border border-ink/10 bg-ink p-7 text-parchment sm:p-9">
            <p className="text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-gold">
              How to wear it
            </p>
            <h2 className="mt-3 font-display text-4xl font-semibold leading-[0.92]">
              Start smaller than you think.
            </h2>
            <p className="mt-4 text-sm leading-7 text-parchment/60">
              {set.howTo}
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-5 pt-16 sm:px-8 sm:pt-20">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-clay">
              Keep exploring
            </p>
            <h2 className="mt-2 font-display text-5xl font-semibold leading-[0.9]">
              Not your mood?
            </h2>
          </div>
          <Link
            href="/sets"
            className="shrink-0 text-[0.66rem] font-semibold uppercase tracking-[0.15em] text-ink/40 transition-colors hover:text-ink"
          >
            All sets →
          </Link>
        </div>
        <div className="mt-7 grid gap-4 md:grid-cols-3">
          {related.map((entry, index) => (
            <SetCard key={entry.id} set={entry} index={index} />
          ))}
        </div>
      </section>
    </div>
  );
}
