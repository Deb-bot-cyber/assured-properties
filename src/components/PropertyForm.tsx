"use client";
import { useRef, useState } from "react";
import Image from "next/image";
import { Upload, Trash2, Star, ChevronLeft, ChevronRight, Loader2 } from "lucide-react";
import { saveProperty, type PropertyInput } from "@/lib/actions";
import type { Agent, Property } from "@/lib/types";
import { PROPERTY_TYPES } from "@/lib/site";

const input = "w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-gold";
const label = "block text-sm font-semibold text-navy mb-1.5";

type Img = { url: string; alt: string };

export default function PropertyForm({ agents, initial }: { agents: Agent[]; initial?: Property }) {
  const [title, setTitle] = useState(initial?.title ?? "");
  const [listingType, setListingType] = useState<"buy" | "rent">(initial?.listingType ?? "buy");
  const [price, setPrice] = useState(initial?.price ?? "");
  const [location, setLocation] = useState(initial?.location ?? "");
  const [type, setType] = useState(initial?.type ?? "House");
  const [bedrooms, setBedrooms] = useState(initial?.bedrooms ?? 0);
  const [bathrooms, setBathrooms] = useState(initial?.bathrooms ?? 0);
  const [garages, setGarages] = useState(initial?.garages ?? "");
  const [floorSize, setFloorSize] = useState(initial?.floorSize ?? "");
  const [erfSize, setErfSize] = useState(initial?.erfSize ?? "");
  const [description, setDescription] = useState(initial?.description ?? "");
  const [featuresText, setFeaturesText] = useState(initial?.features.join("\n") ?? "");
  const [detailsText, setDetailsText] = useState(initial?.details?.join("\n") ?? "");
  const [videoUrl, setVideoUrl] = useState(initial?.videoUrl ?? "");
  const [agentId, setAgentId] = useState(initial?.agentId ?? agents[0]?.id ?? "");
  const [status, setStatus] = useState<Property["status"]>(initial?.status ?? "available");
  const [featured, setFeatured] = useState(initial?.featured ?? false);
  const [images, setImages] = useState<Img[]>(initial?.images.filter(i => i.url) ?? []);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState<"draft" | "published" | null>(null);
  const [error, setError] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  const move = (i: number, dir: number) => setImages(prev => {
    const next = [...prev]; const j = i + dir;
    if (j < 0 || j >= next.length) return prev;
    [next[i], next[j]] = [next[j], next[i]]; return next;
  });
  const setCover = (i: number) => setImages(prev => [prev[i], ...prev.filter((_, x) => x !== i)]);

  const onFiles = async (files: FileList | null) => {
    if (!files?.length) return;
    setUploading(true); setError("");
    try {
      const fd = new FormData();
      [...files].forEach(f => fd.append("files", f));
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Upload failed");
      setImages(prev => [...prev, ...data.urls.map((url: string) => ({ url, alt: title || "Property photo" }))]);
    } catch (e) { setError(e instanceof Error ? e.message : "Upload failed"); }
    setUploading(false);
    if (fileRef.current) fileRef.current.value = "";
  };

  const save = async (publication: "draft" | "published") => {
    if (!title.trim()) { setError("Please add a property title."); return; }
    setSaving(publication); setError("");
    const payload: PropertyInput = {
      id: initial?.id, title, listingType, price: Number(price) || 0, location: location || "Windhoek",
      type: type as PropertyInput["type"], bedrooms: Number(bedrooms) || 0, bathrooms: Number(bathrooms) || 0,
      garages: garages === "" ? undefined : Number(garages), floorSize: Number(floorSize) || 0,
      erfSize: erfSize === "" ? undefined : Number(erfSize), description,
      features: featuresText.split("\n").map(s => s.trim()).filter(Boolean),
      details: detailsText.split("\n").map(s => s.trim()).filter(Boolean),
      videoUrl: videoUrl.trim() || undefined,
      agentId, status, publication, featured, images,
    };
    try { await saveProperty(payload); }
    catch { setError("Could not save. Please check the fields and try again."); setSaving(null); }
  };

  return (
    <div className="space-y-8">
      <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4">
        <h2 className="font-serif text-xl font-bold text-navy">Property details</h2>
        {error && <p className="rounded-lg bg-red-50 border border-red-200 text-red-800 px-4 py-3 text-sm" role="alert">{error}</p>}
        <div><label htmlFor="pf-title" className={label}>Property title *</label>
          <input id="pf-title" className={input} value={title} onChange={e => setTitle(e.target.value)} placeholder="e.g. Modern Family Home in Eros" /></div>
        <div className="grid sm:grid-cols-3 gap-4">
          <div><label htmlFor="pf-listing" className={label}>Buy / Rent</label>
            <select id="pf-listing" className={input} value={listingType} onChange={e => setListingType(e.target.value as "buy" | "rent")}>
              <option value="buy">For Sale (Buy)</option><option value="rent">To Rent</option>
            </select></div>
          <div><label htmlFor="pf-price" className={label}>Price (N$){listingType === "rent" ? " / month" : ""}</label>
            <input id="pf-price" type="number" min={0} className={input} value={price} onChange={e => setPrice(e.target.value)} /></div>
          <div><label htmlFor="pf-location" className={label}>Location / suburb</label>
            <input id="pf-location" className={input} value={location} onChange={e => setLocation(e.target.value)} placeholder="e.g. Klein Windhoek" list="locations" />
            <datalist id="locations">{["Klein Windhoek", "Eros", "Avis", "Ludwigsdorf", "Academia", "Prosperita", "Hochland Park", "Olympia", "Suiderhof", "Khomasdal"].map(l => <option key={l} value={l} />)}</datalist></div>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
          <div><label htmlFor="pf-type" className={label}>Property type</label>
            <select id="pf-type" className={input} value={type} onChange={e => setType(e.target.value as never)}>
              {PROPERTY_TYPES.map(t => <option key={t}>{t}</option>)}
            </select></div>
          <div><label htmlFor="pf-beds" className={label}>Bedrooms</label><input id="pf-beds" type="number" min={0} className={input} value={bedrooms} onChange={e => setBedrooms(Number(e.target.value))} /></div>
          <div><label htmlFor="pf-baths" className={label}>Bathrooms</label><input id="pf-baths" type="number" min={0} className={input} value={bathrooms} onChange={e => setBathrooms(Number(e.target.value))} /></div>
          <div><label htmlFor="pf-gar" className={label}>Garages (optional)</label><input id="pf-gar" type="number" min={0} className={input} value={garages} onChange={e => setGarages(e.target.value)} /></div>
          <div><label htmlFor="pf-floor" className={label}>Floor size (m²)</label><input id="pf-floor" type="number" min={0} className={input} value={floorSize} onChange={e => setFloorSize(e.target.value)} /></div>
        </div>
        <div className="grid sm:grid-cols-3 gap-4">
          <div><label htmlFor="pf-erf" className={label}>Erf size (m², optional)</label><input id="pf-erf" type="number" min={0} className={input} value={erfSize} onChange={e => setErfSize(e.target.value)} /></div>
          <div><label htmlFor="pf-agent" className={label}>Assigned agent</label>
            <select id="pf-agent" className={input} value={agentId} onChange={e => setAgentId(e.target.value)}>
              {agents.map(a => <option key={a.id} value={a.id}>{a.name}</option>)}
            </select></div>
          <div><label htmlFor="pf-status" className={label}>Property status</label>
            <select id="pf-status" className={input} value={status} onChange={e => setStatus(e.target.value as never)}>
              <option value="available">Available</option><option value="under-offer">Under Offer</option>
              <option value="sold">Sold</option><option value="rented">Rented</option>
            </select></div>
        </div>
        <div><label htmlFor="pf-desc" className={label}>Description</label>
          <textarea id="pf-desc" rows={5} className={input} value={description} onChange={e => setDescription(e.target.value)} /></div>
        <div><label htmlFor="pf-feat" className={label}>Features (one per line)</label>
          <textarea id="pf-feat" rows={4} className={input} value={featuresText} onChange={e => setFeaturesText(e.target.value)} placeholder={"Built-in braai\nBorehole\nAlarm system"} /></div>
        <div><label htmlFor="pf-details" className={label}>Sale / rental details (optional, one per line as “Label: value”)</label>
          <textarea id="pf-details" rows={4} className={input} value={detailsText} onChange={e => setDetailsText(e.target.value)} placeholder={"Deposit: N$15,000\nLease term: 12 months\nPet policy: Small pets allowed\nZoning: Commercial"} />
          <p className="text-xs text-slate-400 mt-1">Only add verified details you have confirmed (deposit, move-in date, utilities, lease term, pet policy; or zoning, parking, operating costs, VAT).</p></div>
        <div><label htmlFor="pf-video" className={label}>Video walkthrough URL (optional)</label>
          <input id="pf-video" className={input} value={videoUrl} onChange={e => setVideoUrl(e.target.value)} placeholder="YouTube, Vimeo or direct .mp4 link" /></div>
        <label className="flex items-center gap-2.5 text-sm font-medium text-navy cursor-pointer">
          <input type="checkbox" checked={featured} onChange={e => setFeatured(e.target.checked)} className="w-4 h-4 accent-[#0f2a44]" />
          Featured property (shown near the top of the homepage)
        </label>
      </section>

      <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6">
        <h2 className="font-serif text-xl font-bold text-navy">Photographs</h2>
        <p className="text-sm text-slate-500 mt-1">Upload photos, reorder with the arrows, and star the cover photo. The first photo is the cover unless you change it.</p>
        <input ref={fileRef} type="file" accept="image/jpeg,image/png,image/webp" multiple className="hidden" onChange={e => onFiles(e.target.files)} aria-hidden="true" />
        <button type="button" onClick={() => fileRef.current?.click()} disabled={uploading}
          className="mt-4 inline-flex items-center gap-2 border-2 border-dashed border-slate-300 hover:border-gold rounded-xl px-5 py-3.5 font-semibold text-navy disabled:opacity-60">
          {uploading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Upload className="w-5 h-5" />}
          {uploading ? "Uploading…" : "Upload photos"}
        </button>
        {images.length > 0 && (
          <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 mt-5">
            {images.map((im, i) => (
              <li key={im.url + i} className="relative rounded-xl overflow-hidden border border-slate-200 group">
                <span className="relative block aspect-[4/3] bg-slate-100">
                  <Image src={im.url} alt={im.alt} fill sizes="220px" className="object-cover" />
                </span>
                {i === 0 && <span className="absolute top-2 left-2 bg-gold text-white text-[11px] font-bold px-2 py-1 rounded-full">Cover</span>}
                <span className="absolute bottom-2 inset-x-2 flex justify-center gap-1">
                  <button type="button" onClick={() => move(i, -1)} aria-label="Move earlier" className="grid place-items-center w-8 h-8 rounded-full bg-white/95 text-navy shadow"><ChevronLeft className="w-4 h-4" /></button>
                  <button type="button" onClick={() => setCover(i)} aria-label="Set as cover photo" className={`grid place-items-center w-8 h-8 rounded-full shadow ${i === 0 ? "bg-gold text-white" : "bg-white/95 text-navy"}`}><Star className="w-4 h-4" /></button>
                  <button type="button" onClick={() => move(i, 1)} aria-label="Move later" className="grid place-items-center w-8 h-8 rounded-full bg-white/95 text-navy shadow"><ChevronRight className="w-4 h-4" /></button>
                  <button type="button" onClick={() => setImages(prev => prev.filter((_, x) => x !== i))} aria-label="Delete photo" className="grid place-items-center w-8 h-8 rounded-full bg-white/95 text-red-600 shadow"><Trash2 className="w-4 h-4" /></button>
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <div className="flex flex-wrap gap-3">
        <button type="button" disabled={!!saving} onClick={() => save("draft")} className="border-2 border-navy text-navy font-bold px-6 py-3 rounded-lg hover:bg-sand disabled:opacity-60 inline-flex items-center gap-2">
          {saving === "draft" && <Loader2 className="w-4 h-4 animate-spin" />} Save Draft
        </button>
        <button type="button" disabled={!!saving} onClick={() => save("published")} className="bg-navy hover:bg-navy-light text-white font-bold px-6 py-3 rounded-lg disabled:opacity-60 inline-flex items-center gap-2">
          {saving === "published" && <Loader2 className="w-4 h-4 animate-spin" />} Publish Property
        </button>
      </div>
    </div>
  );
}
