"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { readStore, mutate, uid, uniqueSlug } from "./store";
import { checkCredentials, createSession, destroySession, requireAdmin } from "./auth";
import type { Property } from "./types";

const str = (v: FormDataEntryValue | null | undefined) => String(v ?? "").trim();

export type FormResult = { ok: true } | { ok: false; error: string };

/* ---------------- public leads ---------------- */

export async function submitEnquiry(propertyId: string, propertyTitle: string, fd: FormData): Promise<FormResult> {
  const name = str(fd.get("name")), phone = str(fd.get("phone")), email = str(fd.get("email")), message = str(fd.get("message"));
  if (!name || !phone || !message) return { ok: false, error: "Please add your name, phone number and a message." };
  mutate(s => { s.enquiries.unshift({ id: uid(), type: "enquiry", name, phone, email, propertyId, propertyTitle, message, status: "new", createdAt: new Date().toISOString() }); });
  return { ok: true };
}

export async function submitGeneralEnquiry(fd: FormData): Promise<FormResult> {
  const name = str(fd.get("name")), phone = str(fd.get("phone")), email = str(fd.get("email")), message = str(fd.get("message"));
  if (!name || !phone || !message) return { ok: false, error: "Please add your name, phone number and a message." };
  mutate(s => { s.enquiries.unshift({ id: uid(), type: "enquiry", name, phone, email, message, status: "new", createdAt: new Date().toISOString() }); });
  return { ok: true };
}

export async function submitViewing(propertyId: string, propertyTitle: string, fd: FormData): Promise<FormResult> {
  const name = str(fd.get("name")), phone = str(fd.get("phone")), email = str(fd.get("email"));
  const dateTime = str(fd.get("dateTime")), message = str(fd.get("message"));
  if (!name || !phone || !dateTime) return { ok: false, error: "Please add your name, phone number and preferred date/time." };
  mutate(s => { s.viewings.unshift({ id: uid(), propertyId, propertyTitle, name, phone, email: email || undefined, dateTime, message, status: "new", createdAt: new Date().toISOString() }); });
  return { ok: true };
}

/** Property Management owner enquiry (Brand Guide, Services). No unsupported income/valuation promises. */
export async function submitManagement(fd: FormData): Promise<FormResult> {
  const name = str(fd.get("name")), phone = str(fd.get("phone")), email = str(fd.get("email"));
  const location = str(fd.get("location")), propertyType = str(fd.get("propertyType")), message = str(fd.get("message"));
  if (!name || !phone || !location) return { ok: false, error: "Please add your name, phone number and property location." };
  mutate(s => { s.enquiries.unshift({ id: uid(), type: "management", name, phone, email, location, propertyType, message, status: "new", createdAt: new Date().toISOString() }); });
  return { ok: true };
}

export async function submitSell(fd: FormData): Promise<FormResult> {
  const name = str(fd.get("name")), phone = str(fd.get("phone")), email = str(fd.get("email"));
  const location = str(fd.get("location")), propertyType = str(fd.get("propertyType"));
  const intent = str(fd.get("intent")) === "letting" ? "letting" : "selling";
  const askingPrice = str(fd.get("askingPrice")), message = str(fd.get("message"));
  if (!name || !phone || !location) return { ok: false, error: "Please add your name, phone number and property location." };
  mutate(s => { s.enquiries.unshift({ id: uid(), type: "sell", name, phone, email, location, propertyType, intent, askingPrice: askingPrice || undefined, message, status: "new", createdAt: new Date().toISOString() }); });
  return { ok: true };
}

/* ---------------- auth ---------------- */

export async function loginAction(fd: FormData) {
  const email = str(fd.get("email")), password = str(fd.get("password"));
  if (!checkCredentials(email, password)) redirect("/admin/login?error=1");
  await createSession(email);
  redirect("/admin");
}

export async function logoutAction() {
  await destroySession();
  redirect("/admin/login");
}

/* ---------------- admin: properties ---------------- */

