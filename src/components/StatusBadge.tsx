import {
  progressStatusLabel,
  type ProgressStatus,
} from "@/lib/statusLabels";

export function StatusBadge({ status }: { status: string }) {
  const label =
    status in progressStatusLabel
      ? progressStatusLabel[status as ProgressStatus]
      : status;

  const tone =
    status === "DONE"
      ? "border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-800/50 dark:bg-emerald-950/45 dark:text-emerald-200"
      : status === "IN_PROGRESS" || status === "PARTIALLY_DONE"
        ? "border-amber-200 bg-amber-50 text-amber-950 dark:border-amber-800/45 dark:bg-amber-950/35 dark:text-amber-100"
        : status === "STALLED"
          ? "border-red-200 bg-red-50 text-red-900 dark:border-red-900/50 dark:bg-red-950/40 dark:text-red-200"
          : "border-border bg-muted text-muted-foreground";

  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${tone}`}
    >
      {label}
    </span>
  );
}
