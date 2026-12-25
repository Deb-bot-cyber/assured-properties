"use client";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { Search, SlidersHorizontal, MapPin, Building2, CircleDollarSign, BedDouble, Home, KeyRound, X } from "lucide-react";
import Select from "@/components/Select";
import { LOCATIONS, PROPERTY_TYPES, NON_RESIDENTIAL_TYPES } from "@/lib/site";
import type { ListingType } from "@/lib/types";

const fieldLabel = "block text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400 whitespace-nowrap truncate";
const fieldControl = "w-full bg-transparent text-navy font-semibold text-[15px] focus:outline-none placeholder:text-slate-400 min-w-0 truncate";
const segment = "flex items-center gap-2.5 min-w-0 rounded-full bg-slate-50 ring-1 ring-slate-200 px-3 py-2 transition hover:bg-slate-100 focus-within:bg-white focus-within:ring-gold/60 focus-within:shadow-sm";

function FieldIcon({ children }: { children: React.ReactNode }) {
  return <span className="grid place-items-center w-9 h-9 rounded-full bg-navy text-white shrink-0 shadow-sm">{children}</span>;
}

/** Single-field price ranges (aligned with the demand brackets in the Launch Brief). */
interface PriceRange { label: string; min: number; max?: number }
const BUY_RANGES: PriceRange[] = [
  { label: "Below N$1m", min: 0, max: 1_000_000 },
  { label: "N$1m – N$1.5m", min: 1_000_000, max: 1_500_000 },
  { label: "N$1.5m – N$2m", min: 1_500_000, max: 2_000_000 },
  { label: "N$2m – N$3m", min: 2_000_000, max: 3_000_000 },
  { label: "N$3m and above", min: 3_000_000 },
];
const RENT_RANGES: PriceRange[] = [
  { label: "Below N$5,000", min: 0, max: 5_000 },
  { label: "N$5,000 – N$8,000", min: 5_000, max: 8_000 },
  { label: "N$8,000 – N$12,000", min: 8_000, max: 12_000 },
  { label: "N$12,000 – N$18,000", min: 12_000, max: 18_000 },
  { label: "N$18,000 and above", min: 18_000 },
];
const rangesFor = (t: ListingType) => (t === "buy" ? BUY_RANGES : RENT_RANGES);
const rangeValue = (r: PriceRange) => `${r.min}-${r.max ?? ""}`;

