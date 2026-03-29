import Link from "next/link";
import { fetchGovInitiatives } from "@/lib/api";

export const metadata = {
  title: "Gov & tech radar — MeForNepal",
  description:
    "Track reported government programmes and tech rollouts—rate them and link to trusted news.",
};

const catLabel: Record<string, string> = {
  technology: "Tech / digital",
  policy: "Policy / reform",
  infrastructure: "Infrastructure",
};

export default async function RadarPage() {
  const list = await fetchGovInitiatives();

  return (
    <div className="page-surface mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <p className="text-xs font-bold uppercase tracking-widest text-accent">
        Radar
      </p>
      <h1 className="font-display mt-2 text-3xl font-bold text-foreground sm:text-4xl">
        Government &amp; tech rollouts
      </h1>
      <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground">
        Each card is a <strong className="text-foreground">manual tracker</strong>
        . Editors paste the real headline link from outlets like{" "}
        <a
          href="https://www.onlinekhabar.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-accent underline-offset-2 hover:underline"
        >
          Online Khabar
        </a>{" "}
        or{" "}
        <a
          href="https://setopati.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-accent underline-offset-2 hover:underline"
        >
          Setopati
        </a>
        —we don’t scrape them automatically. Open a card to read the blurb and
        leave a structured rating.
      </p>

      {list.length === 0 ? (
        <p className="mt-12 rounded-2xl border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
          No initiatives seeded. Run{" "}
          <code className="text-foreground/80">npm run db:seed</code> in the API
          folder.
        </p>
      ) : (
        <ul className="mt-12 grid gap-4 sm:grid-cols-2">
          {list.map((i) => (
            <li key={i.id}>
              <Link
                href={`/radar/${i.slug}`}
                className="flex h-full flex-col rounded-2xl border border-border bg-card p-5 shadow-sm transition hover:border-accent/35"
              >
                <span className="w-fit rounded-md bg-muted px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-muted-foreground">
                  {catLabel[i.category] ?? i.category}
                </span>
                <h2 className="font-display mt-3 text-lg font-semibold text-foreground">
                  {i.title}
                </h2>
                <p className="mt-2 line-clamp-3 text-sm text-muted-foreground">
                  {i.summary}
                </p>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-4 text-xs text-muted-foreground">
                  <span>
                    {i.stats.count === 0
                      ? "No ratings"
                      : `★ ${i.stats.average?.toFixed(1) ?? "—"} · ${i.stats.count} review${i.stats.count === 1 ? "" : "s"}`}
                  </span>
                  <span className="font-medium text-accent">Open →</span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
