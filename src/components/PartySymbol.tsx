/** Kantipur-style party mark: emoji tile with optional party accent ring. */
export function PartySymbol({
  emoji,
  shortName,
  accentHex,
  size = "md",
  className = "",
}: {
  emoji?: string | null;
  shortName: string;
  accentHex?: string | null;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}) {
  const px =
    size === "sm" ? 44 : size === "md" ? 64 : size === "lg" ? 80 : 96;
  const emojiSize =
    size === "sm" ? "text-2xl" : size === "md" ? "text-3xl" : size === "lg" ? "text-4xl" : "text-5xl";
  const border = accentHex
    ? { borderColor: accentHex, boxShadow: `0 0 0 1px ${accentHex}33` }
    : undefined;

  const hasEmoji = Boolean(emoji?.trim());

  return (
    <div
      className={`flex shrink-0 items-center justify-center rounded-2xl border-2 border-border bg-gradient-to-br from-card to-muted/60 shadow-sm dark:from-card dark:to-muted/30 ${className}`}
      style={{ width: px, height: px, ...border }}
      aria-hidden={hasEmoji ? true : undefined}
    >
      {hasEmoji ? (
        <span className={`leading-none ${emojiSize}`}>{emoji!.trim()}</span>
      ) : (
        <span className="font-display text-lg font-bold tabular-nums text-muted-foreground sm:text-xl">
          {shortName.replace(/[^A-Za-z0-9]/g, "").slice(0, 2).toUpperCase() ||
            "?"}
        </span>
      )}
    </div>
  );
}
