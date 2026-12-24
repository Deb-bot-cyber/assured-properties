import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { getPublicDemand, demandTotal, visibleBrackets, DEMAND_SUPPRESS_BELOW } from "@/lib/store";
import { isAdmin } from "@/lib/auth";
import { formatDate } from "@/lib/format";

export const metadata: Metadata = { title: "Buyer & Tenant Demand — Assured Property Match" };
export const dynamic = "force-dynamic";

/** Anonymous aggregate demand (Launch Brief 03C). Zero-state until a manager publishes verified figures. */
export default async function DemandPage({ searchParams }: { searchParams: Promise<{ preview?: string }> }) {
  const preview = (await searchParams).preview === "1" && (await isAdmin());
  const d = getPublicDemand(preview);
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10 pb-16">
      <p className="text-gold font-bold tracking-[0.18em] uppercase text-xs mb-2">Assured Property Match</p>
      <h1 className="font-serif text-3xl sm:text-4xl font-bold text-navy">Buyer &amp; tenant demand</h1>
      <p className="text-slate-600 mt-2">Active registrations, grouped by desired purchase price or monthly rent.</p>

      {preview && (
        <p className="mt-4 rounded-lg bg-amber-50 border border-amber-300 text-amber-900 px-4 py-3 text-sm font-semibold" role="status">
          Preview — this draft snapshot is not public.
        </p>
      )}

      {!d ? (
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <section className="rounded-2xl bg-navy text-white p-6 sm:p-8" aria-label="Buyer demand">
            <ShieldCheck className="w-8 h-8 text-gold-light" />
            <h2 className="font-serif text-2xl font-bold mt-3">Verified buyers are registering now</h2>
            <p className="text-slate-200 mt-2 text-sm leading-relaxed">
              We publish anonymous demand figures only once there is enough verified, in-date information to share safely.
              Sellers: list your property and we’ll match it to registered buyers. Buyers: register your pre-approval today.
            </p>
            <div className="flex flex-wrap gap-2 mt-5">
              <Link href="/buyer-registration" className="inline-flex items-center gap-1.5 bg-gold hover:bg-gold-dark text-white font-bold px-4 py-2.5 rounded-lg text-sm">Already Pre-Approved? <ArrowRight className="w-4 h-4" /></Link>
              <Link href="/sell" className="inline-flex items-center gap-1.5 border-2 border-white text-white font-bold px-4 py-2.5 rounded-lg text-sm">List Your Property</Link>
            </div>
          </section>
          <section className="rounded-2xl bg-gold text-white p-6 sm:p-8" aria-label="Rental demand">
            <ShieldCheck className="w-8 h-8" />
            <h2 className="font-serif text-2xl font-bold mt-3">Rental seekers are registering now</h2>
            <p className="text-red-50 mt-2 text-sm leading-relaxed">
              Landlords: tell us about your rental and connect with registered tenants. Tenants: register your budget and
              preferred area — no account needed.
            </p>
            <div className="flex flex-wrap gap-2 mt-5">
              <Link href="/renter-registration" className="inline-flex items-center gap-1.5 bg-white text-gold-dark font-bold px-4 py-2.5 rounded-lg text-sm">Find My Next Home <ArrowRight className="w-4 h-4" /></Link>
              <Link href="/sell?intent=letting" className="inline-flex items-center gap-1.5 border-2 border-white text-white font-bold px-4 py-2.5 rounded-lg text-sm">Find a Tenant</Link>
            </div>
          </section>
        </div>
      ) : (
        <>
          <p className="inline-block mt-5 bg-sand border border-slate-200 rounded-lg px-3.5 py-2 text-sm font-semibold text-navy">
            Last updated: {formatDate(d.snapshotDate)}
          </p>
          <div className="grid gap-5 md:grid-cols-2 mt-6 items-start">
            <DemandPanel title="Pre-approved buyers" subtitle="Purchase budget" brackets={visibleBrackets(d.buyerBrackets)} total={demandTotal(d.buyerBrackets)} barClass="bg-navy" allBrackets={d.buyerBrackets} sharedMax={Math.max(1, ...d.buyerBrackets.map(b => b.count), ...d.tenantBrackets.map(b => b.count))} />
            <DemandPanel title="Rental seekers" subtitle="Monthly rent excluding utilities" brackets={visibleBrackets(d.tenantBrackets)} total={demandTotal(d.tenantBrackets)} barClass="bg-gold" allBrackets={d.tenantBrackets} sharedMax={Math.max(1, ...d.buyerBrackets.map(b => b.count), ...d.tenantBrackets.map(b => b.count))} />
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 mt-6">
            <p className="flex-1 text-sm text-slate-600 bg-sand border border-slate-200 rounded-xl px-4 py-3">
              Buyers have verified, current pre-approvals. Rental seekers are not approved tenants. No personal information is shown.
            </p>
            <Link href="/sell" className="inline-flex justify-center items-center gap-1.5 bg-gold hover:bg-gold-dark text-white font-bold px-6 py-3.5 rounded-lg shrink-0">
              List Your Property <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </>
      )}
    </div>
  );
}

function DemandPanel({ title, subtitle, brackets, total, barClass, allBrackets, sharedMax }: {
  title: string; subtitle: string; brackets: { label: string; count: number }[];
  total: number; barClass: string; allBrackets: { label: string; count: number }[]; sharedMax: number;
}) {
  const max = sharedMax;
  const suppressed = allBrackets.length - brackets.length;
  return (
    <section id={title.startsWith("Pre") ? "buyers" : "tenants"} className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 scroll-mt-24 shadow-sm transition duration-300 hover:shadow-lg" aria-label={title}>
      <h2 className="font-serif text-2xl font-bold text-navy">{title}</h2>
      <p className="text-sm text-slate-500 mt-0.5">{subtitle}</p>
      <ul className="mt-5 space-y-4">
        {brackets.map(b => (
          <li key={b.label}>
            <div className="flex items-baseline justify-between gap-3">
              <span className="text-sm text-slate-700">{b.label}</span>
              <span className="font-serif font-bold text-navy text-lg">{b.count}</span>
            </div>
            <div className="h-2.5 rounded-full bg-slate-100 mt-1.5 overflow-hidden">
              <div className={`h-full rounded-full ${barClass}`} style={{ width: `${Math.max(3, Math.round((b.count / max) * 100))}%` }} />
            </div>
          </li>
        ))}
        {!brackets.length && <li className="text-sm text-slate-500">Breakdown withheld to protect privacy.</li>}
      </ul>
      {suppressed > 0 && (
        <p className="text-xs text-slate-400 mt-4">Small categories (under {DEMAND_SUPPRESS_BELOW}) are combined/withheld so individuals cannot be identified.</p>
      )}
      <div className="flex items-baseline justify-between border-t border-slate-200 mt-5 pt-4">
        <span className="font-serif text-xl font-bold text-navy">Total active</span>
        <span className="font-serif text-2xl font-bold text-navy">{total}</span>
      </div>
    </section>
  );
}
