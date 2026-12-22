import { Suspense } from "react";
import { SearchX } from "lucide-react";
import SearchBar from "./SearchBar";
import PropertyCard from "./PropertyCard";
import SortSelect from "./SortSelect";
import { searchProperties } from "@/lib/store";
import type { ListingType } from "@/lib/types";

export default function ListingsView({ listingType, heading, intro, sp }: {
  listingType: ListingType; heading: string; intro: string;
  sp: Record<string, string | string[] | undefined>;
}) {
  const get = (k: string) => typeof sp[k] === "string" ? sp[k] as string : "";
  const results = searchProperties({
    listingType,
    location: get("location") || undefined,
    type: get("propertyType") || undefined,
    minPrice: get("minPrice") ? Number(get("minPrice")) : undefined,
    maxPrice: get("maxPrice") ? Number(get("maxPrice")) : undefined,
    bedrooms: get("bedrooms") ? Number(get("bedrooms")) : undefined,
    sort: (get("sort") as "newest" | "price-asc" | "price-desc") || undefined,
  });
  const filtered = [get("location"), get("propertyType"), get("minPrice"), get("maxPrice"), get("bedrooms")].some(Boolean);
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8 pb-16">
      <h1 className="font-serif text-3xl sm:text-4xl font-bold text-navy">{heading}</h1>
      <p className="text-slate-600 mt-2 max-w-2xl">{intro}</p>
      <div className="mt-6">
        <Suspense fallback={<div className="bg-white rounded-2xl p-5 text-slate-500 text-sm">Loading search…</div>}>
          <SearchBar defaultType={listingType} compact />
        </Suspense>
      </div>
      <div className="mt-8 mb-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-slate-600" role="status">
          {results.length} {results.length === 1 ? "property" : "properties"} found{filtered ? " for your search" : ""}
        </p>
        <Suspense fallback={null}><SortSelect /></Suspense>
      </div>
      {results.length ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {results.map(p => <PropertyCard key={p.id} p={p} />)}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <SearchX className="w-10 h-10 mx-auto text-slate-400" />
          <h2 className="font-semibold text-navy text-lg mt-3">No properties match your search</h2>
          <p className="text-slate-500 text-sm mt-1">Try widening your price range or choosing another location.</p>
          <a href={listingType === "buy" ? "/buy" : "/rent"} className="inline-block mt-4 bg-navy text-white font-semibold px-5 py-2.5 rounded-lg">Clear filters</a>
        </div>
      )}
    </div>
  );
}
