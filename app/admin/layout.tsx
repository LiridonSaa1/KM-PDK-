import type { ReactNode } from "react";
import Sidebar from "./Sidebar";

/* Menyja mbetet e njëjtë gjatë lëvizjes: rifreskohet vetëm përmbajtja e djathtë */
export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-paper lg:flex">
      <Sidebar />
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}
