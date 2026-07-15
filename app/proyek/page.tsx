import React from "react";
import { getProjects } from "@/lib/api";
import { ArchiveSection } from "@/components/sections/ArchiveSection";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Arsip Karya | Abid Faiz Saladin",
  description: "Koleksi eksplorasi, proyek, dan dokumentasi visual dari perjalanan rekayasa perangkat lunak saya.",
  alternates: {
    canonical: "/proyek",
  },
};

export default async function ProyekPage() {
  const projects = await getProjects();

  return (
    <main className="pt-20">
      <ArchiveSection projects={projects} />
    </main>
  );
}

