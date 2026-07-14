"use client";

import { philosophyContent, siteConfig } from "@/data/portfolio-data";
import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, useMotionTemplate } from "framer-motion";
import { ArrowRight } from "lucide-react";

export function Philosophy() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollY } = useScroll();

  const paddingX = useTransform(scrollY, [0, 400], ["16vw", "0vw"]);
  const marginY = useTransform(scrollY, [0, 400], ["48px", "0px"]);
  const borderRadius = useTransform(scrollY, [0, 400], ["24px", "0px"]);
  const contentPaddingY = useTransform(scrollY, [0, 400], ["0px", "48px"]);

  const itemReveal = {
    hidden: { opacity: 0, y: 40 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" }
    }
  };

  const imageGrayscale = useTransform(scrollY, [0, 400], [1, 0]);
  const imageOpacity = useTransform(scrollY, [0, 400], [0.4, 1]);

  return (
    <section ref={sectionRef} className="w-full bg-[#f4f4f0] relative overflow-hidden">
      <motion.div
        style={{
          paddingLeft: paddingX,
          paddingRight: paddingX,
          paddingTop: marginY
        }}
        className="w-full"
      >
        <motion.div
          style={{ borderRadius }}
          className="bg-[#191918] text-[#f4f4f0] w-full overflow-hidden mx-auto relative"
        >
          <motion.div
            style={{ paddingTop: contentPaddingY, paddingBottom: contentPaddingY }}
            className="flex flex-col-reverse lg:grid lg:grid-cols-[1.1fr_1fr] gap-12 lg:gap-16 items-center px-[6vw] md:px-12 py-12 lg:py-0 w-full max-w-[1267px] mx-auto"
          >
            <div className="flex flex-col w-full py-12 lg:py-0">
              <motion.div
                variants={itemReveal}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.1 }}
                className="text-[11px] uppercase tracking-[0.2em] font-bold text-white/50 mb-6"
              >
                {siteConfig.labels.approach}
              </motion.div>

              <motion.h2
                variants={itemReveal}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.1 }}
                className="text-[clamp(2.5rem,5vw,4.5rem)] font-light leading-[1.05] tracking-tight mb-6 whitespace-pre-line"
              >
                {philosophyContent.title}
              </motion.h2>

              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 40 },
                  show: { opacity: 1, y: 0, transition: { duration: 0.7, delay: 0.1, ease: "easeOut" } }
                }}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.1 }}
              >
                <div className="bg-[#f4f4f0]/10 h-[1px] w-full max-w-[200px] mb-8" />
              </motion.div>

              <motion.p
                variants={{
                  hidden: { opacity: 0, y: 40 },
                  show: { opacity: 1, y: 0, transition: { duration: 0.7, delay: 0.15, ease: "easeOut" } }
                }}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.1 }}
                className="text-lg text-white/80 font-light leading-relaxed mb-8 max-w-lg"
              >
                {philosophyContent.description}
              </motion.p>

              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 40 },
                  show: { opacity: 1, y: 0, transition: { duration: 0.7, delay: 0.25, ease: "easeOut" } }
                }}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.1 }}
              >
                <a href={philosophyContent.linkHref} className="group inline-flex items-center gap-4 cursor-pointer hover:opacity-80 transition-opacity w-fit mt-2">
                  <span className="font-semibold text-sm">{philosophyContent.linkText}</span>
                  <div className="w-10 h-[1px] bg-white relative">
                    <ArrowRight className="w-4 h-4 absolute -right-1 -top-[7px] transform translate-x-0 group-hover:translate-x-2 transition-transform duration-300" />
                  </div>
                </a>
              </motion.div>
            </div>

            <motion.div
              variants={itemReveal}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.1 }}
              className="w-full relative aspect-[4/5] max-w-[480px] lg:max-w-full lg:aspect-[3/4] overflow-hidden mx-auto p-4 md:p-8 lg:p-14"
            >
              <motion.div
                style={{
                  opacity: imageOpacity,
                  filter: useMotionTemplate`grayscale(${imageGrayscale})`
                }}
                className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl"
              >
                <Image
                  src={philosophyContent.imageUrl}
                  alt={siteConfig.labels.philosophyTag}
                  fill
                  priority={true}
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
