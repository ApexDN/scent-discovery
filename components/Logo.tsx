import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn(
        "group inline-flex items-center gap-2.5 text-ink transition-opacity hover:opacity-80",
        className,
      )}
      aria-label="Scent Scout home"
    >
      <span className="relative grid size-8 place-items-center rounded-full border border-ink/20 bg-cream/70">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className="size-4 text-clay transition-transform duration-500 group-hover:rotate-45"
          aria-hidden="true"
        >
          <path
            d="M12 3.5 14.2 9.8 20.5 12l-6.3 2.2L12 20.5l-2.2-6.3L3.5 12l6.3-2.2L12 3.5Z"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.35rem] font-semibold tracking-[-0.01em]">
          Scent Scout
        </span>
        <span className="mt-1 text-[0.55rem] font-semibold uppercase tracking-[0.28em] text-ink/50">
          Try before the bottle
        </span>
      </span>
    </Link>
  );
}
