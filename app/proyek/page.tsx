import React from "react";
import Image from "next/image";
import { getProjects } from "@/lib/api";
import { FadeIn, FadeInLeft } from "@/components/ui/motion";
import { siteConfig } from "@/data/portfolio-data";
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
  
  // Create dynamic polaroid items from actual projects
  const polaroidImages = projects.map((project, i) => ({
    src: project.image_url,
    caption: project.title,
    rotate: (i % 2 === 0 ? -1 : 1) * (Math.random() * 5 + 2)
  }));

  return (
    <main className="pt-20">
      {/* Visual Header Section - Arsip Karya */}
      <section className="bg-[#e2622e] text-[#f4f4f0] py-24 md:py-32 min-h-screen overflow-hidden relative">
        <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: `url('${siteConfig.assets.noiseBg}')` }} />
        
        <div className="container-fluid relative z-10">
          <div className="max-w-4xl mx-auto text-center mb-20 md:mb-32">
            <FadeInLeft>
              <h1 className="text-[clamp(3.5rem,8vw,8.5rem)] font-light serif-font leading-none tracking-tighter mb-8">
                {siteConfig.labels.archiveTitle} <span className="italic text-white">{siteConfig.labels.archiveTitleItalic}</span>
              </h1>
            </FadeInLeft>
            
            <FadeIn delay={0.2} className="max-w-2xl mx-auto">
              <p className="text-white/80 text-lg md:text-xl font-light leading-relaxed serif-font italic">
                {siteConfig.labels.archiveDescription}
              </p>
            </FadeIn>
          </div>

          {/* Polaroid Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 md:gap-12 max-w-6xl mx-auto mb-20">
            {polaroidImages.map((img, i) => (
              <FadeIn
                key={i}
                delay={i * 0.1}
                className="bg-white p-3 md:p-5 shadow-2xl transform cursor-pointer transition-all duration-500 hover:scale-105 hover:z-20"
                style={{ rotate: `${img.rotate}deg` }}
              >
                <div className="relative aspect-[4/5] w-full mb-4 overflow-hidden bg-gray-100">
                  <Image 
                    src={img.src} 
                    alt={img.caption} 
                    fill 
                    priority={i < 3}
                    className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
                    sizes="(max-width: 768px) 50vw, 33vw"
                  />
                </div>
                <p className="text-black font-bold text-center text-[10px] md:text-sm tracking-tight serif-font">
                  {img.caption}
                </p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
