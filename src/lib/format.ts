export const formatPrice = (n: number) =>
  "N$ " + n.toLocaleString("en-NA");

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-NA", { day: "numeric", month: "short", year: "numeric" });

export const formatDateTime = (iso: string) =>
  new Date(iso).toLocaleString("en-NA", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });

export const slugify = (s: string) =>
  s.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 80) || "property";

/** Public market-status label (Brand Guide: available / under offer / sold / let). */
export const publicStatusLabel = (status: string, listingType: string) =>
  status === "rented" ? "Let" : { available: "Available", "under-offer": "Under Offer", sold: listingType === "rent" ? "Let" : "Sold" }[status] ?? status;

export const statusLabel: Record<string, string> = {
  available: "Available", "under-offer": "Under Offer", sold: "Sold", rented: "Rented",
  draft: "Draft", published: "Published", archived: "Archived",
  new: "New", assigned: "Assigned", contacted: "Contacted", appointment: "Appointment", converted: "Converted", closed: "Closed",
  confirmed: "Confirmed", completed: "Completed", cancelled: "Cancelled",
};
