import { contact } from "@/content/site";

export const waLink = (text = "Përshëndetje znj. Murseli, ju shkruaj nga faqja.") =>
  contact.whatsapp ? `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text)}` : "#kontakti";
export const telLink = contact.phone ? `tel:${contact.phone.replace(/\s/g, "")}` : "#kontakti";
export const mailLink = contact.email ? `mailto:${contact.email}` : "#kontakti";
export const socials = (["facebook", "instagram", "tiktok"] as const).map((k) => ({ k, href: contact[k] || "#kontakti", label: k[0].toUpperCase() + k.slice(1) }));
