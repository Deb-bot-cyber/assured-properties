import { NextResponse } from "next/server";
import fs from "node:fs";
import path from "node:path";
import { isAdmin } from "@/lib/auth";

export const runtime = "nodejs";

const MAX_BYTES = 8 * 1024 * 1024; // 8 MB per photo
const TYPES: Record<string, string> = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" };

export async function POST(req: Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorised" }, { status: 401 });
  const form = await req.formData();
  const files = form.getAll("files").filter(f => f instanceof File) as File[];
  if (!files.length) return NextResponse.json({ error: "No files received" }, { status: 400 });

  const dir = path.join(process.cwd(), "public", "uploads");
  fs.mkdirSync(dir, { recursive: true });
  const urls: string[] = [];
  for (const file of files) {
    const ext = TYPES[file.type];
    if (!ext) return NextResponse.json({ error: `"${file.name}" is not a JPG, PNG or WebP image.` }, { status: 400 });
    if (file.size > MAX_BYTES) return NextResponse.json({ error: `"${file.name}" exceeds the 8 MB limit.` }, { status: 400 });
    const name = `${Date.now()}-${Math.random().toString(36).slice(2, 9)}.${ext}`;
    fs.writeFileSync(path.join(dir, name), Buffer.from(await file.arrayBuffer()));
    urls.push(`/uploads/${name}`);
  }
  return NextResponse.json({ urls });
}
