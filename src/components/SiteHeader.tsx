import Link from "next/link";
import { ThemeToggle } from "@/components/ThemeToggle";

const links = [
  { href: "/parties", label: "Manifestos" },
  { href: "/members", label: "MPs" },
  { href: "/radar", label: "Radar" },
  { href: "/#learn", label: "Terms" },
  { href: "/nepal-we-want", label: "Wall" },
  { href: "/contribute", label: "Contribute" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
        <Link
          href="/"
          className="font-display text-xl font-bold tracking-tight text-foreground"
        >
          MeFor<span className="text-accent">Nepal</span>
        </Link>
        <div className="flex items-center gap-3 sm:gap-5">
          <nav className="hidden items-center gap-5 text-sm font-medium text-muted-foreground sm:flex">
            {links.map((l) =>
              l.href.startsWith("/#") ? (
                <a
                  key={l.href}
                  href={l.href}
                  className="transition hover:text-foreground"
                >
                  {l.label}
                </a>
              ) : (
                <Link
                  key={l.href}
                  href={l.href}
                  className="transition hover:text-foreground"
                >
                  {l.label}
                </Link>
              )
            )}
          </nav>
          <ThemeToggle />
        </div>
      </div>
      <nav className="flex border-t border-border bg-muted/30 px-4 py-2 sm:hidden">
        <div className="flex w-full flex-wrap justify-center gap-x-4 gap-y-1 text-xs font-medium text-muted-foreground">
          {links.map((l) =>
            l.href.startsWith("/#") ? (
              <a key={l.href} href={l.href} className="hover:text-foreground">
                {l.label}
              </a>
            ) : (
              <Link key={l.href} href={l.href} className="hover:text-foreground">
                {l.label}
              </Link>
            )
          )}
        </div>
      </nav>
    </header>
  );
}
