"use client";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Eye, Lock } from "lucide-react";
import { saveDemand, unpublishDemand } from "@/lib/actions";
import { useConfirm } from "@/components/ConfirmDialog";
import type { DemandBracket, DemandSnapshot } from "@/lib/types";

const input = "rounded-lg border border-slate-300 px-3 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-gold w-full transition";

function BracketRows({ title, rows, setRows, flush = false }: {
  title: string; rows: DemandBracket[];
  setRows: (rows: DemandBracket[]) => void; flush?: boolean;
}) {
  const total = rows.reduce((s, b) => s + (Number(b.count) || 0), 0);
  const update = (i: number, patch: Partial<DemandBracket>) =>
    setRows(rows.map((r, x) => x === i ? { ...r, ...patch } : r));
  return (
    <fieldset className={flush ? "border-0 p-0 m-0 min-w-0" : "bg-white border border-slate-200 rounded-2xl p-5"}>
      <legend className="sr-only">{title}</legend>
      <h3 className={flush ? "text-base font-bold text-navy" : "font-serif text-lg font-bold text-navy"}>{title}</h3>
      <div className="mt-3 space-y-2">
        {rows.map((b, i) => (
          <div key={i} className="flex items-center gap-2">
            <input aria-label={`${title} bracket ${i + 1} label`} value={b.label} onChange={e => update(i, { label: e.target.value })} className={`${input} flex-1`} placeholder="Bracket label" />
            <input aria-label={`${title} bracket ${i + 1} count`} type="number" min={0} step={1} value={b.count} onChange={e => update(i, { count: Number(e.target.value) })} className={`${input} w-24 text-center`} placeholder="0" />
          </div>
        ))}
      </div>
      <div className="flex items-baseline justify-between border-t border-slate-200 mt-4 pt-3">
        <span className="font-bold text-navy">Total</span>
        <span className="font-serif text-xl font-bold text-navy">{total}</span>
      </div>
      <button type="button" onClick={() => setRows([...rows, { label: "", count: 0 }])}
        className="mt-3 text-sm font-semibold text-navy underline underline-offset-4 hover:text-gold">+ Add bracket</button>
    </fieldset>
  );
}

