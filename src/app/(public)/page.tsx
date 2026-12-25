import Link from "next/link";
import Image from "next/image";
import { Suspense } from "react";
import {
  ArrowRight, Phone, MessageCircle, Tag, Search, KeyRound, ClipboardList,
  HeartHandshake, Landmark, Lightbulb, Handshake, Flag, ShieldCheck, Check, MapPin,
} from "lucide-react";
import SearchBar from "@/components/SearchBar";
import PropertyCard from "@/components/PropertyCard";
import Faq from "@/components/Faq";
import HeroScrollFrame from "@/components/HeroScrollFrame";
import { getFeatured, searchProperties, readStore, getPublicDemand, demandTotal } from "@/lib/store";
import { formatDate } from "@/lib/format";
import { site, agencyWhatsapp } from "@/lib/site";

/** Homepage copy & structure per Assured Properties Brand Guide (pp.2–3, 5). Dynamic so featured stock and published demand figures are always current (and hide when stale). */
export const dynamic = "force-dynamic";
export default function HomePage() {
  const featured = getFeatured(6);
  const buyCount = searchProperties({ listingType: "buy" }).length;
  const rentCount = searchProperties({ listingType: "rent" }).length;
  const agents = readStore().agents;
  const demand = getPublicDemand();
  const buyersTotal = demand ? demandTotal(demand.buyerBrackets) : 0;
  const tenantsTotal = demand ? demandTotal(demand.tenantBrackets) : 0;

  const services = [
    {
      Icon: Tag, title: "Property Sales",
      text: "Your property deserves more than just a listing. We help you present, market and sell your residential or commercial property with care, coordinating enquiries, viewings and negotiations throughout the process.",
      ctas: [{ label: "List Your Property", href: "/sell", primary: true }],
    },
    {
      Icon: Search, title: "Property Buying",
      text: "Finding the right property starts with understanding what matters to you. Whether you're buying your first home, upgrading, investing or expanding your business, we help you explore opportunities that align with your needs and ambitions.",
      ctas: [{ label: "Explore Properties", href: "/buy", primary: true }],
    },
    {
      Icon: KeyRound, title: "Rentals & Leasing",
      text: "From comfortable homes to practical business premises, we connect tenants and landlords through a straightforward, personalised rental experience. Our focus is on finding the right fit for both parties.",
      ctas: [
        { label: "Find a Rental", href: "/rent", primary: true },
        { label: "Find a Tenant", href: "/sell?intent=letting", primary: false },
      ],
    },
    {
      Icon: ClipboardList, title: "Property Management",
      text: "Owning property should be rewarding, not overwhelming. We help simplify the day-to-day responsibilities of property ownership through agreed management services, tenant communication, rental administration and maintenance coordination.",
      ctas: [{ label: "Discuss Property Management", href: "/management", primary: true }],
    },
  ];

  const why = [
    { Icon: HeartHandshake, title: "People first", text: "We listen to what matters to you and tailor our approach to your needs." },
    { Icon: Landmark, title: "Commercial understanding", text: "Our founder's banking background informs our appreciation of the financial considerations behind property decisions." },
    { Icon: Lightbulb, title: "Modern thinking", text: "We embrace convenient communication, thoughtful marketing and fresh ways of presenting property." },
    { Icon: Handshake, title: "Personal commitment", text: "We believe in keeping you informed, following through and going the extra mile." },
    { Icon: Flag, title: "Proudly Namibian", text: "Locally owned and passionate about the opportunities within Namibia's property market." },
  ];

  return (
    <>
      {/* HOMEPAGE HERO — Brand Guide p.2 */}
      <HeroScrollFrame>
        <div className="hero-card relative z-10 flex flex-col min-h-[100svh] overflow-hidden bg-navy-dark shadow-xl">
        <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        <Image src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=2000&q=80"
          alt="A bright modern home in Windhoek" fill priority sizes="100vw" className="object-cover animate-kenburns [object-position:72%_20%] [filter:saturate(1.05)_brightness(1.03)]" />
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-white/35 to-transparent" aria-hidden="true" />
        <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-navy-dark/40 via-navy-dark/10 to-transparent" aria-hidden="true" />
        </div>
        <div className="relative w-full px-12 sm:px-11 lg:px-16 mt-auto pt-28">
          <div className="animate-fade-up flex flex-wrap gap-2">
            {[
              { Icon: MapPin, text: "Windhoek" },
              { Icon: ShieldCheck, text: "Namibia" },
              { Icon: KeyRound, text: "Quality Assured" },
            ].map(({ Icon, text }) => (
              <span key={text} className="inline-flex items-center gap-1.5 rounded-full bg-white/75 ring-1 ring-white/60 backdrop-blur px-3.5 py-1.5 text-xs font-semibold text-navy shadow-sm">
                <Icon className="w-3.5 h-3.5 text-gold" /> {text}
              </span>
            ))}
          </div>
        </div>
        <div className="relative w-full px-12 sm:px-11 lg:px-16 mt-6">
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-navy leading-[1.06] tracking-tight drop-shadow-[0_1px_14px_rgba(255,255,255,0.55)]">
            <span className="animate-fade-up inline-block" style={{ animationDelay: "60ms" }}>Your</span>{" "}
            <span className="animate-fade-up inline-block" style={{ animationDelay: "140ms" }}>Next</span>{" "}
            <span className="animate-fade-up inline-block" style={{ animationDelay: "220ms" }}>Move,</span>
            <br />
            <span className="animate-fade-up relative inline-block italic font-bold text-gold-dark" style={{ animationDelay: "320ms" }}>
              Assured.
              <span className="animate-underline-grow absolute left-0 -bottom-1.5 h-[5px] w-full origin-left rounded-full bg-gradient-to-r from-gold to-gold-light" aria-hidden="true" />
            </span>
          </h1>
          <div className="grid gap-5 lg:grid-cols-[1.2fr_.8fr] items-end mt-6">
            <p className="animate-fade-up font-serif italic text-lg sm:text-xl text-navy/85 max-w-xl drop-shadow-[0_1px_10px_rgba(255,255,255,0.5)]" style={{ animationDelay: "180ms" }}>A fresh approach to property. A personal commitment to you.</p>
            <div className="animate-fade-up lg:justify-self-end max-w-sm rounded-3xl bg-white/75 backdrop-blur-md ring-1 ring-white/60 shadow-xl p-5" style={{ animationDelay: "260ms" }}>
              <p className="text-slate-600 text-sm leading-relaxed">Buy, sell, rent or manage your property with a team committed to making every move count.</p>
              <div className="flex flex-wrap gap-3 mt-5">
                <Link href="/buy" className="btn-primary px-6 py-3 text-sm">
                  Find a Property <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/sell" className="inline-flex items-center justify-center gap-2 bg-white text-navy font-bold rounded-full px-6 py-3 text-sm shadow-sm ring-1 ring-slate-300 transition duration-300 hover:-translate-y-px hover:bg-sand">
                  List Your Property
                </Link>
              </div>
            </div>
          </div>
        </div>
        <div className="relative w-full px-12 sm:px-11 lg:px-16 pb-6 sm:pb-8 pt-8">
          <div className="animate-fade-up" style={{ animationDelay: "380ms" }}>
            <Suspense fallback={<div className="bg-navy-dark/80 backdrop-blur rounded-full p-5 text-sm text-slate-300">Loading search…</div>}>
              <SearchBar defaultType="buy" />
            </Suspense>
          </div>
          <ul className="animate-fade-up flex flex-wrap gap-2 mt-4 text-sm text-navy" style={{ animationDelay: "450ms" }} aria-label="Why search with us">
            {[
              { Icon: ShieldCheck, text: "Verified listings with real photos" },
              { Icon: MessageCircle, text: "Talk directly to your agent" },
              { Icon: KeyRound, text: "No account needed" },
            ].map(({ Icon, text }) => (
              <li key={text} className="inline-flex items-center gap-2 rounded-full bg-white/85 ring-1 ring-white/60 backdrop-blur px-3.5 py-1.5 font-medium shadow-sm transition hover:bg-white">
                <Icon className="w-4 h-4 text-gold" /> {text}
              </li>
            ))}
          </ul>
        </div>
        </div>
      </HeroScrollFrame>

      {/* Intro — partner statement + mini features (reference layout) */}
      <section className="w-full px-3 sm:px-4 py-10" aria-labelledby="intro-heading">
        <div className="px-4 sm:px-11 lg:px-16">
        <div className="grid gap-10 lg:grid-cols-2 items-start">
          <div>
            <h2 id="intro-heading" className="font-serif text-3xl leading-tight font-semibold text-navy leading-tight">Your property journey,<br />guided by people who care.</h2>
            <p className="text-slate-600 mt-4 leading-relaxed max-w-md">
              Assured Properties is a proudly 100% Namibian-owned estate agency. From your first search to the final signature,
              we keep communication direct, honest and personal.
            </p>
            <Link href="/about" className="btn-primary px-6 py-3 text-sm mt-6">About Us <ArrowRight className="w-4 h-4" /></Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { Icon: MapPin, title: "Local knowledge", text: "Windhoek suburbs, prices and areas — known street by street." },
              { Icon: ShieldCheck, title: "Verified listings", text: "Real photos, correct prices and current availability status." },
              { Icon: MessageCircle, title: "Direct agent contact", text: "Call or WhatsApp the assigned agent from every listing." },
              { Icon: KeyRound, title: "No account needed", text: "Search, enquire and request a viewing in under a minute." },
            ].map(({ Icon, title, text }) => (
              <div key={title} className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-md">
                <Icon className="w-5 h-5 text-navy" />
                <h3 className="font-bold text-navy text-[15px] mt-3">{title}</h3>
                <p className="text-xs text-slate-500 leading-relaxed mt-1">{text}</p>
              </div>
            ))}
          </div>
        </div>
        </div>

        {/* How it works — dark panel with step cards */}
        <div className="mt-10 rounded-3xl bg-navy-dark px-5 py-8 sm:px-11 lg:px-16 shadow-xl">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-white">How it works</h3>
            <Link href="/properties" className="btn-white-outline px-5 py-2.5 text-sm">Our Properties <ArrowRight className="w-4 h-4" /></Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { href: "/buy", title: "Browse & filter", text: "Search homes for sale and rent by location, type, price and bedrooms." },
              { href: "/properties", title: "View the details", text: "Real photos, floor sizes, features and key facts on every listing page." },
              { href: "/buy", title: "Request a viewing", text: "Send a viewing request in under a minute — your agent confirms it with you." },
              { href: "/about", title: "Talk to your agent", text: "Call or WhatsApp the assigned agent directly from any property." },
            ].map((s, i) => (
              <Link key={s.title} href={s.href} className="group bg-white rounded-2xl p-5 transition duration-300 hover:-translate-y-1 hover:shadow-xl">
                <span className="inline-block bg-sand text-gold-dark text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md">Step {String(i + 1).padStart(2, "0")}</span>
                <h4 className="font-bold text-navy mt-3 group-hover:text-gold transition">{s.title}</h4>
                <p className="text-sm text-slate-600 leading-relaxed mt-1.5">{s.text}</p>
                <span className="inline-flex items-center gap-1 text-sm font-bold text-navy mt-3 transition group-hover:gap-2.5 group-hover:text-gold">Explore <ArrowRight className="w-4 h-4" /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured live listings */}
      <section id="featured" className="bg-white border-b border-slate-200 scroll-mt-20" aria-labelledby="featured-heading">
        <div className="w-full px-5 sm:px-[60px] lg:px-[80px] py-10">
          <div className="flex items-end justify-between gap-4 mb-8">
            <div>
              <h2 id="featured-heading" className="font-serif text-3xl leading-tight font-semibold text-navy">Featured Properties</h2>
              <p className="text-slate-600 mt-2">Live listings, presented properly.</p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Link href="/buy" className="hidden sm:inline-flex font-semibold text-navy hover:text-gold px-2 py-1 transition">Sale listings</Link>
              <Link href="/rent" className="hidden sm:inline-flex font-semibold text-navy hover:text-gold px-2 py-1 transition">Rental listings</Link>
              <Link href="/properties" className="inline-flex items-center gap-1.5 btn-outline px-5 py-2.5 text-sm">View all properties <ArrowRight className="w-4 h-4" /></Link>
            </div>
          </div>
          {featured.length ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {featured.map(p => <PropertyCard key={p.id} p={p} variant="link" />)}
            </div>
          ) : <p className="text-slate-500">Featured properties will appear here soon.</p>}
        </div>
      </section>

      {/* ASSURED PROPERTY MATCH — anonymous demand (Launch Brief 03C).
          Real published figures only; otherwise a neutral invitation (never demo numbers). */}
      <section aria-labelledby="match-heading">
        <div className="w-full px-3 sm:px-4 py-12">
        <div className="rounded-3xl bg-navy-dark px-5 py-8 sm:px-11 lg:px-16 shadow-xl">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-gold-light font-bold tracking-[0.18em] uppercase text-xs">Assured Property Match</p>
              <h2 id="match-heading" className="font-serif text-3xl leading-tight font-semibold text-white mt-1">See who is actively looking</h2>
            </div>
            <p className="text-slate-300 max-w-sm text-sm leading-relaxed sm:text-right">Are you selling or letting? View current buyer and rental demand — anonymous figures only.</p>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl bg-white p-6 sm:p-7 flex flex-col text-left shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
              <span className="grid place-items-center w-11 h-11 rounded-full bg-navy text-white mb-5"><ShieldCheck className="w-5 h-5" /></span>
              {demand && buyersTotal > 0 ? (
                <>
                  <p className="font-serif text-5xl font-extrabold text-navy">{buyersTotal}</p>
                  <p className="font-bold text-lg text-navy mt-1">Buyers with verified bank pre-approvals</p>
                  <Link href="/demand#buyers" className="inline-flex items-center gap-1.5 font-bold mt-auto pt-6 text-gold hover:text-gold-dark transition hover:gap-2.5">View buyer demand <ArrowRight className="w-4 h-4" /></Link>
                </>
              ) : (
                <>
                  <p className="font-serif text-2xl font-bold text-navy">Verified buyers are registering now</p>
                  <p className="text-slate-600 text-sm mt-2 flex-1">Pre-approved buyers share their budgets and preferred areas with us — list your property to reach them.</p>
                  <Link href="/buyer-registration" className="inline-flex items-center gap-1.5 font-bold mt-auto pt-6 text-gold hover:text-gold-dark transition hover:gap-2.5">Register as a buyer <ArrowRight className="w-4 h-4" /></Link>
                </>
              )}
            </div>
            <div className="rounded-2xl bg-white p-6 sm:p-7 flex flex-col text-left shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
              <span className="grid place-items-center w-11 h-11 rounded-full bg-gold text-white mb-5"><KeyRound className="w-5 h-5" /></span>
              {demand && tenantsTotal > 0 ? (
                <>
                  <p className="font-serif text-5xl font-extrabold text-navy">{tenantsTotal}</p>
                  <p className="font-bold text-lg text-navy mt-1">Active rental seekers</p>
                  <Link href="/demand#tenants" className="inline-flex items-center gap-1.5 font-bold mt-auto pt-6 text-gold hover:text-gold-dark transition hover:gap-2.5">View rental demand <ArrowRight className="w-4 h-4" /></Link>
                </>
              ) : (
                <>
                  <p className="font-serif text-2xl font-bold text-navy">Rental seekers are registering now</p>
                  <p className="text-slate-600 text-sm mt-2 flex-1">Tenants share their budgets and preferred areas. Let your property and meet the demand.</p>
                  <Link href="/renter-registration" className="inline-flex items-center gap-1.5 font-bold mt-auto pt-6 text-gold hover:text-gold-dark transition hover:gap-2.5">Register as a tenant <ArrowRight className="w-4 h-4" /></Link>
                </>
              )}
            </div>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 mt-6">
            <p className="text-sm text-slate-400 flex-1">
              {demand ? <>Last updated: {formatDate(demand.snapshotDate)} · Anonymous figures only — no personal information is shown.</> : "Demand figures are published only when there is enough verified information to share safely."}
            </p>
            <Link href="/sell" className="btn-primary px-6 py-3 text-sm shrink-0">List Your Property <ArrowRight className="w-4 h-4" /></Link>
          </div>
        </div>
        </div>
      </section>

      {/* Owner section — prominent, immediately after featured demand (Launch Brief 03) */}
      <section className="w-full px-5 sm:px-[60px] lg:px-[80px] py-12" aria-labelledby="owner-heading">
        <div className="grid md:grid-cols-2 overflow-hidden rounded-3xl bg-white border border-slate-200 shadow-xl shadow-slate-900/5">
          <div className="group relative min-h-72 overflow-hidden">
            <Image src="/team/viewing-jessica.jpg" alt="An Assured Properties agent showing clients through a home" fill sizes="(max-width: 768px) 100vw, 600px" className="object-cover transition duration-700 group-hover:scale-105" />
            <span className="absolute inset-0 bg-gradient-to-t from-navy-dark/45 via-transparent to-transparent" aria-hidden="true" />
            <span className="absolute bottom-5 left-5 inline-flex items-center gap-2 bg-white/95 backdrop-blur text-navy text-sm font-bold rounded-full pl-3 pr-4 py-2 shadow-lg">
              <span className="grid place-items-center w-7 h-7 rounded-full bg-gold text-white"><ClipboardList className="w-4 h-4" /></span>
              Free property assessment
            </span>
          </div>
          <div className="p-6 sm:p-8 flex flex-col justify-center">
            <p className="text-gold font-bold tracking-[0.18em] uppercase text-xs flex items-center gap-2">
              <span className="inline-block w-8 h-[3px] rounded bg-gold" aria-hidden="true" /> For property owners
            </p>
            <h2 id="owner-heading" className="font-serif text-3xl leading-tight font-semibold text-navy mt-3 leading-tight">Thinking of selling or renting out your property?</h2>
            <p className="text-slate-600 mt-4 leading-relaxed">Let us help you explore your options, present your property professionally and connect with prospective buyers or tenants.</p>
            <ul className="mt-5 space-y-2.5 text-sm text-slate-700">
              {["Professional presentation & marketing", "Enquiries, viewings and negotiations handled for you", "Free, no-obligation property assessment"].map(t => (
                <li key={t} className="flex items-center gap-2.5">
                  <span className="grid place-items-center w-6 h-6 rounded-full bg-emerald-50 shrink-0"><Check className="w-3.5 h-3.5 text-emerald-600" /></span> {t}
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap items-center gap-3 mt-7">
              <Link href="/sell" className="btn-primary px-6 py-3.5 text-[15px]">List Your Property <ArrowRight className="w-4 h-4" /></Link>
              <Link href="/sell?intent=letting" className="btn-outline px-6 py-3.5 text-[15px]">Find a Tenant</Link>
            </div>
            <Link href="/management" className="inline-flex items-center gap-1.5 font-bold text-navy hover:text-gold transition hover:gap-2.5 mt-4 text-[15px]">
              Or discuss Property Management <ArrowRight className="w-4 h-4" />
            </Link>
            <p className="text-xs text-slate-400 mt-4 italic">A market price assessment is not a formal valuation.</p>
          </div>
        </div>
      </section>

      {/* Buy / Rent choices */}
      <section className="w-full px-5 sm:px-[60px] lg:px-[80px] pb-12 grid gap-5 md:grid-cols-2" aria-label="Browse by buying or renting">
        {[
          { href: "/buy", title: "Buy a Home", count: buyCount, img: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=1200&q=80", alt: "House for sale" },
          { href: "/rent", title: "Rent a Home", count: rentCount, img: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80", alt: "Apartment interior to rent" },
        ].map(c => (
          <Link key={c.href} href={c.href} className="group relative rounded-2xl overflow-hidden aspect-[16/8] block shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-2xl">
            <Image src={c.img} alt={c.alt} fill sizes="(max-width: 768px) 100vw, 600px" className="object-cover group-hover:scale-105 transition duration-500" />
            <span className="absolute inset-0 bg-gradient-to-t from-navy-dark/85 via-navy-dark/30 to-transparent" />
            <span className="absolute bottom-0 p-6 text-white">
              <span className="block font-serif text-2xl sm:text-3xl font-bold">{c.title}</span>
              <span className="block text-slate-200 text-sm mt-1">{c.count} {c.count === 1 ? "property" : "properties"} available</span>
              <span className="inline-flex items-center gap-1.5 mt-3 btn-primary font-bold px-4 py-2 rounded-lg text-sm">Browse now <ArrowRight className="w-4 h-4" /></span>
            </span>
          </Link>
        ))}
      </section>

      {/* Our property services — Brand Guide p.3 (editorial numbered rows) */}
      <section className="bg-white border-y border-slate-200" aria-labelledby="services-heading">
        <div className="w-full px-5 sm:px-[60px] lg:px-[80px] py-10">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-4">
            <div>
              <p className="text-gold font-bold tracking-[0.18em] uppercase text-xs mb-2">What we do</p>
              <h2 id="services-heading" className="font-serif text-3xl leading-tight font-semibold text-navy">Our property services</h2>
            </div>
            <p className="hidden md:block max-w-sm text-sm text-slate-500 leading-relaxed">Sales, buying, rentals and management — one team from first viewing to signed agreement.</p>
          </div>
          <div className="border-t border-slate-200">
            {services.map(({ title, text, ctas }, i) => (
              <article key={title} className="group grid grid-cols-[44px_1fr] lg:grid-cols-[64px_280px_1fr_auto] items-center gap-x-4 gap-y-3 py-6 px-3 -mx-3 rounded-2xl border-b border-slate-200 transition hover:bg-sand/70">
                <span className="font-serif text-xl text-gold">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="font-serif text-2xl font-semibold text-navy transition group-hover:text-gold">{title}</h3>
                <p className="col-span-2 lg:col-span-1 text-sm text-slate-600 leading-relaxed">{text}</p>
                <div className="col-span-2 lg:col-span-1 flex flex-wrap items-center gap-x-5 gap-y-2 lg:justify-self-end">
                  {ctas.map(c => (
                    <Link key={c.label} href={c.href}
                      className={c.primary
                        ? "inline-flex items-center gap-1.5 text-[15px] font-bold text-gold transition hover:gap-2.5 hover:text-gold-dark hover:underline hover:underline-offset-4"
                        : "inline-flex items-center gap-1.5 text-[15px] font-bold text-navy transition hover:gap-2.5 hover:text-gold hover:underline hover:underline-offset-4"}>
                      {c.label} <ArrowRight className="w-4 h-4" />
                    </Link>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US — Brand Guide p.2 (image band + white numbered card, reference style) */}
      <section className="w-full px-3 sm:px-4 py-6 sm:py-8" aria-labelledby="why-heading">
        <div className="relative overflow-hidden rounded-3xl shadow-xl">
        <Image src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=80"
          alt="A modern Namibian home exterior" fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-navy-dark/55" aria-hidden="true" />
        <div className="relative px-4 sm:px-11 lg:px-16 py-12 sm:py-16">
          <div className="grid gap-4 lg:grid-cols-[1fr_.7fr] items-end mb-8">
            <div>
              <p className="text-gold-light font-bold tracking-[0.18em] uppercase text-xs mb-2">Why choose us</p>
              <h2 id="why-heading" className="font-serif text-3xl leading-tight font-semibold text-white">Because every move matters.</h2>
            </div>
            <p className="text-sm text-slate-100 leading-relaxed lg:justify-self-end max-w-sm">
              Clear guidance, honest communication and a personal commitment at every step — from first viewing to final signature.
            </p>
          </div>
          <div className="bg-white rounded-3xl shadow-2xl p-6 sm:p-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {why.map(({ Icon, title, text }, i) => (
              <div key={title} className="group">
                <div className="flex items-center justify-between">
                  <span className="font-serif text-lg text-gold">{String(i + 1).padStart(2, "0")}</span>
                  <Icon className="w-5 h-5 text-navy/70 transition group-hover:text-gold" />
                </div>
                <h3 className="font-bold text-navy mt-2.5">{title}</h3>
                <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">{text}</p>
              </div>
            ))}
            <div className="rounded-2xl bg-navy p-5 flex flex-col justify-center">
              <h3 className="font-serif text-xl font-semibold text-white">Let’s talk property.</h3>
              <p className="text-sm text-slate-300 mt-1.5">Great moves begin with a conversation.</p>
              <Link href="/contact" className="inline-flex items-center gap-1.5 mt-3 font-bold text-gold-light hover:text-white transition">Speak to an agent <ArrowRight className="w-4 h-4" /></Link>
            </div>
          </div>
        </div>
        </div>
      </section>

      {/* ABOUT US (short) — Brand Guide p.2 */}
      <section aria-labelledby="about-heading">
        <div className="w-full px-5 sm:px-[60px] lg:px-[80px] py-10 grid gap-10 lg:grid-cols-2 items-center">
          <div>
            <p className="text-gold font-bold tracking-[0.18em] uppercase text-xs mb-2 flex items-center gap-2">
              <span className="inline-block w-8 h-[3px] rounded bg-gold" aria-hidden="true" /> About us
            </p>
            <h2 id="about-heading" className="font-serif text-3xl leading-tight font-semibold text-navy leading-tight">A fresh perspective.<br />A personal commitment.</h2>
            <p className="text-slate-600 mt-5 leading-relaxed">
              At Assured Properties, we believe property is about more than buildings. It’s about people, possibilities and the decisions that shape their future.
              We are a proudly 100% Namibian-owned estate agency, founded by Gavin Kandombo, a young entrepreneur whose extensive background in banking and
              financial services has shaped his appreciation for people, business and informed financial decisions.
            </p>
            <p className="font-serif italic text-xl text-navy mt-5">Your property. Your ambitions. Our commitment.</p>
            <Link href="/about" className="btn-outline px-6 py-3 text-sm mt-6">More about us <ArrowRight className="w-4 h-4" /></Link>
          </div>
          <div className="group relative aspect-[4/3] rounded-3xl overflow-hidden shadow-xl">
            <Image src="/team/viewing-mandy.jpg" alt="An Assured Properties agent showing clients through a home" fill sizes="(max-width: 1024px) 100vw, 600px" className="object-cover transition duration-500 group-hover:scale-105" />
          </div>
        </div>
      </section>

      {/* Short team introduction — Brand Guide p.5 */}
      <section className="bg-white border-y border-slate-200" aria-labelledby="team-heading">
        <div className="w-full px-5 sm:px-[60px] lg:px-[80px] py-10">
          <p className="text-gold font-bold tracking-[0.18em] uppercase text-xs mb-2 flex items-center gap-2">
            <span className="inline-block w-8 h-[3px] rounded bg-gold" aria-hidden="true" /> Meet the team
          </p>
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 id="team-heading" className="font-serif text-3xl leading-tight font-semibold text-navy">Fresh perspectives. Shared ambition.</h2>
            <Link href="/about" className="inline-flex items-center gap-1.5 font-bold text-navy hover:text-gold transition">Meet the team <ArrowRight className="w-4 h-4" /></Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-3 mt-8">
            {agents.map(a => (
              <Link key={a.id} href={`/agents/${a.id}`}
                className="group relative block aspect-[4/5] rounded-3xl overflow-hidden bg-navy shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-2xl"
                aria-label={`View ${a.name}'s profile`}>
                {a.photo ? (
                  <Image src={a.photo} alt={a.name} fill sizes="(max-width: 640px) 100vw, 400px" className="object-cover object-top transition duration-500 group-hover:scale-105" />
                ) : (
                  <span className="grid place-items-center h-full bg-navy text-white font-serif text-6xl font-bold">{a.name.split(/\s+/).map(w => w[0]).slice(0, 2).join("")}</span>
                )}
                <span className="absolute inset-0 bg-gradient-to-t from-navy-dark/90 via-navy-dark/25 to-transparent" aria-hidden="true" />
                {a.title === "Founder" && (
                  <span className="absolute top-4 left-4 bg-gold text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">Founder</span>
                )}
                <span className="absolute bottom-0 inset-x-0 p-5 sm:p-6">
                  <span className="block font-serif text-2xl font-bold text-white leading-tight">{a.name}</span>
                  <span className="block text-gold-light font-semibold text-sm mt-0.5">{a.title}</span>
                  <span className="inline-flex items-center gap-1.5 text-sm font-bold text-white mt-3 opacity-90 transition group-hover:text-gold-light">
                    View profile <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Faq />

      {/* Contact CTA — Brand Guide p.4 (full-width image card, reference style) */}
      <section className="w-full px-3 sm:px-4 pb-12" aria-labelledby="cta-heading">
        <div className="relative rounded-3xl overflow-hidden">
          <Image src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=2000&q=80"
            alt="A beautiful home at dusk" fill sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-navy-dark/55" aria-hidden="true" />
          <div className="relative px-6 py-16 sm:py-20 text-center">
            <h2 id="cta-heading" className="font-serif text-4xl sm:text-5xl font-semibold text-white leading-tight">Great moves begin with<br className="hidden sm:block" /> a conversation.</h2>
            <p className="text-slate-100 mt-4 max-w-xl mx-auto leading-relaxed">Thinking about selling, searching for your next home or exploring property opportunities? Whatever stage you’re at, we’d love to hear from you.</p>
            <div className="flex flex-wrap justify-center gap-3 mt-8">
              <a href={site.phoneHref} className="btn-primary px-7 py-3.5 text-[15px]"><Phone className="w-5 h-5" /> Speak to an Agent</a>
              <a href={agencyWhatsapp("Hello Assured Properties, I'd like to enquire about a property.")} target="_blank" rel="noreferrer" className="btn-whatsapp px-7 py-3.5 text-[15px]"><MessageCircle className="w-5 h-5" /> WhatsApp</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
