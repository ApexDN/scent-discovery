import Link from "next/link";
import { BottleTrio } from "@/components/BottleArt";
import { EmailCapture } from "@/components/EmailCapture";
import { SetCard } from "@/components/SetCard";
import { getSetFragrances, sets } from "@/data/catalog";

const featuredSets = [sets[0], sets[1], sets[2]];
const heroSet = sets[1];
const heroPerfumes = getSetFragrances(heroSet);
const heroColors = heroPerfumes.map(({ color, liquid, accent }) => ({
  color,
  liquid,
  accent,
}));

const steps = [
  {
    number: "01",
    title: "Take the 60-second quiz",
    copy: "Weather, occasion, sweet vs. woody, and how much space you want to take up. Five questions, no perfume jargon.",
  },
  {
    number: "02",
    title: "Get a three-piece box",
    copy: "We match you against the full sample catalog and deliberately mix families—so you can compare, not just collect variations.",
  },
  {
    number: "03",
    title: "Wear first. Buy later.",
    copy: "Live with each 5 ml atomizer for a few wears. If one becomes your signature, we point you to the full bottle.",
  },
];

const proofPoints = [
  { value: "3 × 5 ml", label: "in every discovery box" },
  { value: "20–30", label: "wears per 5 ml sample" },
  { value: "$28", label: "to test before a $150+ bottle" },
];

