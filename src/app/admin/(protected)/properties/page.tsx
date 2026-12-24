import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Plus } from "lucide-react";
import { readStore } from "@/lib/store";
import { formatPrice, formatDate, statusLabel } from "@/lib/format";
import { PropertyRowActions } from "@/components/AdminActions";

export const metadata: Metadata = { title: "Listings", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

const pubCls: Record<string, string> = { published: "bg-emerald-100 text-emerald-800", draft: "bg-amber-100 text-amber-800", archived: "bg-slate-200 text-slate-600" };

export default function AdminPropertiesPage() {
  const list = [...readStore().properties].sort((a, b) => +new Date(b.updatedAt) - +new Date(a.updatedAt));
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div>
          <h1 className="font-serif text-3xl font-bold text-navy">Listings</h1>
          <p className="text-slate-500 text-sm mt-1">Publication state (Draft / Published / Archived) controls public visibility, separately from market status.</p>
        </div>
        <Link href="/admin/properties/new" className="inline-flex items-center gap-2 bg-gold hover:bg-gold-dark text-white font-bold px-5 py-3 rounded-lg">
          <Plus className="w-5 h-5" /> Add Property
        </Link>
      </div>
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm min-w-[820px]">
            <thead>
              <tr className="bg-navy text-white text-left">
                <th className="px-4 py-3.5 text-xs font-bold uppercase tracking-wider">Photo</th>
                <th className="px-4 py-3.5 text-xs font-bold uppercase tracking-wider">Property</th>
                <th className="px-4 py-3.5 text-xs font-bold uppercase tracking-wider">Location</th>
                <th className="px-4 py-3.5 text-xs font-bold uppercase tracking-wider">Price</th>
                <th className="px-4 py-3.5 text-xs font-bold uppercase tracking-wider">Status</th>
                <th className="px-4 py-3.5 text-xs font-bold uppercase tracking-wider">Publication</th>
                <th className="px-4 py-3.5 text-xs font-bold uppercase tracking-wider">Updated</th>
                <th className="px-4 py-3.5 text-xs font-bold uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {list.map(p => (
                <tr key={p.id} className="even:bg-sand/70 hover:bg-[#e8eef7] align-middle transition-colors">
                  <td className="px-4 py-3.5">
                    <span className="relative block w-16 h-11 rounded-md overflow-hidden bg-slate-100">
                      {p.images.find(i => i.url)?.url
                        ? <Image src={p.images.find(i => i.url)!.url} alt="" fill sizes="64px" className="object-cover" />
                        : <span className="grid place-items-center h-full text-[10px] text-slate-400">No photo</span>}
                    </span>
                  </td>
                  <td className="px-4 py-3.5">
                    <span className="font-semibold text-navy">{p.title}</span>
                    <span className="block text-xs text-slate-500">{p.reference} · {p.listingType === "buy" ? "Buy" : "Rent"} · {p.type}{p.featured ? " · ★ Featured" : ""}</span>
                  </td>
                  <td className="px-4 py-3.5 text-slate-600">{p.location}</td>
                  <td className="px-4 py-3.5 font-semibold text-navy whitespace-nowrap">{formatPrice(p.price)}{p.listingType === "rent" ? "/mo" : ""}</td>
                  <td className="px-4 py-3.5"><span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-sand text-navy whitespace-nowrap">{statusLabel[p.status]}</span></td>
                  <td className="px-4 py-3.5"><span className={`px-2.5 py-1 rounded-full text-xs font-semibold whitespace-nowrap ${pubCls[p.publication]}`}>{statusLabel[p.publication]}</span></td>
                  <td className="px-4 py-3.5 text-slate-500 whitespace-nowrap">{formatDate(p.updatedAt)}</td>
                  <td className="px-4 py-3.5"><PropertyRowActions p={p} /></td>
                </tr>
              ))}
              {!list.length && <tr><td colSpan={8} className="px-4 py-8 text-center text-slate-500">No properties yet. Add your first listing.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
