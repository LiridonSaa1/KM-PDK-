import type { contact } from "@/content/site";

export type ContactInfo = typeof contact;

/* Lidhjet e kontaktit ndërtohen nga të dhënat aktuale (paneli admin › Kontakti) */
export const waLink = (c: ContactInfo, text = "Përshëndetje znj. Murseli, ju shkruaj nga faqja.") =>
  c.whatsapp ? `https://wa.me/${c.whatsapp}?text=${encodeURIComponent(text)}` : "#kontakti";
export const viberLink = (c: ContactInfo) => (c.viber ? `viber://chat?number=%2B${c.viber}` : "#kontakti");
export const telLink = (c: ContactInfo) => (c.phone ? `tel:${c.phone.replace(/\s/g, "")}` : "#kontakti");
export const mailLink = (c: ContactInfo) => (c.email ? `mailto:${c.email}` : "#kontakti");
export const socials = (c: ContactInfo) =>
  (["facebook", "instagram", "tiktok"] as const).map((k) => ({ k, href: c[k] || "#kontakti", label: k[0].toUpperCase() + k.slice(1) }));
