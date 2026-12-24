import Link from "next/link";
import Image from "next/image";
import { Suspense } from "react";
import {
  ArrowRight, Phone, MessageCircle, Tag, Search, KeyRound, ClipboardList,
  HeartHandshake, Landmark, Lightbulb, Handshake, Flag, ShieldCheck,
} from "lucide-react";
import SearchBar from "@/components/SearchBar";
import PropertyCard from "@/components/PropertyCard";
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
      <section className="relative bg-navy-dark overflow-hidden">
        <Image src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=2000&q=80"
          alt="A beautiful home in Windhoek" fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-dark/90 via-navy-dark/65 to-navy-dark/25" aria-hidden="true" />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-navy-dark/70 to-transparent" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 py-10 sm:py-14">
          <p className="animate-fade-up text-gold-light font-bold tracking-[0.18em] uppercase text-xs sm:text-sm mb-3 flex items-center gap-2">
            <span className="inline-block w-8 h-[3px] rounded bg-gold" aria-hidden="true" /> Quality Assured
          </p>
          <h1 className="animate-fade-up font-serif text-4xl sm:text-6xl font-extrabold text-white max-w-3xl leading-[1.05] tracking-tight" style={{ animationDelay: "80ms" }}>Your Next Move, Assured.</h1>
          <p className="animate-fade-up font-serif text-xl sm:text-2xl text-white mt-4 max-w-2xl" style={{ animationDelay: "160ms" }}>A fresh approach to property. A personal commitment to you.</p>
          <p className="animate-fade-up text-slate-200 mt-3 max-w-xl" style={{ animationDelay: "240ms" }}>Buy, sell, rent or manage your property with a team committed to making every move count.</p>
          <div className="animate-fade-up flex flex-wrap gap-3 mt-6" style={{ animationDelay: "320ms" }}>
            <Link href="/buy" className="inline-flex items-center gap-2 btn-primary font-bold px-6 py-3.5 rounded-lg shadow-lg shadow-black/25 transition hover:-translate-y-0.5 active:translate-y-0">
              Find a Property <ArrowRight className="w-5 h-5" />
            </Link>
            <Link href="/sell" className="inline-flex items-center gap-2 btn-white-outline font-bold px-6 py-3.5 rounded-lg transition">
              List Your Property
            </Link>
          </div>
          <div className="animate-fade-up mt-7" style={{ animationDelay: "400ms" }}>
            <Suspense fallback={<div className="bg-white rounded-2xl p-5 text-sm text-slate-500">Loading search…</div>}>
              <SearchBar defaultType="buy" />
            </Suspense>
          </div>
          <ul className="animate-fade-up flex flex-wrap gap-2 mt-5 text-sm text-white" style={{ animationDelay: "480ms" }} aria-label="Why search with us">
            {[
              { Icon: ShieldCheck, text: "Verified listings with real photos" },
              { Icon: MessageCircle, text: "Talk directly to your agent" },
              { Icon: KeyRound, text: "No account needed" },
            ].map(({ Icon, text }) => (
              <li key={text} className="inline-flex items-center gap-2 rounded-full bg-white/10 ring-1 ring-white/25 backdrop-blur px-3.5 py-1.5">
                <Icon className="w-4 h-4 text-gold-light" /> {text}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Featured live listings */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-12" aria-labelledby="featured-heading">
        <div className="flex items-end justify-between gap-4 mb-6">
          <div>
            <h2 id="featured-heading" className="font-serif text-3xl font-bold text-navy">Featured Properties</h2>
            <p className="text-slate-600 mt-1">Live listings, presented properly.</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Link href="/buy" className="hidden sm:inline-flex font-semibold text-navy hover:text-gold px-2 py-1">Sale listings</Link>
            <Link href="/rent" className="hidden sm:inline-flex font-semibold text-navy hover:text-gold px-2 py-1">Rental listings</Link>
            <Link href="/properties" className="inline-flex items-center gap-1.5 btn-outline transition font-bold px-4 py-2 rounded-lg text-sm">View all properties <ArrowRight className="w-4 h-4" /></Link>
          </div>
        </div>
        {featured.length ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map(p => <PropertyCard key={p.id} p={p} />)}
          </div>
        ) : <p className="text-slate-500">Featured properties will appear here soon.</p>}
      </section>

      {/* ASSURED PROPERTY MATCH — anonymous demand (Launch Brief 03C).
          Real published figures only; otherwise a neutral invitation (never demo numbers). */}
      <section className="bg-sand border-y border-slate-200" aria-labelledby="match-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12">
          <p className="text-gold font-bold tracking-[0.18em] uppercase text-xs">Assured Property Match</p>
          <h2 id="match-heading" className="font-serif text-3xl font-bold text-navy mt-1">See who is actively looking</h2>
          <p className="text-slate-600 mt-1">Are you selling or letting? View current buyer and rental demand.</p>
          <div className="grid gap-5 md:grid-cols-2 mt-7">
            <div className="rounded-2xl bg-navy text-white p-6 sm:p-7 flex flex-col shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-2xl">
              {demand && buyersTotal > 0 ? (
                <>
                  <p className="font-serif text-5xl font-extrabold">{buyersTotal}</p>
                  <p className="font-bold text-lg mt-1">Buyers with verified bank pre-approvals</p>
                  <Link href="/demand#buyers" className="inline-flex items-center gap-1.5 font-bold mt-auto pt-6 hover:text-gold-light">View buyer demand <ArrowRight className="w-4 h-4" /></Link>
                </>
              ) : (
                <>
                  <p className="font-serif text-2xl font-bold">Verified buyers are registering now</p>
                  <p className="text-slate-200 text-sm mt-2 flex-1">Pre-approved buyers share their budgets and preferred areas with us — list your property to reach them.</p>
                  <Link href="/buyer-registration" className="inline-flex items-center gap-1.5 font-bold mt-auto pt-6 hover:text-gold-light">Already pre-approved? Register <ArrowRight className="w-4 h-4" /></Link>
                </>
              )}
            </div>
            <div className="rounded-2xl btn-primary p-6 sm:p-7 flex flex-col shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-2xl">
              {demand && tenantsTotal > 0 ? (
                <>
                  <p className="font-serif text-5xl font-extrabold">{tenantsTotal}</p>
                  <p className="font-bold text-lg mt-1">Active rental seekers</p>
                  <Link href="/demand#tenants" className="inline-flex items-center gap-1.5 font-bold mt-auto pt-6 hover:text-red-100">View rental demand <ArrowRight className="w-4 h-4" /></Link>
                </>
              ) : (
                <>
                  <p className="font-serif text-2xl font-bold">Rental seekers are registering now</p>
                  <p className="text-red-50 text-sm mt-2 flex-1">Tenants share their budgets and preferred areas. Let your property and meet the demand.</p>
                  <Link href="/renter-registration" className="inline-flex items-center gap-1.5 font-bold mt-auto pt-6 hover:text-red-100">Looking for a rental? Register <ArrowRight className="w-4 h-4" /></Link>
                </>
              )}
            </div>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 mt-4">
            <p className="text-sm text-slate-500 flex-1">
              {demand ? <>Last updated: {formatDate(demand.snapshotDate)} · Anonymous figures only — no personal information is shown.</> : "Demand figures are published only when there is enough verified information to share safely."}
            </p>
            <Link href="/sell" className="inline-flex justify-center items-center gap-1.5 btn-primary font-bold px-5 py-3 rounded-lg shrink-0">List Your Property <ArrowRight className="w-4 h-4" /></Link>
          </div>
          <div className="grid gap-5 md:grid-cols-2 mt-5">
            <div className="bg-white border border-slate-200 rounded-2xl p-5">
              <h3 className="font-serif text-lg font-bold text-navy">Already pre-approved?</h3>
              <p className="text-sm text-slate-600 mt-1">Tell us what you are looking for.</p>
              <Link href="/buyer-registration" className="inline-flex items-center gap-1.5 font-bold text-gold hover:text-gold-dark mt-3">Register buyer requirements <ArrowRight className="w-4 h-4" /></Link>
            </div>
            <div className="bg-white border border-slate-200 rounded-2xl p-5">
              <h3 className="font-serif text-lg font-bold text-navy">Looking for a rental?</h3>
              <p className="text-sm text-slate-600 mt-1">Tell us your budget and preferred area.</p>
              <Link href="/renter-registration" className="inline-flex items-center gap-1.5 font-bold text-gold hover:text-gold-dark mt-3">Find my next home <ArrowRight className="w-4 h-4" /></Link>
            </div>
          </div>
        </div>
      </section>

      {/* Owner section — prominent, immediately after featured demand (Launch Brief 03) */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-12" aria-labelledby="owner-heading">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="relative aspect-[16/10] rounded-2xl overflow-hidden">
            <Image src="/team/viewing-jessica.jpg" alt="An Assured Properties agent showing clients through a home" fill sizes="(max-width: 768px) 100vw, 600px" className="object-cover" />
          </div>
          <div>
            <p className="text-gold font-bold tracking-[0.18em] uppercase text-xs">For property owners</p>
            <h2 id="owner-heading" className="font-serif text-3xl font-bold text-navy mt-1">Thinking of selling or renting out your property?</h2>
            <p className="text-slate-600 mt-3 leading-relaxed">Let us help you explore your options, present your property professionally and connect with prospective buyers or tenants.</p>
            <div className="flex flex-wrap gap-2 mt-6">
              <Link href="/sell" className="inline-flex items-center gap-1.5 btn-primary font-bold px-5 py-3 rounded-lg">List Your Property <ArrowRight className="w-4 h-4" /></Link>
              <Link href="/sell?intent=letting" className="inline-flex items-center gap-1.5 btn-outline font-bold px-5 py-3 rounded-lg transition">Find a Tenant</Link>
              <Link href="/management" className="inline-flex items-center gap-1.5 btn-outline font-bold px-5 py-3 rounded-lg transition">Discuss Property Management</Link>
            </div>
            <p className="text-xs text-slate-400 mt-3">A market price assessment is not a formal valuation.</p>
          </div>
        </div>
      </section>

      {/* Buy / Rent choices */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 pb-12 grid gap-5 md:grid-cols-2" aria-label="Browse by buying or renting">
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

      {/* Our property services — Brand Guide p.3 */}
      <section className="bg-white border-y border-slate-200" aria-labelledby="services-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-14">
          <p className="text-gold font-bold tracking-[0.18em] uppercase text-xs mb-2">What we do</p>
          <h2 id="services-heading" className="font-serif text-3xl font-bold text-navy">Our property services</h2>
          <div className="grid gap-5 md:grid-cols-2 mt-8">
            {services.map(({ Icon, title, text, ctas }) => (
              <article key={title} className="group rounded-2xl border border-slate-200 bg-sand p-6 flex flex-col transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-gold/50 hover:bg-white">
                <span className="grid place-items-center w-12 h-12 rounded-xl bg-navy text-white transition group-hover:bg-gold group-hover:scale-105"><Icon className="w-6 h-6" /></span>
                <h3 className="font-serif text-xl font-bold text-navy mt-4">{title}</h3>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed flex-1">{text}</p>
                <div className="flex flex-wrap gap-2 mt-5">
                  {ctas.map(c => (
                    <Link key={c.label} href={c.href}
                      className={c.primary
                        ? "inline-flex items-center gap-1.5 btn-primary font-bold px-4 py-2.5 rounded-lg text-sm"
                        : "inline-flex items-center gap-1.5 btn-outline font-bold px-4 py-2.5 rounded-lg text-sm transition"}>
                      {c.label} <ArrowRight className="w-4 h-4" />
                    </Link>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US — Brand Guide p.2 */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-14" aria-labelledby="why-heading">
        <p className="text-gold font-bold tracking-[0.18em] uppercase text-xs mb-2 text-center">Why choose us</p>
        <h2 id="why-heading" className="font-serif text-3xl font-bold text-navy text-center">Because every move matters.</h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 mt-8">
          {why.map(({ Icon, title, text }) => (
            <div key={title} className="bg-white rounded-2xl border border-slate-200 p-6 transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-gold/40">
              <span className="grid place-items-center w-11 h-11 rounded-full bg-sand text-gold"><Icon className="w-6 h-6" /></span>
              <h3 className="font-bold text-navy mt-4">{title}</h3>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed">{text}</p>
            </div>
          ))}
          <div className="rounded-2xl bg-navy p-6 flex flex-col justify-center">
            <h3 className="font-serif text-xl font-bold text-white">Let’s talk property.</h3>
            <p className="text-sm text-slate-200 mt-2">Great moves begin with a conversation.</p>
            <Link href="/contact" className="inline-flex items-center gap-1.5 mt-4 font-bold text-gold-light hover:text-white">Speak to an agent <ArrowRight className="w-4 h-4" /></Link>
          </div>
        </div>
      </section>

      {/* ABOUT US (short) — Brand Guide p.2 */}
      <section className="bg-white border-y border-slate-200" aria-labelledby="about-heading">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 py-14 text-center">
          <p className="text-gold font-bold tracking-[0.18em] uppercase text-xs mb-2">About us</p>
          <h2 id="about-heading" className="font-serif text-3xl font-bold text-navy">A fresh perspective. A personal commitment.</h2>
          <div className="relative aspect-[16/7] rounded-2xl overflow-hidden mt-6">
            <Image src="/team/viewing-mandy.jpg" alt="An Assured Properties agent showing clients through a home" fill sizes="(max-width: 768px) 100vw, 760px" className="object-cover" />
          </div>
          <p className="text-slate-600 mt-5 leading-relaxed">
            At Assured Properties, we believe property is about more than buildings. It’s about people, possibilities and the decisions that shape their future.
            We are a proudly 100% Namibian-owned estate agency, founded by Gavin Kandombo, a young entrepreneur whose extensive background in banking and
            financial services has shaped his appreciation for people, business and informed financial decisions.
          </p>
          <p className="font-serif text-lg font-bold text-navy mt-5">Your property. Your ambitions. Our commitment.</p>
          <Link href="/about" className="inline-flex items-center gap-1.5 mt-3 font-bold text-gold hover:text-gold-dark">More about us <ArrowRight className="w-4 h-4" /></Link>
        </div>
      </section>

      {/* Short team introduction — Brand Guide p.5 */}
      <section className="bg-white border-y border-slate-200" aria-labelledby="team-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-14">
          <p className="text-gold font-bold tracking-[0.18em] uppercase text-xs mb-2 flex items-center gap-2">
            <span className="inline-block w-8 h-[3px] rounded bg-gold" aria-hidden="true" /> Meet the team
          </p>
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 id="team-heading" className="font-serif text-3xl font-bold text-navy">Fresh perspectives. Shared ambition.</h2>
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

      {/* Contact CTA — Brand Guide p.4 */}
      <section className="bg-navy" aria-labelledby="cta-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-14 text-center">
          <h2 id="cta-heading" className="font-serif text-3xl font-bold text-white">Great moves begin with a conversation.</h2>
          <p className="text-slate-200 mt-3 max-w-xl mx-auto">Thinking about selling, searching for your next home or exploring property opportunities? Whatever stage you’re at, we’d love to hear from you.</p>
          <div className="flex flex-wrap justify-center gap-3 mt-7">
            <a href={site.phoneHref} className="inline-flex items-center gap-2 btn-primary font-bold px-6 py-3.5 rounded-lg"><Phone className="w-5 h-5" /> Speak to an Agent</a>
            <a href={agencyWhatsapp("Hello Assured Properties, I'd like to enquire about a property.")} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 btn-whatsapp font-bold px-6 py-3.5 rounded-lg"><MessageCircle className="w-5 h-5" /> WhatsApp</a>
          </div>
        </div>
      </section>
    </>
  );
}
