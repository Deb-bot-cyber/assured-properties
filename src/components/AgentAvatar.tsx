import Image from "next/image";
import type { Agent } from "@/lib/types";

/** Photo when supplied; otherwise navy monogram. No stock faces are presented as team members. */
export default function AgentAvatar({ agent, size = 80 }: { agent: Agent; size?: number }) {
  if (agent.photo) {
    return (
      <span className="relative rounded-full overflow-hidden bg-slate-100 shrink-0 block" style={{ width: size, height: size }}>
        <Image src={agent.photo} alt={agent.name} fill sizes={`${size}px`} className="object-cover" />
      </span>
    );
  }
  const initials = agent.name.split(/\s+/).map(w => w[0]).slice(0, 2).join("").toUpperCase();
  return (
    <span aria-hidden="true" className="rounded-full bg-navy text-white grid place-items-center shrink-0 font-serif font-bold ring-2 ring-gold/60"
      style={{ width: size, height: size, fontSize: size * 0.34 }}>{initials}</span>
  );
}
