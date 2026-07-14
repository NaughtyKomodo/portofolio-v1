"use client";

import { siteConfig, faqs } from "@/data/portfolio-data";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-24 bg-[#f4f4f0] border-t border-black/5 scroll-mt-24 relative">
      <div className="container-fluid">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-5">
            <h2 className="text-[clamp(1.75rem,3.5vw,3.5rem)] font-light tracking-tight italic serif-font mb-4">
              {siteConfig.labels.faqTitle} <span className="not-italic font-medium text-black">{siteConfig.labels.faqSubTitle}</span>
            </h2>
            <p className="text-gray-500 text-sm max-w-sm">
              {siteConfig.labels.faqDescription}
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="space-y-2">
              {faqs.map((faq, index) => {
                const isOpen = openIndex === index;
                return (
                  <div 
                    key={index}
                    className={cn(
                      "group border-b border-black/10 transition-all duration-500",
                      isOpen && "pb-6"
                    )}
                  >
                    <button
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                      className="w-full flex items-center justify-between py-6 md:py-8 text-left group"
                    >
                      <span className={cn(
                        "text-xl md:text-2xl font-medium tracking-tight transition-colors duration-300",
                        isOpen ? "text-black" : "text-black/60 group-hover:text-black"
                      )}>
                        {faq.question}
                      </span>
                      <div className={cn(
                        "w-8 h-8 md:w-10 md:h-10 flex-shrink-0 rounded-full border border-black/10 flex items-center justify-center transition-all duration-500",
                        isOpen ? "bg-black border-black rotate-45" : "group-hover:border-black"
                      )}>
                        <Plus className={cn(
                          "w-4 h-4 md:w-5 md:h-5 transition-colors duration-500",
                          isOpen ? "text-white" : "text-black"
                        )} />
                      </div>
                    </button>

                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="text-gray-600 leading-relaxed text-sm md:text-lg max-w-3xl pb-4">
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
