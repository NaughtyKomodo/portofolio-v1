import React from "react";
import { TentangSection } from "@/components/sections/TentangSection";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tentang Saya | Abid Faiz Saladin",
  description: "Logika Tanpa Kompromi, Keamanan Tanpa Celah. Profil Abid Faiz Saladin.",
  alternates: {
    canonical: "/tentang",
  },
};

export default function TentangPage() {
  return (
    <main className="pt-20">
      <TentangSection />
    </main>
  );
}