export default function SearchBar({ defaultType = "buy", compact = false }: { defaultType?: ListingType; compact?: boolean }) {
  const router = useRouter();
  const params = useSearchParams();
  const initialType = (params.get("type") as ListingType) || defaultType;
  const [type, setType] = useState<ListingType>(initialType);
  const [showFilters, setShowFilters] = useState(!compact);
  const [location, setLocation] = useState(params.get("location") ?? "");
  const [ptype, setPtype] = useState(params.get("propertyType") ?? "");
  const [beds, setBeds] = useState(params.get("bedrooms") ?? "");
  const [priceRange, setPriceRange] = useState(() => {
    const min = params.get("minPrice") ?? "", max = params.get("maxPrice") ?? "";
    const found = rangesFor(initialType).find(r => String(r.min) === min && String(r.max ?? "") === max);
    return found ? rangeValue(found) : "";
  });

  const nonResidential = NON_RESIDENTIAL_TYPES.includes(ptype);
  const hasFilters = Boolean(location || ptype || priceRange || beds);
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = new URLSearchParams();
    q.set("type", type);
    if (location) q.set("location", location);
    if (ptype) q.set("propertyType", ptype);
    const sel = rangesFor(type).find(r => rangeValue(r) === priceRange);
    if (sel) {
      if (sel.min > 0) q.set("minPrice", String(sel.min));
      if (sel.max) q.set("maxPrice", String(sel.max));
    }
    if (beds && !nonResidential) q.set("bedrooms", beds);
    router.push(`${type === "buy" ? "/buy" : "/rent"}?${q.toString()}`);
  };
  const clearFilters = () => {
    setLocation(""); setPtype(""); setPriceRange(""); setBeds("");
    router.push(type === "buy" ? "/buy" : "/rent");
  };

  const extra = showFilters ? "flex" : "hidden xl:flex";

  return (
    <form onSubmit={submit} className="rounded-[2rem] bg-white shadow-2xl shadow-slate-900/25 ring-1 ring-slate-200 p-3 sm:p-4" role="search" aria-label="Property search">
      {/* Row 1: Buy/Rent toggle · Clear · Filters (mobile/tablet) */}
      <div className="flex items-center gap-2 px-1 pb-3">
        <div className="inline-flex bg-slate-100 rounded-full p-1" role="group" aria-label="I want to">
          {(["buy", "rent"] as ListingType[]).map(t => (
            <button key={t} type="button" onClick={() => { setType(t); setPriceRange(""); }} aria-pressed={type === t}
              className={`inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-sm font-bold transition ${type === t ? "bg-navy text-white shadow" : "text-slate-600 hover:text-navy"}`}>
              {t === "buy" ? <Home className="w-4 h-4" /> : <KeyRound className="w-4 h-4" />}
              {t === "buy" ? "Buy" : "Rent"}
            </button>
          ))}
        </div>
        <div className="ml-auto flex items-center gap-1">
          {hasFilters && (
            <button type="button" onClick={clearFilters}
              className="inline-flex items-center gap-1 text-sm font-semibold text-slate-500 hover:text-gold-dark px-3 py-2 rounded-full transition whitespace-nowrap">
              <X className="w-4 h-4" /> Clear filters
            </button>
          )}
          <button type="button" onClick={() => setShowFilters(!showFilters)} aria-expanded={showFilters}
            className="xl:hidden inline-flex items-center gap-1.5 text-sm font-bold text-navy bg-slate-100 hover:bg-slate-200 px-4 py-2.5 rounded-full transition">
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
            <Select id="sb-location" variant="light" ariaLabel="Location" value={location} onChange={setLocation}
              options={[{ value: "", label: "All locations" }, ...LOCATIONS.map(l => ({ value: l, label: l }))]} />
          </div>
        </div>

        <div className={`${segment} ${extra} xl:flex-1`}>
          <FieldIcon><Building2 className="w-[18px] h-[18px]" /></FieldIcon>
          <div className="min-w-0 flex-1">
            <label htmlFor="sb-ptype" className={fieldLabel}>Property type</label>
            <Select id="sb-ptype" variant="light" ariaLabel="Property type" value={ptype} onChange={setPtype}
              options={[{ value: "", label: "All types" }, ...PROPERTY_TYPES.map(t => ({ value: t, label: t }))]} />
          </div>
        </div>

        <div className={`${segment} ${extra} xl:flex-1`}>
          <FieldIcon><CircleDollarSign className="w-[18px] h-[18px]" /></FieldIcon>
          <div className="min-w-0 flex-1">
            <label htmlFor="sb-price" className={fieldLabel}>Price range</label>
            <Select id="sb-price" variant="light" ariaLabel="Price range" value={priceRange} onChange={setPriceRange}
              options={[{ value: "", label: "Any price" }, ...rangesFor(type).map(r => ({ value: rangeValue(r), label: r.label }))]} />
          </div>
        </div>

        {!nonResidential && (
          <div className={`${segment} ${extra} xl:flex-1`}>
            <FieldIcon><BedDouble className="w-[18px] h-[18px]" /></FieldIcon>
            <div className="min-w-0 flex-1">
              <label htmlFor="sb-beds" className={fieldLabel}>Bedrooms</label>
              <Select id="sb-beds" variant="light" ariaLabel="Bedrooms" value={beds} onChange={setBeds}
                options={[{ value: "", label: "Any" }, ...[1, 2, 3, 4, 5].map(n => ({ value: String(n), label: `${n}+` }))]} />
            </div>
          </div>
        )}

        <div className="flex items-center gap-2 col-span-2 md:col-span-3 xl:col-span-1 xl:shrink-0">
          {hasFilters && (
            <button type="button" onClick={clearFilters}
              className="inline-flex items-center gap-1 text-sm font-semibold text-slate-500 hover:text-gold-dark px-2 py-2 transition whitespace-nowrap">
              <X className="w-4 h-4" /> Clear
            </button>
          )}
          <button type="submit" className="btn-primary px-7 py-3.5 text-[15px] flex-1 xl:flex-none">
            <Search className="w-5 h-5" /> Search Properties
          </button>
        </div>
      </div>
    </form>
  );
}