export interface PropertyInput {
  id?: string; title: string; listingType: "buy" | "rent"; price: number;
  location: string; type: Property["type"]; bedrooms: number; bathrooms: number;
  garages?: number; floorSize: number; erfSize?: number; description: string;
  features: string[]; agentId: string; status: Property["status"];
  publication: Property["publication"]; featured: boolean;
  images: { url: string; alt: string }[];
}

export async function saveProperty(input: PropertyInput) {
  await requireAdmin();
  if (!input.title.trim()) throw new Error("Title is required");
  const now = new Date().toISOString();
  let id = input.id ?? uid();
  mutate(s => {
    const existing = s.properties.find(p => p.id === input.id);
    const data: Property = {
      id,
      reference: existing?.reference ?? `AP-${Date.now().toString(36).toUpperCase().slice(-6)}`,
      slug: existing?.slug && existing.title === input.title ? existing.slug : uniqueSlug(input.title, input.id),
      title: input.title.trim(), listingType: input.listingType, price: Number(input.price) || 0,
      location: input.location, type: input.type, bedrooms: Number(input.bedrooms) || 0,
      bathrooms: Number(input.bathrooms) || 0, garages: input.garages || undefined,
      floorSize: Number(input.floorSize) || 0, erfSize: input.erfSize || undefined,
      description: input.description, features: input.features.filter(Boolean),
      agentId: input.agentId, status: input.status, publication: input.publication,
      featured: Boolean(input.featured),
      images: input.images.length ? input.images : [{ url: "", alt: input.title }],
      createdAt: existing?.createdAt ?? now, updatedAt: now,
    };
    if (existing) Object.assign(existing, data); else s.properties.unshift(data);
  });
  revalidatePath("/", "layout"); revalidatePath("/admin/properties");
  redirect(input.publication === "draft" ? "/admin/properties" : "/admin/properties");
}

async function propertyAction(id: string, fn: (p: Property) => void) {
  await requireAdmin();
  mutate(s => { const p = s.properties.find(x => x.id === id); if (p) { fn(p); p.updatedAt = new Date().toISOString(); } });
  revalidatePath("/", "layout");
}

export async function setPropertyStatus(id: string, status: Property["status"]) {
  await propertyAction(id, p => { p.status = status; });
}
export async function setPublication(id: string, publication: Property["publication"]) {
  await propertyAction(id, p => { p.publication = publication; });
}
export async function toggleFeatured(id: string) {
  await propertyAction(id, p => { p.featured = !p.featured; });
}
export async function deleteProperty(id: string) {
  await requireAdmin();
  mutate(s => { s.properties = s.properties.filter(p => p.id !== id); });
  revalidatePath("/", "layout"); revalidatePath("/admin/properties");
}

/* ---------------- admin: leads ---------------- */

export async function setEnquiryStatus(id: string, status: "new" | "contacted" | "closed") {
  await requireAdmin();
  mutate(s => { const e = s.enquiries.find(x => x.id === id); if (e) e.status = status; });
  revalidatePath("/admin/enquiries"); revalidatePath("/admin");
}
export async function setViewingStatus(id: string, status: "new" | "confirmed" | "completed" | "cancelled") {
  await requireAdmin();
  mutate(s => { const v = s.viewings.find(x => x.id === id); if (v) v.status = status; });
  revalidatePath("/admin/viewings"); revalidatePath("/admin");
}

export async function getAdminCounts() {
  await requireAdmin();
  const s = readStore();
  return {
    active: s.properties.filter(p => p.publication !== "archived" && (p.status === "available" || p.status === "under-offer")).length,
    underOffer: s.properties.filter(p => p.status === "under-offer" && p.publication !== "archived").length,
    soldRented: s.properties.filter(p => (p.status === "sold" || p.status === "rented") && p.publication !== "archived").length,
    drafts: s.properties.filter(p => p.publication === "draft").length,
    newEnquiries: s.enquiries.filter(e => e.status === "new").length,
    newViewings: s.viewings.filter(v => v.status === "new").length,
  };
}
