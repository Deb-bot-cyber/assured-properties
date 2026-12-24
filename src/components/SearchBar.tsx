"use client";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { LOCATIONS, PROPERTY_TYPES, NON_RESIDENTIAL_TYPES } from "@/lib/site";
import type { ListingType } from "@/lib/types";

const selectCls = "w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-gold";
const labelCls = "block text-xs font-semibold uppercase tracking-wide text-slate-500 mb-1.5";

export default function SearchBar({ defaultType = "buy", compact = false }: { defaultType?: ListingType; compact?: boolean }) {
  const router = useRouter();
  const params = useSearchParams();
  const [type, setType] = useState<ListingType>((params.get("type") as ListingType) || defaultType);
  const [showFilters, setShowFilters] = useState(!compact);
  const [location, setLocation] = useState(params.get("location") ?? "");
  const [ptype, setPtype] = useState(params.get("propertyType") ?? "");
  const [minPrice, setMinPrice] = useState(params.get("minPrice") ?? "");
  const [maxPrice, setMaxPrice] = useState(params.get("maxPrice") ?? "");
  const [beds, setBeds] = useState(params.get("bedrooms") ?? "");

  const nonResidential = NON_RESIDENTIAL_TYPES.includes(ptype);
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = new URLSearchParams();
    q.set("type", type);
    if (location) q.set("location", location);
    if (ptype) q.set("propertyType", ptype);
    if (minPrice) q.set("minPrice", minPrice);
    if (maxPrice) q.set("maxPrice", maxPrice);
    if (beds && !nonResidential) q.set("bedrooms", beds);
    router.push(`${type === "buy" ? "/buy" : "/rent"}?${q.toString()}`);
  };

  return (
    <form onSubmit={submit} className="bg-white rounded-2xl shadow-2xl shadow-black/25 ring-1 ring-black/5 p-4 sm:p-5 transition focus-within:ring-2 focus-within:ring-gold/60" role="search" aria-label="Property search">
      <div className="flex flex-wrap items-center gap-2 mb-4">
        <span className="text-xs font-semibold uppercase tracking-wide text-slate-500 mr-1">I want to</span>
        {(["buy", "rent"] as ListingType[]).map(t => (
          <button key={t} type="button" onClick={() => setType(t)} aria-pressed={type === t}
            className={`px-5 py-2 rounded-full text-sm font-semibold transition ${type === t ? "bg-navy text-white" : "bg-sand text-navy hover:bg-slate-200"}`}>
            {t === "buy" ? "Buy" : "Rent"}
          </button>
        ))}
        <button type="button" onClick={() => setShowFilters(!showFilters)} className="ml-auto md:hidden inline-flex items-center gap-1.5 text-sm font-semibold text-navy px-3 py-2 rounded-md bg-sand">
          <SlidersHorizontal className="w-4 h-4" /> Filters
        </button>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 items-end">
        <div>
          <label htmlFor="sb-location" className={labelCls}>Location</label>
          <select id="sb-location" className={selectCls} value={location} onChange={e => setLocation(e.target.value)}>
            <option value="">All locations</option>
            {LOCATIONS.map(l => <option key={l} value={l}>{l}</option>)}
          </select>
        </div>
        <div className={showFilters ? "" : "hidden md:block"}>
          <label htmlFor="sb-ptype" className={labelCls}>Property type</label>
          <select id="sb-ptype" className={selectCls} value={ptype} onChange={e => setPtype(e.target.value)}>
            <option value="">All types</option>
            {PROPERTY_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
        <div className={showFilters ? "" : "hidden md:block"}>
          <label htmlFor="sb-min" className={labelCls}>Min price (N$)</label>
          <input id="sb-min" type="number" min={0} inputMode="numeric" placeholder="No min" className={selectCls} value={minPrice} onChange={e => setMinPrice(e.target.value)} />
        </div>
        <div className={showFilters ? "" : "hidden md:block"}>
          <label htmlFor="sb-max" className={labelCls}>Max price (N$)</label>
          <input id="sb-max" type="number" min={0} inputMode="numeric" placeholder="No max" className={selectCls} value={maxPrice} onChange={e => setMaxPrice(e.target.value)} />
        </div>
        {!nonResidential && (
          <div className={showFilters ? "" : "hidden md:block"}>
            <label htmlFor="sb-beds" className={labelCls}>Bedrooms</label>
            <select id="sb-beds" className={selectCls} value={beds} onChange={e => setBeds(e.target.value)}>
              <option value="">Any</option>
              {[1, 2, 3, 4, 5].map(n => <option key={n} value={n}>{n}+</option>)}
            </select>
          </div>
        )}
      </div>
      <button type="submit" className="mt-4 w-full md:w-auto inline-flex justify-center items-center gap-2 bg-gold hover:bg-gold-dark text-white font-bold px-8 py-3 rounded-lg text-base shadow-lg shadow-gold/25 transition hover:-translate-y-0.5 active:translate-y-0">
        <Search className="w-5 h-5" /> Search Properties
      </button>
    </form>
  );
}
