import { MiniProgressBar } from "@/components/MiniProgressBar";

export function ManifestoOverviewStrip({
  title,
  percent,
  itemCount,
  footnote,
}: {
  title: string;
  percent: number;
  itemCount: number;
  footnote?: string;
}) {
  return (
    <div className="mt-8 rounded-2xl border border-border bg-gradient-to-br from-card to-muted/40 p-5 shadow-sm sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
            {title}
          </p>
          <p className="font-display mt-1 text-4xl font-extrabold tabular-nums text-foreground sm:text-5xl">
            {percent}%
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            Averaged from {itemCount} tracked item
            {itemCount === 1 ? "" : "s"} (crowd status → rough %).
          </p>
        </div>
        <div className="w-full max-w-md">
          <MiniProgressBar percent={percent} label="Overall crowd pulse" />
        </div>
      </div>
      {footnote ? (
        <p className="mt-4 border-t border-border pt-4 text-xs leading-relaxed text-muted-foreground">
          {footnote}
        </p>
      ) : null}
    </div>
  );
}
