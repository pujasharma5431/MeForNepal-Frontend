export type GlossaryTerm = {
  id: string;
  slug: string;
  titleEn: string;
  titleNe: string | null;
  summary: string;
  example: string | null;
  laymanSummary: string | null;
  funnyExample: string | null;
  focusAreaId: string | null;
  focusArea?: { slug: string; labelEn: string; labelNe: string | null } | null;
};

export type ContributionKind = "hope" | "idea" | "question";

export type Contribution = {
  id: string;
  kind: ContributionKind;
  body: string;
  nickname: string | null;
  createdAt: string;
};

export type FocusArea = {
  id: string;
  slug: string;
  labelEn: string;
  labelNe: string | null;
  sortOrder: number;
};

export type PartySummary = {
  id: string;
  slug: string;
  name: string;
  nameNe: string | null;
  shortName: string;
  tagline: string | null;
  symbolEmoji: string | null;
  accentHex: string | null;
  _count: { pledges: number; members: number };
};

export type PublicProgressRow = {
  id: string;
  status: string;
  note: string;
  evidenceUrls: unknown;
  nickname: string | null;
  createdAt: string;
};

export type ManifestoPledgeDetail = {
  id: string;
  title: string;
  summary: string;
  manifestoQuote: string | null;
  electionYear: number;
  sourceUrl: string | null;
  focusArea: FocusArea;
  publicUpdates: PublicProgressRow[];
};

export type PartyDetail = {
  id: string;
  slug: string;
  name: string;
  nameNe: string | null;
  shortName: string;
  tagline: string | null;
  symbolEmoji: string | null;
  accentHex: string | null;
  pledges: ManifestoPledgeDetail[];
};

export type LegislatorSummary = {
  id: string;
  slug: string;
  name: string;
  district: string | null;
  role: string;
  party: {
    slug: string;
    name: string;
    nameNe: string | null;
    shortName: string;
    tagline: string | null;
    symbolEmoji: string | null;
    accentHex: string | null;
  };
  _count: { commitments: number };
};

export type MemberCommitmentDetail = {
  id: string;
  title: string;
  summary: string;
  sourceNote: string | null;
  electionYear: number;
  focusArea: FocusArea;
  publicUpdates: PublicProgressRow[];
};

export type LegislatorDetail = {
  id: string;
  slug: string;
  name: string;
  district: string | null;
  role: string;
  roleTitle: string | null;
  party: {
    id: string;
    slug: string;
    name: string;
    nameNe: string | null;
    shortName: string;
    tagline: string | null;
    symbolEmoji: string | null;
    accentHex: string | null;
  };
  commitments: MemberCommitmentDetail[];
};

export type ReviewSummary = {
  average: number | null;
  count: number;
};

export type PublicReviewItem = {
  id: string;
  rating: number;
  comment: string;
  nickname: string | null;
  createdAt: string;
};

export type ReviewBundle = {
  summary: ReviewSummary;
  reviews: PublicReviewItem[];
};

export type GovInitiativeListItem = {
  id: string;
  slug: string;
  title: string;
  summary: string;
  category: string;
  sourceUrl: string | null;
  sourceLabel: string | null;
  announcedAt: string | null;
  stats: ReviewSummary;
};

export type GovInitiativeDetail = {
  id: string;
  slug: string;
  title: string;
  summary: string;
  category: string;
  sourceUrl: string | null;
  sourceLabel: string | null;
  announcedAt: string | null;
};

export type InitiativeReviewBundle = {
  initiative: GovInitiativeDetail;
  summary: ReviewSummary;
  reviews: PublicReviewItem[];
};
