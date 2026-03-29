import Link from "next/link";
import { PartySymbol } from "@/components/PartySymbol";
import { fetchParties } from "@/lib/api";

export const metadata = {
  title: "Party manifesto tracker — MeForNepal",
  description:
    "What parties promised vs what the crowd sees on the ground—public-sourced progress with room for moderation.",
};

const KANTIPUR_MANIFESTO =
  "https://election.ekantipur.com/manifesto";

export default async function PartiesPage() {
  const parties = await fetchParties();
  const totalPledges = parties.reduce((s, p) => s + p._count.pledges, 0);
  const totalMembers = parties.reduce((s, p) => s + p._count.members, 0);

  return (
    <div className="page-surface mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-accent">
            Manifesto tracker
          </p>
          <h1 className="font-display mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Parties & pledges
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
            Cards mirror the{" "}
            <strong className="font-medium text-foreground">
              symbol · English · Nepali · tagline
            </strong>{" "}
            rhythm you see on major election dashboards—then open a party for
            foldable pledge rows and crowd signals.
          </p>
        </div>
        <a
          href={KANTIPUR_MANIFESTO}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-xs font-medium text-foreground shadow-sm transition hover:border-accent/40 hover:text-accent"
        >
          <span aria-hidden>↗</span>
          Kantipur 2082 manifesto hub
        </a>
      </div>

      <p className="mt-4 max-w-3xl text-xs leading-relaxed text-muted-foreground">
        Official summaries and comparisons for Nepal&apos;s{" "}
        <a
          href={KANTIPUR_MANIFESTO}
          target="_blank"
          rel="noopener noreferrer"
          className="text-accent underline-offset-2 hover:underline"
        >
          2082 election manifestos
        </a>{" "}
        live on Kantipur. This app ships{" "}
        <strong className="text-foreground">sample parties</strong> so you can
        wire real data later—same UI pattern.
      </p>

      {parties.length === 0 ? (
        <p className="mt-12 rounded-2xl border border-dashed border-border bg-card/80 p-8 text-center text-sm text-muted-foreground backdrop-blur-sm">
          No parties in the database. Run the API,{" "}
          <code className="rounded bg-muted px-1.5 py-0.5 text-foreground/90">
            npx prisma db push
          </code>{" "}
          and{" "}
          <code className="rounded bg-muted px-1.5 py-0.5 text-foreground/90">
            npm run db:seed
          </code>
          .
        </p>
      ) : (
        <>
          <div className="mt-10 flex flex-wrap gap-3">
            <div className="rounded-2xl border border-border bg-card px-4 py-3 shadow-sm">
              <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                Parties
              </p>
              <p className="font-display text-2xl font-bold tabular-nums text-foreground">
                {parties.length}
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-card px-4 py-3 shadow-sm">
              <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                Pledges tracked
              </p>
              <p className="font-display text-2xl font-bold tabular-nums text-foreground">
                {totalPledges}
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-card px-4 py-3 shadow-sm">
              <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                MPs in ledger
              </p>
              <p className="font-display text-2xl font-bold tabular-nums text-foreground">
                {totalMembers}
              </p>
            </div>
          </div>

          <ul className="mt-10 grid gap-4 sm:grid-cols-2">
            {parties.map((p) => (
              <li key={p.id}>
                <Link
                  href={`/parties/${p.slug}`}
                  className="group flex h-full gap-4 rounded-2xl border border-border bg-card p-5 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-accent/30 hover:shadow-md"
                >
                  <PartySymbol
                    emoji={p.symbolEmoji}
                    shortName={p.shortName}
                    accentHex={p.accentHex}
                    size="lg"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                      <h2 className="font-display text-lg font-semibold text-foreground group-hover:text-accent">
                        {p.name}
                      </h2>
                    </div>
                    {p.nameNe ? (
                      <p className="mt-1 text-sm leading-snug text-muted-foreground">
                        {p.nameNe}
                      </p>
                    ) : null}
                    <p className="mt-2 inline-flex rounded-md bg-muted/80 px-2 py-0.5 font-mono text-[11px] font-semibold tracking-wide text-foreground/80">
                      {p.shortName}
                    </p>
                    {p.tagline ? (
                      <p className="mt-3 text-sm italic leading-relaxed text-muted-foreground">
                        “{p.tagline}”
                      </p>
                    ) : null}
                    <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-border pt-3 text-xs text-muted-foreground">
                      <span>
                        <strong className="font-semibold text-foreground">
                          {p._count.pledges}
                        </strong>{" "}
                        pledges
                      </span>
                      <span className="text-border">·</span>
                      <span>
                        <strong className="font-semibold text-foreground">
                          {p._count.members}
                        </strong>{" "}
                        members
                      </span>
                      <span className="ml-auto font-medium text-accent opacity-0 transition group-hover:opacity-100">
                        Open →
                      </span>
                    </div>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
