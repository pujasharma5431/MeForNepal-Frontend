import Link from "next/link";
import { PartySymbol } from "@/components/PartySymbol";
import { PersonAvatar } from "@/components/PersonAvatar";
import { fetchMembers } from "@/lib/api";

export const metadata = {
  title: "MP commitments — MeForNepal",
  description:
    "Track what individual representatives said they would do—and crowd-sourced progress on each promise.",
};

export default async function MembersPage() {
  const members = await fetchMembers();

  return (
    <div className="page-surface mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-accent">
        Representatives
      </p>
      <h1 className="font-display mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
        Members & commitments
      </h1>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
        Face tiles are{" "}
        <strong className="font-medium text-foreground">placeholders</strong>{" "}
        (not official portraits). Party marks follow the same symbol pattern as
        the party list. Delivery logs are crowd-sourced—verify with reporting.
      </p>

      {members.length === 0 ? (
        <p className="mt-12 rounded-2xl border border-dashed border-border bg-card/80 p-8 text-center text-sm text-muted-foreground">
          No members in the database yet.
        </p>
      ) : (
        <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-2">
          {members.map((m) => (
            <li key={m.id}>
              <Link
                href={`/members/${m.slug}`}
                className="flex gap-4 rounded-2xl border border-border bg-card p-4 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-accent/30 hover:shadow-md"
              >
                <PersonAvatar slug={m.slug} name={m.name} size={56} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <h2 className="font-display text-base font-semibold leading-snug text-foreground">
                      {m.name}
                    </h2>
                    <PartySymbol
                      emoji={m.party.symbolEmoji}
                      shortName={m.party.shortName}
                      accentHex={m.party.accentHex}
                      size="sm"
                      className="max-sm:hidden"
                    />
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {m.role} · {m.district ?? "District TBD"}
                  </p>
                  <div className="mt-2 flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-muted/80 px-2.5 py-0.5 text-[11px] font-medium text-foreground">
                      <PartySymbol
                        emoji={m.party.symbolEmoji}
                        shortName={m.party.shortName}
                        accentHex={m.party.accentHex}
                        size="sm"
                        className="sm:hidden"
                      />
                      <span>{m.party.shortName}</span>
                    </span>
                    <span className="text-[11px] text-muted-foreground">
                      {m._count.commitments} commitment
                      {m._count.commitments === 1 ? "" : "s"}
                    </span>
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
