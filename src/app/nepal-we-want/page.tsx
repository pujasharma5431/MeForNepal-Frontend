import { NepalWeWantWall } from "@/components/NepalWeWantWall";
import { fetchContributions } from "@/lib/api";

export const metadata = {
  title: "The Nepal we’re sketching — MeForNepal",
  description:
    "Hopes, ideas, and questions from people who care—shown as a living wall.",
};

export default async function NepalWeWantPage() {
  const contributions = await fetchContributions();

  return <NepalWeWantWall items={contributions} />;
}
