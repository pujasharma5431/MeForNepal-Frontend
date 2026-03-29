import Link from "next/link";
import { PrivacyBlock } from "@/components/PrivacyBlock";
import { TrustCharter } from "@/components/TrustCharter";

export const metadata = {
  title: "Community guidelines & privacy — MeForNepal",
  description:
    "How MeForNepal treats truth, moderation, and privacy—separate from the learning home page.",
};

export default function GuidelinesPage() {
  return (
    <main>
      <div className="border-b border-border bg-muted/40 px-4 py-10 sm:px-6 sm:py-14">
        <TrustCharter />
      </div>
      <section
        id="privacy"
        className="scroll-mt-20 border-b border-border px-4 py-14 sm:px-6 sm:py-16"
      >
        <PrivacyBlock />
      </section>
      <div className="px-4 py-10 text-center sm:px-6">
        <Link
          href="/"
          className="text-sm font-medium text-accent underline-offset-2 hover:underline"
        >
          ← Back to learning home
        </Link>
      </div>
    </main>
  );
}
