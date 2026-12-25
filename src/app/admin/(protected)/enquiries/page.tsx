import type { Metadata } from "next";
import Link from "next/link";
import { readStore } from "@/lib/store";
import { formatPrice, formatDateTime } from "@/lib/format";
import { EnquiryStatusSelect } from "@/components/AdminActions";

export const metadata: Metadata = { title: "Enquiries", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function EnquiriesPage({ searchParams }: { searchParams: Promise<{ filter?: string }> }) {
  const { filter } = await searchParams;
  let list = [...readStore().enquiries].sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt));
  if (filter === "sell") list = list.filter(e => e.type === "sell");
  if (filter === "management") list = list.filter(e => e.type === "management");
  if (filter === "property") list = list.filter(e => e.type === "enquiry");

  const tab = (href: string, label: string, active: boolean) => (
    <Link href={href} className={`px-4 py-2 rounded-full text-sm font-semibold ${active ? "bg-navy text-white" : "bg-white border border-slate-300 text-navy"}`}>{label}</Link>
  );

  return (
    <div>
      <h1 className="font-serif text-3xl font-bold text-navy">Ordinary enquiries</h1>
      <p className="text-slate-500 text-sm mt-1 mb-5">Property enquiries from listing pages, general messages, and “Sell Your Property” requests.</p>
      <div className="flex gap-2 mb-5">
        {tab("/admin/enquiries", "All", !filter)}
        {tab("/admin/enquiries?filter=property", "Property enquiries", filter === "property")}
        {tab("/admin/enquiries?filter=sell", "Sell / Let leads", filter === "sell")}
        {tab("/admin/enquiries?filter=management", "Management leads", filter === "management")}
      </div>
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm min-w-[900px]">
            <thead><tr className="bg-navy text-white text-left">
              <th className="px-4 py-3.5 text-xs font-bold uppercase tracking-wider">Name</th><th className="px-4 py-3.5 text-xs font-bold uppercase tracking-wider">Property / Lead</th>
              <th className="px-4 py-3.5 text-xs font-bold uppercase tracking-wider">Phone</th><th className="px-4 py-3.5 text-xs font-bold uppercase tracking-wider">Email</th>
              <th className="px-4 py-3.5 text-xs font-bold uppercase tracking-wider">Date</th><th className="px-4 py-3.5 text-xs font-bold uppercase tracking-wider">Type</th>
              <th className="px-4 py-3.5 text-xs font-bold uppercase tracking-wider">Status</th>
            </tr></thead>
            <tbody className="divide-y divide-slate-100">
              {list.map(e => (
                <tr key={e.id} className="align-top even:bg-sand/70 hover:bg-[#e8eef7] transition-colors">
                  <td className="px-4 py-3.5 font-semibold text-navy whitespace-nowrap">{e.name}
                    {e.message && <span className="block font-normal text-xs text-slate-500 max-w-56 whitespace-normal mt-0.5 line-clamp-2">“{e.message}”</span>}</td>
                  <td className="px-4 py-3.5 text-slate-600">
                    {(e.type === "sell" || e.type === "management")
                      ? <>{e.location ?? "—"} · {e.propertyType ?? "Property"}{e.type === "sell" ? ` (${e.intent})` : ""}{e.units ? ` · ${e.units}` : ""}
                          {e.askingPrice && <span className="block text-xs">Asking: {e.askingPrice.startsWith("N") ? e.askingPrice : formatPrice(Number(e.askingPrice.replace(/[^0-9.]/g, "")) || 0)}</span>}</>
                      : e.propertyId ? <Link href={`/admin/properties/${e.propertyId}/edit`} className="text-navy font-medium hover:underline">{e.propertyTitle}</Link> : (e.propertyTitle ?? "General enquiry")}
                    {(e.propertyReference || e.source) && <span className="block text-xs text-slate-400 mt-0.5">{[e.propertyReference, e.source].filter(Boolean).join(" · ")}</span>}
                  </td>
                  <td className="px-4 py-3.5 whitespace-nowrap"><a href={`tel:${e.phone.replace(/\s/g, "")}`} className="text-navy font-medium hover:underline">{e.phone}</a></td>
                  <td className="px-4 py-3.5">{e.email ? <a href={`mailto:${e.email}`} className="text-navy hover:underline break-all">{e.email}</a> : "—"}</td>
                  <td className="px-4 py-3.5 text-slate-500 whitespace-nowrap">{formatDateTime(e.createdAt)}</td>
                  <td className="px-4 py-3.5"><span className={`px-2.5 py-1 rounded-full text-xs font-semibold whitespace-nowrap ${e.type !== "enquiry" ? "bg-gold/10 text-gold-dark" : "bg-sand text-navy"}`}>{e.type === "sell" ? "Sell lead" : e.type === "management" ? "Management" : "Enquiry"}</span></td>
                  <td className="px-4 py-3.5"><EnquiryStatusSelect id={e.id} status={e.status} /></td>
                </tr>
              ))}
              {!list.length && <tr><td colSpan={7} className="px-4 py-8 text-center text-slate-500">No records here yet.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
