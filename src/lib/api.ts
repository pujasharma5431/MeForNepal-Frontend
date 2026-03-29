import type {
  Contribution,
  GovInitiativeListItem,
  GlossaryTerm,
  InitiativeReviewBundle,
  LegislatorDetail,
  LegislatorSummary,
  PartyDetail,
  PartySummary,
  ReviewBundle,
} from "./types";

const base = () => process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";

async function safeJson<T>(path: string): Promise<T | null> {
  try {
    const res = await fetch(`${base()}${path}`, {
      next: { revalidate: 20 },
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

export async function fetchGlossary(): Promise<GlossaryTerm[]> {
  const data = await safeJson<{ terms: GlossaryTerm[] }>("/api/glossary");
  return data?.terms ?? [];
}

export async function fetchParties(): Promise<PartySummary[]> {
  const data = await safeJson<{ parties: PartySummary[] }>("/api/parties");
  return data?.parties ?? [];
}

export async function fetchParty(slug: string): Promise<PartyDetail | null> {
  const data = await safeJson<{ party: PartyDetail }>(`/api/parties/${slug}`);
  return data?.party ?? null;
}

export async function fetchMembers(): Promise<LegislatorSummary[]> {
  const data = await safeJson<{ members: LegislatorSummary[] }>(
    "/api/members"
  );
  return data?.members ?? [];
}

export async function fetchMember(slug: string): Promise<LegislatorDetail | null> {
  const data = await safeJson<{ member: LegislatorDetail }>(
    `/api/members/${slug}`
  );
  return data?.member ?? null;
}

export async function fetchContributions(): Promise<Contribution[]> {
  const data = await safeJson<{ contributions: Contribution[] }>(
    "/api/contributions"
  );
  return data?.contributions ?? [];
}

export async function fetchPartyReviews(
  slug: string
): Promise<ReviewBundle | null> {
  const path = `/api/parties/${encodeURIComponent(slug)}/reviews`;
  return safeJson<ReviewBundle>(path);
}

export async function fetchMemberReviews(
  slug: string
): Promise<ReviewBundle | null> {
  const path = `/api/members/${encodeURIComponent(slug)}/reviews`;
  return safeJson<ReviewBundle>(path);
}

export async function fetchGovInitiatives(): Promise<GovInitiativeListItem[]> {
  const data = await safeJson<{ initiatives: GovInitiativeListItem[] }>(
    "/api/initiatives"
  );
  return data?.initiatives ?? [];
}

export async function fetchInitiativeReviews(
  slug: string
): Promise<InitiativeReviewBundle | null> {
  const path = `/api/initiatives/${encodeURIComponent(slug)}/reviews`;
  return safeJson<InitiativeReviewBundle>(path);
}
