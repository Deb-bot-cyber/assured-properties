import Link from "next/link";
import Image from "next/image";
import { Suspense } from "react";
import {
  ArrowRight, Phone, MessageCircle, Tag, Search, KeyRound, ClipboardList,
  HeartHandshake, Landmark, Lightbulb, Handshake, Flag, CalendarClock,
} from "lucide-react";
import SearchBar from "@/components/SearchBar";
import PropertyCard from "@/components/PropertyCard";
import AgentAvatar from "@/components/AgentAvatar";
import { getFeatured, searchProperties, readStore } from "@/lib/store";
import { site, agencyWhatsapp } from "@/lib/site";

/** Homepage copy & structure per Assured Properties Brand Guide (pp.2–3, 5). */
export default function HomePage() {
  const featured = getFeatured(6);
  const buyCount = searchProperties({ listingType: "buy" }).length;
  const rentCount = searchProperties({ listingType: "rent" }).length;
  const agents = readStore().agents;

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
        { label: "Find a Tenant", href: "/sell", primary: false },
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
      <section className="relative bg-navy-dark">
        <Image src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=2000&q=80"
          alt="A beautiful home in Windhoek" fill priority sizes="100vw" className="object-cover opacity-40" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 py-14 sm:py-20">
          <p className="text-gold-light font-bold tracking-[0.18em] uppercase text-xs sm:text-sm mb-3">Quality Assured</p>
          <h1 className="font-serif text-4xl sm:text-6xl font-extrabold text-white max-w-3xl leading-[1.05]">Your Next Move, Assured.</h1>
          <p className="font-serif text-xl sm:text-2xl text-white mt-4 max-w-2xl">A fresh approach to property. A personal commitment to you.</p>
          <p className="text-slate-200 mt-3 max-w-xl">Whether you’re buying, selling, renting or investing, we’re here to make your property journey simpler, smarter and more personal.</p>
          <div className="flex flex-wrap gap-3 mt-7">
            <Link href="/buy" className="inline-flex items-center gap-2 bg-gold hover:bg-gold-dark text-white font-bold px-6 py-3.5 rounded-lg">
              Explore Properties <ArrowRight className="w-5 h-5" />
            </Link>
            <Link href="/sell" className="inline-flex items-center gap-2 border-2 border-white text-white hover:bg-white hover:text-navy font-bold px-6 py-3.5 rounded-lg transition">
              List Your Property
            </Link>
          </div>
          <div className="mt-10">
            <Suspense fallback={<div className="bg-white rounded-2xl p-5 text-sm text-slate-500">Loading search…</div>}>
              <SearchBar defaultType="buy" />
            </Suspense>
          </div>
        </div>
      </section>

      {/* Featured live listings */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-12" aria-labelledby="featured-heading">
        <div className="flex items-end justify-between gap-4 mb-6">
          <div>
            <h2 id="featured-heading" className="font-serif text-3xl font-bold text-navy">Featured Properties</h2>
            <p className="text-slate-600 mt-1">Live listings, presented properly.</p>
          </div>
          <Link href="/buy" className="hidden sm:inline-flex items-center gap-1.5 font-bold text-navy hover:text-gold">View all <ArrowRight className="w-4 h-4" /></Link>
        </div>
        {featured.length ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map(p => <PropertyCard key={p.id} p={p} />)}
          </div>
        ) : <p className="text-slate-500">Featured properties will appear here soon.</p>}
      </section>

      {/* Buy / Rent choices */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 pb-12 grid gap-5 md:grid-cols-2" aria-label="Browse by buying or renting">
        {[
          { href: "/buy", title: "Buy a Home", count: buyCount, img: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=1200&q=80", alt: "House for sale" },
          { href: "/rent", title: "Rent a Home", count: rentCount, img: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80", alt: "Apartment interior to rent" },
        ].map(c => (
          <Link key={c.href} href={c.href} className="group relative rounded-2xl overflow-hidden aspect-[16/8] block">
            <Image src={c.img} alt={c.alt} fill sizes="(max-width: 768px) 100vw, 600px" className="object-cover group-hover:scale-105 transition duration-500" />
            <span className="absolute inset-0 bg-gradient-to-t from-navy-dark/85 via-navy-dark/30 to-transparent" />
            <span className="absolute bottom-0 p-6 text-white">
              <span className="block font-serif text-2xl sm:text-3xl font-bold">{c.title}</span>
              <span className="block text-slate-200 text-sm mt-1">{c.count} {c.count === 1 ? "property" : "properties"} available</span>
              <span className="inline-flex items-center gap-1.5 mt-3 bg-gold text-white font-bold px-4 py-2 rounded-lg text-sm">Browse now <ArrowRight className="w-4 h-4" /></span>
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
              <article key={title} className="rounded-2xl border border-slate-200 bg-sand p-6 flex flex-col">
                <span className="grid place-items-center w-12 h-12 rounded-xl bg-navy text-white"><Icon className="w-6 h-6" /></span>
                <h3 className="font-serif text-xl font-bold text-navy mt-4">{title}</h3>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed flex-1">{text}</p>
                <div className="flex flex-wrap gap-2 mt-5">
                  {ctas.map(c => (
                    <Link key={c.label} href={c.href}
                      className={c.primary
                        ? "inline-flex items-center gap-1.5 bg-gold hover:bg-gold-dark text-white font-bold px-4 py-2.5 rounded-lg text-sm"
                        : "inline-flex items-center gap-1.5 border-2 border-navy text-navy hover:bg-navy hover:text-white font-bold px-4 py-2.5 rounded-lg text-sm transition"}>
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
            <div key={title} className="bg-white rounded-2xl border border-slate-200 p-6">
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
          <p className="text-slate-600 mt-4 leading-relaxed">
            At Assured Properties, we believe property is about more than buildings. It’s about people, possibilities and the decisions that shape their future.
            We are a proudly 100% Namibian-owned estate agency, founded by Gavin Kandombo, a young entrepreneur whose extensive background in banking and
            financial services has shaped his appreciation for people, business and informed financial decisions.
          </p>
          <p className="font-serif text-lg font-bold text-navy mt-5">Your property. Your ambitions. Our commitment.</p>
          <Link href="/about" className="inline-flex items-center gap-1.5 mt-3 font-bold text-gold hover:text-gold-dark">More about us <ArrowRight className="w-4 h-4" /></Link>
        </div>
      </section>

      {/* Short team introduction — Brand Guide p.5 */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-14" aria-labelledby="team-heading">
        <p className="text-gold font-bold tracking-[0.18em] uppercase text-xs mb-2">Meet the team</p>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 id="team-heading" className="font-serif text-3xl font-bold text-navy">Fresh perspectives. Shared ambition.</h2>
          <Link href="/about" className="inline-flex items-center gap-1.5 font-bold text-navy hover:text-gold">Meet the team <ArrowRight className="w-4 h-4" /></Link>
        </div>
        <div className="grid gap-5 sm:grid-cols-3 mt-8">
          {agents.map(a => (
            <article key={a.id} className="bg-white border border-slate-200 rounded-2xl p-6 text-center">
              <span className="flex justify-center"><AgentAvatar agent={a} size={72} /></span>
              <h3 className="font-serif text-lg font-bold text-navy mt-3">{a.name}</h3>
              <p className="text-sm font-semibold text-gold">{a.title}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Contact CTA — Brand Guide p.4 */}
      <section className="bg-navy" aria-labelledby="cta-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-14 text-center">
          <h2 id="cta-heading" className="font-serif text-3xl font-bold text-white">Great moves begin with a conversation.</h2>
          <p className="text-slate-200 mt-3 max-w-xl mx-auto">Thinking about selling, searching for your next home or exploring property opportunities? Whatever stage you’re at, we’d love to hear from you.</p>
          <div className="flex flex-wrap justify-center gap-3 mt-7">
            <a href={site.phoneHref} className="inline-flex items-center gap-2 bg-gold hover:bg-gold-dark text-white font-bold px-6 py-3.5 rounded-lg"><Phone className="w-5 h-5" /> Speak to an Agent</a>
            <Link href="/buy" className="inline-flex items-center gap-2 border-2 border-white text-white hover:bg-white hover:text-navy font-bold px-6 py-3.5 rounded-lg transition"><CalendarClock className="w-5 h-5" /> Arrange a Viewing</Link>
            <a href={agencyWhatsapp("Hello Assured Properties, I'd like to enquire about a property.")} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 bg-[#178a44] hover:bg-[#12703a] text-white font-bold px-6 py-3.5 rounded-lg"><MessageCircle className="w-5 h-5" /> WhatsApp</a>
          </div>
        </div>
      </section>
    </>
  );
}
