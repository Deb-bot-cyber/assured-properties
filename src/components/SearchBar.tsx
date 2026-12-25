"use client";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { Search, SlidersHorizontal, MapPin, Building2, Banknote, CircleDollarSign, BedDouble, ChevronDown, Home, KeyRound, X } from "lucide-react";
import { LOCATIONS, PROPERTY_TYPES, NON_RESIDENTIAL_TYPES } from "@/lib/site";
import type { ListingType } from "@/lib/types";

const fieldLabel = "block text-[10px] font-bold uppercase tracking-[0.14em] text-slate-300";
const fieldControl = "w-full bg-transparent text-white font-semibold text-[15px] focus:outline-none placeholder:text-slate-400 min-w-0";
const selectOpts = { className: "text-navy" } as const;

function FieldIcon({ children }: { children: React.ReactNode }) {
  return <span className="grid place-items-center w-10 h-10 rounded-full bg-white text-navy shrink-0 shadow">{children}</span>;
}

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

  const hasFilters = Boolean(location || ptype || minPrice || maxPrice || beds);
  const clearFilters = () => {
    setLocation(""); setPtype(""); setMinPrice(""); setMaxPrice(""); setBeds("");
    router.push(type === "buy" ? "/buy" : "/rent");
  };

  const extra = showFilters ? "flex" : "hidden lg:flex";

  return (
    <form onSubmit={submit} className="rounded-[2rem] lg:rounded-full bg-navy-dark/80 backdrop-blur-xl shadow-2xl shadow-black/30 ring-1 ring-white/25 p-3 sm:p-4" role="search" aria-label="Property search">
      <div className="flex flex-col lg:flex-row lg:items-center gap-3">
        {/* Buy / Rent segmented control + mobile Filters toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="inline-flex bg-white/10 rounded-full p-1" role="group" aria-label="I want to">
            {(["buy", "rent"] as ListingType[]).map(t => (
              <button key={t} type="button" onClick={() => setType(t)} aria-pressed={type === t}
                className={`inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-sm font-bold transition ${type === t ? "bg-white text-navy shadow" : "text-white hover:bg-white/10"}`}>
                {t === "buy" ? <Home className="w-4 h-4" /> : <KeyRound className="w-4 h-4" />}
                {t === "buy" ? "Buy" : "Rent"}
              </button>
            ))}
          </div>
          <button type="button" onClick={() => setShowFilters(!showFilters)} aria-expanded={showFilters}
            className="lg:hidden ml-auto inline-flex items-center gap-1.5 text-sm font-bold text-white bg-white/10 hover:bg-white/20 px-4 py-2.5 rounded-full transition">
            <SlidersHorizontal className="w-4 h-4" /> Filters
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:flex flex-1 lg:divide-x lg:divide-white/10 min-w-0">
          {/* Location */}
          <div className="flex items-center gap-3 px-3 py-2 lg:py-1.5 min-w-0 rounded-full transition hover:bg-white/[0.06] focus-within:bg-white/10 focus-within:ring-1 focus-within:ring-white/30">
            <FieldIcon><MapPin className="w-5 h-5" /></FieldIcon>
            <div className="min-w-0 flex-1">
              <label htmlFor="sb-location" className={fieldLabel}>Location</label>
              <div className="relative">
                <select id="sb-location" className={`${fieldControl} appearance-none pr-5 cursor-pointer`} value={location} onChange={e => setLocation(e.target.value)}>
                  <option value="" {...selectOpts}>All locations</option>
                  {LOCATIONS.map(l => <option key={l} value={l} {...selectOpts}>{l}</option>)}
                </select>
                <ChevronDown className="w-4 h-4 text-slate-300 absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Property type */}
          <div className={`${extra} items-center gap-3 px-3 py-2 lg:py-1.5 min-w-0 rounded-full transition hover:bg-white/[0.06] focus-within:bg-white/10 focus-within:ring-1 focus-within:ring-white/30`}>
            <FieldIcon><Building2 className="w-5 h-5" /></FieldIcon>
            <div className="min-w-0 flex-1">
              <label htmlFor="sb-ptype" className={fieldLabel}>Property type</label>
              <div className="relative">
                <select id="sb-ptype" className={`${fieldControl} appearance-none pr-5 cursor-pointer`} value={ptype} onChange={e => setPtype(e.target.value)}>
                  <option value="" {...selectOpts}>All types</option>
                  {PROPERTY_TYPES.map(t => <option key={t} value={t} {...selectOpts}>{t}</option>)}
                </select>
                <ChevronDown className="w-4 h-4 text-slate-300 absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Min price */}
          <div className={`${extra} items-center gap-3 px-3 py-2 lg:py-1.5 min-w-0 rounded-full transition hover:bg-white/[0.06] focus-within:bg-white/10 focus-within:ring-1 focus-within:ring-white/30`}>
            <FieldIcon><Banknote className="w-5 h-5" /></FieldIcon>
            <div className="min-w-0 flex-1">
              <label htmlFor="sb-min" className={fieldLabel}>Min price (N$)</label>
              <input id="sb-min" type="number" min={0} inputMode="numeric" placeholder="No min" className={fieldControl} value={minPrice} onChange={e => setMinPrice(e.target.value)} />
            </div>
          </div>

          {/* Max price */}
          <div className={`${extra} items-center gap-3 px-3 py-2 lg:py-1.5 min-w-0 rounded-full transition hover:bg-white/[0.06] focus-within:bg-white/10 focus-within:ring-1 focus-within:ring-white/30`}>
            <FieldIcon><CircleDollarSign className="w-5 h-5" /></FieldIcon>
            <div className="min-w-0 flex-1">
              <label htmlFor="sb-max" className={fieldLabel}>Max price (N$)</label>
              <input id="sb-max" type="number" min={0} inputMode="numeric" placeholder="No max" className={fieldControl} value={maxPrice} onChange={e => setMaxPrice(e.target.value)} />
            </div>
          </div>

          {/* Bedrooms (hidden for non-residential types) */}
          {!nonResidential && (
            <div className={`${extra} items-center gap-3 px-3 py-2 lg:py-1.5 min-w-0 rounded-full transition hover:bg-white/[0.06] focus-within:bg-white/10 focus-within:ring-1 focus-within:ring-white/30`}>
              <FieldIcon><BedDouble className="w-5 h-5" /></FieldIcon>
              <div className="min-w-0 flex-1">
                <label htmlFor="sb-beds" className={fieldLabel}>Bedrooms</label>
                <div className="relative">
                  <select id="sb-beds" className={`${fieldControl} appearance-none pr-5 cursor-pointer`} value={beds} onChange={e => setBeds(e.target.value)}>
                    <option value="" {...selectOpts}>Any</option>
                    {[1, 2, 3, 4, 5].map(n => <option key={n} value={n} {...selectOpts}>{n}+</option>)}
                  </select>
                  <ChevronDown className="w-4 h-4 text-slate-300 absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2 shrink-0 w-full lg:w-auto">
          {hasFilters && (
            <button type="button" onClick={clearFilters}
              className="inline-flex items-center gap-1 text-sm font-semibold text-slate-300 hover:text-white px-2 py-2 transition whitespace-nowrap">
              <X className="w-4 h-4" /> Clear
            </button>
          )}
          <button type="submit" className="btn-primary px-7 py-3.5 text-[15px] flex-1 lg:flex-none">
            <Search className="w-5 h-5" /> Search Properties
          </button>
        </div>
      </div>
    </form>
  );
}
