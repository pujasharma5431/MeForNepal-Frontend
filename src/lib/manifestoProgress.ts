/** Map latest crowd status → rough % for UI (not an official score). */
export function statusToPercent(status: string | undefined | null): number {
  if (!status) return 0;
  switch (status) {
    case "DONE":
      return 100;
    case "PARTIALLY_DONE":
      return 66;
    case "IN_PROGRESS":
      return 40;
    case "STALLED":
      return 22;
    case "UNCLEAR":
      return 12;
    case "NOT_STARTED":
    default:
      return 5;
  }
}

export function latestStatus(
  updates: { status: string }[]
): string | undefined {
  return updates[0]?.status;
}

export function itemProgressPercent(updates: { status: string }[]): number {
  return statusToPercent(latestStatus(updates));
}

export function averagePercent(percents: number[]): number {
  if (percents.length === 0) return 0;
  return Math.round(
    percents.reduce((a, b) => a + b, 0) / percents.length
  );
}
