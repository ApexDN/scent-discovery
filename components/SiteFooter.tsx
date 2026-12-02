import Link from "next/link";
import { EmailCapture } from "@/components/EmailCapture";

const footerLinks = [
  {
    title: "Explore",
    links: [
      { href: "/quiz", label: "Scent quiz" },
      { href: "/#sets", label: "Discovery sets" },
      { href: "/#how-it-works", label: "How it works" },
    ],
  },
  {
    title: "Help",
    links: [
      { href: "/faq", label: "FAQ" },
      { href: "/shipping", label: "Shipping & returns" },
      { href: "/preorder", label: "Join the first drop" },
    ],
  },
  {
    title: "Fine print",
    links: [
      { href: "/about", label: "About Scent Scout" },
      { href: "/disclaimer", label: "Authenticity & disclaimer" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="mt-auto bg-ink text-parchment">
      <div className="mx-auto w-full max-w-7xl px-5 py-14 sm:px-8 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="max-w-xl">
            <p className="text-[0.62rem] font-semibold uppercase tracking-[0.26em] text-parchment/45">
              The first drop
            </p>
            <h2 className="mt-3 font-display text-4xl font-semibold leading-[0.95] sm:text-5xl">
              Three scents. No full-bottle gamble.
            </h2>
            <p className="mt-4 max-w-md text-sm leading-7 text-parchment/60">
              Join the list for new discovery sets, restocks, and the occasional
              note on what smells good right now.
            </p>
            <EmailCapture tone="dark" className="mt-6 max-w-md" />
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {footerLinks.map((group) => (
              <div key={group.title}>
                <p className="text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-parchment/40">
                  {group.title}
                </p>
                <ul className="mt-4 space-y-3">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-sm text-parchment/70 transition-colors hover:text-parchment"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-5 border-t border-parchment/15 pt-6 text-xs leading-5 text-parchment/45 sm:flex-row sm:items-end sm:justify-between">
          <p className="max-w-2xl">
            Scent Scout independently repackages authentic fragrance into travel
            atomizers. We are not affiliated with, endorsed by, or sponsored by
            the original fragrance houses. Brand names are used only to identify
            the scent. 21+ only. Please patch-test before use.
          </p>
          <p className="shrink-0">© 2026 Scent Scout</p>
        </div>
      </div>
    </footer>
  );
}
