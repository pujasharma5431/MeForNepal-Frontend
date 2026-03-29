"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import type { ContributionKind } from "@/lib/types";

const kinds: { id: ContributionKind; label: string; hint: string }[] = [
  { id: "hope", label: "Hope", hint: "What you wish for Nepal’s politics" },
  { id: "idea", label: "Idea", hint: "A small change that could help" },
  { id: "question", label: "Question", hint: "Something you still don’t get" },
];

export function ContributionForm() {
  const [kind, setKind] = useState<ContributionKind>("hope");
  const [body, setBody] = useState("");
  const [nickname, setNickname] = useState("");
  const [agree, setAgree] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "err">(
    "idle"
  );
  const [msg, setMsg] = useState("");

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!agree) {
      setMsg("Please confirm the good-faith statement below.");
      setStatus("err");
      return;
    }
    setStatus("sending");
    setMsg("");
    const base = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";
    try {
      const res = await fetch(`${base}/api/contributions`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind,
          body: body.trim(),
          nickname: nickname.trim() || undefined,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setStatus("err");
        setMsg(typeof data.error === "string" ? data.error : "Could not send.");
        return;
      }
      setStatus("ok");
      setMsg(
        "Received. After review it can appear on the Nepal we want wall."
      );
      setBody("");
      setNickname("");
      setAgree(false);
    } catch {
      setStatus("err");
      setMsg("Network error. Is the API running?");
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      className="mx-auto max-w-lg space-y-6 rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-8"
    >
      <p className="rounded-xl border border-border bg-muted/50 p-3 text-xs leading-relaxed text-muted-foreground">
        This box is <strong className="text-foreground">moderated</strong>.
        Don’t impersonate real people or parties, and don’t post claims you
        wouldn’t put your name behind.
      </p>

      <div className="flex flex-wrap gap-2">
        {kinds.map((k) => (
          <button
            key={k.id}
            type="button"
            onClick={() => setKind(k.id)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${
              kind === k.id
                ? "bg-accent text-accent-foreground shadow-sm"
                : "border border-border bg-muted/60 text-muted-foreground hover:border-accent/30 hover:text-foreground"
            }`}
          >
            {k.label}
          </button>
        ))}
      </div>
      <p className="text-sm text-muted-foreground">
        {kinds.find((k) => k.id === kind)?.hint}
      </p>

      <div>
        <label htmlFor="contrib-body" className="sr-only">
          Your message
        </label>
        <textarea
          id="contrib-body"
          required
          minLength={10}
          maxLength={2000}
          rows={5}
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder="Write at least 10 characters…"
          className="w-full resize-y rounded-2xl border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground outline-none ring-ring/30 focus:ring-2"
        />
      </div>

      <div>
        <label
          htmlFor="contrib-nick"
          className="mb-1 block text-xs font-medium uppercase tracking-wider text-muted-foreground"
        >
          Display name (optional)
        </label>
        <input
          id="contrib-nick"
          type="text"
          maxLength={64}
          value={nickname}
          onChange={(e) => setNickname(e.target.value)}
          placeholder="Anonymous is fine"
          className="w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground outline-none ring-ring/30 focus:ring-2"
        />
      </div>

      <label className="flex cursor-pointer gap-3 rounded-xl border border-border bg-muted/30 p-3 text-sm leading-snug text-muted-foreground">
        <input
          type="checkbox"
          checked={agree}
          onChange={(e) => setAgree(e.target.checked)}
          className="mt-0.5 h-4 w-4 shrink-0 rounded border-input text-accent"
        />
        <span>
          I’m sharing in good faith. I’m not faking an identity, and I’m not
          deliberately spreading false information.
        </span>
      </label>

      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full rounded-2xl bg-accent py-3.5 text-sm font-semibold text-accent-foreground shadow-sm transition hover:opacity-90 disabled:opacity-60"
      >
        {status === "sending" ? "Sending…" : "Submit for review"}
      </button>

      {msg ? (
        <div className="text-center">
          <p
            className={`text-sm ${
              status === "ok"
                ? "text-emerald-600 dark:text-emerald-400"
                : "text-red-600 dark:text-red-400"
            }`}
          >
            {msg}
          </p>
          {status === "ok" ? (
            <Link
              href="/nepal-we-want"
              className="mt-2 inline-block text-sm font-medium text-accent underline-offset-2 hover:underline"
            >
              View the wall →
            </Link>
          ) : null}
        </div>
      ) : null}
    </form>
  );
}
