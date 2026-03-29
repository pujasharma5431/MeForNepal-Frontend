"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { Contribution, ContributionKind } from "@/lib/types";

const filters: { id: "all" | ContributionKind; label: string }[] = [
  { id: "all", label: "Everyone" },
  { id: "hope", label: "Hopes" },
  { id: "idea", label: "Ideas" },
  { id: "question", label: "Questions" },
];

const kindVisual: Record<
  ContributionKind,
  { label: string; chip: string; frame: string; tape: string }
> = {
  hope: {
    label: "Hope",
    chip:
      "bg-rose-500 text-white dark:bg-rose-400 dark:text-rose-950 shadow-sm",
    frame:
      "border-rose-200/90 bg-gradient-to-br from-rose-50 to-amber-50 dark:border-rose-900/50 dark:from-rose-950/40 dark:to-amber-950/20",
    tape: "bg-rose-300/80 dark:bg-rose-600/50",
  },
  idea: {
    label: "Idea",
    chip:
      "bg-teal-600 text-white dark:bg-teal-400 dark:text-teal-950 shadow-sm",
    frame:
      "border-teal-200/90 bg-gradient-to-br from-teal-50 to-cyan-50 dark:border-teal-900/50 dark:from-teal-950/35 dark:to-cyan-950/20",
    tape: "bg-teal-300/80 dark:bg-teal-600/50",
  },
  question: {
    label: "Question",
    chip:
      "bg-violet-600 text-white dark:bg-violet-400 dark:text-violet-950 shadow-sm",
    frame:
      "border-violet-200/90 bg-gradient-to-br from-violet-50 to-fuchsia-50 dark:border-violet-900/50 dark:from-violet-950/35 dark:to-fuchsia-950/20",
    tape: "bg-violet-300/80 dark:bg-violet-600/50",
  },
};

function formatWhen(iso: string) {
  try {
    return new Date(iso).toLocaleDateString(undefined, {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  } catch {
    return "";
  }
}

export function NepalWeWantWall({ items }: { items: Contribution[] }) {
  const [filter, setFilter] = useState<"all" | ContributionKind>("all");

  const list = useMemo(() => {
    if (filter === "all") return items;
    return items.filter((c) => c.kind === filter);
  }, [items, filter]);

  return (
    <div className="relative min-h-[60vh] overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0 opacity-40 dark:opacity-25"
        style={{
          backgroundImage: `radial-gradient(circle at 20% 20%, rgba(225,29,72,0.15), transparent 45%),
            radial-gradient(circle at 80% 10%, rgba(45,212,191,0.12), transparent 40%),
            radial-gradient(circle at 50% 90%, rgba(139,92,246,0.12), transparent 45%)`,
        }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07] dark:opacity-[0.12]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
        }}
        aria-hidden
      />

      <div className="relative mx-auto max-w-6xl px-4 pb-20 pt-12 sm:px-6 sm:pt-16">
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.25em] text-muted-foreground">
            Wall · community ink
          </p>
          <h1 className="font-display mt-3 text-4xl font-extrabold leading-[1.05] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            The Nepal
            <br />
            <span className="bg-gradient-to-r from-accent via-teal-500 to-violet-500 bg-clip-text text-transparent">
              we’re sketching
            </span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Not a poll. Not a party line. Just lines people left behind—hopes,
            tweaks, and honest “I don’t get its”—so the next visitor sees they’re
            not alone in caring.
          </p>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-2">
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                filter === f.id
                  ? "bg-foreground text-background shadow-md"
                  : "border border-border bg-card/80 text-muted-foreground hover:border-accent/40 hover:text-foreground"
              }`}
            >
              {f.label}
            </button>
          ))}
          <Link
            href="/contribute"
            className="ml-auto inline-flex items-center rounded-full border border-dashed border-accent/50 px-4 py-2 text-sm font-medium text-accent transition hover:bg-accent/10"
          >
            + Leave a mark
          </Link>
        </div>

        {list.length === 0 ? (
          <div className="mt-16 rounded-3xl border-2 border-dashed border-border bg-card/50 px-8 py-16 text-center">
            <p className="font-display text-xl font-semibold text-foreground">
              The wall is quiet—for now.
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              Be the first to add a hope, idea, or question on the contribute
              page.
            </p>
            <Link
              href="/contribute"
              className="mt-6 inline-flex rounded-2xl bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground"
            >
              Open the notebook
            </Link>
          </div>
        ) : (
          <ul className="mt-12 columns-1 gap-5 sm:columns-2 lg:columns-3">
            {list.map((c, i) => {
              const v = kindVisual[c.kind];
              const tilt = i % 3 === 0 ? "-rotate-1" : i % 3 === 1 ? "rotate-1" : "rotate-0";
              return (
                <li
                  key={c.id}
                  className={`mb-5 break-inside-avoid ${tilt} transition duration-300 hover:z-10 hover:rotate-0 hover:scale-[1.02]`}
                >
                  <article
                    className={`relative rounded-2xl border-2 p-5 shadow-md ${v.frame}`}
                  >
                    <span
                      className={`absolute -top-2 left-1/2 h-3 w-16 -translate-x-1/2 rounded-sm ${v.tape} opacity-90 shadow-sm`}
                      aria-hidden
                    />
                    <div className="flex items-start justify-between gap-2">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${v.chip}`}
                      >
                        {v.label}
                      </span>
                      <time
                        className="shrink-0 text-[10px] font-medium text-muted-foreground"
                        dateTime={c.createdAt}
                      >
                        {formatWhen(c.createdAt)}
                      </time>
                    </div>
                    <p className="mt-4 whitespace-pre-wrap font-display text-lg font-medium leading-snug text-foreground">
                      “{c.body}”
                    </p>
                    <p className="mt-4 text-xs text-muted-foreground">
                      {c.nickname ? (
                        <>— {c.nickname}</>
                      ) : (
                        <span className="italic">Anonymous passerby</span>
                      )}
                    </p>
                  </article>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
