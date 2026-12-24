import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { readStore } from "@/lib/store";

export const runtime = "nodejs";

/**
 * CSV export of ORDINARY leads only (enquiries / viewing requests stored in admin).
 * Buyer & rental-seeker registrations are email-only and are never stored here,
 * so they can never be exported from the website (Launch Brief 05).
 */
const esc = (v: unknown) => `"${String(v ?? "").replace(/"/g, '""')}"`;

export async function GET(req: Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorised" }, { status: 401 });
  const type = new URL(req.url).searchParams.get("type") === "viewings" ? "viewings" : "enquiries";
  const s = readStore();
  const stamp = new Date().toISOString().slice(0, 10);
  if (type === "viewings") {
    const rows = [
      ["id", "property", "customer", "phone", "email", "requested_datetime", "message", "status", "created_at"].map(esc).join(","),
      ...s.viewings.map(v => [v.id, v.propertyTitle, v.name, v.phone, v.email ?? "", v.dateTime, v.message, v.status, v.createdAt].map(esc).join(",")),
    ];
    return csv(rows.join("\n"), `assured-viewing-requests-${stamp}.csv`);
  }
  const rows = [
    ["id", "type", "name", "phone", "email", "property_or_location", "property_type", "intent", "asking_price", "units", "message", "status", "created_at"].map(esc).join(","),
    ...s.enquiries.map(e => [
      e.id, e.type, e.name, e.phone, e.email, e.propertyTitle ?? e.location ?? "", e.propertyType ?? "",
      e.intent ?? "", e.askingPrice ?? "", e.units ?? "", e.message, e.status, e.createdAt,
    ].map(esc).join(",")),
  ];
  return csv(rows.join("\n"), `assured-enquiries-${stamp}.csv`);
}

function csv(body: string, filename: string) {
  return new NextResponse(body, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="${filename}"`,
    },
  });
}