export default function Home() {
  return (
    <div className="overflow-hidden">
      <section className="relative">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(198,160,90,0.18),transparent_32%),radial-gradient(circle_at_82%_10%,rgba(181,93,61,0.14),transparent_30%),radial-gradient(circle_at_50%_90%,rgba(111,125,99,0.12),transparent_38%)]" />
        <div className="relative mx-auto grid w-full max-w-7xl gap-12 px-5 pb-16 pt-12 sm:px-8 lg:grid-cols-[1.04fr_0.96fr] lg:items-center lg:gap-16 lg:pb-24 lg:pt-20">
          <div className="animate-fade-up">
            <div className="inline-flex items-center gap-2 rounded-full border border-clay/20 bg-clay/8 px-3.5 py-1.5 text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-clay">
              <span className="size-1.5 rounded-full bg-clay" />
              Sample-first fragrance
            </div>
            <h1 className="mt-6 max-w-2xl font-display text-[3.6rem] font-semibold leading-[0.86] tracking-[-0.02em] sm:text-7xl lg:text-[5.6rem]">
              Find the three scents you&apos;ll actually wear.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-ink/60 sm:text-lg">
              Full bottles are expensive. Discovery sets shouldn&apos;t be
              random. Take the Scent Finder quiz and get three 5 ml travel
              atomizers chosen for your weather, occasion, and the notes you
              keep reaching for.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/quiz"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-7 py-4 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-parchment transition-colors hover:bg-clay"
              >
                Take the scent quiz <span aria-hidden="true">→</span>
              </Link>
              <Link
                href="#sets"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-ink/15 px-7 py-4 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-ink transition-colors hover:border-ink/35 hover:bg-cream/60"
              >
                Shop discovery sets
              </Link>
            </div>

            <div className="mt-9 grid max-w-lg grid-cols-3 gap-3 border-t border-ink/10 pt-5">
              {proofPoints.map((point) => (
                <div key={point.label}>
                  <p className="font-display text-2xl font-semibold leading-none sm:text-3xl">
                    {point.value}
                  </p>
                  <p className="mt-1.5 text-[0.62rem] leading-4 text-ink/45">
                    {point.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-lg">
            <div className="absolute -left-3 top-12 hidden rotate-[-8deg] rounded-2xl border border-ink/10 bg-parchment/90 px-4 py-3 shadow-lg backdrop-blur sm:block">
              <p className="text-[0.55rem] font-semibold uppercase tracking-[0.18em] text-ink/40">
                Match
              </p>
              <p className="mt-1 font-display text-2xl font-semibold">96%</p>
              <p className="text-[0.6rem] text-ink/45">Date night & oud</p>
            </div>
            <div className="absolute -right-2 bottom-24 z-10 hidden rotate-[7deg] rounded-2xl border border-ink/10 bg-parchment/90 px-4 py-3 shadow-lg backdrop-blur sm:block">
              <p className="text-[0.55rem] font-semibold uppercase tracking-[0.18em] text-ink/40">
                The box
              </p>
              <p className="mt-1 font-display text-2xl font-semibold">$28</p>
              <p className="text-[0.6rem] text-ink/45">3 × 5 ml</p>
            </div>

            <div className="relative overflow-hidden rounded-[2rem] border border-ink/10 bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.9),transparent_55%),linear-gradient(155deg,#e9dcc9,#f7f1e8_60%,#e6d6c1)] p-6 shadow-[0_40px_90px_-55px_rgba(33,27,22,0.65)] sm:p-8">
              <div className="flex items-center justify-between">
                <p className="text-[0.58rem] font-semibold uppercase tracking-[0.2em] text-ink/45">
                  The Scent Finder
                </p>
                <p className="rounded-full border border-ink/10 bg-parchment/60 px-3 py-1 text-[0.55rem] font-semibold uppercase tracking-[0.14em] text-ink/45">
                  60 sec
                </p>
              </div>

              <div className="relative mt-6 flex h-[19rem] items-end justify-center sm:h-[22rem]">
                <div className="absolute inset-x-6 bottom-0 h-16 rounded-[50%] bg-ink/10 blur-2xl" />
                <BottleTrio
                  colors={heroColors}
                  size="lg"
                  className="relative z-10 scale-[1.02]"
                />
              </div>

              <div className="relative mt-4 rounded-2xl border border-ink/10 bg-parchment/75 p-4 backdrop-blur">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[0.55rem] font-semibold uppercase tracking-[0.18em] text-clay">
                      Your recommended set
                    </p>
                    <p className="mt-1 font-display text-2xl font-semibold leading-none">
                      {heroSet.name}
                    </p>
                  </div>
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-ink text-parchment">
                    →
                  </span>
                </div>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {heroPerfumes.map((perfume) => (
                    <span
                      key={perfume.id}
                      className="rounded-full border border-ink/10 bg-white/40 px-2.5 py-1 text-[0.58rem] text-ink/55"
                    >
                      {perfume.name}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="absolute -bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full border border-ink/10 bg-parchment px-4 py-2 shadow-sm">
              <span
                className="size-3 rounded-full border border-ink/10"
                style={{
                  background:
                    "linear-gradient(145deg, #dfe8dc, #c9d7b8 55%, #6f7d63)",
                }}
              />
              <span className="whitespace-nowrap text-[0.58rem] font-semibold uppercase tracking-[0.16em] text-ink/45">
                Authentic juice · independent decant
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-ink/10 bg-cream/35">
        <div className="mx-auto grid w-full max-w-7xl gap-5 px-5 py-7 sm:grid-cols-3 sm:px-8">
          {[
            [
              "Authentic, labeled, traceable",
              "Sourced from full bottles. Every atomizer carries the scent name, volume, and decant date.",
            ],
            [
              "Curated, not random",
              "The quiz mixes families on purpose so you can compare a fresh, a warm, and a woody.",
            ],
            [
              "Try before the full bottle",
              "Spend $28 on three samples before committing to a $150+ bottle you might not wear.",
            ],
          ].map(([title, copy]) => (
            <div key={title} className="flex gap-3">
              <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full border border-ink/15 text-[0.6rem] text-clay">
                ✓
              </span>
              <div>
                <p className="text-sm font-semibold">{title}</p>
                <p className="mt-1 text-xs leading-5 text-ink/45">{copy}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="how-it-works" className="mx-auto w-full max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="grid gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:gap-16">
          <div>
            <p className="text-[0.62rem] font-semibold uppercase tracking-[0.26em] text-clay">
              How it works
            </p>
            <h2 className="mt-3 font-display text-5xl font-semibold leading-[0.9] sm:text-6xl">
              A smaller, smarter way to buy fragrance.
            </h2>
            <p className="mt-5 max-w-sm text-sm leading-7 text-ink/55">
              Most people buy a full bottle after one spray at a counter. We
              think you should live with a scent first—through a workout, a work
              day, and a night out.
            </p>
            <Link
              href="/quiz"
              className="mt-7 inline-flex items-center gap-2 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-clay transition-colors hover:text-clay-dark"
            >
              Start with the quiz <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {steps.map((step) => (
              <div
                key={step.number}
                className="flex flex-col rounded-[1.5rem] border border-ink/10 bg-parchment/60 p-6 transition-colors hover:bg-cream/45"
              >
                <span className="font-display text-4xl font-semibold text-clay/60">
                  {step.number}
                </span>
                <h3 className="mt-8 font-display text-2xl font-semibold leading-[1.02]">
                  {step.title}
                </h3>
                <p className="mt-3 text-xs leading-6 text-ink/50">{step.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="relative overflow-hidden rounded-[2rem] bg-ink px-6 py-12 text-parchment sm:px-10 sm:py-16 lg:px-16">
          <div className="pointer-events-none absolute -right-20 -top-20 size-72 rounded-full bg-clay/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 left-1/3 size-72 rounded-full bg-sage/20 blur-3xl" />
          <div className="relative grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <p className="text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-gold">
                The Scent Finder
              </p>
              <h2 className="mt-3 max-w-md font-display text-5xl font-semibold leading-[0.88] sm:text-6xl">
                Five questions. One box that makes sense.
              </h2>
              <p className="mt-5 max-w-sm text-sm leading-7 text-parchment/60">
                No “what’s your signature?” nonsense. We ask about the room,
                the weather, and whether you want to smell like a lemon grove
                or a candlelit library.
              </p>
              <Link
                href="/quiz"
                className="mt-7 inline-flex items-center gap-2 rounded-full bg-parchment px-6 py-3.5 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-ink transition-colors hover:bg-gold"
              >
                Find your three <span aria-hidden="true">→</span>
              </Link>
            </div>

            <div className="rounded-[1.5rem] border border-parchment/15 bg-parchment/8 p-5 backdrop-blur-sm sm:p-7">
              <div className="flex items-center justify-between text-[0.58rem] font-semibold uppercase tracking-[0.18em] text-parchment/40">
                <span>Question 03</span>
                <span>3 of 5</span>
              </div>
              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-parchment/15">
                <div className="h-full w-3/5 rounded-full bg-gold" />
              </div>
              <h3 className="mt-7 font-display text-3xl font-semibold leading-[0.95]">
                Which direction pulls you in?
              </h3>
              <div className="mt-5 grid grid-cols-2 gap-2.5">
                {[
                  ["Fresh & clean", "Citrus, green leaves, sea air."],
                  ["Sweet & warm", "Vanilla, caramel, honey, amber."],
                  ["Woody & grounded", "Cedar, sandalwood, oud."],
                  ["Spicy & bold", "Pepper, saffron, leather."],
                ].map(([label, copy], index) => (
                  <div
                    key={label}
                    className={`rounded-xl border p-3 ${
                      index === 3
                        ? "border-gold bg-gold/15"
                        : "border-parchment/15 bg-parchment/5"
                    }`}
                  >
                    <p className="text-xs font-semibold">{label}</p>
                    <p className="mt-1 text-[0.6rem] leading-4 text-parchment/45">
                      {copy}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="sets" className="mx-auto w-full max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-[0.62rem] font-semibold uppercase tracking-[0.26em] text-clay">
              Discovery sets
            </p>
            <h2 className="mt-3 font-display text-5xl font-semibold leading-[0.9] sm:text-6xl">
              Start with a mood.
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-ink/55">
              Pre-built 3 × 5 ml boxes for the obvious occasions. Or take the
              quiz and we&apos;ll build one around your answers.
            </p>
          </div>
          <Link
            href="/quiz"
            className="shrink-0 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-clay transition-colors hover:text-clay-dark"
          >
            Build a custom box →
          </Link>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {featuredSets.map((set, index) => (
            <SetCard key={set.id} set={set} index={index} />
          ))}
        </div>

        <div className="mt-6 flex items-center justify-between gap-4 rounded-2xl border border-ink/10 bg-cream/40 px-5 py-4">
          <p className="text-sm text-ink/55">
            Seven sets in the current edit, from gym-fresh to winter gourmand.
          </p>
          <Link
            href="/quiz"
            className="shrink-0 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-ink/45 transition-colors hover:text-ink"
          >
            Not sure? Take the quiz →
          </Link>
        </div>
      </section>

      <section className="border-y border-ink/10 bg-cream/30">
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div className="relative">
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-[1.5rem] border border-ink/10 bg-parchment/70 p-5">
                <p className="font-display text-6xl font-semibold leading-none text-clay">
                  $28
                </p>
                <p className="mt-2 text-sm font-semibold">The sample box</p>
                <p className="mt-2 text-xs leading-5 text-ink/45">
                  Three 5 ml atomizers, enough for 20–30 wears each.
                </p>
              </div>
              <div className="mt-8 rounded-[1.5rem] border border-ink/10 bg-parchment/70 p-5">
                <p className="font-display text-6xl font-semibold leading-none text-sage">
                  $150+
                </p>
                <p className="mt-2 text-sm font-semibold">The blind bottle</p>
                <p className="mt-2 text-xs leading-5 text-ink/45">
                  The thing you buy after one spray at a counter. Usually.
                </p>
              </div>
              <div className="col-span-2 rounded-[1.5rem] border border-ink/10 bg-ink px-5 py-5 text-parchment">
                <p className="text-[0.58rem] font-semibold uppercase tracking-[0.18em] text-gold">
                  The math
                </p>
                <p className="mt-2 font-display text-3xl font-semibold leading-[0.95]">
                  Your nose changes its mind. Your wallet shouldn&apos;t have to.
                </p>
              </div>
            </div>
          </div>

          <div>
            <p className="text-[0.62rem] font-semibold uppercase tracking-[0.26em] text-clay">
              Why samples
            </p>
            <h2 className="mt-3 max-w-md font-display text-5xl font-semibold leading-[0.9] sm:text-6xl">
              A full bottle is a $150 guess.
            </h2>
            <div className="mt-6 space-y-5">
              {[
                [
                  "Skin changes everything.",
                  "A scent that smells incredible on paper can turn sharp, soapy, or invisible on your skin. Five millilitres lets you find out.",
                ],
                [
                  "Context matters more than notes.",
                  "The same oud can feel romantic at dinner and suffocating in a meeting room. We match to the room you’re actually in.",
                ],
                [
                  "A signature takes repetition.",
                  "Wear it three times before you decide. If you still reach for it on day four, that’s a full bottle worth buying.",
                ],
              ].map(([title, copy]) => (
                <div key={title} className="flex gap-3">
                  <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-clay" />
                  <div>
                    <p className="text-sm font-semibold">{title}</p>
                    <p className="mt-1 text-sm leading-6 text-ink/50">{copy}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-5 py-20 sm:px-8 sm:py-24">
        <div className="grid gap-3 sm:grid-cols-3">
          {[
            [
              "The 5 ml rule",
              "One spray on skin, one on a card. Revisit after four hours. The drydown is the real scent.",
            ],
            [
              "Weather first",
              "Heat amplifies sweetness and spice. Cold mutes citrus. Choose the scent for the air you’ll be in.",
            ],
            [
              "One per day",
              "Don’t test three at once. Your nose fatigues fast, and everything starts smelling like the last thing.",
            ],
          ].map(([title, copy], index) => (
            <div
              key={title}
              className="rounded-[1.5rem] border border-ink/10 bg-parchment/55 p-6"
            >
              <span className="text-[0.58rem] font-semibold uppercase tracking-[0.18em] text-ink/35">
                Field note 0{index + 1}
              </span>
              <h3 className="mt-5 font-display text-3xl font-semibold leading-[0.95]">
                {title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-ink/50">{copy}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-5 pb-20 sm:px-8 sm:pb-28">
        <div className="relative overflow-hidden rounded-[2rem] border border-ink/10 bg-cream/50 px-6 py-12 sm:px-12 sm:py-16">
          <div className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-clay/10 blur-3xl" />
          <div className="relative grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-center">
            <div>
              <p className="text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-clay">
                The first drop
              </p>
              <h2 className="mt-3 max-w-lg font-display text-5xl font-semibold leading-[0.88] sm:text-6xl">
                Be first to the next box.
              </h2>
              <p className="mt-4 max-w-md text-sm leading-7 text-ink/55">
                New sets, restocks, and short notes on what smells good right
                now. No daily newsletter.
              </p>
            </div>
            <EmailCapture />
          </div>
        </div>
      </section>
    </div>
  );
}
