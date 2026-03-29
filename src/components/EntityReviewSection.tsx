"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import type { PublicReviewItem, ReviewBundle } from "@/lib/types";

function StarsRow({
  value,
  interactive,
  onPick,
  size = "md",
}: {
  value: number;
  interactive?: boolean;
  onPick?: (n: number) => void;
  size?: "sm" | "md";
}) {
  const cls =
    size === "sm" ? "text-base leading-none" : "text-xl leading-none sm:text-2xl";
  return (
    <span
      className={`inline-flex gap-0.5 text-amber-500 dark:text-amber-400 ${cls}`}
      role={interactive ? "radiogroup" : undefined}
      aria-label={interactive ? "Choose 1 to 5 stars" : `${value} out of 5`}
    >
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          disabled={!interactive}
          onClick={() => onPick?.(n)}
          className={
            interactive
              ? "rounded p-0.5 transition hover:scale-110 focus:outline-none focus:ring-2 focus:ring-ring disabled:opacity-100"
              : undefined
          }
          aria-pressed={interactive ? value === n : undefined}
          aria-label={`${n} star${n > 1 ? "s" : ""}`}
        >
          {n <= value ? "★" : "☆"}
        </button>
      ))}
    </span>
  );
}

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

type Kind = "party" | "member";

export function EntityReviewSection({
  kind,
  slug,
  entityLabel,
  initial,
}: {
  kind: Kind;
  slug: string;
  entityLabel: string;
  initial: ReviewBundle | null;
}) {
  const router = useRouter();
  const summary = initial?.summary ?? { average: null, count: 0 };
  const [reviews, setReviews] = useState<PublicReviewItem[]>(
    initial?.reviews ?? []
  );

  useEffect(() => {
    setReviews(initial?.reviews ?? []);
  }, [initial]);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [nickname, setNickname] = useState("");
  const [agree, setAgree] = useState(false);
  const [sending, setSending] = useState(false);
  const [msg, setMsg] = useState<{ type: "ok" | "err"; text: string } | null>(
    null
  );

  const postPath =
    kind === "party"
      ? `/api/parties/${encodeURIComponent(slug)}/reviews`
      : `/api/members/${encodeURIComponent(slug)}/reviews`;

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setMsg(null);
    if (rating < 1 || rating > 5) {
      setMsg({ type: "err", text: "Pick a star rating (1–5)." });
      return;
    }
    if (!agree) {
      setMsg({
        type: "err",
        text: "Confirm you’re sharing a good-faith view, not impersonation or spam.",
      });
      return;
    }
    setSending(true);
    const base = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";
    try {
      const res = await fetch(`${base}${postPath}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          rating,
          comment: comment.trim(),
          nickname: nickname.trim() || undefined,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setMsg({
          type: "err",
          text:
            typeof data.error === "string"
              ? data.error
              : "Could not post. Comment needs at least 15 characters.",
        });
        return;
      }
      setComment("");
      setNickname("");
      setRating(0);
      setAgree(false);
      setMsg({
        type: "ok",
        text: "Posted. Refreshing totals…",
      });
      router.refresh();
    } catch {
      setMsg({ type: "err", text: "Network error. Is the API running?" });
    } finally {
      setSending(false);
    }
  }

  return (
    <section
      className="mt-14 scroll-mt-24 rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-8"
      id={kind === "party" ? "party-reviews" : "member-reviews"}
    >
      <p className="text-xs font-semibold uppercase tracking-widest text-accent">
        Community ratings
      </p>
      <h2 className="font-display mt-2 text-2xl font-bold text-foreground">
        Rate &amp; comment on {entityLabel}
      </h2>
      <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
        Personal opinions only—no impersonation. These scores are{" "}
        <strong className="text-foreground">not scientific polls</strong>; they’re
        a temperature check others can disagree with. Moderation may apply later.
      </p>

      <div className="mt-6 flex flex-wrap items-center gap-4 rounded-2xl border border-border bg-muted/40 px-4 py-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Average (community)
          </p>
          <div className="mt-1 flex items-center gap-3">
            <span className="font-display text-3xl font-bold text-foreground">
              {summary.count === 0
                ? "—"
                : summary.average != null
                  ? summary.average.toFixed(1)
                  : "—"}
            </span>
            {summary.count > 0 && summary.average != null ? (
              <StarsRow value={Math.round(summary.average)} />
            ) : null}
          </div>
        </div>
        <p className="text-sm text-muted-foreground">
          {summary.count === 0
            ? "No ratings yet."
            : `${summary.count} rating${summary.count === 1 ? "" : "s"}`}
        </p>
      </div>

      <form
        onSubmit={onSubmit}
        className="mt-8 space-y-4 border-t border-border pt-8"
      >
        <div>
          <p className="text-sm font-medium text-foreground">Your rating</p>
          <div className="mt-2">
            <StarsRow
              value={rating || 0}
              interactive
              onPick={setRating}
            />
            <span className="ml-3 text-xs text-muted-foreground">
              {rating ? `${rating} / 5` : "Tap stars"}
            </span>
          </div>
        </div>
        <div>
          <label htmlFor={`rev-c-${slug}`} className="sr-only">
            Your comment
          </label>
          <textarea
            id={`rev-c-${slug}`}
            required
            minLength={15}
            maxLength={2000}
            rows={4}
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="What do you think about their work or record? Be specific (15+ characters)."
            className="w-full resize-y rounded-2xl border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground outline-none ring-ring/30 focus:ring-2"
          />
        </div>
        <div>
          <label
            htmlFor={`rev-n-${slug}`}
            className="mb-1 block text-xs font-medium uppercase tracking-wider text-muted-foreground"
          >
            Display name (optional)
          </label>
          <input
            id={`rev-n-${slug}`}
            type="text"
            maxLength={64}
            value={nickname}
            onChange={(e) => setNickname(e.target.value)}
            placeholder="Nickname"
            className="w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground outline-none ring-ring/30 focus:ring-2"
          />
        </div>
        <label className="flex cursor-pointer gap-3 rounded-xl border border-border bg-muted/30 p-3 text-xs leading-relaxed text-muted-foreground">
          <input
            type="checkbox"
            checked={agree}
            onChange={(e) => setAgree(e.target.checked)}
            className="mt-0.5 h-4 w-4 shrink-0 rounded border-input text-accent"
          />
          <span>
            This is my honest view. I’m not pretending to be this{" "}
            {kind === "party" ? "party" : "person"} or an official outlet.
          </span>
        </label>
        <button
          type="submit"
          disabled={sending}
          className="rounded-2xl bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground transition hover:opacity-90 disabled:opacity-60"
        >
          {sending ? "Posting…" : "Post rating & comment"}
        </button>
        {msg ? (
          <p
            className={`text-sm ${
              msg.type === "ok"
                ? "text-emerald-600 dark:text-emerald-400"
                : "text-red-600 dark:text-red-400"
            }`}
          >
            {msg.text}
          </p>
        ) : null}
      </form>

      <div className="mt-10 border-t border-border pt-8">
        <h3 className="font-display text-lg font-semibold text-foreground">
          What people said
        </h3>
        {reviews.length === 0 ? (
          <p className="mt-3 text-sm text-muted-foreground">
            No comments yet—start the thread.
          </p>
        ) : (
          <ul className="mt-4 space-y-4">
            {reviews.map((r) => (
              <li
                key={r.id}
                className="rounded-2xl border border-border bg-muted/30 px-4 py-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <StarsRow value={r.rating} size="sm" />
                  <time
                    className="text-xs text-muted-foreground"
                    dateTime={r.createdAt}
                  >
                    {formatDate(r.createdAt)}
                  </time>
                </div>
                <p className="mt-2 whitespace-pre-wrap text-sm text-foreground">
                  {r.comment}
                </p>
                <p className="mt-2 text-xs text-muted-foreground">
                  {r.nickname ? `— ${r.nickname}` : "— Anonymous"}
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
