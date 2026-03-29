import Link from "next/link";
import { notFound } from "next/navigation";
import { CommitmentFoldCard } from "@/components/CommitmentFoldCard";
import { EntityReviewSection } from "@/components/EntityReviewSection";
import { ManifestoOverviewStrip } from "@/components/ManifestoOverviewStrip";
import { PartySymbol } from "@/components/PartySymbol";
import { PersonAvatar } from "@/components/PersonAvatar";
import { fetchMember, fetchMemberReviews } from "@/lib/api";
import { averagePercent, itemProgressPercent } from "@/lib/manifestoProgress";
import type { FocusArea, MemberCommitmentDetail } from "@/lib/types";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const member = await fetchMember(slug);
  return {
    title: member ? `${member.name} — commitments` : "Member not found",
  };
}

function groupByFocus(commitments: MemberCommitmentDetail[]) {
  const map = new Map<
    string,
    { area: FocusArea; items: MemberCommitmentDetail[] }
  >();
  for (const c of commitments) {
    const id = c.focusArea.id;
    if (!map.has(id)) {
      map.set(id, { area: c.focusArea, items: [] });
    }
    map.get(id)!.items.push(c);
  }
  return [...map.values()].sort(
    (a, b) => a.area.sortOrder - b.area.sortOrder
  );
}

export default async function MemberDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const member = await fetchMember(slug);
  if (!member) notFound();

  const reviewBundle =
    (await fetchMemberReviews(slug)) ?? {
      summary: { average: null, count: 0 },
      reviews: [],
    };

  const sections = groupByFocus(member.commitments);
  const designation = member.roleTitle?.trim() || member.role;
  const percents = member.commitments.map((c) =>
    itemProgressPercent(c.publicUpdates)
  );
  const overallPct = averagePercent(percents);

  return (
    <div className="page-surface mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <Link
        href="/members"
        className="text-xs font-medium text-muted-foreground transition hover:text-accent"
      >
        ← All members
      </Link>

      <div className="mt-6 flex flex-col gap-6 sm:flex-row sm:items-start">
        <PersonAvatar slug={slug} name={member.name} size={96} />
        <div className="min-w-0 flex-1">
          <h1 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {member.name}
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            <span className="font-semibold text-foreground">{designation}</span>
            {member.district ? (
              <>
                {" "}
                · {member.district}
              </>
            ) : null}
          </p>
          <Link
            href={`/parties/${member.party.slug}`}
            className="mt-4 flex w-fit items-center gap-3 rounded-2xl border border-border bg-card/90 px-3 py-2 text-left shadow-sm transition hover:border-accent/35"
          >
            <PartySymbol
              emoji={member.party.symbolEmoji}
              shortName={member.party.shortName}
              accentHex={member.party.accentHex}
              size="sm"
            />
            <span>
              <span className="block font-mono text-[11px] font-bold text-muted-foreground">
                {member.party.shortName}
              </span>
              <span className="block text-sm font-medium text-foreground">
                {member.party.name}
              </span>
              {member.party.nameNe ? (
                <span className="mt-0.5 block text-xs text-muted-foreground">
                  {member.party.nameNe}
                </span>
              ) : null}
            </span>
          </Link>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground">
            Commitments should point to{" "}
            <strong className="text-foreground">where they were said</strong>.
            Tap a row to open{" "}
            <strong className="text-foreground">said vs crowd</strong> side by
            side. Percentages are a rough pulse—not an official score.
          </p>
        </div>
      </div>

      <ManifestoOverviewStrip
        title="Manifesto pulse (this profile)"
        percent={overallPct}
        itemCount={member.commitments.length}
        footnote="Each row folds closed with its own %; this strip averages them so you see overall momentum at a glance."
      />

      {sections.length === 0 ? (
        <p className="mt-12 text-sm text-muted-foreground">
          No commitments listed for this profile yet.
        </p>
      ) : (
        <div className="mt-14 space-y-14">
          {sections.map(({ area, items }) => (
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
                {items.map((c) => (
                  <CommitmentFoldCard
                    key={c.id}
                    commitment={c}
                    hideFocusBadge
                  />
                ))}
              </div>
            </section>
          ))}
        </div>
      )}

      <EntityReviewSection
        kind="member"
        slug={slug}
        entityLabel={member.name}
        initial={reviewBundle}
      />
    </div>
  );
}
