import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Authenticity & Disclaimer",
  description:
    "How Scent Scout sources, decants, labels, and disclaims independent fragrance samples.",
};

export default function DisclaimerPage() {
  return (
    <div className="mx-auto w-full max-w-4xl px-5 py-14 sm:px-8 sm:py-20">
      <div className="max-w-2xl">
        <p className="text-[0.62rem] font-semibold uppercase tracking-[0.26em] text-clay">
          The fine print
        </p>
        <h1 className="mt-4 font-display text-6xl font-semibold leading-[0.86] tracking-[-0.02em] sm:text-7xl">
          Authenticity, clearly stated.
        </h1>
        <p className="mt-5 text-sm leading-7 text-ink/55">
          We want the boring legal bits to be as clear as the scent notes. Here
          is exactly what we sell and what we do not claim.
        </p>
      </div>

      <div className="mt-10 space-y-8 text-sm leading-7 text-ink/55">
        <section>
          <h2 className="font-display text-4xl font-semibold leading-[0.92] text-ink">
            Independent decants
          </h2>
          <p className="mt-3">
            Scent Scout buys full retail bottles of fragrance and transfers a
            portion into clean 5 ml travel atomizers. We are an independent
            reseller. We are not affiliated with, endorsed by, sponsored by, or
            authorised by the original fragrance houses. Brand names and
            fragrance names are used only to identify the original scent.
          </p>
        </section>

        <section>
          <h2 className="font-display text-4xl font-semibold leading-[0.92] text-ink">
            No counterfeit claim
          </h2>
          <p className="mt-3">
            We do not sell counterfeit fragrance. We do not refill original
            bottles. We do not represent our decants as official manufacturer
            products. If you believe a sample is not authentic, contact us with
            the batch label and we will investigate.
          </p>
        </section>

        <section>
          <h2 className="font-display text-4xl font-semibold leading-[0.92] text-ink">
            Skin and safety
          </h2>
          <p className="mt-3">
            Fragrance can cause irritation or allergic reactions. Patch-test on a
            small area before first use. Do not apply to broken skin. Keep away
            from children and pets. Do not ingest. Avoid spraying near eyes or
            flame. If irritation occurs, stop use and seek medical advice.
          </p>
        </section>

        <section>
          <h2 className="font-display text-4xl font-semibold leading-[0.92] text-ink">
            Age requirement
          </h2>
          <p className="mt-3">
            This store is intended for adults 21 and older. A signature may be
            required on delivery. We reserve the right to cancel orders we
            believe are placed by minors.
          </p>
        </section>

        <section>
          <h2 className="font-display text-4xl font-semibold leading-[0.92] text-ink">
            Trademarks
          </h2>
          <p className="mt-3">
            All trademarks, brand names, and fragrance names belong to their
            respective owners. Their use on this site is for identification and
            comparison only and does not imply any affiliation.
          </p>
        </section>
      </div>

      <p className="mt-10 rounded-2xl border border-ink/10 bg-cream/40 p-5 text-xs leading-6 text-ink/45">
        This page is a plain-language disclaimer, not legal advice. Before
        launching a live store, have your sourcing, labeling, shipping, and
        resale practices reviewed by a qualified attorney in your jurisdiction.
      </p>
    </div>
  );
}
