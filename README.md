# Scent Scout

A sample-first fragrance storefront built around a five-question Scent Finder
quiz. The quiz recommends a three-piece discovery box of 5 ml travel atomizers,
with a swap option, themed pre-built sets, and a Stripe-ready checkout.

The catalog and brand names in this repo are **placeholder content** for design
and development. Replace them with your own sourced, legally reviewed product
data before launching.

## Stack

- Next.js 16 (App Router) + React 19
- TypeScript
- Tailwind CSS 4
- Local JSON catalog (no database)
- Stripe Checkout via a server route
- Vercel-ready

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

```bash
npm run build   # production build
npm run start   # run the production build
npm run lint    # lint
```

## What is included

| Route | Purpose |
| --- | --- |
| `/` | Landing page, featured sets, quiz CTA |
| `/quiz` | Five-question Scent Finder |
| `/quiz/result` | Personalized three-sample result with swap + add to cart |
| `/sets` | All discovery sets |
| `/sets/[slug]` | Set detail page with included fragrances |
| `/preorder` | Fallback when Stripe is not configured |
| `/success` | Post-checkout confirmation |
| `/about`, `/faq`, `/shipping`, `/disclaimer` | Brand, policy, safety, and compliance pages |
| `/api/checkout` | Creates a Stripe Checkout Session |

## Editing the catalog

The storefront is driven by two JSON files:

- `data/fragrances.json` — 18 fragrances with notes, traits, weather, occasions,
  vibe, sample price, full-bottle price, and CSS bottle colors.
- `data/sets.json` — themed 3 × 5 ml discovery sets.

`data/catalog.ts` casts the JSON into typed helpers:

```ts
getFragrance(id);
getSet(slug);
getSetById(id);
getSetFragrances(set);
```

The fragrance type is in `lib/types.ts`. Each fragrance has:

```ts
type Fragrance = {
  id: string;
  brand: string;
  name: string;
  family: "fresh" | "floral" | "gourmand" | "woody" | "spicy";
  familyLabel: string;
  tagline: string;
  description: string;
  notes: { top: string; middle: string; base: string };
  traits: {
    sweet: number;      // 1–5
    fresh: number;
    woody: number;
    spicy: number;
    intensity: number;
    longevity: number;
  };
  weather: ("hot" | "mild" | "cold")[];
  occasions: ("gym" | "office" | "date" | "night" | "formal")[];
  vibe: ("classic" | "adventurous")[];
  samplePrice: number;
  fullBottlePrice: number;
  color: string;
  accent: string;
  liquid: string;
};
```

The bottle visuals are pure CSS, so there are no image assets to manage. Replace
`components/BottleArt.tsx` if you want real product photography later.

## How the quiz scores

`lib/quiz.ts` contains the questions and the recommendation engine.

- Each fragrance is scored on weather match, occasion match, the chosen note
  family (`sweet`, `fresh`, `woody`, `spicy`), intensity proximity, vibe, and
  longevity as a small tiebreaker.
- The top three are selected with a **diversity rule**: one pick per fragrance
  family where possible, so the box is a real comparison.
- The result is matched to the closest pre-built set if at least two of the
  three picks overlap. Otherwise the user gets a custom three-piece box.
- The result is saved in `localStorage` under `scent-scout-quiz-result`, so the
  result page survives a refresh.
- Users can swap any pick for another fragrance in the same family.

## Cart and checkout

`lib/cart.tsx` is a client-side cart persisted in `localStorage`. The cart
drawer posts to `/api/checkout`.

### Stripe setup

1. Copy `.env.example` to `.env.local`.
2. Add your Stripe secret key:

```bash
STRIPE_SECRET_KEY=sk_test_...
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

3. Restart the dev server.
4. Add a test card in Stripe test mode and run a checkout.

Without `STRIPE_SECRET_KEY`, clicking checkout sends the user to `/preorder`.
The route also validates set IDs and quantities server-side before creating a
Stripe session.

## Email capture

`components/EmailCapture.tsx` posts to `NEXT_PUBLIC_PREORDER_ENDPOINT` when set
(for example a Formspree or Buttondown endpoint). If it is empty, the form opens
a prefilled `mailto:` draft to `hello@scentscout.example`. Change that address in
the component before launch.

## Deploy to GitHub + Vercel

The project is already Git-ready. From the project folder:

```bash
git init
git add .
git commit -m "Initial website MVP scaffold"
gh repo create scent-discovery --public --source=. --remote=origin --push
```

Then:

1. Go to <https://vercel.com/new>.
2. Import the `scent-discovery` repository.
3. Framework preset: **Next.js**.
4. Add environment variables:
   - `STRIPE_SECRET_KEY` (optional)
   - `NEXT_PUBLIC_SITE_URL` (set to your Vercel URL after the first deploy)
   - `NEXT_PUBLIC_PREORDER_ENDPOINT` (optional)
5. Deploy.

After the first deploy, update `NEXT_PUBLIC_SITE_URL` in Vercel to the production
URL and redeploy so Stripe redirects return to the right domain.

## Launch checklist

- [ ] Replace placeholder brands, fragrance names, and copy with sourced data.
- [ ] Confirm every fragrance was purchased from an authorised retailer and keep
      lot/source records.
- [ ] Review decant labeling, age restrictions, and resale rules with a lawyer
      in your jurisdiction.
- [ ] Confirm carrier and state rules for alcohol-based fragrance shipping.
- [ ] Replace the placeholder `mailto:` address with a real support inbox.
- [ ] Run the quiz on mobile and test every set page.
- [ ] Complete a Stripe test checkout and verify the success page clears the cart.
- [ ] Add real product photography and dimension/weight data before shipping.

## Notes

This is a functional front-end MVP, not a complete regulated retail operation.
The disclaimer, shipping, and FAQ copy are plain-language placeholders and
should be reviewed before accepting live orders.
