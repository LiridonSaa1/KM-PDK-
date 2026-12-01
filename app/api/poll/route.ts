import crypto from "node:crypto";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { castVote, clientIp, pollResult, rateLimited } from "@/lib/store";
import { poll } from "@/content/site";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

async function voterId() {
  const jar = await cookies();
  let id = jar.get("km_v")?.value;
  if (!id || !/^[a-f0-9]{32}$/.test(id)) {
    id = crypto.randomBytes(16).toString("hex");
    jar.set("km_v", id, { httpOnly: true, sameSite: "lax", maxAge: 365 * 86400, path: "/", secure: process.env.NODE_ENV === "production" });
  }
  return id;
}

export async function GET() {
  return NextResponse.json(await pollResult(await voterId()), { headers: { "Cache-Control": "no-store" } });
}

export async function POST(req: Request) {
  const id = await voterId();
  const ip = clientIp(req.headers);
  if (rateLimited(ip + "poll", 10, 60e3)) return NextResponse.json({ ...(await pollResult(id)), error: "Shumë kërkesa." }, { status: 429 });
  const body = (await req.json().catch(() => ({}))) as { option?: unknown };
  const opt = Number(body.option);
  if (!Number.isInteger(opt) || opt < 0 || opt >= poll.options.length) return NextResponse.json({ error: "Opsion i pavlefshëm." }, { status: 400 });
  const r = await castVote(id, ip, opt);
  return NextResponse.json({ ...(await pollResult(id)), ...(r.error ? { error: r.error } : {}) }, { status: r.ok ? 200 : 429 });
}
