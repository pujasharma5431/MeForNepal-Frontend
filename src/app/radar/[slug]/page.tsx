import Link from "next/link";
import { notFound } from "next/navigation";
import { InitiativeReviewSection } from "@/components/InitiativeReviewSection";
import { fetchInitiativeReviews } from "@/lib/api";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = await fetchInitiativeReviews(slug);
  return {
    title: data?.initiative.title
      ? `${data.initiative.title} — radar`
      : "Initiative",
  };
}

export default async function InitiativeDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const bundle = await fetchInitiativeReviews(slug);
  if (!bundle) notFound();

  const { initiative } = bundle;

  return (
    <div className="page-surface mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <Link
        href="/radar"
        className="text-sm text-muted-foreground hover:text-accent"
      >
        ← Radar home
      </Link>
      <p className="mt-6 text-xs font-bold uppercase tracking-widest text-muted-foreground">
        {initiative.category}
      </p>
      <h1 className="font-display mt-2 text-3xl font-bold text-foreground">
        {initiative.title}
      </h1>
      <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
        {initiative.summary}
      </p>
      {initiative.sourceUrl ? (
        <p className="mt-4 text-sm">
          <span className="text-muted-foreground">Reported via: </span>
          <a
            href={initiative.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-accent underline-offset-2 hover:underline"
          >
            {initiative.sourceLabel ?? initiative.sourceUrl}
          </a>
        </p>
      ) : null}

      <InitiativeReviewSection slug={slug} initial={bundle} />
    </div>
  );
}
