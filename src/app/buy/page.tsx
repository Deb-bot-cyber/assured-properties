import type { Metadata } from "next";
import ListingsView from "@/components/ListingsView";

export const metadata: Metadata = { title: "Property for Sale in Windhoek" };

export default function BuyPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  return <BuyInner searchParams={searchParams} />;
}
async function BuyInner({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  return <ListingsView listingType="buy" heading="Property for Sale" intro="Finding the right property starts with understanding what matters to you. Filter by location, type, price and bedrooms — then request a viewing." sp={sp} />;
}
