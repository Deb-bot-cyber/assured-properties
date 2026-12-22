export type ListingType = "buy" | "rent";
export type PropertyType = "House" | "Apartment" | "Townhouse" | "Flat" | "Land";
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
  description: string; features: string[];
  agentId: string; status: PropertyStatus;
  publication: PublicationState; featured: boolean;
  images: PropertyImage[];
  createdAt: string; updatedAt: string;
}

export type EnquiryType = "enquiry" | "sell" | "management";
export type EnquiryStatus = "new" | "contacted" | "closed";

export interface Enquiry {
  id: string; type: EnquiryType; name: string; phone: string; email: string;
  propertyId?: string; propertyTitle?: string;
  location?: string; propertyType?: string; intent?: "selling" | "letting";
  askingPrice?: string; message: string;
  status: EnquiryStatus; createdAt: string;
}

export type ViewingStatus = "new" | "confirmed" | "completed" | "cancelled";

export interface ViewingRequest {
  id: string; propertyId: string; propertyTitle: string;
  name: string; phone: string; email?: string;
  dateTime: string; message: string;
  status: ViewingStatus; createdAt: string;
}

export interface Store {
  properties: Property[]; agents: Agent[];
  enquiries: Enquiry[]; viewings: ViewingRequest[];
}

export interface SearchFilters {
  listingType?: ListingType; location?: string; type?: string;
  minPrice?: number; maxPrice?: number; bedrooms?: number;
  sort?: "newest" | "price-asc" | "price-desc";
}
