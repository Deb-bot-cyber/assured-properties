import type { Metadata } from "next";
import Link from "next/link";
import { SearchX } from "lucide-react";
import PropertyCard from "@/components/PropertyCard";
import { searchProperties } from "@/lib/store";

export const metadata: Metadata = { title: "All Properties" };

/** All-properties view linked from “View all properties” (Launch Brief 02). */
export default function AllPropertiesPage() {
  const results = searchProperties();
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8 pb-16">
      <h1 className="font-serif text-3xl sm:text-4xl font-bold text-navy">All Properties</h1>
      <p className="text-slate-600 mt-2">Every available home for sale and rent, in one place.</p>
      <div className="flex flex-wrap gap-2 mt-5">
        <Link href="/buy" className="bg-navy text-white font-bold px-5 py-2.5 rounded-lg text-sm">View sale listings</Link>
        <Link href="/rent" className="border-2 border-navy text-navy font-bold px-5 py-2.5 rounded-lg text-sm">View rental listings</Link>
        <Link href="/demand" className="border-2 border-gold text-gold-dark font-bold px-5 py-2.5 rounded-lg text-sm">See who is looking</Link>
      </div>
      <p className="mt-8 mb-4 text-sm text-slate-600" role="status">{results.length} {results.length === 1 ? "property" : "properties"} available</p>
      {results.length ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {results.map(p => <PropertyCard key={p.id} p={p} />)}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <SearchX className="w-10 h-10 mx-auto text-slate-400" />
          <h2 className="font-semibold text-navy text-lg mt-3">New listings are on the way</h2>
          <p className="text-slate-500 text-sm mt-1">Verified listings are being prepared. Tell us what you need and we’ll be in touch.</p>
          <div className="flex flex-wrap justify-center gap-2 mt-4">
            <Link href="/requirements" className="bg-navy text-white font-semibold px-5 py-2.5 rounded-lg">Tell Us What You Need</Link>
            <Link href="/buyer-registration" className="border-2 border-navy text-navy font-semibold px-5 py-2.5 rounded-lg">Already Pre-Approved?</Link>
            <Link href="/renter-registration" className="border-2 border-gold text-gold-dark font-semibold px-5 py-2.5 rounded-lg">Find My Next Home</Link>
          </div>
        </div>
      )}
    </div>
  );
}
