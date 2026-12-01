"use client";
import { createContext, useContext, type ReactNode } from "react";
import { contact as fallback } from "@/content/site";
import type { ContactInfo } from "@/lib/links";

/* Të dhënat e kontaktit vijnë nga paneli admin › Kontakti (lexohen te app/layout.tsx).
   Komponentët e faqes i marrin me useContact(). */
const Ctx = createContext<ContactInfo>(fallback);

export function ContactProvider({ value, children }: { value: ContactInfo; children: ReactNode }) {
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useContact = () => useContext(Ctx);
