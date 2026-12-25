"use client";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { ArrowUpDown } from "lucide-react";
import Select from "@/components/Select";

/** Listing sort (Brand Guide p.5): newest or price. */
export default function SortSelect() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const value = params.get("sort") ?? "newest";
  return (
    <div className="inline-flex items-center gap-2 text-sm font-semibold text-navy">
      <ArrowUpDown className="w-4 h-4 shrink-0" /> Sort by
      <span className="w-44">
        <Select ariaLabel="Sort listings" value={value}
          buttonClassName="rounded-full border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium shadow-sm hover:border-navy/40 transition"
          onChange={v => {
            const q = new URLSearchParams(params.toString());
            if (v === "newest") q.delete("sort"); else q.set("sort", v);
            router.push(`${pathname}?${q.toString()}`);
          }}
          options={[
            { value: "newest", label: "Newest first" },
            { value: "price-asc", label: "Price: low to high" },
            { value: "price-desc", label: "Price: high to low" },
          ]} />
      </span>
    </div>
  );
}
