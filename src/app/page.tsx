import Landing from "@/components/landing/Landing";
import { getLandingData } from "@/lib/landing";

export default async function Home() {
  const data = await getLandingData();
  return <Landing data={data} />;
}
