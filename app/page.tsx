import { homeData } from "@/data/home";
import { HomePageClient } from "@/components/pages/HomePageClient";

export default function HomePage() {
  return <HomePageClient initialData={homeData} />;
}
