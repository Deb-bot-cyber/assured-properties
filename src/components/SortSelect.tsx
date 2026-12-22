"use client";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { ArrowUpDown } from "lucide-react";

/** Listing sort (Brand Guide p.5): newest or price. */
export default function SortSelect() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const value = params.get("sort") ?? "newest";
  return (
    <label className="inline-flex items-center gap-2 text-sm font-semibold text-navy">
      <ArrowUpDown className="w-4 h-4" /> Sort by
      <select aria-label="Sort listings" value={value} className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-gold"
        onChange={e => {
          const q = new URLSearchParams(params.toString());
          if (e.target.value === "newest") q.delete("sort"); else q.set("sort", e.target.value);
          router.push(`${pathname}?${q.toString()}`);
        }}>
        <option value="newest">Newest first</option>
        <option value="price-asc">Price: low to high</option>
        <option value="price-desc">Price: high to low</option>
      </select>
    </label>
  );
}
