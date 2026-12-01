/* Kontrolli i fjalëkalimit të adminit (ADMIN_USER / ADMIN_PASSWORD).
   Përdoret nga proxy.ts (për faqet /admin) dhe nga çdo Server Action i adminit,
   sepse Server Actions mund të thirren drejtpërdrejt me POST edhe jashtë /admin. */

export function adminConfigured() {
  return !!process.env.ADMIN_PASSWORD;
}

export function isAdminAuthorization(header: string | null): boolean {
  const pass = process.env.ADMIN_PASSWORD;
  if (!pass || !header?.startsWith("Basic ")) return false;
  const user = process.env.ADMIN_USER || "admin";
  let decoded = "";
  try { decoded = atob(header.slice(6)); } catch { return false; }
  const [u, ...rest] = decoded.split(":");
  return u === user && safeEqual(rest.join(":"), pass);
}

function safeEqual(a: string, b: string) {
  if (a.length !== b.length) return false;
  let r = 0;
  for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}
