import Link from "next/link";
import { ContributionForm } from "@/components/ContributionForm";

export const metadata = {
  title: "Add your voice — MeForNepal",
  description:
    "Share a hope, idea, or question about Nepal’s politics—moderated, good-faith contributions only.",
};

export default function ContributePage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <p className="text-xs font-semibold uppercase tracking-widest text-accent">
        Contribute
      </p>
      <h1 className="font-display mt-2 text-3xl font-bold text-foreground sm:text-4xl">
        Your line in the notebook
      </h1>
      <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground">
        This form lives here—not on the home page—so the main site stays focused
        on learning. Submissions may be reviewed before they appear on the{" "}
        <Link
          href="/nepal-we-want"
          className="font-medium text-accent underline-offset-2 hover:underline"
        >
          Nepal we want
        </Link>{" "}
        wall.
      </p>
      <div className="mt-10 max-w-lg">
        <ContributionForm />
      </div>
      <p className="mt-10 text-center text-sm text-muted-foreground">
        <Link href="/guidelines" className="text-accent hover:underline">
          Community guidelines &amp; privacy
        </Link>
      </p>
    </main>
  );
}
