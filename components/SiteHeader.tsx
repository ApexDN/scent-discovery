"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Logo } from "@/components/Logo";
import { useCart } from "@/lib/cart";
import { cn } from "@/lib/utils";

const links = [
  { href: "/quiz", label: "Scent quiz" },
  { href: "/#sets", label: "Discovery sets" },
  { href: "/#how-it-works", label: "How it works" },
  { href: "/faq", label: "FAQ" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const { itemCount, openCart } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-parchment/88 backdrop-blur-xl">
      <div className="mx-auto flex h-[4.75rem] w-full max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <Logo />

        <nav
          className="hidden items-center gap-7 lg:flex"
          aria-label="Main navigation"
        >
          {links.map((link) => {
            const active =
              link.href === "/quiz"
                ? pathname.startsWith("/quiz")
                : link.href === "/faq"
                  ? pathname === "/faq"
                  : false;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "text-[0.78rem] font-semibold uppercase tracking-[0.16em] text-ink/60 transition-colors hover:text-ink",
                  active && "text-ink",
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <Link
            href="/quiz"
            className="hidden rounded-full bg-ink px-5 py-2.5 text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-parchment transition-colors hover:bg-clay sm:inline-flex"
          >
            Find your three
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((value) => !value)}
            className="grid size-10 place-items-center rounded-full border border-ink/15 text-ink transition-colors hover:border-ink/35 hover:bg-cream/70 lg:hidden"
            aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={mobileOpen}
          >
            <svg viewBox="0 0 24 24" fill="none" className="size-4" aria-hidden="true">
              {mobileOpen ? (
                <path
                  d="m6 6 12 12M18 6 6 18"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              ) : (
                <path
                  d="M4 7h16M4 12h16M4 17h16"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              )}
            </svg>
          </button>
          <button
            type="button"
            onClick={openCart}
            className="relative inline-flex items-center gap-2 rounded-full border border-ink/15 px-4 py-2.5 text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-ink transition-colors hover:border-ink/35 hover:bg-cream/70"
            aria-label={`Open cart${itemCount ? `, ${itemCount} items` : ""}`}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="size-4"
              aria-hidden="true"
            >
              <path
                d="M5 8.5h14l-1.2 10.2a1.8 1.8 0 0 1-1.8 1.6H8a1.8 1.8 0 0 1-1.8-1.6L5 8.5Z"
                stroke="currentColor"
                strokeWidth="1.4"
              />
              <path
                d="M9 9V7.2a3 3 0 0 1 6 0V9"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
            </svg>
            <span className="hidden sm:inline">Box</span>
            <span
              className={cn(
                "grid min-w-5 place-items-center rounded-full px-1.5 py-0.5 text-[0.65rem] leading-none",
                itemCount > 0
                  ? "bg-clay text-parchment"
                  : "bg-ink/8 text-ink/50",
              )}
            >
              {itemCount}
            </span>
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <div className="absolute inset-x-0 top-full border-b border-ink/10 bg-parchment px-5 pb-6 pt-2 shadow-[0_24px_50px_-30px_rgba(33,27,22,0.5)] lg:hidden">
          <nav className="flex flex-col divide-y divide-ink/10" aria-label="Mobile navigation">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-3.5 text-sm font-semibold uppercase tracking-[0.14em] text-ink/65 transition-colors hover:text-ink"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <Link
            href="/quiz"
            onClick={() => setMobileOpen(false)}
            className="mt-4 flex items-center justify-center rounded-full bg-ink px-5 py-3.5 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-parchment transition-colors hover:bg-clay"
          >
            Find your three →
          </Link>
        </div>
      ) : null}
    </header>
  );
}
