"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { cn } from "@/lib/utils";

type EmailCaptureProps = {
  className?: string;
  tone?: "light" | "dark";
};

export function EmailCapture({
  className,
  tone = "light",
}: EmailCaptureProps) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "done" | "error">("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email) return;

    const endpoint = process.env.NEXT_PUBLIC_PREORDER_ENDPOINT;

    if (endpoint) {
      try {
        const response = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, source: "scent-scout" }),
        });
        if (!response.ok) throw new Error("Signup failed");
        setStatus("done");
      } catch {
        setStatus("error");
      }
      return;
    }

    const subject = encodeURIComponent("Add me to the Scent Scout first drop");
    const body = encodeURIComponent(`Please add ${email} to the list.`);
    window.location.href = `mailto:hello@scentscout.example?subject=${subject}&body=${body}`;
    setStatus("done");
  }

  const dark = tone === "dark";

  return (
    <div className={cn("w-full", className)}>
      {status === "done" ? (
        <div
          className={cn(
            "rounded-2xl border px-5 py-4 text-sm leading-6",
            dark
              ? "border-parchment/20 bg-parchment/10 text-parchment/80"
              : "border-sage/25 bg-sage/10 text-ink/70",
          )}
        >
          You&apos;re on the list. We&apos;ll write when the next box is ready.
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-2.5 sm:flex-row">
          <label className="sr-only" htmlFor={`email-${tone}`}>
            Email address
          </label>
          <input
            id={`email-${tone}`}
            type="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@example.com"
            className={cn(
              "min-w-0 flex-1 rounded-full border px-5 py-3.5 text-sm outline-none transition-colors placeholder:text-ink/35 focus:border-clay",
              dark
                ? "border-parchment/20 bg-parchment/10 text-parchment placeholder:text-parchment/40 focus:border-clay"
                : "border-ink/15 bg-parchment/70 text-ink focus:bg-ink/5",
            )}
          />
          <button
            type="submit"
            className={cn(
              "shrink-0 rounded-full px-5 py-3.5 text-[0.7rem] font-semibold uppercase tracking-[0.16em] transition-colors",
              dark
                ? "bg-parchment text-ink hover:bg-clay"
                : "bg-clay text-parchment hover:bg-clay-dark",
            )}
          >
            Join the list
          </button>
        </form>
      )}
      {status === "error" ? (
        <p className="mt-2 text-xs text-clay">
          That didn&apos;t work. Try again in a moment.
        </p>
      ) : null}
    </div>
  );
}
