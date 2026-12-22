import type { Metadata } from "next";
import Link from "next/link";
import { Building2, Tag, KeyRound, Mail, CalendarClock, Plus, FileEdit } from "lucide-react";
import { getAdminCounts } from "@/lib/actions";
import { readStore } from "@/lib/store";
import { formatDateTime } from "@/lib/format";

export const metadata: Metadata = { title: "Dashboard", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const c = await getAdminCounts();
  const s = readStore();
  const recent = [
    ...s.enquiries.map(e => ({ kind: "Enquiry" as const, label: e.propertyTitle ?? (e.type === "sell" ? `Sell lead — ${e.location ?? ""}` : e.type === "management" ? `Management — ${e.location ?? ""}` : "General enquiry"), who: e.name, at: e.createdAt, href: "/admin/enquiries" })),
    ...s.viewings.map(v => ({ kind: "Viewing" as const, label: v.propertyTitle, who: v.name, at: v.createdAt, href: "/admin/viewings" })),
  ].sort((a, b) => +new Date(b.at) - +new Date(a.at)).slice(0, 6);

  const cards = [
    { Icon: Building2, label: "Active Properties", value: c.active, href: "/admin/properties" },
    { Icon: Tag, label: "Under Offer", value: c.underOffer, href: "/admin/properties" },
    { Icon: KeyRound, label: "Sold / Rented", value: c.soldRented, href: "/admin/properties" },
    { Icon: FileEdit, label: "Drafts", value: c.drafts, href: "/admin/properties" },
    { Icon: Mail, label: "New Enquiries", value: c.newEnquiries, href: "/admin/enquiries" },
    { Icon: CalendarClock, label: "New Viewing Requests", value: c.newViewings, href: "/admin/viewings" },
  ];
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div>
          <h1 className="font-serif text-3xl font-bold text-navy">Dashboard</h1>
          <p className="text-slate-500 text-sm mt-1">What needs your attention today.</p>
        </div>
        <Link href="/admin/properties/new" className="inline-flex items-center gap-2 bg-gold hover:bg-gold-dark text-white font-bold px-5 py-3 rounded-lg">
          <Plus className="w-5 h-5" /> Add Property
        </Link>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
        {cards.map(({ Icon, label, value, href }) => (
          <Link key={label} href={href} className="bg-white border border-slate-200 rounded-2xl p-5 hover:shadow-md transition">
            <Icon className="w-6 h-6 text-gold-dark" />
            <p className="text-3xl font-bold text-navy mt-2">{value}</p>
            <p className="text-sm text-slate-500">{label}</p>
          </Link>
        ))}
      </div>
      <section className="bg-white border border-slate-200 rounded-2xl mt-6 overflow-hidden" aria-label="Latest activity">
        <h2 className="font-serif text-lg font-bold text-navy px-5 py-4 border-b border-slate-100">Latest activity</h2>
        {recent.length ? (
          <ul className="divide-y divide-slate-100">
            {recent.map((r, i) => (
              <li key={i} className="px-5 py-3 flex flex-wrap items-center gap-3 text-sm">
                <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${r.kind === "Viewing" ? "bg-navy text-white" : "bg-sand text-navy"}`}>{r.kind}</span>
                <Link href={r.href} className="font-medium text-navy hover:underline">{r.label}</Link>
                <span className="text-slate-500">— {r.who}</span>
                <span className="ml-auto text-slate-400">{formatDateTime(r.at)}</span>
              </li>
            ))}
          </ul>
        ) : <p className="px-5 py-6 text-sm text-slate-500">No enquiries or viewing requests yet.</p>}
      </section>
    </div>
  );
}
