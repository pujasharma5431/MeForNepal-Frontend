"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import type { GlossaryTerm } from "@/lib/types";

type ExplainMode = "logical" | "funny" | "brief";

function renderBlocks(
  t: GlossaryTerm,
  mode: ExplainMode
): { key: string; node: ReactNode }[] {
  const logical = t.laymanSummary ? (
    <p className="rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2.5 text-sm leading-relaxed text-emerald-950 dark:border-emerald-800/60 dark:bg-emerald-950/35 dark:text-emerald-100">
      <span className="font-semibold text-emerald-800 dark:text-emerald-200">
        Logic lane:{" "}
      </span>
      {t.laymanSummary}
    </p>
  ) : null;

  const funny = t.funnyExample ? (
    <p className="rounded-xl border border-violet-200 bg-violet-50 px-3 py-2.5 text-sm leading-relaxed text-violet-950 dark:border-violet-800/50 dark:bg-violet-950/35 dark:text-violet-100">
      <span className="font-semibold text-violet-800 dark:text-violet-200">
        Memory hook:{" "}
      </span>
      {t.funnyExample}
    </p>
  ) : null;

  const core = (
    <div className="space-y-2 text-sm leading-relaxed text-muted-foreground">
      <p className="text-foreground/90">{t.summary}</p>
    </div>
  );

  const seriousEx = t.example ? (
    <p className="rounded-xl border border-dashed border-amber-300 bg-amber-50 px-3 py-2.5 text-sm text-amber-950 dark:border-amber-700/50 dark:bg-amber-950/30 dark:text-amber-100">
      <span className="font-medium text-amber-800 dark:text-amber-200">
        Worked example:{" "}
      </span>
      {t.example}
    </p>
  ) : null;

  if (mode === "brief") {
    const blocks: { key: string; node: ReactNode }[] = [
      { key: "core", node: core },
    ];
    if (seriousEx) blocks.push({ key: "ex", node: seriousEx });
    return blocks;
  }

  if (mode === "funny") {
    const blocks: { key: string; node: ReactNode }[] = [];
    if (funny) blocks.push({ key: "funny", node: funny });
    if (logical) blocks.push({ key: "logical", node: logical });
    blocks.push({ key: "core", node: core });
    if (seriousEx) blocks.push({ key: "ex", node: seriousEx });
    return blocks;
  }

  const blocks: { key: string; node: ReactNode }[] = [];
  if (logical) blocks.push({ key: "logical", node: logical });
  blocks.push({ key: "core", node: core });
  if (funny) blocks.push({ key: "funny", node: funny });
  if (seriousEx) blocks.push({ key: "ex", node: seriousEx });
  return blocks;
}

function previewLine(t: GlossaryTerm, mode: ExplainMode): string {
  if (mode === "funny" && t.funnyExample) return t.funnyExample;
  if (mode === "logical" && t.laymanSummary) return t.laymanSummary;
  if (t.laymanSummary) return t.laymanSummary;
  if (t.funnyExample) return t.funnyExample;
  return t.summary.length > 140 ? `${t.summary.slice(0, 137)}…` : t.summary;
}

const quickPicks = [
  { label: "Two-thirds majority", q: "two-thirds" },
  { label: "Ordinance", q: "ordinance" },
  { label: "Parliament", q: "parliament" },
];

