import { NextResponse, type NextRequest } from "next/server";
import { adminConfigured, isAdminAuthorization } from "@/lib/basic-auth";

/* Mbron /admin me përdorues dhe fjalëkalim (ADMIN_USER / ADMIN_PASSWORD) */
export function proxy(req: NextRequest) {
  if (!adminConfigured()) return new NextResponse("Paneli admin është i çaktivizuar. Vendosni ADMIN_PASSWORD.", { status: 503 });
  if (isAdminAuthorization(req.headers.get("authorization"))) {
    const res = NextResponse.next();
    res.headers.set("X-Robots-Tag", "noindex");
    res.headers.set("Cache-Control", "no-store");
    return res;
  }
  return new NextResponse("Kërkohet fjalëkalimi.", { status: 401, headers: { "WWW-Authenticate": 'Basic realm="Kosovare Murseli Admin", charset="UTF-8"' } });
}

export const config = { matcher: ["/admin", "/admin/:path*"] };
