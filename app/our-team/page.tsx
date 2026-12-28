import type { Metadata } from "next";
import { TeamPageClient } from "@/components/pages/TeamPageClient";
import { teamMembers } from "@/data/team";

export const metadata: Metadata = {
  title: "Our Team",
  description:
    "Meet the people building strategy, creativity, and measurable growth at Prosira Adtech.",
  openGraph: {
    title: "Our Team | Prosira Adtech",
    description:
      "Meet the people building connections across the global trade ecosystem.",
  },
};

export default function OurTeamPage() {
  return <TeamPageClient members={teamMembers} />;
}
