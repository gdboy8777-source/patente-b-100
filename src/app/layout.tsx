import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Patente B 100/100 — Italiano + বাংলা",
  description: "Studio offline per l'esame teorico Patente B (30/30) · পাটেন্তে বি পরীক্ষার অফলাইন স্টাডি অ্যাপ",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="it">
      <body className="bg-slate-100 text-slate-900 antialiased">{children}</body>
    </html>
  );
}