export default function DemandForm({ initial }: { initial: DemandSnapshot }) {
  const router = useRouter();
  const askConfirm = useConfirm();
  const [date, setDate] = useState(initial.snapshotDate || "");
  const [buyers, setBuyers] = useState<DemandBracket[]>(initial.buyerBrackets);
  const [tenants, setTenants] = useState<DemandBracket[]>(initial.tenantBrackets);
  const [status, setStatus] = useState(initial.status);
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState("");

  const small = useMemo(() => [...buyers, ...tenants].filter(b => b.count > 0 && b.count < 5), [buyers, tenants]);
  const future = date ? new Date(date) > new Date() : false;
  const ageDays = date ? (Date.now() - +new Date(date)) / 86_400_000 : NaN;

  const save = async (mode: "draft" | "published") => {
    setBusy(mode); setError("");
    const r = await saveDemand({ snapshotDate: date, buyerBrackets: buyers, tenantBrackets: tenants }, mode);
    setBusy(null);
    if (r.ok) { setStatus(mode); router.refresh(); }
    else setError(r.error ?? "Could not save.");
  };

  return (
    <div>
      <div className="grid sm:grid-cols-2 gap-4 bg-white border border-slate-200 rounded-2xl p-5">
        <div>
          <label htmlFor="snap-date" className="block text-sm font-semibold text-navy mb-1.5">Snapshot date *</label>
          <input id="snap-date" type="date" value={date} onChange={e => setDate(e.target.value)} className={input} />
          {future && <p className="text-xs text-red-600 mt-1">Snapshot date cannot be in the future.</p>}
          {!Number.isNaN(ageDays) && ageDays > 30 && <p className="text-xs text-amber-700 mt-1">This snapshot is over 30 days old — it will be hidden publicly as stale until updated.</p>}
        </div>
        <div>
          <span className="block text-sm font-semibold text-navy mb-1.5">Publication status</span>
          <p className={`inline-block px-3 py-2 rounded-lg text-sm font-bold ${status === "published" ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"}`}>
            {status === "published" ? `Published${initial.publishedAt ? ` · ${new Date(initial.publishedAt).toLocaleDateString("en-NA")}` : ""}` : "Draft · not public"}
          </p>
        </div>
      </div>

      {error && <p className="rounded-lg bg-red-50 border border-red-200 text-red-800 px-4 py-3 text-sm mt-4" role="alert">{error}</p>}
      {small.length > 0 && (
        <p className="rounded-lg bg-amber-50 border border-amber-200 text-amber-900 px-4 py-3 text-sm mt-4" role="status">
          Small-count privacy: {small.map(b => `“${b.label}” (${b.count})`).join(", ")} will be withheld from the public breakdown (totals still reconcile).
        </p>
      )}

      <section className="bg-white border border-slate-200 rounded-2xl mt-5 overflow-hidden" aria-label="Price band counts">
        <div className="px-5 py-4 border-b border-slate-100 flex items-baseline justify-between gap-3">
          <h3 className="font-serif text-lg font-bold text-navy">Price band counts</h3>
          <span className="text-xs text-slate-400">Anonymous totals only</span>
        </div>
        <div className="grid md:grid-cols-2">
          <div className="p-5 md:border-r border-slate-100">
            <BracketRows title="Purchase budget" rows={buyers} setRows={setBuyers} flush />
          </div>
          <div className="p-5">
            <BracketRows title="Monthly rental" rows={tenants} setRows={setTenants} flush />
          </div>
        </div>
        {small.length === 0 && (
          <p className="mx-5 mb-5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 px-4 py-2.5 text-sm font-medium" role="status">
            ✓ Totals reconcile. No low-count categories in this snapshot.
          </p>
        )}
      </section>

      <p className="bg-sand border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-600 mt-5">
        Hide small or stale counts. Never enter client names, letters, contact details or reference reports here — anonymous aggregate totals only.
        Count each buyer once by maximum desired purchase price (not the loan amount); count rental seekers by maximum monthly rent excluding utilities and deposit.
      </p>

      <div className="flex flex-wrap gap-2 mt-5">
        <button type="button" disabled={!!busy} onClick={() => save("draft")}
          className="inline-flex items-center gap-2 btn-outline px-5 py-3 rounded-lg hover:bg-sand disabled:opacity-60">
          {busy === "draft" && <Loader2 className="w-4 h-4 animate-spin" />} Save draft
        </button>
        <a href="/demand?preview=1" target="_blank" rel="noreferrer"
          className="inline-flex items-center gap-2 bg-navy hover:bg-navy-light text-white font-bold px-5 py-3 rounded-lg">
          <Eye className="w-4 h-4" /> Preview
        </a>
        {status === "published" ? (
          <button type="button" disabled={!!busy} onClick={async () => {
            const ok = await askConfirm({
              title: "Unpublish demand figures?",
              message: "The public site will show the neutral invitation instead of the counts. Your draft figures stay saved here.",
              confirmLabel: "Unpublish",
            });
            if (ok) { setBusy("unpublish"); await unpublishDemand(); setStatus("draft"); setBusy(null); router.refresh(); }
          }}
            className="inline-flex items-center gap-2 border-2 border-red-300 text-red-700 font-bold px-5 py-3 rounded-lg hover:bg-red-50 disabled:opacity-60">
            {busy === "unpublish" && <Loader2 className="w-4 h-4 animate-spin" />} Unpublish
          </button>
        ) : (
          <button type="button" disabled={!!busy || future} onClick={async () => {
            const ok = await askConfirm({
              title: "Publish demand figures?",
              message: "These anonymous totals and brackets will become visible on the public Buyer & Tenant Demand page and the homepage Property Match section.",
              confirmLabel: "Publish counts",
            });
            if (ok) save("published");
          }}
            className="inline-flex items-center gap-2 btn-primary font-bold px-5 py-3 rounded-lg disabled:opacity-60">
            {busy === "published" && <Loader2 className="w-4 h-4 animate-spin" />} Publish counts
          </button>
        )}
      </div>
      <p className="flex items-center gap-1.5 text-xs text-slate-400 mt-3"><Lock className="w-3.5 h-3.5" /> Manager access only. Edits are audit-logged below (actor + time, no client data).</p>
    </div>
  );
}
