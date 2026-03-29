"use client";

import { useState } from "react";
import type { ManifestoPledgeDetail } from "@/lib/types";
import { itemProgressPercent } from "@/lib/manifestoProgress";
import { MiniProgressBar } from "@/components/MiniProgressBar";
import { PublicProgressForm } from "@/components/PublicProgressForm";
import { StatusBadge } from "@/components/StatusBadge";

function formatDate(iso: string) {
  try {
    return new Date(iso).toLocaleDateString(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  } catch {
    return iso;
  }
}

function evidenceList(raw: unknown): string[] {
  if (Array.isArray(raw)) {
    return raw.filter((x): x is string => typeof x === "string");
  }
  return [];
}

export function PledgeFoldCard({
  pledge,
  hideFocusBadge = false,
}: {
  pledge: ManifestoPledgeDetail;
  hideFocusBadge?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const latest = pledge.publicUpdates[0];
  const pct = itemProgressPercent(pledge.publicUpdates);

  return (
    <article className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex w-full flex-col gap-3 p-4 text-left transition hover:bg-muted/40 sm:flex-row sm:items-center sm:gap-4 sm:p-5"
        aria-expanded={open}
      >
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            {!hideFocusBadge ? (
              <span className="rounded-md bg-muted px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-muted-foreground">
                {pledge.focusArea.labelEn}
              </span>
            ) : null}
            {latest ? <StatusBadge status={latest.status} /> : null}
          </div>
          <h3 className="font-display mt-2 text-base font-semibold leading-snug text-foreground sm:text-lg">
            {pledge.title}
          </h3>
          <MiniProgressBar
            percent={pct}
            label="Crowd-tracked manifesto pulse"
          />
        </div>
        <div className="flex shrink-0 items-center gap-3 self-end sm:self-center">
          <span className="font-display text-2xl font-bold tabular-nums text-accent sm:text-3xl">
            {pct}%
          </span>
          <span
            className={`flex h-9 w-9 items-center justify-center rounded-full border text-lg transition ${
              open
                ? "rotate-180 border-accent/40 bg-accent/10"
                : "border-border bg-muted/50"
            }`}
            aria-hidden
          >
            ▼
          </span>
        </div>
      </button>

      {open ? (
        <div className="border-t border-border bg-muted/20 px-4 pb-5 pt-4 sm:px-5">
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-border bg-card p-4 shadow-sm">
              <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Manifesto said
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-foreground">
                {pledge.summary}
              </p>
              {pledge.manifestoQuote ? (
                <blockquote className="mt-3 border-l-2 border-accent/50 pl-3 text-sm italic text-muted-foreground">
                  “{pledge.manifestoQuote}”
                </blockquote>
              ) : null}
              <p className="mt-3 text-xs text-muted-foreground">
                Election ref: {pledge.electionYear}
                {pledge.sourceUrl ? (
                  <>
                    {" · "}
                    <a
                      href={pledge.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-accent underline-offset-2 hover:underline"
                    >
                      Primary source
                    </a>
                  </>
                ) : null}
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-card p-4 shadow-sm">
              <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                What people see on the ground
              </h4>
              <p className="mt-2 text-xs text-muted-foreground">
                Latest crowd status:{" "}
                {latest ? (
                  <StatusBadge status={latest.status} />
                ) : (
                  <span className="font-medium text-foreground">No logs yet</span>
                )}
              </p>
              {pledge.publicUpdates.length === 0 ? (
                <p className="mt-3 text-sm text-muted-foreground">
                  Add dated notes + links to reporting you trust.
                </p>
              ) : (
                <ul className="mt-3 max-h-56 space-y-2 overflow-y-auto text-sm">
                  {pledge.publicUpdates.map((u) => (
                    <li
                      key={u.id}
                      className="rounded-xl border border-border bg-background/80 px-3 py-2"
                    >
                      <div className="flex flex-wrap items-center gap-2">
                        <StatusBadge status={u.status} />
                        <span className="text-[10px] text-muted-foreground">
                          {formatDate(u.createdAt)}
                          {u.nickname ? ` · ${u.nickname}` : ""}
                        </span>
                      </div>
                      <p className="mt-1 text-foreground/90">{u.note}</p>
                      {evidenceList(u.evidenceUrls).length ? (
                        <ul className="mt-1 space-y-0.5 text-[11px]">
                          {evidenceList(u.evidenceUrls).map((href) => (
                            <li key={href}>
                              <a
                                href={href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="break-all text-accent underline-offset-2 hover:underline"
                              >
                                {href}
                              </a>
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
          <div className="mt-5">
            <PublicProgressForm
              target={{ kind: "party-pledge", id: pledge.id }}
            />
          </div>
        </div>
      ) : null}
    </article>
  );
}
