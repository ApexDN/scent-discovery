import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Answers about fragrance decants, sample sizes, authenticity, shipping, returns, and the Scent Scout quiz.",
};

const faqs = [
  {
    question: "What exactly is a decant?",
    answer:
      "A decant is fragrance that has been transferred from its original full bottle into a smaller travel atomizer. We use clean 5 ml glass atomizers, fill them from authentic full bottles, and label each one with the scent name and decant date.",
  },
  {
    question: "Are the fragrances authentic?",
    answer:
      "Yes. We source full retail bottles from authorised retailers and track the source. We do not buy from marketplaces, and we never refill original bottles. If you have a concern about a specific sample, contact us with the batch label and we will investigate.",
  },
  {
    question: "How long does a 5 ml sample last?",
    answer:
      "Roughly 20–30 wears, depending on how many sprays you use and how strongly the scent projects. A 5 ml atomizer usually holds around 50 sprays. Two sprays per wear gives you about 25 wears.",
  },
  {
    question: "Why three samples instead of one?",
    answer:
      "Because context changes a scent. A fresh citrus can be perfect at the gym and wrong at dinner. Three samples let you compare families and see how each one behaves on your skin across different days.",
  },
  {
    question: "How does the Scent Finder quiz work?",
    answer:
      "You answer five questions about weather, occasion, note preference, intensity, and whether you want something classic or adventurous. We score the catalog against those answers, then deliberately pick from different fragrance families so the box is a real comparison.",
  },
  {
    question: "Can I swap a sample in my result?",
    answer:
      "Yes. On the result page, use “Swap this one” on any card. We replace it with another fragrance from the same family, using the same quiz answers. You can swap more than once.",
  },
  {
    question: "Are you affiliated with the fragrance brands?",
    answer:
      "No. Scent Scout is an independent reseller of decanted fragrance. Brand names are used only to identify the original scent. We are not affiliated with, endorsed by, or sponsored by the original fragrance houses.",
  },
  {
    question: "Do you ship alcohol-based fragrance?",
    answer:
      "Yes, within the regions we can legally serve, using ground-only shipping. Alcohol-based fragrance is regulated as a flammable liquid, so it cannot travel by air. See our shipping page for the current list and restrictions.",
  },
  {
    question: "What is your return policy?",
    answer:
      "For hygiene and safety reasons, opened fragrance samples cannot be returned. If a parcel arrives damaged, leaking, or incorrect, contact us within 7 days with a photo and we will replace it or refund it.",
  },
  {
    question: "Is there an age requirement?",
    answer:
      "Yes. This store is intended for adults 21 and older. A signature may be required on delivery.",
  },
];

export default function FaqPage() {
  return (
    <div className="mx-auto w-full max-w-4xl px-5 py-14 sm:px-8 sm:py-20">
      <div className="max-w-2xl">
        <p className="text-[0.62rem] font-semibold uppercase tracking-[0.26em] text-clay">
          Questions, answered
        </p>
        <h1 className="mt-4 font-display text-6xl font-semibold leading-[0.86] tracking-[-0.02em] sm:text-7xl">
          The practical bits.
        </h1>
        <p className="mt-5 text-sm leading-7 text-ink/55">
          What a decant is, how long 5 ml lasts, and why the box has three
          samples instead of one.
        </p>
      </div>

      <div className="mt-10 divide-y divide-ink/10 border-y border-ink/10">
        {faqs.map((faq, index) => (
          <details key={faq.question} className="group py-1">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-5 py-5">
              <span className="flex gap-4">
                <span className="mt-0.5 text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-ink/30">
                  0{index + 1}
                </span>
                <span className="text-sm font-semibold leading-6">
                  {faq.question}
                </span>
              </span>
              <span className="faq-plus mt-0.5 grid size-6 shrink-0 place-items-center rounded-full border border-ink/15 text-sm text-ink/45">
                +
              </span>
            </summary>
            <p className="pb-6 pl-10 pr-8 text-sm leading-7 text-ink/55">
              {faq.answer}
            </p>
          </details>
        ))}
      </div>

      <div className="mt-10 rounded-2xl border border-ink/10 bg-cream/40 p-6">
        <p className="text-sm font-semibold">Still unsure?</p>
        <p className="mt-2 text-sm leading-6 text-ink/50">
          Start with the quiz. It takes about a minute and does not require an
          account.
        </p>
        <Link
          href="/quiz"
          className="mt-4 inline-flex rounded-full bg-ink px-5 py-3 text-[0.68rem] font-semibold uppercase tracking-[0.15em] text-parchment transition-colors hover:bg-clay"
        >
          Take the Scent Finder →
        </Link>
      </div>
    </div>
  );
}
