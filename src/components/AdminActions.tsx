"use client";
import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { setPropertyStatus, setPublication, toggleFeatured, deleteProperty, setEnquiryStatus, setViewingStatus } from "@/lib/actions";
import type { Property } from "@/lib/types";

const btn = "text-xs font-semibold px-2.5 py-1.5 rounded-md border border-slate-300 bg-white hover:bg-sand transition whitespace-nowrap disabled:opacity-50";

export function PropertyRowActions({ p }: { p: Property }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const run = (fn: () => Promise<void>) => start(async () => { await fn(); router.refresh(); });
  return (
    <div className="flex flex-wrap gap-1.5 justify-end">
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
      className="rounded-md border border-slate-300 px-2 py-1.5 text-xs font-medium bg-white">
      <option value="new">New</option><option value="contacted">Contacted</option><option value="closed">Closed</option>
    </select>
  );
}

export function ViewingStatusSelect({ id, status }: { id: string; status: string }) {
  const router = useRouter();
  return (
    <select aria-label="Viewing status" value={status} onChange={async e => { await setViewingStatus(id, e.target.value as never); router.refresh(); }}
      className="rounded-md border border-slate-300 px-2 py-1.5 text-xs font-medium bg-white">
      <option value="new">New</option><option value="confirmed">Confirmed</option><option value="completed">Completed</option><option value="cancelled">Cancelled</option>
    </select>
  );
}
