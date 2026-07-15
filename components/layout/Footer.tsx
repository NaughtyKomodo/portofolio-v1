"use client";

import Link from "next/link";
import Image from "next/image";
import { footerContent, siteConfig } from "@/data/portfolio-data";
import { motion } from "framer-motion";

export function Footer() {
  return (
    <footer className="pt-16 pb-12 bg-[#F9F9F7] text-[#111111] border-t-4 border-[#111111]">
      <div className="max-w-screen-xl mx-auto px-4">
        {/* Ornamental Bouncing Dots Divider */}
        <div className="py-6 flex justify-center items-center gap-4 select-none">
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              className="w-2 h-2 rounded-full bg-neutral-400"
              animate={{
                y: [0, -8, 0],
              }}
              transition={{
                duration: 0.8,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.15,
              }}
            />
          ))}
        </div>

        <div className="grid md:grid-cols-12 gap-8 py-12 border-t border-b border-[#111111]">
          {/* Main info */}
          <div className="md:col-span-6 border-b md:border-b-0 md:border-r border-[#111111] pb-8 md:pb-0 md:pr-8">
            {siteConfig.assets.logo && (
              <Image 
                src={siteConfig.assets.logo} 
                alt="Logo" 
                width={80} 
                height={80} 
                className="mb-4 object-contain filter dark:invert" 
              />
            )}
            <h2 className="text-3xl font-serif font-black tracking-tight mb-4">
              {footerContent.title}
            </h2>
            <p className="text-neutral-600 font-body text-sm leading-relaxed max-w-md">
              {footerContent.description}
            </p>
          </div>

          {/* Contact Details */}
          <div className="md:col-span-6 md:pl-8 flex flex-col justify-between">
            <div>
              <p className="text-[#CC0000] text-xs font-mono font-bold uppercase tracking-widest mb-2">
                {siteConfig.labels.letsConnect}
              </p>
              <a 
                href={`mailto:${footerContent.email}`}
                className="text-2xl md:text-3xl font-serif italic hover:text-[#CC0000] hover:underline decoration-[#CC0000] transition-colors block mb-4"
              >
                {footerContent.email}
              </a>
            </div>
            <div className="text-xs font-mono uppercase tracking-wider text-neutral-500 pt-4 border-t border-[#111111]/10">
              <p>{footerContent.location}</p>
            </div>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 text-[10px] font-mono text-neutral-500 uppercase tracking-widest font-bold">
          <p>© {footerContent.year} {siteConfig.metadata.author}. ALL RIGHTS RESERVED.</p>
          <div className="flex space-x-8 mt-4 md:mt-0">
            {footerContent.socials.map((social) => (
              <a 
                key={social.label} 
                href={social.href} 
                className="hover:text-[#CC0000] transition-colors underline decoration-neutral-300 hover:decoration-[#CC0000]"
                target="_blank"
                rel="noreferrer"
              >
                {social.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

