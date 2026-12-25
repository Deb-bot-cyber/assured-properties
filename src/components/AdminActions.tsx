"use client";
import { useEffect, useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Eye, Pencil, Ellipsis, Tag, BadgeDollarSign, Star, Archive, RotateCcw, Undo2, Trash2 } from "lucide-react";
import { setPropertyStatus, setPublication, toggleFeatured, deleteProperty, setEnquiryStatus, setViewingStatus } from "@/lib/actions";
import { useConfirm } from "@/components/ConfirmDialog";
import Select from "@/components/Select";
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
  const [pos, setPos] = useState<{ top: number; right: number; flipped: boolean } | null>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const askConfirm = useConfirm();
  const run = (fn: () => Promise<void>) => start(async () => { await fn(); setOpen(false); router.refresh(); });

  const toggleMenu = () => {
    if (open) { setOpen(false); return; }
    const rect = btnRef.current?.getBoundingClientRect();
    if (!rect) return;
    const GAP = 6;
    const estH = 340; // first estimate; corrected to the real height below once rendered
    const flipped = rect.bottom + GAP + estH > window.innerHeight;
    setPos({
      top: flipped ? Math.max(8, rect.top - estH - GAP) : rect.bottom + GAP,
      right: window.innerWidth - rect.right,
      flipped,
    });
    setOpen(true);
  };

  // Snap the menu to the exact measured height so it hugs its button (no floating gap).
  useEffect(() => {
    if (!open || !pos || !menuRef.current || !btnRef.current) return;
    const rect = btnRef.current.getBoundingClientRect();
    const h = menuRef.current.offsetHeight;
    const GAP = 6;
    const ideal = pos.flipped ? rect.top - h - GAP : rect.bottom + GAP;
    if (Math.abs(ideal - pos.top) > 2) setPos({ ...pos, top: Math.max(8, ideal) });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!btnRef.current?.contains(e.target as Node) && !menuRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    const onScrollOrResize = () => setOpen(false);
    document.addEventListener("mousedown", onDown);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onScrollOrResize);
    window.addEventListener("scroll", onScrollOrResize, true);
    return () => {
      document.removeEventListener("mousedown", onDown);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onScrollOrResize);
      window.removeEventListener("scroll", onScrollOrResize, true);
    };
  }, [open]);
  const closedLabel = p.listingType === "buy" ? "Mark Sold" : "Mark Rented";
  const isLive = p.publication === "published";
  return (
    <div className="relative flex flex-col items-end gap-2 min-w-44">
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
        <button ref={btnRef} type="button" onClick={toggleMenu} aria-expanded={open} aria-haspopup="menu" aria-label="More actions"
          className={`inline-flex items-center gap-1 px-3 py-2 rounded-lg border text-[13px] font-semibold shadow-sm transition ${open ? "border-navy bg-navy text-white" : "border-slate-300 bg-white text-slate-600 hover:border-navy/40 hover:text-navy"}`}>
          <Ellipsis className="w-4 h-4" /> More
        </button>
      </div>

      {open && pos && (
        <div ref={menuRef} style={{ top: pos.top, right: pos.right, transformOrigin: pos.flipped ? "bottom right" : "top right" }}
          className="fixed z-[60] w-52 rounded-xl border border-slate-200 bg-white shadow-2xl p-1.5 space-y-0.5 animate-menu-in" role="menu" aria-label="More actions">
          <span aria-hidden="true" className={`absolute right-9 w-3 h-3 bg-white rotate-45 ${pos.flipped ? "-bottom-[7px] border-b border-r border-slate-200" : "-top-[7px] border-t border-l border-slate-200"}`} />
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
    <span className="block w-32">
      <Select ariaLabel="Enquiry status" value={status}
        buttonClassName="rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-[13px] font-medium shadow-sm hover:border-navy/40 transition"
        onChange={async v => { await setEnquiryStatus(id, v as never); router.refresh(); }}
        options={[{ value: "new", label: "New" }, { value: "assigned", label: "Assigned" }, { value: "contacted", label: "Contacted" }, { value: "appointment", label: "Appointment" }, { value: "converted", label: "Converted" }, { value: "closed", label: "Closed" }]} />
    </span>
  );
}

export function ViewingStatusSelect({ id, status }: { id: string; status: string }) {
  const router = useRouter();
  return (
    <span className="block w-36">
      <Select ariaLabel="Viewing status" value={status}
        buttonClassName="rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-[13px] font-medium shadow-sm hover:border-navy/40 transition"
        onChange={async v => { await setViewingStatus(id, v as never); router.refresh(); }}
        options={[{ value: "new", label: "New" }, { value: "confirmed", label: "Confirmed" }, { value: "completed", label: "Completed" }, { value: "cancelled", label: "Cancelled" }]} />
    </span>
  );
}
