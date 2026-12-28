import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BedDouble, Bath, Car, Ruler, MapPin, Home, Phone, MessageCircle, Mail, Check, CalendarClock } from "lucide-react";
import Gallery from "@/components/Gallery";
import AgentAvatar from "@/components/AgentAvatar";
import { ViewingForm, EnquiryForm } from "@/components/LeadForms";
import { getPublicProperty, getAgent, readStore } from "@/lib/store";
import { formatPrice, publicStatusLabel } from "@/lib/format";
import { whatsappLink, siteUrl, NON_RESIDENTIAL_TYPES, site } from "@/lib/site";
import ShareButtons from "@/components/ShareButtons";

export async function generateStaticParams() {
  return readStore().properties.filter(p => p.publication === "published").map(p => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getPublicProperty((await params).slug);
  if (!p) return { title: "Property not found" };
  const cover = p.images.find(i => i.url)?.url;
  const priceLabel = `${formatPrice(p.price)}${p.listingType === "rent" ? "/month" : ""}`;
  return {
    title: `${p.title} — ${priceLabel}`,
    description: `${p.type} ${p.listingType === "buy" ? "for sale" : "to rent"} in ${p.location}: ${p.bedrooms} bedrooms, ${p.bathrooms} bathrooms, ${p.floorSize} m². ${p.description.slice(0, 110)}…`,
    openGraph: {
      type: "website",
      title: `${p.title} — ${priceLabel}`,
      description: `${p.type} in ${p.location} · Ref ${p.reference} · ${priceLabel}`,
      url: `${siteUrl()}/properties/${p.slug}`,
      images: cover ? [{ url: cover, width: 1200, height: 800, alt: p.images[0]?.alt || p.title }] : undefined,
    },
  };
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="flex items-center gap-2.5 font-serif text-xl font-bold text-navy mb-3">
      <span className="inline-block w-1.5 h-6 rounded bg-gold shrink-0" aria-hidden="true" /> {children}
    </h2>
  );
}

