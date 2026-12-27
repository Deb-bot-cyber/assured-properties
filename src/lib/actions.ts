"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { readStore, mutate, uid, uniqueSlug } from "./store";
import { checkCredentials, createSession, destroySession, requireAdmin, getSessionEmail } from "./auth";
import { sendRegistrationEmail, notifyOrdinaryLead, registrationRateLimited } from "./mail";
import { REGISTRATION_RECIPIENT } from "./site";
import type { Property, DemandBracket } from "./types";

const str = (v: FormDataEntryValue | null | undefined) => String(v ?? "").trim();

export type FormResult = { ok: true } | { ok: false; error: string };

/* ---------------- public leads ---------------- */

async function notifyAssigned(propertyId: string | undefined, subject: string, text: string) {
  const s = readStore();
  const agent = s.properties.find(p => p.id === propertyId)?.agentId;
  const to = s.agents.find(a => a.id === agent)?.email || REGISTRATION_RECIPIENT;
  await notifyOrdinaryLead(subject, text, to);
}

/** Anti-spam honeypot: real users leave the hidden "website" field empty. */
const spammed = (fd: FormData) => str(fd.get("website")).length > 0;
const SPAM_FAIL: FormResult = { ok: false, error: "Submission failed. Please try again." };

/** Property reference + source page captured on every ordinary lead (Launch Brief 03). */
function propertyMeta(propertyId?: string) {
  const p = readStore().properties.find(x => x.id === propertyId);
  return p ? { propertyReference: p.reference, source: `/properties/${p.slug}` } : { propertyReference: undefined, source: undefined };
}

export async function submitEnquiry(propertyId: string, propertyTitle: string, fd: FormData): Promise<FormResult> {
  if (spammed(fd)) return SPAM_FAIL;
  const name = str(fd.get("name")), phone = str(fd.get("phone")), email = str(fd.get("email")), message = str(fd.get("message"));
  if (!name || !phone || !message) return { ok: false, error: "Please add your name, phone number and a message." };
  const meta = propertyMeta(propertyId);
  mutate(s => { s.enquiries.unshift({ id: uid(), type: "enquiry", name, phone, email, propertyId, propertyTitle, ...meta, message, status: "new", createdAt: new Date().toISOString() }); });
  await notifyAssigned(propertyId, `Property enquiry – ${propertyTitle}`, `Name: ${name}\nPhone: ${phone}\nEmail: ${email || "—"}\nProperty: ${propertyTitle}\n\n${message}`);
  return { ok: true };
}

export async function submitGeneralEnquiry(fd: FormData, sourcePath = "/contact"): Promise<FormResult> {
  if (spammed(fd)) return SPAM_FAIL;
  const name = str(fd.get("name")), phone = str(fd.get("phone")), email = str(fd.get("email")), message = str(fd.get("message"));
  if (!name || !phone || !message) return { ok: false, error: "Please add your name, phone number and a message." };
  mutate(s => { s.enquiries.unshift({ id: uid(), type: "enquiry", name, phone, email, source: sourcePath, message, status: "new", createdAt: new Date().toISOString() }); });
  await notifyOrdinaryLead("Website enquiry", `Name: ${name}\nPhone: ${phone}\nEmail: ${email || "—"}\n\n${message}`, REGISTRATION_RECIPIENT);
  return { ok: true };
}

export async function submitViewing(propertyId: string, propertyTitle: string, fd: FormData): Promise<FormResult> {
  if (spammed(fd)) return SPAM_FAIL;
  const name = str(fd.get("name")), phone = str(fd.get("phone")), email = str(fd.get("email"));
  const dateTime = str(fd.get("dateTime")), message = str(fd.get("message"));
  if (!name || !phone || !dateTime) return { ok: false, error: "Please add your name, phone number and preferred date/time." };
  const meta = propertyMeta(propertyId);
  mutate(s => { s.viewings.unshift({ id: uid(), propertyId, propertyTitle, ...meta, name, phone, email: email || undefined, dateTime, message, status: "new", createdAt: new Date().toISOString() }); });
  await notifyAssigned(propertyId, `Viewing request – ${propertyTitle}`, `Name: ${name}\nPhone: ${phone}\nEmail: ${email || "—"}\nProperty: ${propertyTitle}\nRequested: ${dateTime}\n\n${message || "—"}\n\nNote: this is a request until confirmed with the client.`);
  return { ok: true };
}

