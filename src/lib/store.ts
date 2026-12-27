import fs from "node:fs";
import path from "node:path";
import type { Store, Property, SearchFilters } from "./types";
import { seedStore } from "./seed";
import { slugify } from "./format";

const file = path.join(process.cwd(), "data", "store.json");

export function readStore(): Store {
  try {
    if (!fs.existsSync(file)) { writeStore(seedStore); return structuredClone(seedStore); }
    return JSON.parse(fs.readFileSync(file, "utf8")) as Store;
  } catch { return structuredClone(seedStore); }
}

export function writeStore(s: Store) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const tmp = file + ".tmp";
  fs.writeFileSync(tmp, JSON.stringify(s, null, 2));
  fs.renameSync(tmp, file);
}

export function mutate<T>(fn: (s: Store) => T): T {
  const s = readStore(); const r = fn(s); writeStore(s); return r;
}

export const uid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36);

/* ---------- public queries ---------- */

/** Published + active (Available / Under Offer). Sold/Rented excluded from default search (brief §12). */
export function searchProperties(f: SearchFilters = {}): Property[] {
  return readStore().properties
    .filter(p => p.publication === "published" && (p.status === "available" || p.status === "under-offer"))
    .filter(p => !f.listingType || p.listingType === f.listingType)
    .filter(p => !f.location || p.location === f.location)
    .filter(p => !f.type || p.type === f.type)
    .filter(p => !f.minPrice || p.price >= f.minPrice)
    .filter(p => !f.maxPrice || p.price <= f.maxPrice)
    .filter(p => !f.bedrooms || p.bedrooms >= f.bedrooms)
    .sort((a, b) =>
      f.sort === "price-asc" ? a.price - b.price
      : f.sort === "price-desc" ? b.price - a.price
      : +new Date(b.createdAt) - +new Date(a.createdAt));
}

/** Detail pages remain reachable for Sold/Rented published properties. */
export function getPublicProperty(slug: string) {
  return readStore().properties.find(p => p.slug === slug && p.publication === "published") ?? null;
}

export function getFeatured(limit = 6) {
  return searchProperties().filter(p => p.featured).slice(0, limit);
}
export function getAgent(id: string) {
  return readStore().agents.find(a => a.id === id) ?? readStore().agents[0];
}

/* ---------- anonymous demand snapshot (Launch Brief 03C/03E) ---------- */

/** Brackets with fewer than this many people are withheld publicly (small-count suppression). */
export const DEMAND_SUPPRESS_BELOW = 5;
/** Snapshots older than this are hidden publicly as stale. */
export const DEMAND_STALE_DAYS = 30;
/** Proposed minimum active registrations before a category total may be shown publicly (owner to approve). */
export const DEMAND_MIN_TOTAL = 20;

export const demandTotal = (brackets: { count: number }[]) => brackets.reduce((s, b) => s + b.count, 0);
export const visibleBrackets = (brackets: { label: string; count: number }[]) =>
  brackets.filter(b => b.count >= DEMAND_SUPPRESS_BELOW);

/**
 * Public demand, or null when figures must be hidden: unpublished, stale
 * (>30 days), or no verified registrations yet. Preview (admin only) bypasses.
 */
export function getPublicDemand(preview = false) {
  const d = readStore().demand;
  if (!d) return null;
  if (preview) return d;
  if (d.status !== "published" || !d.snapshotDate) return null;
  const ageDays = (Date.now() - +new Date(d.snapshotDate)) / 86_400_000;
  if (Number.isNaN(ageDays) || ageDays > DEMAND_STALE_DAYS) return null;
  if (demandTotal(d.buyerBrackets) === 0 && demandTotal(d.tenantBrackets) === 0) return null;
  return d;
}
export const isDemandStale = (snapshotDate: string) => {
  const age = (Date.now() - +new Date(snapshotDate)) / 86_400_000;
  return Number.isNaN(age) || age > DEMAND_STALE_DAYS;
};
export function uniqueSlug(title: string, excludeId?: string) {
  const s = readStore(); const base = slugify(title); let slug = base; let i = 2;
  while (s.properties.some(p => p.slug === slug && p.id !== excludeId)) slug = `${base}-${i++}`;
  return slug;
}
