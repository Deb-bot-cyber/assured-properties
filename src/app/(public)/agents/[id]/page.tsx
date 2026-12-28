import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Phone, MessageCircle, Mail, ArrowRight, MapPin } from "lucide-react";
import PropertyCard from "@/components/PropertyCard";
import { readStore } from "@/lib/store";
import { whatsappLink, site } from "@/lib/site";

export async function generateStaticParams() {
  return readStore().agents.map(a => ({ id: a.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const a = readStore().agents.find(x => x.id === id);
  if (!a) return { title: "Agent not found" };
  return {
    title: `${a.name} — ${a.title}`,
    description: a.bio ? a.bio.slice(0, 150) : `${a.name}, ${a.title} at Assured Properties Namibia.`,
    openGraph: a.photo ? { images: [{ url: a.photo, alt: a.name }] } : undefined,
  };
}

/** Individual shareable agent profile (Launch Brief 04). */
export default async function AgentProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const s = readStore();
  const agent = s.agents.find(a => a.id === id);
  if (!agent) notFound();
  const props = s.properties.filter(p => p.agentId === id && p.publication === "published" && p.status !== "sold" && p.status !== "rented");
  const isOfficeNumber = agent.phone.replace(/\s/g, "") === site.phoneHref.replace("tel:", "");
  const viewingImg = id === "agent-2" ? "/team/viewing-mandy.jpg" : id === "agent-3" ? "/team/viewing-jessica.jpg" : null;
  const heroBg = viewingImg ?? "/team/team-studio.jpg";
  const others = s.agents.filter(a => a.id !== id);
  return (
    <div className="w-full px-5 sm:px-[60px] lg:px-[80px] py-8 pb-16">
      <nav aria-label="Breadcrumb" className="text-sm text-slate-500 mb-5">
        <Link href="/" className="hover:text-navy">Home</Link> {" / "}
        <Link href="/about" className="hover:text-navy">About Us</Link> {" / "}
        <span className="text-navy font-medium">{agent.name}</span>
      </nav>

      {/* Profile hero — navy panel with photo-wash background */}
      <section className="relative overflow-hidden rounded-[2rem] bg-navy-dark text-white shadow-xl" aria-label={`About ${agent.name}`}>
        <Image src={heroBg} alt="" fill sizes="100vw" className="object-cover opacity-25" aria-hidden="true" />
        <span className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-gold via-gold-light to-gold" aria-hidden="true" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-dark/85 via-navy-dark/60 to-navy-dark/30" aria-hidden="true" />
        <div className="relative grid gap-8 md:grid-cols-[300px_minmax(0,1fr)] items-center p-6 sm:p-10">
          <div className="relative aspect-[4/5] w-full max-w-sm mx-auto md:mx-0 rounded-3xl overflow-hidden ring-2 ring-gold/70 shadow-2xl bg-navy">
            {agent.photo
              ? <Image src={agent.photo} alt={agent.name} fill sizes="(max-width: 768px) 100vw, 300px" className="object-cover object-top" priority />
              : <span className="grid place-items-center h-full font-serif text-6xl font-bold text-white">{agent.name.split(/\s+/).map(w => w[0]).slice(0, 2).join("")}</span>}
            {agent.title === "Founder" && (
              <span className="absolute top-4 left-4 bg-gold text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">Founder</span>
            )}
          </div>
          <div className="min-w-0">
            <p className="text-gold-light font-bold tracking-[0.18em] uppercase text-xs flex items-center gap-2">
              <span className="inline-block w-8 h-[3px] rounded bg-gold" aria-hidden="true" /> {agent.title}
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold mt-2 leading-tight">{agent.name}</h1>
            {agent.bio && <p className="text-slate-200 leading-relaxed mt-4 max-w-2xl">{agent.bio}</p>}
            <ul className="flex flex-wrap gap-2 mt-6" aria-label="Contact details">
              <li className="inline-flex items-center gap-1.5 rounded-full bg-white/10 ring-1 ring-white/20 px-3.5 py-1.5 text-sm"><MapPin className="w-4 h-4 text-gold-light" /> Windhoek, Namibia</li>
              <li className="inline-flex items-center gap-1.5 rounded-full bg-white/10 ring-1 ring-white/20 px-3.5 py-1.5 text-sm"><Phone className="w-4 h-4 text-gold-light" /> {agent.phone}{isOfficeNumber ? " (office)" : ""}</li>
              <li className="inline-flex items-center gap-1.5 rounded-full bg-white/10 ring-1 ring-white/20 px-3.5 py-1.5 text-sm"><Mail className="w-4 h-4 text-gold-light" /> {agent.email}</li>
            </ul>
            <div className="flex flex-wrap gap-3 mt-7">
              <a href={`tel:${agent.phone.replace(/\s/g, "")}`} className="btn-primary px-6 py-3.5 text-[15px]">
                <Phone className="w-5 h-5" /> {isOfficeNumber ? "Call office" : "Call agent"}
              </a>
              <a href={whatsappLink(agent.whatsapp, `Hello ${agent.name.split(" ")[0]}, I'd like to enquire about a property.`)} target="_blank" rel="noreferrer"
                className="btn-whatsapp px-6 py-3.5 text-[15px]">
                <MessageCircle className="w-5 h-5" /> WhatsApp
              </a>
              <a href={`mailto:${agent.email}`} className="btn-white-outline px-6 py-3.5 text-[15px]">
                <Mail className="w-5 h-5" /> Email
              </a>
            </div>
            {isOfficeNumber && <p className="text-xs text-slate-400 mt-3">Office number — ask for {agent.name.split(" ")[0]}.</p>}
          </div>
        </div>
      </section>

      <section className="mt-12" aria-labelledby="agent-listings">
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-block w-1.5 h-7 rounded bg-gold" aria-hidden="true" />
          <h2 id="agent-listings" className="font-serif text-3xl font-semibold text-navy">Active properties with {agent.name.split(" ")[0]}</h2>
          {props.length > 0 && <span className="bg-white border border-slate-200 text-navy text-sm font-bold rounded-full px-3 py-1">{props.length}</span>}
        </div>
        {props.length ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 mt-6">
            {props.map(p => <PropertyCard key={p.id} p={p} />)}
          </div>
        ) : (
          <div className="bg-white border border-dashed border-slate-300 rounded-3xl p-10 mt-6 text-center">
            <p className="text-slate-600">No active listings right now — new verified properties are added regularly.</p>
            <Link href="/requirements" className="btn-primary px-6 py-3 text-sm mt-5">Tell us what you need <ArrowRight className="w-4 h-4" /></Link>
          </div>
        )}
      </section>

      {others.length > 0 && (
        <section className="mt-14" aria-labelledby="other-agents">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="inline-block w-1.5 h-7 rounded bg-gold" aria-hidden="true" />
              <h2 id="other-agents" className="font-serif text-3xl font-semibold text-navy">Meet the rest of the team</h2>
            </div>
            <Link href="/about" className="inline-flex items-center gap-1.5 font-bold text-navy hover:text-gold transition">About us <ArrowRight className="w-4 h-4" /></Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 mt-6">
            {others.map(o => (
              <Link key={o.id} href={`/agents/${o.id}`} aria-label={`View ${o.name}'s profile`}
                className="group relative block aspect-[16/9] rounded-3xl overflow-hidden bg-navy shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-2xl">
                {o.photo
                  ? <Image src={o.photo} alt={o.name} fill sizes="(max-width: 640px) 100vw, 600px" className="object-cover object-top transition duration-500 group-hover:scale-105" />
                  : <span className="grid place-items-center h-full font-serif text-5xl font-bold text-white">{o.name.split(/\s+/).map(w => w[0]).slice(0, 2).join("")}</span>}
                <span className="absolute inset-0 bg-gradient-to-t from-navy-dark/90 via-navy-dark/25 to-transparent" aria-hidden="true" />
                {o.title === "Founder" && (
                  <span className="absolute top-4 left-4 bg-gold text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">Founder</span>
                )}
                <span className="absolute bottom-0 inset-x-0 p-5">
                  <span className="block font-serif text-2xl font-semibold text-white leading-tight">{o.name}</span>
                  <span className="block text-gold-light font-semibold text-sm mt-0.5">{o.title}</span>
                  <span className="inline-flex items-center gap-1.5 text-sm font-bold text-white mt-2 transition group-hover:text-gold-light">
                    View profile <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