export function GlossaryExplorer({ terms }: { terms: GlossaryTerm[] }) {
  const searchParams = useSearchParams();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState<string | null>(null);
  const [mode, setMode] = useState<ExplainMode>("logical");

  useEffect(() => {
    const initial = searchParams.get("q");
    if (initial) setQ(initial);
  }, [searchParams]);

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return terms;
    return terms.filter(
      (t) =>
        t.titleEn.toLowerCase().includes(s) ||
        (t.titleNe && t.titleNe.includes(q.trim())) ||
        t.summary.toLowerCase().includes(s) ||
        (t.laymanSummary && t.laymanSummary.toLowerCase().includes(s)) ||
        (t.funnyExample && t.funnyExample.toLowerCase().includes(s)) ||
        (t.focusArea?.labelEn &&
          t.focusArea.labelEn.toLowerCase().includes(s))
    );
  }, [terms, q]);

  return (
    <div className="space-y-10">
      <div className="relative overflow-hidden rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-10">
        <div
          className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full blur-3xl"
          style={{ background: "var(--hero-glow-a)" }}
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -bottom-16 -left-16 h-48 w-48 rounded-full blur-3xl"
          style={{ background: "var(--hero-glow-b)" }}
          aria-hidden
        />

        <div className="relative">
          <p className="text-xs font-semibold uppercase tracking-widest text-accent">
            Political vocabulary
          </p>
          <h2 className="font-display mt-2 max-w-3xl text-2xl font-bold leading-tight tracking-tight text-foreground sm:text-3xl lg:text-4xl">
            What is{" "}
            <span className="text-accent">Me for Nepal</span> for you?
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
            Type what confuses you—two-thirds majority, ordinance, federal
            parliament. We unpack it{" "}
            <strong className="font-medium text-foreground">logically</strong>,
            then with a{" "}
            <strong className="font-medium text-foreground">
              memorable metaphor
            </strong>
            , then the textbook version.
          </p>

          <label htmlFor="glossary-search" className="sr-only">
            Search political terms
          </label>
          <div className="mt-8">
            <input
              id="glossary-search"
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="e.g. two-thirds majority, ordinance, Speaker…"
              className="w-full rounded-2xl border-2 border-input bg-background px-5 py-4 text-base text-foreground shadow-inner placeholder:text-muted-foreground outline-none transition focus:border-accent focus:ring-2 focus:ring-ring/30"
            />
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span className="text-xs font-medium text-muted-foreground">
                Try:
              </span>
              {quickPicks.map((p) => (
                <button
                  key={p.q}
                  type="button"
                  onClick={() => {
                    setQ(p.q);
                    setOpen(null);
                  }}
                  className="rounded-full border border-border bg-muted/80 px-3 py-1 text-xs font-medium text-foreground transition hover:border-accent/40 hover:bg-muted"
                >
                  {p.label}
                </button>
              ))}
              <Link
                href="/?q=two-thirds#learn"
                className="ml-auto text-xs font-medium text-accent underline-offset-2 hover:underline"
              >
                Share this search
              </Link>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-2 border-t border-border pt-6">
            <span className="w-full text-xs font-semibold uppercase tracking-wider text-muted-foreground sm:w-auto sm:py-1.5">
              Explain style
            </span>
            {(
              [
                ["logical", "Logic first"],
                ["funny", "Metaphor first"],
                ["brief", "Just the facts"],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setMode(id)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  mode === id
                    ? "bg-accent text-accent-foreground shadow-sm"
                    : "border border-border bg-muted/50 text-muted-foreground hover:border-accent/30 hover:text-foreground"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <p className="text-center text-sm text-muted-foreground">
        {filtered.length} term{filtered.length === 1 ? "" : "s"}{" "}
        {q.trim() ? "match your search" : "in the deck"}
      </p>

      <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {filtered.map((t) => {
          const isOpen = open === t.id;
          const preview = previewLine(t, mode);
          return (
            <li key={t.id}>
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : t.id)}
                className={`group flex h-full w-full flex-col rounded-2xl border text-left shadow-sm transition ${
                  isOpen
                    ? "border-accent/50 bg-card ring-2 ring-ring/25"
                    : "border-border bg-card hover:border-accent/25"
                }`}
              >
                <span className="flex items-start justify-between gap-3 p-5 pb-3">
                  <span className="min-w-0">
                    <span className="block font-display text-lg font-semibold tracking-tight text-foreground">
                      {t.titleEn}
                    </span>
                    {t.titleNe ? (
                      <span className="mt-0.5 block text-sm text-muted-foreground">
                        {t.titleNe}
                      </span>
                    ) : null}
                    {t.focusArea ? (
                      <span className="mt-2 inline-block rounded-md border border-border bg-muted px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
                        {t.focusArea.labelEn}
                      </span>
                    ) : null}
                  </span>
                  <span
                    className={`mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border text-lg transition ${
                      isOpen
                        ? "rotate-45 border-accent/40 bg-accent/15 text-accent"
                        : "border-border bg-muted text-muted-foreground group-hover:border-accent/30"
                    }`}
                    aria-hidden
                  >
                    +
                  </span>
                </span>
                <p className="line-clamp-3 px-5 pb-5 text-sm leading-relaxed text-muted-foreground">
                  {preview}
                </p>
                <div
                  className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="space-y-3 border-t border-border px-5 pb-5 pt-4">
                      {renderBlocks(t, mode).map((b) => (
                        <div key={b.key}>{b.node}</div>
                      ))}
                    </div>
                  </div>
                </div>
              </button>
            </li>
          );
        })}
      </ul>

      {filtered.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-border bg-muted/40 py-10 text-center text-sm text-muted-foreground">
          No matches—try another spelling or browse the quick picks above.
        </p>
      ) : null}
    </div>
  );
}
