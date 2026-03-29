/** Neutral placeholder face — not a real photo. Swap for a licensed `photoUrl` later. */
export function PersonAvatar({
  slug,
  name,
  size = 72,
}: {
  slug: string;
  name: string;
  size?: number;
}) {
  const src = `https://api.dicebear.com/7.x/notionists-neutral/svg?seed=${encodeURIComponent(
    slug
  )}`;

  return (
    <div
      className="relative shrink-0 overflow-hidden rounded-full border-2 border-border bg-muted shadow-sm ring-2 ring-background [&_img]:h-full [&_img]:w-full [&_img]:object-cover"
      style={{ width: size, height: size }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="" width={size} height={size} loading="lazy" />
      <span className="sr-only">{name}</span>
    </div>
  );
}
