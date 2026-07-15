"use client";

import { philosophyContent, siteConfig } from "@/data/portfolio-data";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useRef } from "react";

export function Philosophy() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  // Map scroll progress to horizontal padding and top margin for the expanding effect
  const paddingX = useTransform(scrollYProgress, [0, 0.45], ["24vw", "0vw"]);
  const paddingTop = useTransform(scrollYProgress, [0, 0.45], ["48px", "0px"]);

  return (
    <section ref={sectionRef} className="w-full bg-[#F9F9F7] overflow-hidden">
      <motion.div
        style={{
          paddingLeft: paddingX,
          paddingRight: paddingX,
          paddingTop: paddingTop,
        }}
        className="w-full"
      >
        <div className="w-full bg-[#111111] text-[#F9F9F7] py-16 md:py-24 relative overflow-hidden border-b-4 border-[#111111]">
          <div className="max-w-screen-xl mx-auto px-6 md:px-12 relative z-10">
            <div className="grid lg:grid-cols-12 gap-12 items-center">

              {/* Left Column - Content */}
              <div className="lg:col-span-7 flex flex-col justify-center">
                <div className="font-mono text-xs uppercase tracking-widest text-[#CC0000] font-bold mb-6">
                  [ {siteConfig.labels.approach} ]
                </div>

                <h2 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-black leading-[1.0] tracking-tighter mb-8 text-left whitespace-pre-line">
                  {philosophyContent.title}
                </h2>

                <div className="border-t border-[#F9F9F7]/20 w-32 mb-8" />

                <p className="font-body text-lg text-neutral-300 leading-relaxed mb-8 text-justify">
                  {philosophyContent.description}
                </p>

                <div>
                  <a
                    href={philosophyContent.linkHref}
                    className="group inline-flex items-center gap-3 border border-[#F9F9F7] px-6 py-3.5 text-xs font-mono font-bold tracking-widest uppercase hover:bg-[#F9F9F7] hover:text-[#111111] transition-all duration-200"
                  >
                    <span>{philosophyContent.linkText}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>

              {/* Right Column - Grayscale/Sepia Image */}
              <div className="lg:col-span-5 w-full">
                <div className="border-4 border-[#F9F9F7] p-2 bg-[#111111] relative aspect-[4/5] overflow-hidden">
                  <div className="relative w-full h-full grayscale hover:grayscale-0 transition-all duration-500 bg-neutral-900">
                    <Image
                      src={philosophyContent.imageUrl}
                      alt={siteConfig.labels.philosophyTag}
                      fill
                      priority={true}
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 33vw"
                    />
                  </div>
                </div>
                <div className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 mt-3 text-right">
                  FIG. 1.2 // PIPELINE & INTEGRATION SYSTEM
                </div>
              </div>

            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}