/** Property Management owner enquiry (Brand Guide, Services). No unsupported income/valuation promises. */
export async function submitManagement(fd: FormData): Promise<FormResult> {
  if (spammed(fd)) return SPAM_FAIL;
  const name = str(fd.get("name")), phone = str(fd.get("phone")), email = str(fd.get("email"));
  const location = str(fd.get("location")), propertyType = str(fd.get("propertyType")), units = str(fd.get("units"));
  const services = fd.getAll("services").map(String).filter(Boolean);
  const baseMessage = str(fd.get("message"));
  const message = [services.length ? `Required services: ${services.join(", ")}` : "", baseMessage].filter(Boolean).join("\n");
  if (!name || !phone || !location) return { ok: false, error: "Please add your name, phone number and property location." };
  mutate(s => { s.enquiries.unshift({ id: uid(), type: "management", name, phone, email, location, propertyType, units: units || undefined, source: "/management", message, status: "new", createdAt: new Date().toISOString() }); });
  await notifyOrdinaryLead("Property management enquiry", `Name: ${name}\nPhone: ${phone}\nEmail: ${email || "—"}\nLocation: ${location}\nType: ${propertyType}\nUnits: ${units || "—"}\n\n${message || "—"}`, REGISTRATION_RECIPIENT);
  return { ok: true };
}

export async function submitSell(fd: FormData): Promise<FormResult> {
  if (spammed(fd)) return SPAM_FAIL;
  const name = str(fd.get("name")), phone = str(fd.get("phone")), email = str(fd.get("email"));
  const location = str(fd.get("location")), propertyType = str(fd.get("propertyType"));
  const intent = str(fd.get("intent")) === "letting" ? "letting" : "selling";
  const askingPrice = str(fd.get("askingPrice")), message = str(fd.get("message"));
  if (!name || !phone || !location) return { ok: false, error: "Please add your name, phone number and property location." };
  mutate(s => { s.enquiries.unshift({ id: uid(), type: "sell", name, phone, email, location, propertyType, intent, askingPrice: askingPrice || undefined, source: "/sell", message, status: "new", createdAt: new Date().toISOString() }); });
  await notifyOrdinaryLead(`Sell/let enquiry (${intent})`, `Name: ${name}\nPhone: ${phone}\nEmail: ${email || "—"}\nLocation: ${location}\nType: ${propertyType}\nIntent: ${intent}\nAsking price: ${askingPrice || "—"}\n\n${message || "—"}`, REGISTRATION_RECIPIENT);
  return { ok: true };
}

/* ----- email-only registrations (Launch Brief 03A–03E) -----
   Buyer & rental-seeker registrations are emailed to the fixed office mailbox and
   are NEVER stored in the website database, admin dashboard or file storage.
   Success is returned only after the mail service accepts the message. */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const fail = (error: string): FormResult => ({ ok: false, error });
const sendFailure = () =>
  fail("We could not send your registration just now. Please try again, or call/WhatsApp us on +264 81 300 7555 — your enquiry has not been confirmed.");

async function clientIp() {
  const h = await headers();
  return (h.get("x-forwarded-for") ?? "").split(",")[0].trim() || "unknown";
}

function validFile(file: File): { ok: true; contentType: string } | { ok: false; error: string } {
  if (file.size === 0) return { ok: true, contentType: "" };
  if (file.size > 2 * 1024 * 1024) return { ok: false, error: "The uploaded file exceeds the 2 MB limit." };
  const ext = file.name.split(".").pop()?.toLowerCase();
  const allowed: Record<string, string> = { pdf: "application/pdf", jpg: "image/jpeg", jpeg: "image/jpeg", png: "image/png" };
  if (!ext || !allowed[ext]) return { ok: false, error: "Please upload a PDF, JPG or PNG file." };
  return { ok: true, contentType: allowed[ext] };
}

