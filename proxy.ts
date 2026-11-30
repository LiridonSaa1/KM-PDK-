import { NextResponse, type NextRequest } from "next/server";

/* Mbron /admin me përdorues dhe fjalëkalim (ADMIN_USER / ADMIN_PASSWORD) */
export function proxy(req: NextRequest) {
  const pass = process.env.ADMIN_PASSWORD;
  if (!pass) return new NextResponse("Paneli admin është i çaktivizuar. Vendosni ADMIN_PASSWORD.", { status: 503 });
  const user = process.env.ADMIN_USER || "admin";
  const header = req.headers.get("authorization") ?? "";
  if (header.startsWith("Basic ")) {
    const [u, ...rest] = atob(header.slice(6)).split(":");
    const p = rest.join(":");
    if (u === user && safeEqual(p, pass)) {
      const res = NextResponse.next();
      res.headers.set("X-Robots-Tag", "noindex");
      res.headers.set("Cache-Control", "no-store");
      return res;
    }
  }
  return new NextResponse("Kërkohet fjalëkalimi.", { status: 401, headers: { "WWW-Authenticate": 'Basic realm="Kosovare Murseli Admin", charset="UTF-8"' } });
}

function safeEqual(a: string, b: string) {
  if (a.length !== b.length) return false;
  let r = 0;
  for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}

export const config = { matcher: ["/admin", "/admin/:path*"] };
