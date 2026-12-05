import type { Metadata } from "next";
import DealCoach from "@/components/coach/DealCoach";
import { getCoachData } from "@/lib/coach";

export const metadata: Metadata = {
  title: "Deal Coach · Repwise",
  description: "Weekly coach report: recurring mistakes, deals to act on now and rules for the next round of leads.",
};

export default async function CoachPage() {
  const data = await getCoachData();
  return <DealCoach data={data} />;
}
