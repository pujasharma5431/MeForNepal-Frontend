export const PROGRESS_STATUS_ORDER = [
  "NOT_STARTED",
  "IN_PROGRESS",
  "PARTIALLY_DONE",
  "DONE",
  "STALLED",
  "UNCLEAR",
] as const;

export type ProgressStatus = (typeof PROGRESS_STATUS_ORDER)[number];

export const progressStatusLabel: Record<ProgressStatus, string> = {
  NOT_STARTED: "Not started",
  IN_PROGRESS: "In progress",
  PARTIALLY_DONE: "Partly done",
  DONE: "Done",
  STALLED: "Stalled / blocked",
  UNCLEAR: "Unclear — needs sources",
};
