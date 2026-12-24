import type { Metadata } from "next";
import { Download, FileSpreadsheet, ShieldCheck, KeyRound, Mail, CalendarClock } from "lucide-react";
import { getSessionEmail } from "@/lib/auth";
import { DEMAND_SUPPRESS_BELOW, DEMAND_STALE_DAYS, readStore } from "@/lib/store";

export const metadata: Metadata = { title: "Settings", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

/** Admin settings per Launch Brief 05: account, demand rules, ordinary-lead exports, handover notes. */
export default async function AdminSettingsPage() {
  const email = await getSessionEmail();
  const s = readStore();
  return (
    <div>
      <h1 className="font-serif text-3xl font-bold text-navy">Settings</h1>
      <p className="text-slate-500 text-sm mt-1 mb-6">Account, publishing rules and lead exports.</p>

      <div className="grid gap-5 md:grid-cols-2">
        <section className="bg-white border border-slate-200 rounded-2xl p-6" aria-label="Signed-in account">
          <h2 className="flex items-center gap-2 font-serif text-lg font-bold text-navy"><ShieldCheck className="w-5 h-5 text-gold" /> Signed-in account</h2>
          <dl className="mt-4 space-y-3 text-sm">
            <div className="flex justify-between gap-4"><dt className="text-slate-500">Email</dt><dd className="font-semibold text-navy break-all text-right">{email}</dd></div>
            <div className="flex justify-between gap-4"><dt className="text-slate-500">Access level</dt><dd className="font-semibold text-navy">Manager (full admin)</dd></div>
            <div className="flex justify-between gap-4"><dt className="text-slate-500">Properties</dt><dd className="font-semibold text-navy">{s.properties.length} listings</dd></div>
            <div className="flex justify-between gap-4"><dt className="text-slate-500">Ordinary leads stored</dt><dd className="font-semibold text-navy">{s.enquiries.length} enquiries · {s.viewings.length} viewings</dd></div>
          </dl>
          <p className="flex gap-2 text-xs text-slate-400 mt-4"><KeyRound className="w-4 h-4 shrink-0" /> Passwords are changed by updating the server environment variables (`ADMIN_EMAIL` / `ADMIN_PASSWORD`) and restarting/redeploying — they are never stored or shown in the dashboard.</p>
        </section>

        <section className="bg-white border border-slate-200 rounded-2xl p-6" aria-label="Demand publishing rules">
          <h2 className="font-serif text-lg font-bold text-navy">Demand publishing rules</h2>
          <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
            <li>• Only anonymous totals and price brackets are published — never client names or documents.</li>
            <li>• Categories under <strong className="text-navy">{DEMAND_SUPPRESS_BELOW}</strong> are withheld from the public breakdown.</li>
            <li>• Snapshots older than <strong className="text-navy">{DEMAND_STALE_DAYS} days</strong> are hidden automatically as stale.</li>
            <li>• Each active client/household counts once; buyers must hold a verified, unexpired pre-approval.</li>
          </ul>
          <a href="/admin/demand" className="inline-block mt-4 font-bold text-gold hover:text-gold-dark text-sm">Open Demand figures →</a>
        </section>

        <section className="bg-white border border-slate-200 rounded-2xl p-6 md:col-span-2" aria-label="Export ordinary leads">
          <h2 className="flex items-center gap-2 font-serif text-lg font-bold text-navy"><FileSpreadsheet className="w-5 h-5 text-gold" /> Export ordinary leads (CSV)</h2>
          <p className="text-sm text-slate-600 mt-2">
            Downloads the leads stored in this admin panel. Pre-approved buyer and rental-seeker registrations are
            <strong className="text-navy"> email-only</strong> — they are never saved on the website, so they cannot be exported here.
          </p>
          <div className="flex flex-wrap gap-2 mt-4">
            <a href="/api/admin/export?type=enquiries" className="inline-flex items-center gap-2 bg-navy hover:bg-navy-light text-white font-bold px-4 py-2.5 rounded-lg text-sm">
              <Download className="w-4 h-4" /> <Mail className="w-4 h-4" /> Enquiries CSV
            </a>
            <a href="/api/admin/export?type=viewings" className="inline-flex items-center gap-2 border-2 border-navy text-navy hover:bg-navy hover:text-white font-bold px-4 py-2.5 rounded-lg text-sm transition">
              <Download className="w-4 h-4" /> <CalendarClock className="w-4 h-4" /> Viewing requests CSV
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
