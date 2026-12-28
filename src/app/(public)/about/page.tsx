import type { Metadata } from "next";
import Image from "next/image";
import { Eye, Compass, ShieldCheck, Handshake, BadgeCheck, Lightbulb, Trophy, Phone, MessageCircle, Mail, ArrowRight } from "lucide-react";
import { readStore } from "@/lib/store";
import { site, whatsappLink } from "@/lib/site";
import AgentAvatar from "@/components/AgentAvatar";

export const metadata: Metadata = { title: "About Us" };

/** Public copy from the Brand Guide (p.2 & p.4). Publish subject to owner approval of bios/titles. */
export default function AboutPage() {
  const agents = readStore().agents;
  const values = [
    { Icon: ShieldCheck, name: "Integrity", text: "be honest" },
    { Icon: Handshake, name: "Commitment", text: "put in the effort" },
    { Icon: BadgeCheck, name: "Accountability", text: "own our promises" },
    { Icon: Lightbulb, name: "Innovation", text: "embrace better ways of working" },
    { Icon: Trophy, name: "Excellence", text: "keep improving" },
  ];
  return (
    <div className="w-full px-5 sm:px-[60px] lg:px-[80px] py-10 pb-16">
      <div className="grid md:grid-cols-2 gap-8 items-stretch">
        <div className="space-y-4 text-slate-700 leading-relaxed min-w-0">
          <div>
            <p className="text-gold font-bold tracking-[0.18em] uppercase text-xs mb-2">About us</p>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-navy leading-tight">A fresh perspective. A personal commitment.</h1>
          </div>
          <p>At Assured Properties, we believe property is about more than buildings. It’s about people, possibilities and the decisions that shape their future.</p>
          <p>We are a proudly 100% Namibian-owned estate agency, founded by Gavin Kandombo, a young entrepreneur whose extensive background in banking and financial services has shaped his appreciation for people, business and informed financial decisions.</p>
          <p>Our team brings fresh thinking, professional ambition and a shared commitment to doing things differently. We believe in listening before recommending, communicating before being asked and taking responsibility for the commitments we make.</p>
          <p>Whether you’re finding your first home, selling a family property, searching for business premises or building a property portfolio, we understand that every client has a different story. We’re here to understand yours.</p>
          <p className="font-serif text-lg font-bold text-navy">Your property. Your ambitions. Our commitment.</p>
        </div>
        <div className="relative h-full min-h-[320px] w-full rounded-2xl overflow-hidden">
          <Image src="/team/team-group.jpg" alt="The Assured Properties team in our office" fill sizes="(max-width: 768px) 100vw, 600px" className="object-cover" />
        </div>
      </div>

      <h2 className="font-serif text-2xl sm:text-3xl font-bold text-navy mt-16">Meet Your Property Team</h2>
      <p className="text-slate-600 mt-2 max-w-2xl">Fresh perspectives. Shared ambition. Behind Assured Properties is a team that believes professionalism and personality belong together.</p>
      <div className="grid gap-5 md:grid-cols-3 mt-8">
        {agents.map(a => (
          <article key={a.id} className="group bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col transition duration-300 hover:-translate-y-1 hover:shadow-xl">
            <a href={`/agents/${a.id}`} className="relative block aspect-[4/3] bg-slate-100" aria-label={`View ${a.name}'s profile`}>
              {a.photo
                ? <Image src={a.photo} alt={a.name} fill sizes="(max-width: 768px) 100vw, 400px" className="object-cover object-top transition duration-500 group-hover:scale-105" />
                : <span className="grid place-items-center h-full"><AgentAvatar agent={a} size={88} /></span>}
              {a.title === "Founder" && (
                <span className="absolute top-3 left-3 bg-gold text-white text-[11px] font-bold px-2.5 py-1 rounded-full shadow">Founder</span>
              )}
            </a>
            <div className="p-6 flex flex-col flex-1">
            <h3 className="font-serif text-lg font-bold text-navy text-center"><a href={`/agents/${a.id}`} className="hover:text-gold transition">{a.name}</a></h3>
            <p className="text-sm font-bold text-gold text-center">{a.title}</p>
            {a.bio && <p className="text-sm text-slate-600 leading-relaxed mt-3 flex-1">{a.bio}</p>}
            <a href={`/agents/${a.id}`} className="inline-flex items-center gap-1.5 text-sm font-bold text-gold hover:text-gold-dark transition mt-3 self-center">
              View full profile <ArrowRight className="w-4 h-4" />
            </a>
            <div className="flex justify-center gap-2 mt-4">
              <a href={`tel:${a.phone.replace(/\s/g, "")}`} aria-label={`Call ${a.name}`} className="grid place-items-center w-10 h-10 rounded-full border-2 border-navy text-navy hover:bg-navy hover:text-white transition"><Phone className="w-4 h-4" /></a>
              <a href={whatsappLink(a.whatsapp, `Hello ${a.name.split(" ")[0]}, I'd like to enquire about a property.`)} target="_blank" rel="noreferrer" aria-label={`WhatsApp ${a.name}`} className="grid place-items-center w-10 h-10 rounded-full bg-gradient-to-b from-[#20bd63] to-[#0f6e35] text-white shadow transition hover:brightness-110 hover:scale-105"><MessageCircle className="w-4 h-4" /></a>
              <a href={`mailto:${a.email}`} aria-label={`Email ${a.name}`} className="grid place-items-center w-10 h-10 rounded-full border-2 border-navy text-navy hover:bg-navy hover:text-white transition"><Mail className="w-4 h-4" /></a>
            </div>
            </div>
          </article>
        ))}
      </div>

      <div className="grid gap-5 md:grid-cols-2 mt-12">
        <figure className="relative aspect-[16/10] rounded-2xl overflow-hidden">
          <Image src="/team/viewing-mandy.jpg" alt="Mandy Stephanus showing clients through a home" fill sizes="(max-width: 768px) 100vw, 600px" className="object-cover" />
          <figcaption className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-navy-dark/80 to-transparent text-white text-sm font-semibold px-5 pt-10 pb-4">Personal service. Professional guidance.</figcaption>
        </figure>
        <figure className="relative aspect-[16/10] rounded-2xl overflow-hidden">
          <Image src="/team/viewing-jessica.jpg" alt="Jessica Gertze showing clients through a home" fill sizes="(max-width: 768px) 100vw, 600px" className="object-cover" />
          <figcaption className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-navy-dark/80 to-transparent text-white text-sm font-semibold px-5 pt-10 pb-4">Professional presentation, personal service</figcaption>
        </figure>
      </div>

      <div className="grid md:grid-cols-2 gap-5 mt-12">
        <section className="bg-navy rounded-2xl p-6 sm:p-8" aria-label="Our vision">
          <Eye className="w-8 h-8 text-gold-light" />
          <h2 className="font-serif text-xl font-bold text-white mt-3">Our vision</h2>
          <p className="text-slate-200 leading-relaxed mt-2">To become one of Namibia’s most trusted and respected property brands, recognised for our people, our approach and the confidence we inspire.</p>
        </section>
        <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8" aria-label="Our mission">
          <Compass className="w-8 h-8 text-gold" />
          <h2 className="font-serif text-xl font-bold text-navy mt-3">Our mission</h2>
          <p className="text-slate-600 leading-relaxed mt-2">To make property transactions simpler, smarter and more personal through professional service, modern thinking and transparent communication.</p>
        </section>
      </div>

      <h2 className="font-serif text-2xl font-bold text-navy mt-12 mb-5">Our values</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {values.map(({ Icon, name, text }) => (
          <div key={name} className="bg-white border border-slate-200 rounded-2xl p-5 text-center">
            <span className="grid place-items-center w-11 h-11 mx-auto rounded-full bg-sand text-gold"><Icon className="w-6 h-6" /></span>
            <h3 className="font-bold text-navy mt-3">{name}</h3>
            <p className="text-sm text-slate-500 mt-1">— {text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
