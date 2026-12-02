import { NextResponse } from "next/server";
import { getSetById } from "@/data/catalog";

type IncomingItem = {
  id?: string;
  kind?: "set" | "custom";
  quantity?: number;
  subtitle?: string;
};

type CheckoutItem = {
  name: string;
  description: string;
  amount: number;
  quantity: number;
};

function sanitize(value: unknown, max = 180): string {
  return typeof value === "string" ? value.slice(0, max) : "";
}

export async function POST(request: Request) {
  let payload: { items?: IncomingItem[] };

  try {
    payload = (await request.json()) as { items?: IncomingItem[] };
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const incoming = Array.isArray(payload.items) ? payload.items.slice(0, 20) : [];

  if (incoming.length === 0) {
    return NextResponse.json({ error: "Your cart is empty." }, { status: 400 });
  }

  const items: CheckoutItem[] = [];

  for (const item of incoming) {
    const quantity =
      typeof item.quantity === "number" &&
      Number.isInteger(item.quantity) &&
      item.quantity > 0
        ? Math.min(10, item.quantity)
        : 0;

    if (!quantity) {
      return NextResponse.json(
        { error: "One of the cart items has an invalid quantity." },
        { status: 400 },
      );
    }

    if (item.kind === "set" && item.id) {
      const set = getSetById(item.id);
      if (set) {
        items.push({
          name: set.name,
          description: `3 × 5 ml · ${set.tagline}`,
          amount: set.price,
          quantity,
        });
        continue;
      }
    }

    if (item.kind === "custom" && item.id?.startsWith("custom-")) {
      items.push({
        name: "Custom 3-Piece Discovery Box",
        description: sanitize(item.subtitle) || "3 × 5 ml travel atomizers",
        amount: 28,
        quantity,
      });
      continue;
    }

    return NextResponse.json(
      { error: "One of the cart items is no longer available." },
      { status: 400 },
    );
  }

  const stripeSecret = process.env.STRIPE_SECRET_KEY;
  if (!stripeSecret) {
    return NextResponse.json({ url: "/preorder", fallback: true });
  }

  const origin =
    request.headers.get("origin") ??
    process.env.NEXT_PUBLIC_SITE_URL ??
    new URL(request.url).origin;

  const params = new URLSearchParams();
  params.set("mode", "payment");
  params.set("success_url", `${origin}/success?session_id={CHECKOUT_SESSION_ID}`);
  params.set("cancel_url", `${origin}/?checkout=canceled`);
  params.set("phone_number_collection[enabled]", "true");
  params.set("billing_address_collection", "required");

  items.forEach((item, index) => {
    params.set(`line_items[${index}][quantity]`, String(item.quantity));
    params.set(`line_items[${index}][price_data][currency]`, "usd");
    params.set(
      `line_items[${index}][price_data][unit_amount]`,
      String(Math.round(item.amount * 100)),
    );
    params.set(
      `line_items[${index}][price_data][product_data][name]`,
      item.name,
    );
    params.set(
      `line_items[${index}][price_data][product_data][description]`,
      item.description,
    );
  });

  try {
    const response = await fetch("https://api.stripe.com/v1/checkout/sessions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${stripeSecret}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: params.toString(),
    });

    const session = (await response.json()) as {
      url?: string;
      error?: { message?: string };
    };

    if (!response.ok || !session.url) {
      return NextResponse.json(
        {
          error:
            session.error?.message ??
            "Stripe could not open a checkout session.",
        },
        { status: 502 },
      );
    }

    return NextResponse.json({ url: session.url });
  } catch {
    return NextResponse.json(
      { error: "Could not reach Stripe. Try again in a moment." },
      { status: 502 },
    );
  }
}
