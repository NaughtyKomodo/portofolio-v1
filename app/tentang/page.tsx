"use client";

import { motion } from "framer-motion";
import { aboutContent, siteConfig } from "@/data/portfolio-data";

export default function TentangPage() {
  const fadeIn = {
    hidden: { opacity: 0, y: 30 },
    show: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
    }
  };

  return (
    <main className="pt-20 relative">
      <section className="bg-[#1a1a1a] text-[#f4f4f0] py-24 md:py-32 min-h-screen overflow-hidden relative">
        <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: `url('${siteConfig.assets.noiseBg}')` }} />
        
        <div className="container-fluid relative z-10">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={fadeIn}
              className="flex flex-col gap-12"
            >
              <h1 className="text-[clamp(2.5rem,6vw,5.5rem)] font-light serif-font leading-[1.05] tracking-tight">
                {aboutContent.title} <span className="italic text-[#e2622e]">{aboutContent.titleHighlight}</span>, <br />
                {aboutContent.subtitle}
              </h1>
              
              <div className="w-24 h-[1px] bg-[#e2622e]" />
              
              <div className="space-y-10 text-lg md:text-xl font-light leading-relaxed opacity-90 text-justify serif-font">
                {aboutContent.paragraphs.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
                
                <div className="bg-white/5 p-12 border-l-4 border-[#e2622e] italic text-2xl md:text-3xl font-light">
                  "{aboutContent.quote}"
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
}
