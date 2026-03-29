export function MiniProgressBar({
  percent,
  label,
}: {
  percent: number;
  label?: string;
}) {
  const p = Math.max(0, Math.min(100, percent));
  return (
    <div className="w-full">
      {label ? (
        <div className="mb-1 flex items-center justify-between gap-2 text-xs">
          <span className="font-medium text-muted-foreground">{label}</span>
          <span className="tabular-nums font-semibold text-foreground">{p}%</span>
        </div>
      ) : null}
      <div
        className="h-2 w-full overflow-hidden rounded-full bg-muted"
        role="progressbar"
        aria-valuenow={p}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label ?? "Progress"}
      >
        <div
          className="h-full rounded-full bg-gradient-to-r from-accent to-teal-500 transition-all duration-500"
          style={{ width: `${p}%` }}
        />
      </div>
    </div>
  );
}
