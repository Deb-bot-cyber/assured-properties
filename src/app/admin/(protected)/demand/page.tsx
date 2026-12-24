import type { Metadata } from "next";
import { readStore, demandTotal, isDemandStale } from "@/lib/store";
import { formatDateTime } from "@/lib/format";
import DemandForm from "@/components/DemandForm";

export const metadata: Metadata = { title: "Demand Figures", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

/**
 * Restricted admin screen for anonymous aggregate demand (Launch Brief 03E).
 * Stores only totals, brackets, snapshot date and publication status — never client records.
 */
export default function AdminDemandPage() {
  const s = readStore();
  const d = s.demand;
  const stale = d.status === "published" && isDemandStale(d.snapshotDate || "");
  return (
    <div>
      <h1 className="font-serif text-3xl font-bold text-navy">Demand figures</h1>
      <p className="text-slate-500 text-sm mt-1 mb-6">Publish anonymous totals only — from Assured’s separately managed restricted register.</p>

      <div className="grid sm:grid-cols-2 gap-4 mb-5">
        <div className="bg-white border border-slate-200 rounded-2xl p-5">
          <p className="text-sm text-slate-500">Verified active buyers</p>
          <p className="font-serif text-4xl font-extrabold text-navy mt-1">{demandTotal(d.buyerBrackets)}</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-2xl p-5">
          <p className="text-sm text-slate-500">Active rental seekers</p>
          <p className="font-serif text-4xl font-extrabold text-navy mt-1">{demandTotal(d.tenantBrackets)}</p>
        </div>
      </div>
      {stale && (
        <p className="rounded-lg bg-amber-50 border border-amber-300 text-amber-900 px-4 py-3 text-sm font-semibold mb-5" role="status">
          This snapshot is stale (over 30 days) and is currently hidden from the public site. Update the snapshot date to re-publish.
        </p>
      )}

      <DemandForm initial={d} />

      <section className="bg-white border border-slate-200 rounded-2xl mt-8 overflow-hidden" aria-label="Audit trail">
        <h2 className="font-serif text-lg font-bold text-navy px-5 py-4 border-b border-slate-100">Audit trail</h2>
        {(s.demandAudit?.length ?? 0) ? (
          <ul className="divide-y divide-slate-100 text-sm">
            {s.demandAudit.map((a, i) => (
              <li key={i} className="px-5 py-3 flex flex-wrap gap-x-3 gap-y-1">
                <span className="font-semibold text-navy">{a.action}</span>
                <span className="text-slate-500">{a.actor}</span>
                <span className="ml-auto text-slate-400">{formatDateTime(a.at)}</span>
              </li>
            ))}
          </ul>
        ) : <p className="px-5 py-5 text-sm text-slate-500">No demand edits recorded yet.</p>}
      </section>
    </div>
  );
}
