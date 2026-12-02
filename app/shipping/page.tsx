import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Shipping & Returns",
  description:
    "Ground-only fragrance shipping, processing times, delivery requirements, and returns for Scent Scout sample boxes.",
};

export default function ShippingPage() {
  return (
    <div className="mx-auto w-full max-w-4xl px-5 py-14 sm:px-8 sm:py-20">
      <div className="max-w-2xl">
        <p className="text-[0.62rem] font-semibold uppercase tracking-[0.26em] text-clay">
          Shipping & returns
        </p>
        <h1 className="mt-4 font-display text-6xl font-semibold leading-[0.86] tracking-[-0.02em] sm:text-7xl">
          Ground-only, tracked, and packed properly.
        </h1>
        <p className="mt-5 text-sm leading-7 text-ink/55">
          Fragrance contains alcohol, which is regulated as a flammable liquid.
          That affects how we ship, where we ship, and how fast it can arrive.
        </p>
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {[
          [
            "Processing",
            "Orders are packed within 2–3 business days. You will receive a tracking number when the parcel leaves the studio.",
          ],
          [
            "Shipping method",
            "Ground-only within the United States. We do not ship fragrance by air or internationally at launch.",
          ],
          [
            "Delivery",
            "A signature may be required on delivery for orders containing fragrance. Please use an address where an adult can receive the parcel.",
          ],
          [
            "Packaging",
            "Atomizers are wrapped individually, sealed, and packed with absorbent material. If a parcel arrives damaged, photograph it before opening fully.",
          ],
        ].map(([title, copy]) => (
          <div
            key={title}
            className="rounded-[1.5rem] border border-ink/10 bg-parchment/60 p-6"
          >
            <p className="text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-clay">
              {title}
            </p>
            <p className="mt-3 text-sm leading-6 text-ink/55">{copy}</p>
          </div>
        ))}
      </div>

      <div className="mt-10 space-y-8">
        <section>
          <h2 className="font-display text-4xl font-semibold leading-[0.92]">
            Returns
          </h2>
          <p className="mt-3 text-sm leading-7 text-ink/55">
            For hygiene and safety reasons, opened fragrance samples cannot be
            returned. If your parcel arrives damaged, leaking, or incorrect,
            contact us within 7 days of delivery with a photo of the parcel and
            the affected atomizers. We will replace the item or refund it.
          </p>
        </section>

        <section>
          <h2 className="font-display text-4xl font-semibold leading-[0.92]">
            Restricted destinations
          </h2>
          <p className="mt-3 text-sm leading-7 text-ink/55">
            We currently ship within the United States only. Alcohol-based
            fragrance cannot travel by air, and some states or carriers impose
            additional restrictions. If we cannot legally ship to your address,
            we will cancel and refund the order before it is packed.
          </p>
        </section>

        <section>
          <h2 className="font-display text-4xl font-semibold leading-[0.92]">
            Address changes
          </h2>
          <p className="mt-3 text-sm leading-7 text-ink/55">
            Contact us as soon as possible if you need to change an address.
            Once a parcel is handed to the carrier, we cannot redirect it.
          </p>
        </section>
      </div>
    </div>
  );
}
