"use client";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { Search, SlidersHorizontal, MapPin, Building2, Banknote, CircleDollarSign, BedDouble, ChevronDown, Home, KeyRound, X } from "lucide-react";
import { LOCATIONS, PROPERTY_TYPES, NON_RESIDENTIAL_TYPES } from "@/lib/site";
import type { ListingType } from "@/lib/types";

const fieldLabel = "block text-[10px] font-bold uppercase tracking-[0.14em] text-slate-300 whitespace-nowrap truncate";
const fieldControl = "w-full bg-transparent text-white font-semibold text-[15px] focus:outline-none placeholder:text-slate-400 min-w-0 truncate";
const selectOpts = { className: "text-navy" } as const;
const segment = "flex items-center gap-2.5 min-w-0 rounded-full bg-white/[0.06] ring-1 ring-white/10 px-3 py-2 transition hover:bg-white/[0.09] focus-within:bg-white/10 focus-within:ring-white/40";

function FieldIcon({ children }: { children: React.ReactNode }) {
  return <span className="grid place-items-center w-9 h-9 rounded-full bg-white text-navy shrink-0 shadow">{children}</span>;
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
  const hasFilters = Boolean(location || ptype || minPrice || maxPrice || beds);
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
  const clearFilters = () => {
    setLocation(""); setPtype(""); setMinPrice(""); setMaxPrice(""); setBeds("");
    router.push(type === "buy" ? "/buy" : "/rent");
  };

  const extra = showFilters ? "flex" : "hidden xl:flex";

  return (
    <form onSubmit={submit} className="rounded-[2rem] bg-navy-dark/80 backdrop-blur-xl shadow-2xl shadow-black/30 ring-1 ring-white/25 p-3 sm:p-4" role="search" aria-label="Property search">
      {/* Row 1: Buy/Rent toggle · Clear · Filters (mobile/tablet) */}
      <div className="flex items-center gap-2 px-1 pb-3">
        <div className="inline-flex bg-white/10 rounded-full p-1" role="group" aria-label="I want to">
          {(["buy", "rent"] as ListingType[]).map(t => (
            <button key={t} type="button" onClick={() => setType(t)} aria-pressed={type === t}
              className={`inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-sm font-bold transition ${type === t ? "bg-white text-navy shadow" : "text-white hover:bg-white/10"}`}>
              {t === "buy" ? <Home className="w-4 h-4" /> : <KeyRound className="w-4 h-4" />}
              {t === "buy" ? "Buy" : "Rent"}
            </button>
          ))}
        </div>
        <div className="ml-auto flex items-center gap-1">
          {hasFilters && (
            <button type="button" onClick={clearFilters}
              className="inline-flex items-center gap-1 text-sm font-semibold text-slate-300 hover:text-white px-3 py-2 rounded-full transition whitespace-nowrap">
              <X className="w-4 h-4" /> Clear filters
            </button>
          )}
          <button type="button" onClick={() => setShowFilters(!showFilters)} aria-expanded={showFilters}
            className="xl:hidden inline-flex items-center gap-1.5 text-sm font-bold text-white bg-white/10 hover:bg-white/20 px-4 py-2.5 rounded-full transition">
            <SlidersHorizontal className="w-4 h-4" /> Filters
          </button>
        </div>
      </div>

      {/* Row 2: fields + search button */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:flex gap-2 xl:gap-2.5 xl:items-center">
        <div className={`${segment} xl:flex-1`}>
          <FieldIcon><MapPin className="w-[18px] h-[18px]" /></FieldIcon>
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

        <div className={`${segment} ${extra} xl:flex-1`}>
          <FieldIcon><Building2 className="w-[18px] h-[18px]" /></FieldIcon>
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

        <div className={`${segment} ${extra} xl:flex-1`}>
          <FieldIcon><Banknote className="w-[18px] h-[18px]" /></FieldIcon>
          <div className="min-w-0 flex-1">
            <label htmlFor="sb-min" className={fieldLabel}>Min price (N$)</label>
            <input id="sb-min" type="number" min={0} inputMode="numeric" placeholder="No min" className={fieldControl} value={minPrice} onChange={e => setMinPrice(e.target.value)} />
          </div>
        </div>

        <div className={`${segment} ${extra} xl:flex-1`}>
          <FieldIcon><CircleDollarSign className="w-[18px] h-[18px]" /></FieldIcon>
          <div className="min-w-0 flex-1">
            <label htmlFor="sb-max" className={fieldLabel}>Max price (N$)</label>
            <input id="sb-max" type="number" min={0} inputMode="numeric" placeholder="No max" className={fieldControl} value={maxPrice} onChange={e => setMaxPrice(e.target.value)} />
          </div>
        </div>

        {!nonResidential && (
          <div className={`${segment} ${extra} xl:flex-1`}>
            <FieldIcon><BedDouble className="w-[18px] h-[18px]" /></FieldIcon>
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

        <button type="submit" className="btn-primary px-7 py-3.5 text-[15px] col-span-2 md:col-span-3 xl:col-span-1 xl:shrink-0">
          <Search className="w-5 h-5" /> Search Properties
        </button>
      </div>
    </form>
  );
}
