import type { Store } from "./types";

const img = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1600&q=80`;
const now = "2026-12-01T09:00:00.000Z";

export const seedStore: Store = {
  // Team per Brand Guide p.4, with supplied portraits (public/team/). Mandy/Jessica direct numbers below;
  // Gavin still on the office number until his direct number is confirmed — labelled "office number" in the UI.
  agents: [
    {
      id: "agent-1", name: "Gavin Kandombo", title: "Founder",
      phone: "+264 81 300 7555", whatsapp: "264813007555",
      email: "gavin@assuredproperties.com.na", photo: "/team/gavin.jpg",
      bio: "With an extensive background in banking and commercial client relationships, Gavin brings a business-minded perspective to the property industry. His appreciation for people, finance and entrepreneurship drives his vision for an estate agency that understands not only property, but the ambitions behind every transaction.",
    },
    {
      id: "agent-2", name: "Mandy Stephanus", title: "Estate Agent",
      phone: "+264 81 205 2440", whatsapp: "264812052440",
      email: "mandy@assuredproperties.com.na", photo: "/team/mandy.jpg",
      bio: "Mandy brings warmth, professionalism and a refreshing sense of enthusiasm to the property experience. She believes finding the right property begins with understanding the person behind the search. With a genuine willingness to listen and go the extra mile, Mandy aims to make every client feel comfortable, valued and understood.",
    },
    {
      id: "agent-3", name: "Jessica Gertze", title: "Estate Agent",
      phone: "+264 81 289 8824", whatsapp: "264812898824",
      email: "jessica@assuredproperties.com.na", photo: "/team/jessica.jpg",
      bio: "Jessica brings ambition, confidence and a fresh perspective to real estate. Her approach centres on understanding clients' goals, exploring possibilities and putting in the effort to find practical solutions. Professional yet approachable, she is committed to building relationships through dedication and open communication.",
    },
  ],
  properties: [
    {
      id: "p1", reference: "AP-1001", slug: "modern-family-home-in-klein-windhoek",
      title: "Modern Family Home in Klein Windhoek", listingType: "buy", price: 4850000,
      location: "Klein Windhoek", type: "House", bedrooms: 4, bathrooms: 3, garages: 2,
      floorSize: 320, erfSize: 850,
      description: "A generous family home in a quiet, tree-lined street. Open-plan living flows to a covered patio and private garden. The main suite has a walk-in closet and en-suite bathroom, and the kitchen is fitted with granite countertops and a gas hob.",
      features: ["Covered patio", "Built-in braai", "Borehole", "Alarm system", "Study", "Staff quarters"],
      agentId: "agent-1", status: "available", publication: "draft", featured: true,
      images: [
        { url: img("photo-1600596542815-ffad4c1539a9"), alt: "Front exterior" },
        { url: img("photo-1600607687939-ce8a6c25118c"), alt: "Living area" },
        { url: img("photo-1600566753086-00f18fb6b3ea"), alt: "Kitchen" },
        { url: img("photo-1600210492486-724fe5c67fb0"), alt: "Main bedroom" },
      ],
      createdAt: now, updatedAt: now,
    },
    {
      id: "p2", reference: "AP-1002", slug: "sunny-apartment-in-eros-for-sale",
      title: "Sunny Apartment in Eros", listingType: "buy", price: 1650000,
      location: "Eros", type: "Apartment", bedrooms: 2, bathrooms: 2, garages: 1,
      floorSize: 118,
      description: "A light-filled second-floor apartment with mountain views. Open-plan lounge and kitchen, two proper bedrooms and secure parking in a well-maintained complex close to schools and shops.",
      features: ["Mountain views", "Secure parking", "Fibre ready", "Balcony", "Complex pool"],
      agentId: "agent-2", status: "available", publication: "draft", featured: true,
      images: [
        { url: img("photo-1522708323590-d24dbb6b0267"), alt: "Lounge" },
        { url: img("photo-1502672260266-1c1ef2d93688"), alt: "Bedroom" },
      ],
      createdAt: now, updatedAt: now,
    },
    {
      id: "p3", reference: "AP-1003", slug: "elegant-townhouse-in-ludwigsdorf",
      title: "Elegant Townhouse in Ludwigsdorf", listingType: "buy", price: 2950000,
      location: "Ludwigsdorf", type: "Townhouse", bedrooms: 3, bathrooms: 2, garages: 2,
      floorSize: 190, erfSize: 420,
      description: "Low-maintenance townhouse in a secure complex. Main bedroom en-suite, guest toilet, and a private courtyard garden at the back. Ideal for professionals and small families.",
      features: ["Secure complex", "Private garden", "En-suite main bedroom", "Double garage"],
      agentId: "agent-1", status: "under-offer", publication: "draft", featured: true,
      images: [
        { url: img("photo-1600585154340-be6161a56a0c"), alt: "Exterior" },
        { url: img("photo-1600607687920-4e2a09cf159d"), alt: "Interior" },
      ],
      createdAt: now, updatedAt: now,
    },
    {
      id: "p4", reference: "AP-1004", slug: "spacious-flat-to-rent-in-academia",
      title: "Spacious Flat to Rent in Academia", listingType: "rent", price: 11500,
      location: "Academia", type: "Flat", bedrooms: 2, bathrooms: 1, garages: 1,
      floorSize: 95,
      description: "Neat ground-floor flat close to UNAM and the hospital. Open-plan kitchen and lounge, tiled throughout, own entrance and one secure parking bay. Water included.",
      features: ["Water included", "Own entrance", "Close to UNAM", "Secure parking"],
      agentId: "agent-2", status: "available", publication: "draft", featured: true,
      images: [{ url: img("photo-1560448204-e02f11c3d0e2"), alt: "Flat interior" }],
      createdAt: now, updatedAt: now,
    },
    {
      id: "p5", reference: "AP-1005", slug: "luxury-house-for-rent-in-prosperita",
      title: "Luxury House for Rent in Prosperita", listingType: "rent", price: 32000,
      location: "Prosperita", type: "House", bedrooms: 4, bathrooms: 3, garages: 2,
      floorSize: 340, erfSize: 1000,
      description: "Immaculate north-facing home with pool and entertainment area. Four bedrooms, study, pyjama lounge and a staff flatlet. Available immediately on a 12-month lease.",
      features: ["Pool", "Entertainment area", "Staff flatlet", "Borehole & backup power", "Garden service included"],
      agentId: "agent-1", status: "available", publication: "draft", featured: true,
      images: [
        { url: img("photo-1613490493576-7fde63acd811"), alt: "Home and pool at dusk" },
        { url: img("photo-1600566752355-35792bedcfea"), alt: "Bathroom" },
      ],
      createdAt: now, updatedAt: now,
    },
    {
      id: "p6", reference: "AP-1006", slug: "charming-house-in-olympia",
      title: "Charming House in Olympia", listingType: "buy", price: 3400000,
      location: "Olympia", type: "House", bedrooms: 3, bathrooms: 2, garages: 1,
      floorSize: 210, erfSize: 600,
      description: "Character home with established garden and mountain views from the patio. Renovated kitchen, wooden floors in the lounge and solar geyser.",
      features: ["Mountain views", "Solar geyser", "Established garden", "Wooden floors"],
      agentId: "agent-2", status: "available", publication: "draft", featured: false,
      images: [{ url: img("photo-1568605114967-8130f3a36994"), alt: "House exterior" }],
      createdAt: now, updatedAt: now,
    },
    {
      id: "p7", reference: "AP-1007", slug: "flat-to-rent-in-khomasdal",
      title: "Flat to Rent in Khomasdal", listingType: "rent", price: 8500,
      location: "Khomasdal", type: "Flat", bedrooms: 1, bathrooms: 1,
      floorSize: 65,
      description: "Compact one-bedroom flat, ideal for a young professional. Open-plan living, fitted kitchen and prepaid electricity. Deposit required.",
      features: ["Prepaid electricity", "Fitted kitchen", "Deposit required"],
      agentId: "agent-2", status: "available", publication: "draft", featured: false,
      images: [{ url: img("photo-1493809842364-78817add7ffb"), alt: "Flat interior" }],
      createdAt: now, updatedAt: now,
    },
    {
      id: "p8", reference: "AP-1008", slug: "premium-land-in-avis",
      title: "Premium Erf in Avis", listingType: "buy", price: 980000,
      location: "Avis", type: "Land", bedrooms: 0, bathrooms: 0,
      floorSize: 0, erfSize: 1200,
      description: "Flat, serviced erf in an established Avis street surrounded by upmarket homes. All services in place, ready to build your dream home.",
      features: ["Serviced erf", "Level stand", "Established neighbourhood"],
      agentId: "agent-1", status: "available", publication: "draft", featured: false,
      images: [{ url: img("photo-1500382017468-9049fed747ef"), alt: "Open stand" }],
      createdAt: now, updatedAt: now,
    },
  ],
  enquiries: [
    {
      id: "e1", type: "enquiry", name: "Example Buyer", phone: "+264 81 555 0101",
      email: "buyer@example.com", propertyId: "p1",
      propertyTitle: "Modern Family Home in Klein Windhoek",
      message: "Is this home still available? We would like to view this weekend.",
      status: "new", createdAt: now,
    },
  ],
  viewings: [],
  // Anonymous demand snapshot — unpublished draft with zero counts (Launch Brief 03C/03E).
  // Nothing is shown publicly until a manager publishes verified figures.
  demand: {
    status: "draft",
    snapshotDate: "",
    buyerBrackets: [
      { label: "Below N$1,000,000", count: 0 },
      { label: "N$1,000,000 – below N$1,500,000", count: 0 },
      { label: "N$1,500,000 – below N$2,000,000", count: 0 },
      { label: "N$2,000,000 – below N$3,000,000", count: 0 },
      { label: "N$3,000,000 and above", count: 0 },
    ],
    tenantBrackets: [
      { label: "Below N$5,000", count: 0 },
      { label: "N$5,000 – below N$8,000", count: 0 },
      { label: "N$8,000 – below N$12,000", count: 0 },
      { label: "N$12,000 – below N$18,000", count: 0 },
      { label: "N$18,000 and above", count: 0 },
    ],
  },
  demandAudit: [],
};
