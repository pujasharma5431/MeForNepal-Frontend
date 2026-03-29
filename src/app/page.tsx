import { Suspense } from "react";
import { GlossaryExplorer } from "@/components/GlossaryExplorer";
import { fetchGlossary } from "@/lib/api";

function GlossaryFallback() {
  return (
    <div className="animate-pulse rounded-3xl border border-border bg-card p-10">
      <div className="h-6 w-40 rounded bg-muted" />
      <div className="mt-4 h-10 max-w-xl rounded bg-muted" />
      <div className="mt-8 h-14 rounded-2xl bg-muted" />
    </div>
  );
}

export default async function Home() {
  const terms = await fetchGlossary();

  return (
    <div className="flex flex-1 flex-col">
      <section className="relative overflow-hidden px-4 pb-16 pt-10 sm:px-6 sm:pt-14">
        <div
          className="pointer-events-none absolute -left-32 top-0 h-96 w-96 rounded-full blur-3xl"
          style={{ background: "var(--hero-glow-a)" }}
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full blur-3xl"
          style={{ background: "var(--hero-glow-b)" }}
          aria-hidden
        />
        <div
          className="pointer-events-none absolute left-1/2 top-1/3 h-64 w-64 -translate-x-1/2 rounded-full blur-3xl"
          style={{ background: "var(--hero-glow-c)" }}
          aria-hidden
        />

        <div className="relative mx-auto max-w-6xl">
          <p className="mb-3 inline-flex items-center rounded-full border border-border bg-card px-3 py-1 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            Civic literacy · Nepal
          </p>
          <h1 className="font-display max-w-3xl text-4xl font-bold leading-[1.1] tracking-tight text-foreground sm:text-5xl lg:text-[3.25rem]">
            The user manual for{" "}
            <span className="text-accent">Nepali democracy</span>—without the
            boring PDF energy.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Learn what{" "}
            <strong className="font-medium text-foreground">
              two-thirds majority
            </strong>{" "}
            actually means, how parliament is supposed to work, and how to read
            manifestos—then explore trackers with{" "}
            <strong className="font-medium text-foreground">evidence</strong>,
            not vibes.
          </p>
          <p className="mt-4 max-w-2xl text-sm text-muted-foreground">
            Want to share how you want Nepal to feel? That lives on{" "}
            <a
              href="/nepal-we-want"
              className="font-medium text-accent underline-offset-2 hover:underline"
            >
              Nepal we want
            </a>{" "}
            and{" "}
            <a
              href="/contribute"
              className="font-medium text-accent underline-offset-2 hover:underline"
            >
              Contribute
            </a>
            —rules &amp; privacy are in the{" "}
            <a
              href="/guidelines"
              className="underline-offset-2 hover:underline"
            >
              footer
            </a>
            .
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href="#learn"
              className="inline-flex items-center justify-center rounded-2xl bg-accent px-6 py-3.5 text-sm font-semibold text-accent-foreground shadow-sm transition hover:opacity-90"
            >
              Search a term
            </a>
            <a
              href="/parties"
              className="inline-flex items-center justify-center rounded-2xl border border-border bg-card px-6 py-3.5 text-sm font-semibold text-foreground shadow-sm transition hover:border-accent/35"
            >
              Manifesto tracker
            </a>
            <a
              href="/members"
              className="inline-flex items-center justify-center rounded-2xl border border-border bg-card px-6 py-3.5 text-sm font-semibold text-foreground shadow-sm transition hover:border-accent/35"
            >
              MP commitments
            </a>
            <a
              href="/nepal-we-want"
              className="inline-flex items-center justify-center rounded-2xl border border-dashed border-accent/40 bg-accent/5 px-6 py-3.5 text-sm font-semibold text-accent transition hover:bg-accent/10"
            >
              Nepal we want
            </a>
          </div>
        </div>
      </section>

      <section
        id="learn"
        className="scroll-mt-20 border-t border-border bg-muted/40 px-4 py-16 sm:px-6 sm:py-20"
      >
        <div className="mx-auto max-w-6xl">
          <Suspense fallback={<GlossaryFallback />}>
            {terms.length === 0 ? (
              <p className="rounded-2xl border border-dashed border-border bg-card p-8 text-center text-sm text-muted-foreground">
                No glossary yet. Run the API, seed the database, then refresh.
              </p>
            ) : (
              <GlossaryExplorer terms={terms} />
            )}
          </Suspense>
        </div>
      </section>
    </div>
  );
}
