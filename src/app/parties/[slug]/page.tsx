import Link from "next/link";
import { notFound } from "next/navigation";
import { EntityReviewSection } from "@/components/EntityReviewSection";
import { ManifestoOverviewStrip } from "@/components/ManifestoOverviewStrip";
import { PartySymbol } from "@/components/PartySymbol";
import { PledgeFoldCard } from "@/components/PledgeFoldCard";
import { fetchParty, fetchPartyReviews } from "@/lib/api";
import { averagePercent, itemProgressPercent } from "@/lib/manifestoProgress";
import type { FocusArea, ManifestoPledgeDetail } from "@/lib/types";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const party = await fetchParty(slug);
  return {
    title: party
      ? `${party.name} — manifesto tracker`
      : "Party not found",
  };
}

function groupByFocusArea(pledges: ManifestoPledgeDetail[]) {
  const map = new Map<
    string,
    { area: FocusArea; pledges: ManifestoPledgeDetail[] }
  >();
  for (const pl of pledges) {
    const id = pl.focusArea.id;
    if (!map.has(id)) {
      map.set(id, { area: pl.focusArea, pledges: [] });
    }
    map.get(id)!.pledges.push(pl);
  }
  return [...map.values()].sort(
    (a, b) => a.area.sortOrder - b.area.sortOrder
  );
}

export default async function PartyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const party = await fetchParty(slug);
  if (!party) notFound();

  const reviewBundle =
    (await fetchPartyReviews(slug)) ?? {
      summary: { average: null, count: 0 },
      reviews: [],
    };

  const sections = groupByFocusArea(party.pledges);
  const percents = party.pledges.map((p) =>
    itemProgressPercent(p.publicUpdates)
  );
  const overallPct = averagePercent(percents);

  return (
    <div className="page-surface mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <Link
        href="/parties"
        className="text-xs font-medium text-muted-foreground transition hover:text-accent"
      >
        ← All parties
      </Link>

      <div className="mt-6 flex flex-col gap-6 sm:flex-row sm:items-start">
        <PartySymbol
          emoji={party.symbolEmoji}
          shortName={party.shortName}
          accentHex={party.accentHex}
          size="xl"
        />
        <div className="min-w-0 flex-1">
          <h1 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {party.name}
          </h1>
          {party.nameNe ? (
            <p className="mt-2 text-lg text-muted-foreground">{party.nameNe}</p>
          ) : null}
          <p className="mt-2 inline-flex rounded-lg bg-muted/90 px-2.5 py-1 font-mono text-xs font-semibold tracking-wide text-foreground">
            {party.shortName}
          </p>
          {party.tagline ? (
            <p className="mt-4 max-w-2xl border-l-2 border-accent/40 pl-4 text-sm italic leading-relaxed text-muted-foreground">
              {party.tagline}
            </p>
          ) : null}
          <p className="mt-4 max-w-2xl text-xs leading-relaxed text-muted-foreground sm:text-sm">
            Manifesto lines should link to{" "}
            <strong className="text-foreground">primary sources</strong> when
            added. Timelines are{" "}
            <strong className="text-foreground">crowd-sourced</strong>—verify
            before you treat them as fact.
          </p>
        </div>
      </div>

      <ManifestoOverviewStrip
        title="Party manifesto pulse"
        percent={overallPct}
        itemCount={party.pledges.length}
        footnote="Open any pledge to compare manifesto text with what people are logging on the ground."
      />

      {sections.length === 0 ? (
        <p className="mt-12 text-sm text-muted-foreground">
          No pledges seeded yet.
        </p>
      ) : (
        <div className="mt-14 space-y-14">
          {sections.map(({ area, pledges }) => (
            <section key={area.id}>
              <h2 className="font-display text-xl font-bold text-foreground">
                {area.labelEn}
                {area.labelNe ? (
                  <span className="ml-2 text-base font-normal text-muted-foreground">
                    ({area.labelNe})
                  </span>
                ) : null}
              </h2>
              <div className="mt-5 max-w-3xl space-y-4">
                {pledges.map((pl) => (
                  <PledgeFoldCard
                    key={pl.id}
                    pledge={pl}
                    hideFocusBadge
                  />
                ))}
              </div>
            </section>
          ))}
        </div>
      )}

      <EntityReviewSection
        kind="party"
        slug={slug}
        entityLabel={party.shortName}
        initial={reviewBundle}
      />
    </div>
  );
}
