import type { Metadata } from "next";
import Link from "next/link";
import { readStore } from "@/lib/store";
import { formatDateTime } from "@/lib/format";
import { ViewingStatusSelect } from "@/components/AdminActions";

export const metadata: Metadata = { title: "Viewing Requests", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default function ViewingsPage() {
  const list = [...readStore().viewings].sort((a, b) => +new Date(b.dateTime) - +new Date(a.dateTime));
  return (
    <div>
      <h1 className="font-serif text-3xl font-bold text-navy">Viewing Requests</h1>
      <p className="text-slate-500 text-sm mt-1 mb-5">High-intent leads from property pages. Confirm by phone or WhatsApp.</p>
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm min-w-[860px]">
            <thead><tr className="bg-navy text-white text-left">
              <th className="px-4 py-3.5 text-xs font-bold uppercase tracking-wider">Property</th><th className="px-4 py-3.5 text-xs font-bold uppercase tracking-wider">Customer</th>
              <th className="px-4 py-3.5 text-xs font-bold uppercase tracking-wider">Phone</th><th className="px-4 py-3.5 text-xs font-bold uppercase tracking-wider">Requested Date</th>
              <th className="px-4 py-3.5 text-xs font-bold uppercase tracking-wider">Message</th><th className="px-4 py-3.5 text-xs font-bold uppercase tracking-wider">Status</th>
            </tr></thead>
            <tbody className="divide-y divide-slate-100">
              {list.map(v => (
                <tr key={v.id} className="align-top even:bg-sand/70 hover:bg-[#e8eef7] transition-colors">
                  <td className="px-4 py-3.5"><Link href={`/admin/properties/${v.propertyId}/edit`} className="text-navy font-medium hover:underline">{v.propertyTitle}</Link>{(v.propertyReference || v.source) && <span className="block text-xs text-slate-400 mt-0.5">{[v.propertyReference, v.source].filter(Boolean).join(" · ")}</span>}</td>
                  <td className="px-4 py-3.5 font-semibold text-navy whitespace-nowrap">{v.name}{v.email && <a href={`mailto:${v.email}`} className="block font-normal text-xs text-slate-500 hover:underline">{v.email}</a>}</td>
                  <td className="px-4 py-3.5 whitespace-nowrap"><a href={`tel:${v.phone.replace(/\s/g, "")}`} className="text-navy font-medium hover:underline">{v.phone}</a></td>
                  <td className="px-4 py-3.5 text-slate-600 whitespace-nowrap">{formatDateTime(v.dateTime)}</td>
                  <td className="px-4 py-3.5 text-slate-600 max-w-64">{v.message || "—"}</td>
                  <td className="px-4 py-3.5"><ViewingStatusSelect id={v.id} status={v.status} /></td>
                </tr>
              ))}
              {!list.length && <tr><td colSpan={6} className="px-4 py-8 text-center text-slate-500">No viewing requests yet. They’ll appear here when visitors book from a property page.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
