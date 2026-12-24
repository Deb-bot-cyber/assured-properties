import type { Metadata } from "next";
import ListingsView from "@/components/ListingsView";

export const metadata: Metadata = { title: "Property to Rent in Windhoek" };

export default async function RentPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  return <ListingsView listingType="rent" heading="Property to Rent" intro="From comfortable homes to practical business premises — filter by location, type, price and bedrooms. Prices are monthly rentals; deposits may apply, so please ask the agent." sp={sp} />;
}
