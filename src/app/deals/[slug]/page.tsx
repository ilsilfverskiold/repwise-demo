import type { Metadata } from "next";
import { notFound } from "next/navigation";
import DealReview from "@/components/deal/DealReview";
import { getDealReview, getDealSlugs } from "@/lib/deal-review";

type Props = { params: Promise<{ slug: string }> };

// Every part of the page depends on the deal, so there is no shared shell to stream into: let navigation block.
export const instant = false;

export async function generateStaticParams() {
  return (await getDealSlugs()).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const data = await getDealReview((await params).slug);
  return data
    ? { title: `${data.lead.company.name} · Deal review · Repwise`, description: `Coaching findings, timeline, buying group and qualification for ${data.lead.deal.name}.` }
    : { title: "Deal not found · Repwise" };
}

export default async function DealPage({ params }: Props) {
  const data = await getDealReview((await params).slug);
  if (!data) notFound();
  return <DealReview data={data} />;
}
