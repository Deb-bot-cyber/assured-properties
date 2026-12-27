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
  social: {
    instagram: "https://www.instagram.com/assured_proper",
    linkedin: "https://www.linkedin.com/company/assured-properties-cc/",
  },
};

export const whatsappLink = (phone: string, message: string) =>
  `https://wa.me/${phone.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(message)}`;

export const agencyWhatsapp = (message: string) => whatsappLink(site.whatsapp, message);

export const PROPERTY_TYPES = [
  "House", "Apartment", "Townhouse", "Flat", "Land",
  "Office", "Retail", "Warehouse", "Industrial",
] as const;

/** Non-residential types: bedroom/bathroom filters and facts are hidden for these (Launch Brief 02). */
export const NON_RESIDENTIAL_TYPES: readonly string[] = ["Land", "Office", "Retail", "Warehouse", "Industrial"];

export const LOCATIONS = [
  "Klein Windhoek", "Eros", "Avis", "Ludwigsdorf", "Academia",
  "Prosperita", "Hochland Park", "Olympia", "Suiderhof", "Khomasdal",
] as const;

/** Towns/suburbs offered on the email-only registration forms. */
export const REGISTRATION_LOCATIONS = [
  "Windhoek (flexible)", ...LOCATIONS,
  "Swakopmund", "Walvis Bay", "Oshakati", "Rundu", "Otjiwarongo",
  "Mariental", "Keetmanshoop", "Other / flexible",
] as const;

/** Fixed server-side recipient for email-only registrations (Launch Brief 03B). Confirm mailbox before launch. */
export const REGISTRATION_RECIPIENT =
  process.env.REGISTRATION_EMAIL?.trim() || "hello@assuredproperties.com.na";

export const siteUrl = () =>
  (process.env.NEXT_PUBLIC_SITE_URL ?? "https://assured-properties.vercel.app").replace(/\/$/, "");
