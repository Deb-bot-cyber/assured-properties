"use client";
import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Eye, Pencil, Ellipsis, Tag, BadgeDollarSign, Star, Archive, RotateCcw, Undo2, Trash2 } from "lucide-react";
import { setPropertyStatus, setPublication, toggleFeatured, deleteProperty, setEnquiryStatus, setViewingStatus } from "@/lib/actions";
import { useConfirm } from "@/components/ConfirmDialog";
import type { Property } from "@/lib/types";

const menuBtn = "w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-left text-[13px] font-semibold text-slate-700 hover:bg-sand hover:text-navy transition disabled:opacity-50 whitespace-nowrap";

/**
 * Row actions, simplified for clarity:
 * [View] [Edit] [More ⋯] — everything else lives in the expanded panel,
 * and only actions relevant to the property's current status are shown.
 */
export function PropertyRowActions({ p }: { p: Property }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const [open, setOpen] = useState(false);
  const askConfirm = useConfirm();
  const run = (fn: () => Promise<void>) => start(async () => { await fn(); setOpen(false); router.refresh(); });
  const closedLabel = p.listingType === "buy" ? "Mark Sold" : "Mark Rented";
  const isLive = p.publication === "published";
  return (
    <div className="flex flex-col items-end gap-2 min-w-44">
      <div className="flex items-center gap-2">
        {isLive ? (
          <a href={`/properties/${p.slug}`} target="_blank" rel="noreferrer" title="View on website"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-300 bg-white text-[13px] font-semibold text-navy hover:border-navy/40 hover:bg-sand shadow-sm transition">
            <Eye className="w-4 h-4" /> <span className="hidden xl:inline">View</span>
          </a>
        ) : (
          <span title={p.publication === "archived" ? "Archived — not visible on the website" : "Draft — not visible on the website"}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-dashed border-slate-300 bg-sand text-[13px] font-semibold text-slate-400 cursor-not-allowed">
            <Eye className="w-4 h-4" /> <span className="hidden xl:inline">View</span>
          </span>
        )}
        <a href={`/admin/properties/${p.id}/edit`}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-navy text-white text-[13px] font-bold hover:bg-navy-light shadow-sm transition">
          <Pencil className="w-4 h-4" /> Edit
        </a>
        <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="More actions"
          className={`inline-flex items-center gap-1 px-3 py-2 rounded-lg border text-[13px] font-semibold shadow-sm transition ${open ? "border-navy bg-navy text-white" : "border-slate-300 bg-white text-slate-600 hover:border-navy/40 hover:text-navy"}`}>
          <Ellipsis className="w-4 h-4" /> More
        </button>
      </div>

      {open && (
        <div className="w-52 rounded-xl border border-slate-200 bg-white shadow-xl p-1.5 space-y-0.5" role="menu" aria-label="More actions">
          <p className="px-3 pt-2 pb-1 text-[11px] font-bold uppercase tracking-wider text-slate-400">Change status</p>
          {p.status === "available" && (
            <button disabled={pending} className={menuBtn} onClick={() => run(() => setPropertyStatus(p.id, "under-offer"))}>
              <Tag className="w-4 h-4 text-amber-600" /> Mark Under Offer
            </button>
          )}
          {(p.status === "available" || p.status === "under-offer") && (
            <button disabled={pending} className={menuBtn} onClick={() => run(() => setPropertyStatus(p.id, p.listingType === "buy" ? "sold" : "rented"))}>
              <BadgeDollarSign className="w-4 h-4 text-emerald-600" /> {closedLabel}
            </button>
          )}
          {p.status !== "available" && (
            <button disabled={pending} className={menuBtn} onClick={() => run(() => setPropertyStatus(p.id, "available"))}>
              <Undo2 className="w-4 h-4 text-navy" /> Mark Available
            </button>
          )}

          <p className="px-3 pt-2.5 pb-1 text-[11px] font-bold uppercase tracking-wider text-slate-400">Homepage &amp; visibility</p>
          <button disabled={pending} className={menuBtn} onClick={() => run(() => toggleFeatured(p.id))}>
            <Star className={`w-4 h-4 ${p.featured ? "text-gold fill-gold" : "text-slate-400"}`} />
            {p.featured ? "Remove from Featured" : "Feature on homepage"}
          </button>
          {p.publication === "draft" ? (
            <button disabled={pending} className={menuBtn} onClick={() => run(() => setPublication(p.id, "published"))}>
              <Eye className="w-4 h-4 text-emerald-600" /> Publish to website
            </button>
          ) : p.publication !== "archived" ? (
            <button disabled={pending} className={menuBtn} onClick={() => run(() => setPublication(p.id, "archived"))}>
              <Archive className="w-4 h-4 text-slate-500" /> Archive listing
            </button>
          ) : (
            <button disabled={pending} className={menuBtn} onClick={() => run(() => setPublication(p.id, "published"))}>
              <RotateCcw className="w-4 h-4 text-emerald-600" /> Restore to website
            </button>
          )}

          <div className="border-t border-slate-100 mt-1.5 pt-1.5">
            <button disabled={pending} className={`${menuBtn} text-red-700 hover:bg-red-50 hover:text-red-700`}
              onClick={async () => {
                const ok = await askConfirm({
                  title: "Delete this property?",
                  message: `“${p.title}” (${p.reference}) will be permanently deleted, including its photos. This cannot be undone.`,
                  confirmLabel: "Delete property",
                  destructive: true,
                });
                if (ok) run(() => deleteProperty(p.id));
              }}>
              <Trash2 className="w-4 h-4" /> Delete property
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export function EnquiryStatusSelect({ id, status }: { id: string; status: string }) {
  const router = useRouter();
  return (
    <select aria-label="Enquiry status" value={status} onChange={async e => { await setEnquiryStatus(id, e.target.value as never); router.refresh(); }}
      className="rounded-lg border border-slate-300 px-2.5 py-2 text-[13px] font-medium bg-white shadow-sm">
      <option value="new">New</option><option value="contacted">Contacted</option><option value="closed">Closed</option>
    </select>
  );
}

export function ViewingStatusSelect({ id, status }: { id: string; status: string }) {
  const router = useRouter();
  return (
    <select aria-label="Viewing status" value={status} onChange={async e => { await setViewingStatus(id, e.target.value as never); router.refresh(); }}
      className="rounded-lg border border-slate-300 px-2.5 py-2 text-[13px] font-medium bg-white shadow-sm">
      <option value="new">New</option><option value="confirmed">Confirmed</option><option value="completed">Completed</option><option value="cancelled">Cancelled</option>
    </select>
  );
}
