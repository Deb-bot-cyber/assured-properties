import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BedDouble, Bath, Car, Ruler, MapPin, Home, Phone, MessageCircle, Mail, Check, CalendarClock } from "lucide-react";
import Gallery from "@/components/Gallery";
import AgentAvatar from "@/components/AgentAvatar";
import { ViewingForm, EnquiryForm } from "@/components/LeadForms";
import { getPublicProperty, getAgent, readStore } from "@/lib/store";
import { formatPrice, publicStatusLabel } from "@/lib/format";
import { whatsappLink } from "@/lib/site";

export async function generateStaticParams() {
  return readStore().properties.filter(p => p.publication === "published").map(p => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getPublicProperty((await params).slug);
  if (!p) return { title: "Property not found" };
  return {
    title: `${p.title} — ${formatPrice(p.price)}`,
    description: `${p.type} ${p.listingType === "buy" ? "for sale" : "to rent"} in ${p.location}: ${p.bedrooms} bedrooms, ${p.bathrooms} bathrooms, ${p.floorSize} m². ${p.description.slice(0, 110)}…`,
  };
}

export default async function PropertyPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = getPublicProperty((await params).slug);
  if (!p) notFound();
  const agent = getAgent(p.agentId);
  const wa = whatsappLink(agent.whatsapp, `Hello ${agent.name.split(" ")[0]}, I'm interested in "${p.title}" (${p.location}) listed at ${formatPrice(p.price)}. Is it still available?`);
  const isActive = p.status === "available" || p.status === "under-offer";

  const facts = [
    { Icon: BedDouble, label: "Bedrooms", value: p.bedrooms || "—" },
    { Icon: Bath, label: "Bathrooms", value: p.bathrooms || "—" },
    ...(p.garages ? [{ Icon: Car, label: "Garages", value: p.garages }] : []),
    { Icon: Ruler, label: "Floor size", value: p.floorSize ? `${p.floorSize} m²` : "—" },
    { Icon: Home, label: "Property type", value: p.type },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "RealEstateListing",
    name: p.title,
    description: p.description,
    identifier: p.reference,
    address: { "@type": "PostalAddress", addressLocality: p.location, addressRegion: "Khomas", addressCountry: "NA" },
    offers: {
      "@type": "Offer", price: p.price, priceCurrency: "NAD",
      availability: p.status === "available" ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
    },
  };
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-6 pb-24 lg:pb-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav aria-label="Breadcrumb" className="text-sm text-slate-500 mb-4">
        <Link href="/" className="hover:text-navy">Home</Link> {" / "}
        <Link href={p.listingType === "buy" ? "/buy" : "/rent"} className="hover:text-navy">{p.listingType === "buy" ? "Buy" : "Rent"}</Link> {" / "}
        <span className="text-navy font-medium">{p.location}</span>
      </nav>

      <div className="grid lg:grid-cols-[1fr_380px] gap-8 items-start">
        <div className="min-w-0">
          {/* 1. Gallery */}
          <Gallery images={p.images} title={p.title} />

          {/* 2–4. Price, status, title, key facts */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <p className="text-3xl sm:text-4xl font-bold text-navy">
              {formatPrice(p.price)}
              {p.listingType === "rent" && <span className="text-base font-medium text-slate-500"> /month</span>}
            </p>
            <span className={`text-sm font-bold text-white px-3 py-1.5 rounded-full ${p.status === "available" ? "bg-gold" : p.status === "under-offer" ? "bg-navy" : "bg-slate-700"}`}>
              {publicStatusLabel(p.status, p.listingType)}
            </span>
            <span className="text-sm text-slate-500">Listing reference <span className="font-bold text-navy">{p.reference}</span></span>
          </div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-navy mt-2">{p.title}</h1>
          <p className="flex items-center gap-1.5 text-slate-600 mt-1"><MapPin className="w-4 h-4 text-gold-dark" /> {p.location}, Windhoek</p>

          <dl className="grid grid-cols-2 sm:grid-cols-5 gap-3 mt-6">
            {facts.map(({ Icon, label, value }) => (
              <div key={label} className="bg-white border border-slate-200 rounded-xl p-3 text-center">
                <Icon className="w-5 h-5 mx-auto text-navy" />
                <dt className="text-[11px] uppercase tracking-wide text-slate-500 mt-1.5">{label}</dt>
                <dd className="font-bold text-navy">{value}</dd>
              </div>
            ))}
          </dl>
          {p.erfSize ? <p className="text-sm text-slate-500 mt-3">Erf size: <span className="font-semibold text-navy">{p.erfSize} m²</span></p> : null}

          {/* 5–6. CTA hierarchy (desktop): primary viewing form is alongside; quick actions here */}
          <div className="flex flex-col sm:flex-row gap-3 mt-6 lg:hidden">
            <a href="#viewing" className="flex-1 inline-flex justify-center items-center gap-2 bg-gold hover:bg-gold-dark text-white font-bold py-3.5 rounded-lg"><CalendarClock className="w-5 h-5" /> Request Viewing</a>
            <a href={wa} target="_blank" rel="noreferrer" className="flex-1 inline-flex justify-center items-center gap-2 bg-[#178a44] text-white font-bold py-3.5 rounded-lg"><MessageCircle className="w-5 h-5" /> WhatsApp Agent</a>
            <a href={`tel:${agent.phone.replace(/\s/g, "")}`} className="flex-1 inline-flex justify-center items-center gap-2 border-2 border-navy text-navy font-bold py-3.5 rounded-lg"><Phone className="w-5 h-5" /> Call Agent</a>
          </div>

          {/* 7. Description */}
          <section className="mt-8">
            <h2 className="font-serif text-xl font-bold text-navy mb-2">About this property</h2>
            <p className="text-slate-700 leading-relaxed whitespace-pre-line">{p.description}</p>
          </section>

          {/* 8. Features */}
          {p.features.length > 0 && (
            <section className="mt-8">
              <h2 className="font-serif text-xl font-bold text-navy mb-3">Features</h2>
              <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2">
                {p.features.map(f => (
                  <li key={f} className="flex items-start gap-2 text-slate-700"><Check className="w-4 h-4 mt-1 shrink-0 text-emerald-600" /> {f}</li>
                ))}
              </ul>
            </section>
          )}

          {/* 10. Agent block */}
          <section className="mt-10 bg-white border border-slate-200 rounded-2xl p-5 flex flex-col sm:flex-row gap-4 items-start sm:items-center" aria-label="Listed by agent">
            <AgentAvatar agent={agent} size={80} />
            <div className="flex-1 min-w-0">
              <p className="text-xs uppercase tracking-wide text-slate-500">Listed by</p>
              <h2 className="font-serif text-xl font-bold text-navy">{agent.name}</h2>
              <p className="text-sm text-slate-500">{agent.title}</p>
              <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2 text-sm">
                <a href={`tel:${agent.phone.replace(/\s/g, "")}`} className="inline-flex items-center gap-1.5 text-navy font-medium hover:text-gold-dark"><Phone className="w-4 h-4" /> {agent.phone}</a>
                <a href={`mailto:${agent.email}`} className="inline-flex items-center gap-1.5 text-navy font-medium hover:text-gold-dark"><Mail className="w-4 h-4" /> {agent.email}</a>
              </div>
            </div>
            <div className="flex sm:flex-col gap-2 w-full sm:w-auto">
              <a href={wa} target="_blank" rel="noreferrer" className="flex-1 sm:flex-none inline-flex justify-center items-center gap-2 bg-[#1faa55] text-white font-semibold px-4 py-2.5 rounded-lg whitespace-nowrap"><MessageCircle className="w-4 h-4" /> WhatsApp</a>
              <a href={`tel:${agent.phone.replace(/\s/g, "")}`} className="flex-1 sm:flex-none inline-flex justify-center items-center gap-2 border-2 border-navy text-navy font-semibold px-4 py-2.5 rounded-lg whitespace-nowrap"><Phone className="w-4 h-4" /> Call</a>
            </div>
          </section>
        </div>

        {/* Sidebar: primary + tertiary CTAs */}
        <aside className="space-y-5 lg:sticky lg:top-24">
          <div id="viewing" className="scroll-mt-24">
            {isActive
              ? <ViewingForm propertyId={p.id} propertyTitle={p.title} />
              : <div className="bg-white rounded-2xl border border-slate-200 p-6 text-center text-slate-600">This property is {publicStatusLabel(p.status, p.listingType).toLowerCase()} and no longer open for viewings.</div>}
          </div>
          {isActive && <EnquiryForm propertyId={p.id} propertyTitle={p.title} />}
        </aside>
      </div>

      {/* Mobile sticky action bar — brief §7/§13 */}
      {isActive && (
        <div className="fixed bottom-0 inset-x-0 z-40 lg:hidden bg-white border-t border-slate-200 grid grid-cols-3 pb-[env(safe-area-inset-bottom)] shadow-[0_-2px_12px_rgba(0,0,0,0.08)]">
          <a href={`tel:${agent.phone.replace(/\s/g, "")}`} className="flex flex-col items-center gap-0.5 py-2.5 text-navy font-semibold text-xs"><Phone className="w-5 h-5" /> Call</a>
          <a href={wa} target="_blank" rel="noreferrer" className="flex flex-col items-center gap-0.5 py-2.5 text-[#178a44] font-semibold text-xs border-x border-slate-200"><MessageCircle className="w-5 h-5" /> WhatsApp</a>
          <a href="#viewing" className="flex flex-col items-center gap-0.5 py-2.5 bg-gold text-white font-bold text-xs"><CalendarClock className="w-5 h-5" /> Request Viewing</a>
        </div>
      )}
    </div>
  );
}
