import fs from "node:fs";
import path from "node:path";
import { UPLOAD_DIR } from "@/lib/store";

export const runtime = "nodejs";
const TYPES: Record<string, string> = { ".jpg": "image/jpeg", ".png": "image/png", ".webp": "image/webp", ".heic": "image/heic", ".heif": "image/heif" };

/* Fotot e qytetarëve shërbehen vetëm brenda /admin (të mbrojtura me fjalëkalim) */
export async function GET(_req: Request, ctx: { params: Promise<{ file: string }> }) {
  const { file } = await ctx.params;
  if (!/^[\w-]+\.(jpg|png|webp|heic|heif|img)$/.test(file)) return new Response("Not found", { status: 404 });
  const p = path.join(UPLOAD_DIR, file);
  if (!fs.existsSync(p)) return new Response("Not found", { status: 404 });
  return new Response(await fs.promises.readFile(p), {
    headers: { "Content-Type": TYPES[path.extname(file)] ?? "application/octet-stream", "Cache-Control": "private, max-age=3600", "X-Content-Type-Options": "nosniff" },
  });
}
