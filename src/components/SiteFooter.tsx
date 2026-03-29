import Link from "next/link";

const footerLinks = [
  { href: "/radar", label: "Gov & tech radar" },
  { href: "/nepal-we-want", label: "Nepal we want" },
  { href: "/contribute", label: "Add your voice" },
  { href: "/guidelines", label: "Community guidelines" },
  { href: "/guidelines#privacy", label: "Privacy" },
];

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-border bg-muted/30 px-4 py-10 sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="font-display text-lg font-bold text-foreground">
            MeFor<span className="text-accent">Nepal</span>
          </p>
          <p className="mt-2 max-w-xs text-xs leading-relaxed text-muted-foreground">
            Educational civic tech. Verify before you amplify. Guidelines and
            privacy live here—not on the home page.
          </p>
        </div>
        <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-muted-foreground">
          {footerLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="transition hover:text-accent"
            >
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
      <div className="mx-auto mt-8 max-w-6xl border-t border-border pt-6 text-center text-[11px] text-muted-foreground sm:text-left">
        Open source software; community content is moderated. Not affiliated
        with any party or government body.
      </div>
    </footer>
  );
}
