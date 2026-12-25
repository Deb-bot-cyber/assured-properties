export type ListingType = "buy" | "rent";
export type PropertyType =
  | "House" | "Apartment" | "Townhouse" | "Flat" | "Land"
  | "Office" | "Retail" | "Warehouse" | "Industrial";
export type PropertyStatus = "available" | "under-offer" | "sold" | "rented";
export type PublicationState = "draft" | "published" | "archived";

export interface PropertyImage { url: string; alt: string }

export interface Agent {
  id: string; name: string; title: string; phone: string;
  whatsapp: string; email: string; photo: string; bio?: string;
}

export interface Property {
  id: string; slug: string; reference: string; title: string;
  listingType: ListingType; price: number;
  location: string; type: PropertyType;
  bedrooms: number; bathrooms: number; garages?: number;
  floorSize: number; erfSize?: number;
  /** Optional verified sale/rental detail lines, "Label: value" format (deposit, lease term, zoning…). */
  details?: string[];
  /** Optional walkthrough video URL (direct mp4/webm or YouTube/Vimeo embed link). */
  videoUrl?: string;
  description: string; features: string[];
  agentId: string; status: PropertyStatus;
  publication: PublicationState; featured: boolean;
  images: PropertyImage[];
  createdAt: string; updatedAt: string;
}

export type EnquiryType = "enquiry" | "sell" | "management";
export type EnquiryStatus = "new" | "assigned" | "contacted" | "appointment" | "converted" | "closed";

export interface Enquiry {
  id: string; type: EnquiryType; name: string; phone: string; email: string;
  propertyId?: string; propertyTitle?: string; propertyReference?: string; source?: string;
  location?: string; propertyType?: string; intent?: "selling" | "letting";
  askingPrice?: string; units?: string; message: string;
  status: EnquiryStatus; createdAt: string;
}

export type ViewingStatus = "new" | "confirmed" | "completed" | "cancelled";

export interface ViewingRequest {
  id: string; propertyId: string; propertyTitle: string; propertyReference?: string; source?: string;
  name: string; phone: string; email?: string;
  dateTime: string; message: string;
  status: ViewingStatus; createdAt: string;
}

/** Anonymous aggregate demand snapshot (Launch Brief 03C/03E). No per-client data is ever stored here. */
export interface DemandBracket { label: string; count: number }
export interface DemandSnapshot {
  status: "draft" | "published";
  /** As-of (snapshot) date, ISO date string. */
  snapshotDate: string;
  publishedAt?: string;
  buyerBrackets: DemandBracket[];
  tenantBrackets: DemandBracket[];
}
export interface DemandAuditEntry { at: string; actor: string; action: string }

export interface Store {
  properties: Property[]; agents: Agent[];
  enquiries: Enquiry[]; viewings: ViewingRequest[];
  demand: DemandSnapshot;
  demandAudit: DemandAuditEntry[];
}

export interface SearchFilters {
  listingType?: ListingType; location?: string; type?: string;
  minPrice?: number; maxPrice?: number; bedrooms?: number;
  sort?: "newest" | "price-asc" | "price-desc";
}
