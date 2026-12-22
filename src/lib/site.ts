/** Assured Properties CC — brand & contact config (Website Content & Brand Guide). */
export const site = {
  name: "Assured Properties",
  legalName: "Assured Properties CC",
  shortName: "Assured Properties",
  /** Existing logo slogan (unchanged). "Your Next Move, Assured." is a campaign headline, not a logo tagline. */
  tagline: "Quality Assured",
  phone: process.env.NEXT_PUBLIC_AGENCY_PHONE ?? "+264 81 300 7555",
  phoneHref: "tel:+264813007555",
  whatsapp: process.env.NEXT_PUBLIC_AGENCY_WHATSAPP ?? "264813007555",
  email: process.env.NEXT_PUBLIC_AGENCY_EMAIL ?? "hello@assuredproperties.com.na",
  address: "Windhoek, Namibia",
  hours: "Mon–Fri 08:00–17:00 · Sat 09:00–13:00",
};

export const whatsappLink = (phone: string, message: string) =>
  `https://wa.me/${phone.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(message)}`;

export const agencyWhatsapp = (message: string) => whatsappLink(site.whatsapp, message);

export const PROPERTY_TYPES = ["House", "Apartment", "Townhouse", "Flat", "Land"] as const;
export const LOCATIONS = [
  "Klein Windhoek", "Eros", "Avis", "Ludwigsdorf", "Academia",
  "Prosperita", "Hochland Park", "Olympia", "Suiderhof", "Khomasdal",
] as const;
