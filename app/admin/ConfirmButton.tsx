"use client";
import type { ReactNode } from "react";

/** Butoni i fshirjes: kërkon konfirmim para se të dërgohet formulari */
export default function ConfirmButton({ message, children, className }: { message: string; children: ReactNode; className?: string }) {
  return (
    <button type="submit" className={className} onClick={(e) => { if (!confirm(message)) e.preventDefault(); }}>
      {children}
    </button>
  );
}
