import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[65vh] max-w-2xl flex-col items-center justify-center px-5 py-20 text-center">
      <span className="grid size-16 place-items-center rounded-full border border-clay/20 bg-clay/10 text-2xl text-clay">
        ✦
      </span>
      <p className="mt-6 text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-clay">
        404
      </p>
      <h1 className="mt-3 font-display text-6xl font-semibold leading-[0.86]">
        This scent isn&apos;t here.
      </h1>
      <p className="mt-5 max-w-md text-sm leading-7 text-ink/55">
        The page may have moved, or the sample may be out of the current edit.
        Start with the quiz or browse the sets.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/quiz"
          className="rounded-full bg-ink px-6 py-3.5 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-parchment transition-colors hover:bg-clay"
        >
          Take the quiz
        </Link>
        <Link
          href="/sets"
          className="rounded-full border border-ink/15 px-6 py-3.5 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-ink transition-colors hover:bg-cream/60"
        >
          Browse sets
        </Link>
      </div>
    </div>
  );
}
