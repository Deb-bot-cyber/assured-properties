import Link from "next/link";
import Image from "next/image";
import { Suspense } from "react";
import {
  ArrowRight, Phone, MessageCircle, Tag, Search, KeyRound, ClipboardList,
  HeartHandshake, Landmark, Lightbulb, Handshake, Flag, ShieldCheck, Check, MapPin, Home,
} from "lucide-react";
import SearchBar from "@/components/SearchBar";
import PropertyCard from "@/components/PropertyCard";
import Faq from "@/components/Faq";
import HeroScrollFrame from "@/components/HeroScrollFrame";
import { getFeatured, searchProperties, readStore, getPublicDemand, demandTotal, DEMAND_MIN_TOTAL } from "@/lib/store";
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

  const hasListings = buyCount + rentCount > 0;
  const buyersVisible = !!demand && buyersTotal >= DEMAND_MIN_TOTAL;
  const tenantsVisible = !!demand && tenantsTotal >= DEMAND_MIN_TOTAL;

  // Why Choose Assured Properties? — replacement copy per First Launch Corrections doc (07).
  const why = [
    { Icon: HeartHandshake, title: "Personalised Service", text: "Your needs are unique. We take the time to listen, understand your priorities and work towards solutions that make sense for you." },
    { Icon: Landmark, title: "A Business-Minded Approach", text: "Our founder’s background in banking and business brings a broader understanding of the financial and practical considerations behind property decisions." },
    { Icon: Lightbulb, title: "Modern Thinking", text: "We embrace technology, innovative property matching and smarter ways of connecting buyers, sellers, landlords and tenants." },
    { Icon: MessageCircle, title: "Clear and Honest Communication", text: "We believe in straightforward advice, realistic expectations and keeping you informed every step of the way." },
    { Icon: Handshake, title: "Driven to Go the Extra Mile", text: "We are a dynamic and ambitious team that believes earning your trust requires more than simply meeting expectations." },
    { Icon: Flag, title: "Proudly Namibian", text: "As a 100% Namibian-owned estate agency, we are committed to serving our local communities and building lasting relationships." },
  ];

  return (
    <>
      {/* HOMEPAGE HERO — Brand Guide p.2 */}
      <HeroScrollFrame>
        <div className="hero-card relative z-10 flex flex-col min-h-[100vh] overflow-hidden bg-navy-dark shadow-xl">
        <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        <Image src="/hero.jpg"
          alt="A bright modern home in Windhoek" fill priority sizes="100vw" className="object-cover animate-kenburns [object-position:72%_20%]" />
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-white/35 to-transparent" aria-hidden="true" />
        <div className="absolute inset-x-0 bottom-0 h-72 bg-gradient-to-t from-navy-dark/70 via-navy-dark/30 to-transparent" aria-hidden="true" />
        </div>
        <div className="relative w-full px-12 sm:px-11 lg:px-16 mt-auto pt-[128px] sm:pt-[152px]">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 ring-1 ring-white/25 backdrop-blur px-3.5 py-1.5 text-xs font-semibold text-white">
            <Flag className="w-3.5 h-3.5 text-gold-light" /> Proudly Namibian
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-white leading-[1.06] tracking-tight drop-shadow-[0_2px_16px_rgba(8,18,43,0.45)] mt-5">
            Your Next Move,{" "}
            <span className="relative inline-block italic font-bold text-white">
              Assured.
              <span className="absolute left-0 -bottom-1.5 h-[5px] w-full origin-left rounded-full bg-gradient-to-r from-gold to-gold-light" aria-hidden="true" />
            </span>
          </h1>
          <p className="font-serif italic text-lg sm:text-xl text-white max-w-xl mt-4 drop-shadow-[0_1px_10px_rgba(8,18,43,0.45)]">Buying, selling, renting or managing property? Let’s make your next move count.</p>
          <div className="flex flex-wrap gap-3 mt-6">
            <Link href="/sell" className="btn-primary px-6 py-3 text-sm">
              List Your Property <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href={hasListings ? "/buy" : "/requirements"} className="inline-flex items-center justify-center gap-2 bg-white text-navy font-bold rounded-full px-6 py-3 text-sm shadow-sm ring-1 ring-slate-300 transition duration-300 hover:-translate-y-px hover:bg-sand">
              Find a Property
            </Link>
          </div>
        </div>
        {hasListings && (
        <div className="relative w-full px-12 sm:px-11 lg:px-16 pb-6 sm:pb-8 pt-8">
          <div>
            <Suspense fallback={<div className="bg-navy-dark/80 backdrop-blur rounded-full p-5 text-sm text-slate-300">Loading search…</div>}>
              <SearchBar defaultType="buy" />
            </Suspense>
          </div>
          <ul className="flex flex-wrap gap-2 mt-4 text-sm text-white" aria-label="Why search with us">
            {[
              { Icon: ShieldCheck, text: "Verified listings with real photos" },
              { Icon: MessageCircle, text: "Talk directly to your agent" },
              { Icon: KeyRound, text: "No account needed" },
            ].map(({ Icon, text }) => (
              <li key={text} className="inline-flex items-center gap-2 rounded-full bg-navy-dark/40 ring-1 ring-white/25 backdrop-blur px-3.5 py-1.5 font-medium transition hover:bg-navy-dark/55">
                <Icon className="w-4 h-4 text-gold-light" /> {text}
              </li>
            ))}
          </ul>
        </div>
        )}
        </div>
      </HeroScrollFrame>

      {/* What would you like to do? — four shortcuts (Corrections doc 02) */}
      <section className="w-full px-3 sm:px-4 py-10" aria-labelledby="shortcuts-heading">
        <div className="px-4 sm:px-11 lg:px-16">
          <h2 id="shortcuts-heading" className="font-serif text-3xl leading-tight font-semibold text-navy mb-6">What would you like to do?</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { Icon: Home, title: "Buy", text: "Browse homes for sale in Windhoek.", href: "/buy" },
              { Icon: KeyRound, title: "Rent", text: "Find a rental that suits your budget.", href: "/rent" },
              { Icon: Tag, title: "Sell or Let", text: "List your property or find a tenant.", href: "/sell" },
              { Icon: ClipboardList, title: "Property Management", text: "Let us handle the day-to-day for you.", href: "/management" },
            ].map(({ Icon, title, text, href }) => (
              <Link key={title} href={href} className="group bg-white border border-slate-200 rounded-2xl p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-gold/50">
                <span className="grid place-items-center w-11 h-11 rounded-full bg-sand text-navy transition group-hover:bg-gold group-hover:text-white"><Icon className="w-5 h-5" /></span>
                <h3 className="font-bold text-navy text-[17px] mt-3 group-hover:text-gold transition">{title}</h3>
                <p className="text-sm text-slate-600 mt-1 leading-relaxed">{text}</p>
                <span className="inline-flex items-center gap-1.5 text-sm font-bold text-navy mt-3 transition group-hover:gap-2.5 group-hover:text-gold">Explore <ArrowRight className="w-4 h-4" /></span>
              </Link>
            ))}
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

      {/* ASSURED PROPERTY MATCH — anonymous demand (Launch Brief 03C).
          Real published figures only; otherwise a neutral invitation (never demo numbers). */}
      <section aria-labelledby="match-heading">
        <div className="w-full px-3 sm:px-4 py-12">
        <div className="rounded-3xl bg-navy-dark px-5 py-8 sm:px-11 lg:px-16 shadow-xl">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-gold-light font-bold tracking-[0.18em] uppercase text-xs">Assured Property Match</p>
              <h2 id="match-heading" className="font-serif text-3xl leading-tight font-semibold text-white mt-1">{buyersVisible || tenantsVisible ? "See who is actively looking" : "Connecting property owners with prospective buyers and tenants"}</h2>
            </div>
            {(buyersVisible || tenantsVisible) && <p className="text-slate-300 max-w-sm text-sm leading-relaxed sm:text-right">Are you selling or letting? View current buyer and rental demand — anonymous figures only.</p>}
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl bg-white p-6 sm:p-7 flex flex-col text-left shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
              <span className="grid place-items-center w-11 h-11 rounded-full bg-navy text-white mb-5"><ShieldCheck className="w-5 h-5" /></span>
              {buyersVisible ? (
                <>
                  <p className="font-serif text-5xl font-extrabold text-navy">{buyersTotal}</p>
                  <p className="font-bold text-lg text-navy mt-1">Buyers with verified bank pre-approvals</p>
                  <Link href="/demand#buyers" className="inline-flex items-center gap-1.5 font-bold mt-auto pt-6 text-gold hover:text-gold-dark transition hover:gap-2.5">View buyer demand <ArrowRight className="w-4 h-4" /></Link>
                </>
              ) : (
                <>
                  <p className="font-serif text-2xl font-bold text-navy">Looking to buy?</p>
                  <p className="text-slate-600 text-sm mt-2 flex-1">Register your budget and preferred location.</p>
                  <Link href="/buyer-registration" className="inline-flex items-center gap-1.5 font-bold mt-auto pt-6 text-gold hover:text-gold-dark transition hover:gap-2.5">Register as a Buyer <ArrowRight className="w-4 h-4" /></Link>
                </>
              )}
            </div>
            <div className="rounded-2xl bg-white p-6 sm:p-7 flex flex-col text-left shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
              <span className="grid place-items-center w-11 h-11 rounded-full bg-gold text-white mb-5"><KeyRound className="w-5 h-5" /></span>
              {tenantsVisible ? (
                <>
                  <p className="font-serif text-5xl font-extrabold text-navy">{tenantsTotal}</p>
                  <p className="font-bold text-lg text-navy mt-1">Active rental seekers</p>
                  <Link href="/demand#tenants" className="inline-flex items-center gap-1.5 font-bold mt-auto pt-6 text-gold hover:text-gold-dark transition hover:gap-2.5">View rental demand <ArrowRight className="w-4 h-4" /></Link>
                </>
              ) : (
                <>
                  <p className="font-serif text-2xl font-bold text-navy">Looking to rent?</p>
                  <p className="text-slate-600 text-sm mt-2 flex-1">Tell us your rental budget and requirements.</p>
                  <Link href="/renter-registration" className="inline-flex items-center gap-1.5 font-bold mt-auto pt-6 text-gold hover:text-gold-dark transition hover:gap-2.5">Register as a Tenant <ArrowRight className="w-4 h-4" /></Link>
                </>
              )}
            </div>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 mt-6">
            <p className="text-sm text-slate-400 flex-1">
              {(buyersVisible || tenantsVisible) && demand ? <>Last updated: {formatDate(demand.snapshotDate)} · Anonymous figures only — no personal information is shown.</> : "Demand figures are published only when there is enough verified information to share safely."}
            </p>
            <Link href="/sell" className="btn-primary px-6 py-3 text-sm shrink-0">List Your Property <ArrowRight className="w-4 h-4" /></Link>
          </div>
        </div>
        </div>
      </section>

      {/* Featured live listings — shown only when genuine authorised stock exists */}
      {featured.length > 0 && (
      <section id="featured" className="bg-white border-b border-slate-200 scroll-mt-20" aria-labelledby="featured-heading">
        <div className="w-full px-5 sm:px-[60px] lg:px-[80px] py-10">
          <div className="flex items-end justify-between gap-4 mb-8">
            <div>
              <h2 id="featured-heading" className="font-serif text-3xl leading-tight font-semibold text-navy">Featured Properties</h2>
              <p className="text-slate-600 mt-2">Explore available properties.</p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Link href="/buy" className="hidden sm:inline-flex font-semibold text-navy hover:text-gold px-2 py-1 transition">Sale listings</Link>
              <Link href="/rent" className="hidden sm:inline-flex font-semibold text-navy hover:text-gold px-2 py-1 transition">Rental listings</Link>
              <Link href="/properties" className="inline-flex items-center gap-1.5 btn-outline px-5 py-2.5 text-sm">View all properties <ArrowRight className="w-4 h-4" /></Link>
            </div>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map(p => <PropertyCard key={p.id} p={p} variant="link" />)}
          </div>
        </div>
      </section>
      )}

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
          <div className="group relative aspect-[4/3] w-full min-w-0 rounded-3xl overflow-hidden shadow-xl">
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

      {/* WHY CHOOSE US — Brand Guide p.2 (image band + white numbered card, reference style) */}
      <section className="w-full px-3 sm:px-4 py-6 sm:py-8" aria-labelledby="why-heading">
        <div className="relative overflow-hidden rounded-3xl shadow-xl">
        <Image src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=80"
          alt="A modern Namibian home exterior" fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-navy-dark/55" aria-hidden="true" />
        <div className="relative px-4 sm:px-11 lg:px-16 py-12 sm:py-16">
          <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_0.7fr] items-end mb-8">
            <div>
              <p className="text-gold-light font-bold tracking-[0.18em] uppercase text-xs mb-2">Why Choose Assured Properties?</p>
              <h2 id="why-heading" className="font-serif text-3xl leading-tight font-semibold text-white">A modern approach. A personal commitment.</h2>
            </div>
            <p className="text-sm text-slate-100 leading-relaxed lg:justify-self-end max-w-sm">
              Property is more than a transaction. It’s an important decision about your future. At Assured Properties, we combine business insight, fresh thinking and genuine dedication to make your property journey simpler, more transparent and more rewarding.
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
          </div>
          <p className="font-serif italic text-xl text-navy mt-6">Your next move matters to us.</p>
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
