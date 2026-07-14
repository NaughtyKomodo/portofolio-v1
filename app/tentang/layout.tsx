import type { Metadata } from "next";
import { aboutContent } from "@/data/portfolio-data";

export const metadata: Metadata = {
  title: "Tentang | Abid Faiz Saladin",
  description: aboutContent.quote || "Menerjemahkan logika kompleks ke dalam antarmuka yang bersih.",
  alternates: {
    canonical: "/tentang",
  },
};

export default function TentangLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