async function fileMagicOk(file: File) {
  const buf = Buffer.from(await file.arrayBuffer());
  const head = buf.subarray(0, 8);
  const isPdf = head.subarray(0, 4).toString() === "%PDF";
  const isJpg = head[0] === 0xff && head[1] === 0xd8;
  const isPng = head.equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]));
  return { ok: isPdf || isJpg || isPng, content: buf };
}

const regRef = (prefix: string) => `${prefix}-${Math.random().toString(36).toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 6) || "000000"}`;

export async function submitBuyerRegistration(fd: FormData): Promise<FormResult> {
  if (str(fd.get("website"))) return fail("Submission failed. Please try again."); // honeypot
  if (registrationRateLimited(await clientIp())) return fail("Too many attempts. Please try again later, or contact us by phone/WhatsApp.");

  const name = str(fd.get("name")), phone = str(fd.get("phone")), email = str(fd.get("email"));
  const preferredContact = str(fd.get("preferredContact"));
  const amount = Number(str(fd.get("amount")).replace(/[^0-9.]/g, ""));
  const issueDate = str(fd.get("issueDate")), expiryDate = str(fd.get("expiryDate"));
  const locations = fd.getAll("locations").map(String).filter(Boolean);
  const otherLocation = str(fd.get("otherLocation"));
  const propertyType = str(fd.get("propertyType"));
  const maxPrice = Number(str(fd.get("maxPrice")).replace(/[^0-9.]/g, ""));
  const bedrooms = str(fd.get("bedrooms"));
  const minPrice = str(fd.get("minPrice")), timeline = str(fd.get("timeline")), lender = str(fd.get("lender")), comments = str(fd.get("comments"));
  const marketing = fd.get("marketing") === "on";
  const notPreApproved = fd.get("notPreApproved") === "on";

  if (!name) return fail("Please add your full name and surname.");
  if (!phone && !email) return fail("Please add at least one contact method (phone/WhatsApp or email).");
  if (email && !EMAIL_RE.test(email)) return fail("That email address doesn't look valid.");
  if (fd.get("privacyAck") !== "on") return fail("Please acknowledge the Privacy Policy and email-only handling.");
  if (!notPreApproved) {
    if (!amount || amount <= 0) return fail("Please enter the pre-approved amount (greater than zero).");
    if (!issueDate || !expiryDate) return fail("Please add the issue and expiry dates of your pre-approval letter.");
  } else if (amount && amount <= 0) {
    return fail("Please enter the pre-approved amount (greater than zero), or choose “not pre-approved yet”.");
  }
  const today = new Date(); today.setHours(23, 59, 59, 999);
  if (issueDate && new Date(issueDate) > today) return fail("The issue date cannot be in the future.");
  if (issueDate && expiryDate && new Date(expiryDate) < new Date(issueDate)) return fail("The expiry date must be on or after the issue date.");
  if (!locations.length && !otherLocation) return fail("Please select at least one preferred location.");
  if (!propertyType) return fail("Please select a property type.");
  if (!maxPrice || maxPrice <= 0) return fail("Please enter your maximum desired purchase price.");

  const file = fd.get("letter");
  let attachment: { filename: string; content: Buffer; contentType: string } | undefined;
  if (file instanceof File && file.size > 0) {
    const v = validFile(file);
    if (!v.ok) return fail(v.error);
    const magic = await fileMagicOk(file);
    if (!magic.ok) return fail("That file doesn't appear to be a valid PDF, JPG or PNG.");
    attachment = { filename: file.name.slice(0, 80), content: magic.content, contentType: v.contentType };
  }

  const expired = expiryDate ? new Date(expiryDate) < new Date(new Date().toDateString()) : false;
  const reference = regRef("AP-BUY");
  const lines = [
    `Reference: ${reference}`,
    `Full name: ${name}`,
    `Phone/WhatsApp: ${phone || "—"}`,
    `Email: ${email || "—"}`,
    `Preferred contact: ${preferredContact || "—"}`,
    notPreApproved
      ? `Pre-approval: none yet — ordinary buyer registration (no letter supplied)`
      : `Pre-approved amount (N$): ${amount.toLocaleString()}`,
    `Issuing lender: ${lender || "—"}`,
    `Date issued: ${issueDate || "—"}`,
    `Expiry date: ${expiryDate || "—"}${expired ? "  *** EXPIRED — do not count as active pre-approval ***" : ""}`,
    `Preferred locations: ${[...locations, ...(otherLocation ? [`Other: ${otherLocation}`] : [])].join(", ")}`,
    `Property type wanted: ${propertyType}`,
    `Maximum desired purchase price (N$): ${maxPrice.toLocaleString()}`,
    `Minimum price (optional): ${minPrice || "—"}`,
    `Bedrooms: ${bedrooms || "—"}`,
    `Buying timeline: ${timeline || "—"}`,
    `Property alerts permission: ${marketing ? "YES" : "no"}`,
    `Privacy acknowledgement: yes (email-only handling)`,
    attachment ? `Attachment: ${attachment.filename} (pre-approval letter)` : "Attachment: none supplied",
    comments ? `\nComments:\n${comments}` : "",
  ].filter(Boolean).join("\n");

  try {
    await sendRegistrationEmail(
      { subject: `Pre-approved buyer enquiry – ${reference}`, text: `New pre-approved buyer registration via the Assured Properties website.\n\n${lines}`, attachment },
      REGISTRATION_RECIPIENT,
    );
  } catch { return sendFailure(); }
  return { ok: true };
}

