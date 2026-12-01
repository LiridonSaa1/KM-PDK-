import { downloadCitizenPhoto } from "@/lib/store";

export const runtime = "nodejs";

/* Fotot e qytetarëve (bucket privat "uploads") shërbehen vetëm brenda /admin, të mbrojtura me fjalëkalim */
export async function GET(_req: Request, ctx: { params: Promise<{ file: string }> }) {
  const { file } = await ctx.params;
  if (!/^[\w-]+\.(jpg|png|webp|heic|heif|img)$/.test(file)) return new Response("Not found", { status: 404 });
  const photo = await downloadCitizenPhoto(file);
  if (!photo) return new Response("Not found", { status: 404 });
  return new Response(photo.body, {
    headers: { "Content-Type": photo.type, "Cache-Control": "private, max-age=3600", "X-Content-Type-Options": "nosniff" },
  });
}
