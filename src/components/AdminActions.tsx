"use client";
import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { setPropertyStatus, setPublication, toggleFeatured, deleteProperty, setEnquiryStatus, setViewingStatus } from "@/lib/actions";
import type { Property } from "@/lib/types";

const btn = "text-[13px] font-semibold px-3 py-2 rounded-lg border border-slate-300 bg-white hover:bg-sand hover:border-navy/40 transition whitespace-nowrap disabled:opacity-50 shadow-sm";

export function PropertyRowActions({ p }: { p: Property }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const run = (fn: () => Promise<void>) => start(async () => { await fn(); router.refresh(); });
  return (
    <div className="flex flex-wrap gap-2 justify-end">
      <a href={`/admin/properties/${p.id}/edit`} className={btn}>Edit</a>
      <button disabled={pending} className={btn} onClick={() => run(() => setPropertyStatus(p.id, "under-offer"))}>Mark Under Offer</button>
      <button disabled={pending} className={btn} onClick={() => run(() => setPropertyStatus(p.id, p.listingType === "buy" ? "sold" : "rented"))}>
        Mark {p.listingType === "buy" ? "Sold" : "Rented"}
      </button>
      <button disabled={pending} className={btn} onClick={() => run(() => toggleFeatured(p.id))}>{p.featured ? "★ Featured" : "Feature"}</button>
      {p.publication !== "archived"
        ? <button disabled={pending} className={btn} onClick={() => run(() => setPublication(p.id, "archived"))}>Archive</button>
        : <button disabled={pending} className={btn} onClick={() => run(() => setPublication(p.id, "published"))}>Restore</button>}
      <button disabled={pending} className={`${btn} text-red-700 border-red-200 hover:bg-red-50`}
        onClick={() => { if (confirm("Delete this property permanently?")) run(() => deleteProperty(p.id)); }}>Delete</button>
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
