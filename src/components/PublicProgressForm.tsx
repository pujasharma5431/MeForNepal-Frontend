"use client";

import { useState, type FormEvent } from "react";
import {
  PROGRESS_STATUS_ORDER,
  progressStatusLabel,
  type ProgressStatus,
} from "@/lib/statusLabels";

type Target = { kind: "party-pledge" | "member-commitment"; id: string };

export function PublicProgressForm({ target }: { target: Target }) {
  const [status, setStatus] = useState<ProgressStatus>("IN_PROGRESS");
  const [note, setNote] = useState("");
  const [evidenceRaw, setEvidenceRaw] = useState("");
  const [nickname, setNickname] = useState("");
  const [agree, setAgree] = useState(false);
  const [sending, setSending] = useState(false);
  const [msg, setMsg] = useState<{
    type: "ok" | "err";
    text: string;
  } | null>(null);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!agree) {
      setMsg({
        type: "err",
        text: "Please confirm you’re logging evidence-based observations, not rumors.",
      });
      return;
    }
    setSending(true);
    setMsg(null);
    const base = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";
    const path =
      target.kind === "party-pledge"
        ? `/api/progress/party-pledge/${target.id}`
        : `/api/progress/member-commitment/${target.id}`;
    const evidenceUrls = evidenceRaw
      .split(/[\n,]+/)
      .map((s) => s.trim())
      .filter(Boolean);
    try {
      const res = await fetch(`${base}${path}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          status,
          note: note.trim(),
          evidenceUrls: evidenceUrls.length ? evidenceUrls : undefined,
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
              : "Could not save. Check note length (15+ chars) and try again.",
        });
        return;
      }
      setMsg({
        type: "ok",
        text: "Logged. Refresh to see it in the timeline. Dubious entries should be flagged for moderators.",
      });
      setNote("");
      setEvidenceRaw("");
      setAgree(false);
    } catch {
      setMsg({ type: "err", text: "Network error. Is the API running?" });
    } finally {
      setSending(false);
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      className="mt-4 space-y-3 rounded-2xl border border-border bg-muted/40 p-4"
    >
      <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        Public log — not from the party or MP
      </p>
      <p className="text-xs leading-relaxed text-muted-foreground">
        This timeline is <strong className="text-foreground">crowd-maintained</strong>
        . It is a signal for follow-up, not automatic truth. Add links so others
        can verify.
      </p>
      <div>
        <label htmlFor={`st-${target.id}`} className="sr-only">
          Status
        </label>
        <select
          id={`st-${target.id}`}
          value={status}
          onChange={(e) => setStatus(e.target.value as ProgressStatus)}
          className="w-full rounded-xl border border-input bg-background px-3 py-2 text-sm text-foreground outline-none ring-ring/30 focus:ring-2"
        >
          {PROGRESS_STATUS_ORDER.map((s) => (
            <option key={s} value={s}>
              {progressStatusLabel[s]}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor={`note-${target.id}`} className="sr-only">
          What you observed
        </label>
        <textarea
          id={`note-${target.id}`}
          required
          minLength={15}
          maxLength={4000}
          rows={4}
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="What did you observe? Name dates, places, or documents when you can (15+ characters)."
          className="w-full resize-y rounded-xl border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground outline-none ring-ring/30 focus:ring-2"
        />
      </div>
      <div>
        <label
          htmlFor={`ev-${target.id}`}
          className="mb-1 block text-xs text-muted-foreground"
        >
          Evidence links (strongly encouraged — one per line)
        </label>
        <textarea
          id={`ev-${target.id}`}
          rows={2}
          value={evidenceRaw}
          onChange={(e) => setEvidenceRaw(e.target.value)}
          placeholder="https://…"
          className="w-full resize-y rounded-xl border border-input bg-background px-3 py-2 text-xs text-foreground placeholder:text-muted-foreground outline-none ring-ring/30 focus:ring-2"
        />
      </div>
      <div>
        <label htmlFor={`nn-${target.id}`} className="sr-only">
          Nickname
        </label>
        <input
          id={`nn-${target.id}`}
          type="text"
          maxLength={64}
          value={nickname}
          onChange={(e) => setNickname(e.target.value)}
          placeholder="Nickname (optional)"
          className="w-full rounded-xl border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground outline-none ring-ring/30 focus:ring-2"
        />
      </div>

      <label className="flex cursor-pointer gap-3 rounded-xl border border-border bg-card p-3 text-xs leading-relaxed text-muted-foreground">
        <input
          type="checkbox"
          checked={agree}
          onChange={(e) => setAgree(e.target.checked)}
          className="mt-0.5 h-4 w-4 shrink-0 rounded border-input text-accent"
        />
        <span>
          I’m not inventing outcomes. If I don’t have proof yet, I’ll say what’s
          uncertain—and I’ll add links when I find them.
        </span>
      </label>

      <button
        type="submit"
        disabled={sending}
        className="w-full rounded-xl border border-border bg-card py-2.5 text-sm font-medium text-foreground shadow-sm transition hover:border-accent/35 hover:bg-muted disabled:opacity-50"
      >
        {sending ? "Saving…" : "Submit public update"}
      </button>
      {msg ? (
        <p
          className={`text-center text-xs ${
            msg.type === "ok"
              ? "text-emerald-600 dark:text-emerald-400"
              : "text-red-600 dark:text-red-400"
          }`}
        >
          {msg.text}
        </p>
      ) : null}
    </form>
  );
}
