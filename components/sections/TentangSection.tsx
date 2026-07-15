"use client";

import React from "react";
import { aboutContent, siteConfig } from "@/data/portfolio-data";
import { motion } from "framer-motion";

export function TentangSection() {
  const firstParagraph = aboutContent.paragraphs[0];
  const otherParagraphs = aboutContent.paragraphs.slice(1);

  // Extract first character for Drop Cap
  const dropCap = firstParagraph.charAt(0);
  const remainingParagraph = firstParagraph.slice(1);

  return (
    <section className="bg-[#F9F9F7] text-[#111111] py-16 md:py-24 min-h-screen overflow-hidden relative">
      {/* Newspaper banner */}
      <div className="border-b-4 border-t-2 border-[#111111] py-3 mb-12">
        <div className="max-w-screen-xl mx-auto px-4 flex justify-between items-center text-[10px] font-mono uppercase tracking-widest text-[#111111]">
          <span>BIOGRAPHY // EDITORIAL VIEW</span>
          <span>THE PROFILE ARTICLE</span>
          <span>PRINTED IN INDONESIA</span>
        </div>
      </div>

      <div className="max-w-screen-xl mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col gap-8">
            {/* Editorial Title */}
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-serif font-black leading-none tracking-tighter text-[#111111]">
              {aboutContent.title} <span className="italic font-normal text-[#CC0000]">{aboutContent.titleHighlight}</span>, <br />
              {aboutContent.subtitle}
            </h1>
            
            <div className="w-full h-1 bg-[#111111] my-4" />

            {/* Asymmetric layout split for profile/bio details */}
            <div className="grid md:grid-cols-12 gap-8">
              
              {/* Left Column: Monospace stats & info stamp */}
              <div className="md:col-span-4 border-b md:border-b-0 md:border-r border-[#111111] pb-6 md:pb-0 md:pr-6 flex flex-col justify-between">
                <div className="space-y-4">
                  <p className="font-mono text-xs uppercase tracking-widest text-[#CC0000] font-bold">
                    [ DOSSIER STAMP ]
                  </p>
                  <div className="space-y-2 text-xs font-mono">
                    <p><span className="text-neutral-500">SUBJECT:</span> ABID FAIZ SALADIN</p>
                    <p><span className="text-neutral-500">FIELDS:</span> BACKEND & INFRASTRUCTURE</p>
                    <p><span className="text-neutral-500">LOCATIONS:</span> MALANG / JEMBER</p>
                    <p><span className="text-neutral-500">STATUS:</span> ACTIVE DEV</p>
                  </div>
                </div>

                <div className="pt-8 border-t border-[#111111]/10 font-mono text-[9px] text-neutral-400 uppercase tracking-widest leading-relaxed">
                  FIG 2.1 // THE PORTRAIT INTERVIEW ON SYSTEM INTEGRITY AND SECURE PIPELINES
                </div>
              </div>

              {/* Right Column: Long body copy with drop cap */}
              <div className="md:col-span-8 space-y-8">
                {/* Paragraph 1 with Drop Cap */}
                <p className="font-body text-base leading-relaxed text-justify text-[#111111]">
                  <span className="text-5xl md:text-6xl font-serif font-black float-left mr-2.5 mt-[-1px] md:mt-[-5px] text-[#CC0000] leading-[0.75] md:leading-[0.7] uppercase">
                    {dropCap}
                  </span>
                  {remainingParagraph}
                </p>

                {/* Remaining Paragraphs */}
                {otherParagraphs.map((para, i) => (
                  <p key={i} className="font-body text-base leading-relaxed text-justify text-[#111111]">
                    {para}
                  </p>
                ))}

                {/* Editorial Callout/Quote block */}
                <div className="bg-[#111111] text-[#F9F9F7] p-8 border-l-8 border-[#CC0000] italic text-xl md:text-2xl font-serif leading-snug">
                  "{aboutContent.quote}"
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
