"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  quizQuestions,
  quizStorageKey,
  recommend,
  type QuizAnswers,
  type QuizOption,
} from "@/lib/quiz";
import { cn } from "@/lib/utils";

export function QuizExperience() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Partial<QuizAnswers>>({});
  const [thinking, setThinking] = useState(false);

  const question = quizQuestions[step];
  const progress = ((step + 1) / quizQuestions.length) * 100;
  const currentValue = answers[question.key];

  function choose(option: QuizOption) {
    if (thinking) return;

    const nextAnswers = {
      ...answers,
      [question.key]: option.value,
    } as QuizAnswers;

    setAnswers(nextAnswers);

    if (step === quizQuestions.length - 1) {
      setThinking(true);
      const result = recommend(nextAnswers);
      try {
        window.localStorage.setItem(quizStorageKey, JSON.stringify(result));
      } catch {
        // The result page will show its empty state if storage is unavailable.
      }
      window.setTimeout(() => router.push("/quiz/result"), 1100);
      return;
    }

    window.setTimeout(() => setStep((value) => value + 1), 220);
  }

  function goBack() {
    if (step > 0) setStep((value) => value - 1);
  }

  return (
    <div className="mx-auto grid w-full max-w-6xl gap-8 px-5 pb-20 pt-8 sm:px-8 lg:grid-cols-[0.78fr_1.22fr] lg:gap-14 lg:pt-14">
      <aside className="lg:sticky lg:top-28 lg:self-start">
        <p className="text-[0.62rem] font-semibold uppercase tracking-[0.26em] text-clay">
          The Scent Finder
        </p>
        <h1 className="mt-3 max-w-md font-display text-5xl font-semibold leading-[0.92] tracking-[-0.01em] sm:text-6xl">
          Tell us how you live.
          <span className="block text-ink/40">We&apos;ll pick the three.</span>
        </h1>
        <p className="mt-5 max-w-sm text-sm leading-7 text-ink/55">
          Five quick questions about weather, occasion, and the kind of notes
          you reach for. No accounts, no perfume jargon.
        </p>

        <div className="mt-8 max-w-sm">
          <div className="flex items-center justify-between text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-ink/40">
            <span>
              Step {step + 1} of {quizQuestions.length}
            </span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-ink/10">
            <div
              className="h-full rounded-full bg-clay transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="mt-8 hidden items-center gap-3 text-xs text-ink/40 lg:flex">
          <span className="grid size-9 place-items-center rounded-full border border-ink/10">
            ◎
          </span>
          <span className="max-w-[13rem] leading-5">
            Takes about 60 seconds. You can go back and change any answer.
          </span>
        </div>

        {step > 0 ? (
          <button
            type="button"
            onClick={goBack}
            className="mt-8 inline-flex items-center gap-2 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-ink/45 transition-colors hover:text-ink"
          >
            <span aria-hidden="true">←</span> Previous question
          </button>
        ) : null}
      </aside>

      <section
        className="relative overflow-hidden rounded-[1.75rem] border border-ink/10 bg-parchment/80 p-5 shadow-[0_30px_80px_-50px_rgba(33,27,22,0.5)] sm:p-8 lg:p-10"
        aria-live="polite"
      >
        {thinking ? (
          <div className="flex min-h-[30rem] flex-col items-center justify-center text-center">
            <div className="thinking-notes" aria-hidden="true">
              <span>✦</span>
              <span>◌</span>
              <span>✧</span>
            </div>
            <p className="mt-8 text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-clay">
              Building your box
            </p>
            <h2 className="mt-3 font-display text-4xl font-semibold leading-[0.95]">
              Reading your answers…
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-6 text-ink/50">
              Matching weather, occasion, and note preferences against the
              catalog. Trying not to give you three versions of the same scent.
            </p>
          </div>
        ) : (
          <div key={question.key} className="quiz-enter">
            <div className="flex items-center justify-between gap-4">
              <p className="text-[0.6rem] font-semibold uppercase tracking-[0.22em] text-ink/40">
                {question.eyebrow}
              </p>
              <span className="rounded-full border border-ink/10 bg-cream/60 px-3 py-1 text-[0.58rem] font-semibold uppercase tracking-[0.14em] text-ink/45">
                Scent Finder
              </span>
            </div>
            <h2 className="mt-5 max-w-xl font-display text-4xl font-semibold leading-[0.95] sm:text-5xl">
              {question.question}
            </h2>
            <p className="mt-3 text-sm leading-6 text-ink/50">
              {question.helper}
            </p>

            <div
              className={cn(
                "mt-7 grid gap-2.5",
                question.options.length === 5 ? "sm:grid-cols-2" : "sm:grid-cols-3",
              )}
            >
              {question.options.map((option) => {
                const active = currentValue === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => choose(option)}
                    className={cn(
                      "group flex min-h-[8.5rem] flex-col items-start rounded-2xl border p-4 text-left transition-all duration-200",
                      active
                        ? "border-clay bg-clay/8 shadow-[0_0_0_1px_rgba(181,93,61,0.25)]"
                        : "border-ink/10 bg-white/30 hover:-translate-y-0.5 hover:border-ink/25 hover:bg-white/55",
                    )}
                    aria-pressed={active}
                  >
                    <span
                      className={cn(
                        "grid size-8 place-items-center rounded-full border text-sm transition-colors",
                        active
                          ? "border-clay/30 bg-clay text-parchment"
                          : "border-ink/10 bg-parchment/60 text-ink/50 group-hover:text-clay",
                      )}
                      aria-hidden="true"
                    >
                      {option.glyph}
                    </span>
                    <span className="mt-3 text-sm font-semibold leading-5">
                      {option.label}
                    </span>
                    <span className="mt-1 text-xs leading-5 text-ink/45">
                      {option.description}
                    </span>
                  </button>
                );
              })}
            </div>

            <p className="mt-6 text-[0.62rem] uppercase tracking-[0.15em] text-ink/30">
              Choose one to continue
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
