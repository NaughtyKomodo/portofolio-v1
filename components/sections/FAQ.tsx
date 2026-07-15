"use client";

import { siteConfig, faqs } from "@/data/portfolio-data";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-16 bg-[#F9F9F7] border-b border-[#111111] scroll-mt-24 relative">
      <div className="max-w-screen-xl mx-auto px-4">
        <div className="grid lg:grid-cols-12 gap-12">
          
          {/* Left Column */}
          <div className="lg:col-span-5 border-b lg:border-b-0 lg:border-r border-[#111111] pb-8 lg:pb-0 lg:pr-8">
            <div className="font-mono text-xs uppercase tracking-widest text-[#CC0000] font-bold mb-3">
              [ INQUIRY LOG ]
            </div>
            <h2 className="text-4xl sm:text-5xl font-serif font-black text-[#111111] mb-6">
              {siteConfig.labels.faqTitle} <span className="italic font-normal">{siteConfig.labels.faqSubTitle}</span>
            </h2>
            <p className="font-body text-sm text-neutral-600 leading-relaxed text-justify">
              {siteConfig.labels.faqDescription}
            </p>
          </div>

          {/* Right Column (Accordions) */}
          <div className="lg:col-span-7">
            <div className="flex flex-col border-t border-[#111111]">
              {faqs.map((faq, index) => {
                const isOpen = openIndex === index;
                return (
                  <div 
                    key={index}
                    className="border-b border-[#111111] bg-[#F9F9F7] transition-all duration-200"
                  >
                    <button
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                      className="w-full flex items-center justify-between py-6 text-left group"
                    >
                      <span className={cn(
                        "text-lg sm:text-xl font-serif font-bold transition-colors duration-200 pr-4",
                        isOpen ? "text-[#CC0000]" : "text-[#111111] hover:text-[#CC0000]"
                      )}>
                        {faq.question}
                      </span>
                      <div className={cn(
                        "w-8 h-8 flex-shrink-0 border border-[#111111] flex items-center justify-center transition-all duration-200",
                        isOpen ? "bg-[#111111] text-[#F9F9F7]" : "bg-transparent text-[#111111] group-hover:bg-[#111111] group-hover:text-[#F9F9F7]"
                      )}>
                        <Plus className={cn(
                          "w-4 h-4 transition-transform duration-200",
                          isOpen ? "rotate-45" : ""
                        )} />
                      </div>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25, ease: "easeOut" }}
                          className="overflow-hidden"
                        >
                          <p className="font-body text-sm text-neutral-600 leading-relaxed text-justify pb-6">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