export async function submitRenterRegistration(fd: FormData): Promise<FormResult> {
  if (str(fd.get("website"))) return fail("Submission failed. Please try again."); // honeypot
  if (registrationRateLimited(await clientIp())) return fail("Too many attempts. Please try again later, or contact us by phone/WhatsApp.");

  const name = str(fd.get("name")), phone = str(fd.get("phone")), email = str(fd.get("email"));
  const preferredContact = str(fd.get("preferredContact"));
  const locations = fd.getAll("locations").map(String).filter(Boolean);
  const otherLocation = str(fd.get("otherLocation"));
  const budget = Number(str(fd.get("budget")).replace(/[^0-9.]/g, ""));
  const propertyType = str(fd.get("propertyType"));
  const bedrooms = str(fd.get("bedrooms"));
  const moveInDate = str(fd.get("moveInDate")), flexible = fd.get("flexible") === "on";
  const deposit = str(fd.get("deposit")), history = str(fd.get("history")), requirements = str(fd.get("requirements"));
  const referencePermission = fd.get("referencePermission") === "on";
  const marketing = fd.get("marketing") === "on";

  if (!name) return fail("Please add your full name and surname.");
  if (!phone && !email) return fail("Please add at least one contact method (phone/WhatsApp or email).");
  if (email && !EMAIL_RE.test(email)) return fail("That email address doesn't look valid.");
  if (fd.get("privacyAck") !== "on") return fail("Please acknowledge the Privacy Policy and email-only handling.");
  if (!locations.length && !otherLocation) return fail("Please select at least one preferred location.");
  if (!budget || budget <= 0) return fail("Please enter your maximum monthly rental budget (greater than zero).");
  if (!propertyType) return fail("Please select a property type.");
  if (!moveInDate && !flexible) return fail("Please pick a preferred move-in date, or tick “I'm flexible”.");

  const reference = regRef("AP-RENT");
  const lines = [
    `Reference: ${reference}`,
    `Full name: ${name}`,
    `Phone/WhatsApp: ${phone || "—"}`,
    `Email: ${email || "—"}`,
    `Preferred contact: ${preferredContact || "—"}`,
    `Preferred locations: ${[...locations, ...(otherLocation ? [`Other: ${otherLocation}`] : [])].join(", ")}`,
    `Maximum monthly rent (N$): ${budget.toLocaleString()} (excluding deposit and utilities)`,
    `Property type wanted: ${propertyType}`,
    `Bedrooms: ${bedrooms || "—"}`,
    `Preferred move-in: ${flexible ? "Flexible" : moveInDate}`,
    `Deposit readiness: ${deposit || "—"}`,
    `Previous rental history: ${history || "—"}`,
    `Pets / other requirements: ${requirements || "—"}`,
    `Permission to contact a previous landlord: ${referencePermission ? "YES" : "no"}`,
    `Property alerts permission: ${marketing ? "YES" : "no"}`,
    `Privacy acknowledgement: yes (email-only handling)`,
  ].join("\n");

  try {
    await sendRegistrationEmail(
      { subject: `Rental-seeker enquiry – ${reference}`, text: `New rental-seeker registration via the Assured Properties website.\n\n${lines}` },
      REGISTRATION_RECIPIENT,
    );
  } catch { return sendFailure(); }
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
  features: string[]; details?: string[]; videoUrl?: string;
  agentId: string; status: Property["status"];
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
      details: (input.details ?? []).map(s => s.trim()).filter(Boolean),
      videoUrl: input.videoUrl?.trim() || undefined,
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

export async function setEnquiryStatus(id: string, status: "new" | "assigned" | "contacted" | "appointment" | "converted" | "closed") {
  await requireAdmin();
  mutate(s => { const e = s.enquiries.find(x => x.id === id); if (e) e.status = status; });
  revalidatePath("/admin/enquiries"); revalidatePath("/admin");
}
export async function setViewingStatus(id: string, status: "new" | "confirmed" | "completed" | "cancelled") {
  await requireAdmin();
  mutate(s => { const v = s.viewings.find(x => x.id === id); if (v) v.status = status; });
  revalidatePath("/admin/viewings"); revalidatePath("/admin");
}

/* ---------------- admin: aggregate demand (managers only) ----------------
   Stores ONLY approved anonymous totals/brackets + snapshot date + audit.
   No per-client records are ever accepted here. */

export interface DemandInput {
  snapshotDate: string;
  buyerBrackets: DemandBracket[];
  tenantBrackets: DemandBracket[];
}

function cleanBrackets(rows: DemandBracket[]): DemandBracket[] {
  return rows
    .map(b => ({ label: String(b.label ?? "").trim(), count: Number(b.count) }))
    .filter(b => b.label.length > 0 || b.count > 0);
}

export async function saveDemand(input: DemandInput, mode: "draft" | "published"): Promise<{ ok: boolean; error?: string }> {
  await requireAdmin();
  const buyers = cleanBrackets(input.buyerBrackets ?? []);
  const tenants = cleanBrackets(input.tenantBrackets ?? []);
  const all = [...buyers, ...tenants];
  if (all.some(b => !b.label)) return { ok: false, error: "Every bracket needs a label." };
  if (all.some(b => !Number.isInteger(b.count) || b.count < 0)) return { ok: false, error: "Counts must be whole numbers of zero or more." };
  if (mode === "published") {
    if (!input.snapshotDate) return { ok: false, error: "A snapshot (as-of) date is required before publishing." };
    if (new Date(input.snapshotDate) > new Date()) return { ok: false, error: "The snapshot date cannot be in the future." };
  }
  const actor = await getSessionEmail();
  mutate(s => {
    s.demand = {
      status: mode,
      snapshotDate: input.snapshotDate || "",
      publishedAt: mode === "published" ? new Date().toISOString() : s.demand.publishedAt,
      buyerBrackets: buyers,
      tenantBrackets: tenants,
    };
    (s.demandAudit ??= []).unshift({
      at: new Date().toISOString(), actor,
      action: mode === "published" ? "Published demand figures" : "Saved demand draft",
    });
    s.demandAudit = s.demandAudit.slice(0, 50);
  });
  revalidatePath("/demand"); revalidatePath("/", "layout"); revalidatePath("/admin/demand");
  return { ok: true };
}

export async function unpublishDemand() {
  await requireAdmin();
  const actor = await getSessionEmail();
  mutate(s => {
    s.demand.status = "draft";
    (s.demandAudit ??= []).unshift({ at: new Date().toISOString(), actor, action: "Unpublished demand figures (back to draft)" });
  });
  revalidatePath("/demand"); revalidatePath("/", "layout"); revalidatePath("/admin/demand");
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