export default async function PropertyPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = getPublicProperty((await params).slug);
  if (!p) notFound();
  const agent = getAgent(p.agentId);
  const wa = whatsappLink(agent.whatsapp, `Hello ${agent.name.split(" ")[0]}, I'm interested in "${p.title}" (${p.location}) listed at ${formatPrice(p.price)}. Is it still available?`);
  const isActive = p.status === "available" || p.status === "under-offer";

  const residential = !NON_RESIDENTIAL_TYPES.includes(p.type);
  const facts = [
    ...(residential ? [{ Icon: BedDouble, label: "Bedrooms", value: p.bedrooms || "—" }] : []),
    ...(residential ? [{ Icon: Bath, label: "Bathrooms", value: p.bathrooms || "—" }] : []),
    ...(p.garages ? [{ Icon: Car, label: "Garages", value: p.garages }] : []),
    { Icon: Ruler, label: "Floor size", value: p.floorSize ? `${p.floorSize} m²` : "—" },
    { Icon: Home, label: "Property type", value: p.type },
  ];
  const detailLines = (p.details ?? []).filter(Boolean);
  const ytId = p.videoUrl?.match(/(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([\w-]{6,})/)?.[1];
  const vimeoId = p.videoUrl?.match(/vimeo\.com\/(\d+)/)?.[1];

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
    <div className="w-full px-5 sm:px-[60px] lg:px-[80px] py-6 pb-24 lg:pb-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav aria-label="Breadcrumb" className="text-sm text-slate-500 mb-4">
        <Link href="/" className="hover:text-navy">Home</Link> {" / "}
        <Link href={p.listingType === "buy" ? "/buy" : "/rent"} className="hover:text-navy">{p.listingType === "buy" ? "Buy" : "Rent"}</Link> {" / "}
        <span className="text-navy font-medium">{p.location}</span>
      </nav>

      {/* 1. Gallery — full-width cinematic hero */}
      <Gallery images={p.images} title={p.title} wide />

      <div className="grid lg:grid-cols-[minmax(0,1fr)_380px] gap-6 lg:gap-8 items-start mt-6">
        <div className="min-w-0">
          {/* 2–4. Price header card: price, status, title, location, share */}
          <section className="bg-white border border-slate-200 rounded-2xl shadow-sm p-5 sm:p-6" aria-label="Price and location">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-3">
                  <p className="text-3xl sm:text-4xl font-extrabold text-navy tracking-tight">
                    {formatPrice(p.price)}
                    {p.listingType === "rent" && <span className="text-base font-medium text-slate-500"> /month</span>}
                  </p>
                  <span className={`text-sm font-bold text-white px-3 py-1.5 rounded-full shadow-sm ${p.status === "available" ? "bg-gold" : p.status === "under-offer" ? "bg-navy" : "bg-slate-700"}`}>
                    {publicStatusLabel(p.status, p.listingType)}
                  </span>
                  <span className="text-sm text-slate-500">Listing reference <span className="font-bold text-navy">{p.reference}</span></span>
                </div>
                <h1 className="font-serif text-2xl sm:text-3xl font-bold text-navy mt-3 leading-snug">{p.title}</h1>
                <p className="flex items-center gap-1.5 text-slate-600 mt-1.5"><MapPin className="w-4 h-4 text-gold shrink-0" /> {p.location}, Windhoek</p>
                {p.listingType === "rent" && !residential && p.floorSize > 0 && (
                  <p className="text-sm text-slate-500 mt-1">≈ {formatPrice(Math.round(p.price / p.floorSize))} per m² · {p.floorSize} m² floor area</p>
                )}
              </div>
              <ShareButtons title={p.title} priceLabel={`${formatPrice(p.price)}${p.listingType === "rent" ? "/month" : ""}`} url={`${siteUrl()}/properties/${p.slug}`} />
            </div>
          </section>

          <dl className="grid grid-cols-2 sm:grid-cols-5 gap-3 mt-4">
            {facts.map(({ Icon, label, value }) => (
              <div key={label} className="bg-white border border-slate-200 rounded-2xl shadow-sm p-4 text-center transition duration-300 hover:-translate-y-0.5 hover:border-gold/50 hover:shadow-md">
                <span className="grid place-items-center w-10 h-10 mx-auto rounded-full bg-sand text-navy"><Icon className="w-5 h-5" /></span>
                <dt className="text-[11px] uppercase tracking-wide text-slate-500 mt-2">{label}</dt>
                <dd className="font-bold text-navy mt-0.5">{value}</dd>
              </div>
            ))}
          </dl>
          {p.erfSize ? <p className="text-sm text-slate-500 mt-3">Erf size: <span className="font-semibold text-navy">{p.erfSize} m²</span></p> : null}

          {/* CTAs 5–6 are served by the sticky sidebar (desktop/tablet) and the mobile sticky bar */}

          {/* Walkthrough video (optional, supplied by the agent) */}
          {p.videoUrl && (
            <section className="mt-5 bg-white border border-slate-200 rounded-2xl shadow-sm p-5 sm:p-6" aria-label="Video walkthrough">
              <SectionTitle>Video walkthrough</SectionTitle>
              <div className="relative aspect-video rounded-2xl overflow-hidden bg-black">
                {ytId ? (
                  <iframe src={`https://www.youtube-nocookie.com/embed/${ytId}`} title={`${p.title} walkthrough`} className="absolute inset-0 w-full h-full" allow="accelerometer; autoplay; clipboard-write; encrypted-media; picture-in-picture" allowFullScreen />
                ) : vimeoId ? (
                  <iframe src={`https://player.vimeo.com/video/${vimeoId}`} title={`${p.title} walkthrough`} className="absolute inset-0 w-full h-full" allow="autoplay; fullscreen; picture-in-picture" allowFullScreen />
                ) : (
                  <video src={p.videoUrl} controls preload="metadata" className="absolute inset-0 w-full h-full" />
                )}
              </div>
            </section>
          )}

          {/* 7. Description */}
          <section className="mt-5 bg-white border border-slate-200 rounded-2xl shadow-sm p-5 sm:p-6">
            <SectionTitle>About this property</SectionTitle>
            <p className="text-slate-700 text-[15px] leading-7 whitespace-pre-line">{p.description}</p>
          </section>

          {/* 8. Features */}
          {p.features.length > 0 && (
            <section className="mt-5 bg-white border border-slate-200 rounded-2xl shadow-sm p-5 sm:p-6">
              <SectionTitle>Features</SectionTitle>
              <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2.5">
                {p.features.map(f => (
                  <li key={f} className="flex items-center gap-2.5 text-slate-700 text-[15px]">
                    <span className="grid place-items-center w-6 h-6 rounded-full bg-emerald-50 shrink-0"><Check className="w-3.5 h-3.5 text-emerald-600" /></span> {f}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Verified sale/rental details (only when supplied) */}
          {detailLines.length > 0 && (
            <section className="mt-5" aria-label="Sale and rental details">
              <SectionTitle>{p.listingType === "rent" ? "Rental details" : "Sale details"}</SectionTitle>
              <dl className="bg-white border border-slate-200 rounded-2xl divide-y divide-slate-100 overflow-hidden">
                {detailLines.map((line, i) => {
                  const idx = line.indexOf(":");
                  const hasLabel = idx > 0 && idx < 40;
                  return (
                    <div key={i} className="flex flex-col sm:flex-row sm:gap-4 px-5 py-3 text-sm">
                      {hasLabel ? (
                        <>
                          <dt className="font-semibold text-navy sm:w-52 shrink-0">{line.slice(0, idx).trim()}</dt>
                          <dd className="text-slate-700">{line.slice(idx + 1).trim()}</dd>
                        </>
                      ) : (
                        <dd className="text-slate-700">{line}</dd>
                      )}
                    </div>
                  );
                })}
              </dl>
            </section>
          )}

          {/* 10. Agent block */}
          <section className="mt-5 bg-navy-dark text-white rounded-2xl shadow-lg p-5 sm:p-6 flex flex-col sm:flex-row gap-5 items-start sm:items-center border-t-4 border-gold" aria-label="Listed by agent">
            <span className="rounded-full ring-2 ring-gold/70 shrink-0 overflow-hidden block w-20 h-20">
              <AgentAvatar agent={agent} size={80} />
            </span>
            <div className="flex-1 min-w-0">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-gold-light">Listed by</p>
              <h2 className="font-serif text-2xl font-bold text-white mt-1">
                <Link href={`/agents/${agent.id}`} className="hover:text-gold-light transition">{agent.name}</Link>
              </h2>
              <p className="text-sm text-slate-300">{agent.title}</p>
              <div className="flex flex-wrap gap-x-5 gap-y-1.5 mt-3 text-sm">
                <a href={`tel:${agent.phone.replace(/\s/g, "")}`} className="inline-flex items-center gap-1.5 text-slate-100 font-medium hover:text-gold-light transition"><Phone className="w-4 h-4" /> {agent.phone}{agent.phone.replace(/\s/g, "") === site.phone.replace(/\s/g, "") && <span className="text-slate-400">(office number)</span>}</a>
                <a href={`mailto:${agent.email}`} className="inline-flex items-center gap-1.5 text-slate-100 font-medium hover:text-gold-light transition"><Mail className="w-4 h-4" /> {agent.email}</a>
              </div>
            </div>
            <div className="flex sm:flex-col gap-2 w-full sm:w-auto">
              <a href={wa} target="_blank" rel="noreferrer" className="flex-1 sm:flex-none inline-flex justify-center items-center gap-2 btn-whatsapp font-bold px-5 py-2.5 rounded-lg whitespace-nowrap shadow transition"><MessageCircle className="w-4 h-4" /> WhatsApp</a>
              <a href={`tel:${agent.phone.replace(/\s/g, "")}`} className="flex-1 sm:flex-none inline-flex justify-center items-center gap-2 border-2 border-white/70 text-white hover:bg-white hover:text-navy font-bold px-5 py-2.5 rounded-lg whitespace-nowrap transition"><Phone className="w-4 h-4" /> Call agent</a>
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
          <a href="#viewing" className="flex flex-col items-center gap-0.5 py-2.5 btn-primary font-bold text-xs"><CalendarClock className="w-5 h-5" /> Request Viewing</a>
        </div>
      )}
    </div>
  );
}
