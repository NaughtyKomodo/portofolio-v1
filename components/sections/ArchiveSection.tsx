"use client";

import React from "react";
import Image from "next/image";
import { siteConfig } from "@/data/portfolio-data";
import { FadeIn, FadeInLeft } from "@/components/ui/motion";

interface Project {
  slug: string;
  title: string;
  role: string;
  location: string;
  period: string;
  summary: string;
  is_featured: boolean;
  image_url: string;
  alt_text: string;
}

export function ArchiveSection({ projects }: { projects: Project[] }) {
  const polaroidImages = projects.map((project, i) => ({
    src: project.image_url,
    caption: project.title,
    slug: project.slug,
  }));

  return (
    <section className="bg-[#F9F9F7] text-[#111111] py-16 md:py-24 min-h-screen overflow-hidden relative">
      {/* Newspaper top banner */}
      <div className="border-b-4 border-t-2 border-[#111111] py-3 mb-12">
        <div className="max-w-screen-xl mx-auto px-4 flex justify-between items-center text-[10px] font-mono uppercase tracking-widest text-[#111111]">
          <span>CATALOGUE // VOL. 1.0</span>
          <span>COMPLETED WORK PIECES</span>
          <span>PRINTED IN INDONESIA</span>
        </div>
      </div>

      <div className="max-w-screen-xl mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <FadeInLeft>
            <h1 className="text-5xl sm:text-6xl lg:text-8xl font-serif font-black leading-none tracking-tighter mb-6 text-[#111111]">
              {siteConfig.labels.archiveTitle} <span className="italic font-normal">{siteConfig.labels.archiveTitleItalic}</span>
            </h1>
          </FadeInLeft>
          
          <FadeIn delay={0.1} className="max-w-xl mx-auto">
            <p className="font-body text-neutral-600 text-base leading-relaxed text-justify sm:text-center italic">
              {siteConfig.labels.archiveDescription}
            </p>
          </FadeIn>
        </div>

        {/* Newspaper Grid Layout with Collapsed Borders */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 border-l border-t border-[#111111] max-w-6xl mx-auto">
          {polaroidImages.map((img, i) => (
            <FadeIn
              key={img.slug}
              delay={i * 0.05}
              className="bg-[#F9F9F7] p-6 border-r border-b border-[#111111] hover:bg-neutral-100 transition-colors duration-200"
            >
              <a href={`/project/${img.slug}`} className="block">
                <div className="relative aspect-[4/5] w-full mb-4 overflow-hidden border border-[#111111] bg-neutral-200">
                  <Image 
                    src={img.src} 
                    alt={img.caption} 
                    fill 
                    priority={i < 3}
                    className="object-cover grayscale hover:sepia-[50%] transition-all duration-500"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  
                  {/* Captions inside image container */}
                  <div className="absolute bottom-2 left-2 bg-[#111111] text-[#F9F9F7] px-2 py-0.5 text-[9px] font-mono uppercase tracking-widest">
                    FIG. {i + 1}
                  </div>
                </div>
                <h3 className="font-serif font-black text-lg text-[#111111] hover:text-[#CC0000] hover:underline decoration-[#CC0000] decoration-2 transition-colors">
                  {img.caption}
                </h3>
                <span className="font-mono text-[9px] text-[#CC0000] tracking-widest uppercase font-bold block mt-1">
                  [ VIEW ARCHIVE LOG ]
                </span>
              </a>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
