"use client";

import { useRef, useState, useEffect } from "react";
import { Service, siteConfig } from "@/data/portfolio-data";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { FadeInLeft, ScrollReveal } from "@/components/ui/motion";
import { motion, useScroll, useTransform } from "framer-motion";

function ServiceCard({ service, index }: { service: Service; index: number }) {
  const cardRef = useRef(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  });

  // Scroll animations for mobile only
  const scrollY = useTransform(scrollYProgress, [0.3, 0.45, 0.6], [0, -15, 0]);
  const scrollScale = useTransform(scrollYProgress, [0.3, 0.45, 0.6], [1, 1.03, 1]);
  const scrollRotate = useTransform(scrollYProgress, [0.25, 0.5], [0, 360]);
  const scrollGlow = useTransform(scrollYProgress, [0.3, 0.45, 0.6], [0, 0.4, 0]);

  const isDark = service.theme === "dark";
  const isLight = service.theme === "light";

  // Animation variants
  const cardVariants = {
    initial: { opacity: 0, y: 40 },
    animate: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, delay: index * 0.1, ease: [0.23, 1, 0.32, 1] }
    },
    hover: {
      y: -12,
      scale: 1.02,
      transition: { duration: 0.5, ease: [0.23, 1, 0.32, 1] }
    }
  };

  return (
    <motion.div
      ref={cardRef}
      variants={cardVariants}
      initial="initial"
      whileInView="animate"
      whileHover={!isMobile ? "hover" : ""}
      viewport={{ once: true, amount: 0.2 }}
      style={{
        y: isMobile ? scrollY : undefined,
        scale: isMobile ? scrollScale : undefined,
      }}
      className={cn(
        "relative group rounded-[40px] p-8 md:p-[clamp(2rem,4vw,3rem)] flex flex-col min-h-0 md:min-h-[520px]",
        isDark && "bg-[#111111] text-white shadow-2xl shadow-black/20",
        !isDark && "bg-white border border-[#eaddcf]/40 text-black shadow-sm"
      )}
    >
      {/* Dynamic Hover Shadow (Desktop only) */}
      {!isMobile && (
        <div className="absolute inset-0 rounded-[40px] shadow-[0_40px_80px_-20px_rgba(0,0,0,0.12)] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
      )}

      {service.is_popular && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-black text-white px-8 py-2.5 rounded-full text-[10px] tracking-[0.2em] font-bold z-20 shadow-xl">
          MOST POPULAR
        </div>
      )}

      {/* Background Decor */}
      <motion.div
        style={{ opacity: isMobile ? scrollGlow : undefined }}
        className={cn(
          "absolute top-0 right-0 w-32 h-32 blur-[60px] transition-opacity duration-700 pointer-events-none rounded-full whitespace-nowrap",
          !isMobile && "opacity-0 group-hover:opacity-40",
          isDark ? "bg-white/20" : "bg-black/10"
        )}
      />

      <div className="flex-grow relative z-10 text-left">
        <motion.div
          style={{ rotate: isMobile ? scrollRotate : undefined }}
          variants={{
            hover: { rotate: 360, scale: 1.1 }
          }}
          transition={{ duration: 0.7, ease: "easeInOut" }}
          className={cn(
            "w-14 h-14 rounded-full flex items-center justify-center mb-10 transition-colors duration-500",
            isDark ? "bg-white/10 group-hover:bg-white group-hover:text-black" : "bg-black/5 group-hover:bg-black group-hover:text-white"
          )}
        >
          <span className="text-xl font-medium tracking-tighter">{service.service_code}</span>
        </motion.div>

        <motion.h3
          variants={{ hover: { x: 5 } }}
          className="text-[clamp(1.75rem,2.5vw,2.4rem)] font-medium serif-font mb-6 leading-[1.1] whitespace-pre-line"
        >
          {service.title}
        </motion.h3>

        <p className={cn(
          "font-light leading-relaxed mb-8 opacity-70 group-hover:opacity-100 transition-opacity duration-500 text-[clamp(0.9rem,1.1vw,1rem)]",
          isDark ? "text-gray-300" : "text-gray-800"
        )}>
          {service.description}
        </p>
      </div>

      <div className="mt-auto relative z-10 text-left">
        <div className={cn(
          "mb-10 pt-8 border-t transition-all duration-500 group-hover:border-current/20",
          isDark ? "border-white/10" : "border-black/10"
        )}>
            <p className={cn(
              "text-[10px] uppercase tracking-[0.2em] font-bold mb-2 opacity-50",
              isDark ? "text-white" : "text-black"
            )}>
              {siteConfig.labels.investmentStarts}
            </p>
          <motion.p
            variants={{ hover: { scale: 1.05 } }}
            className={cn("text-3xl md:text-4xl font-bold tracking-tighter origin-left", isDark ? "text-white" : "text-black")}
          >
            {service.price}
          </motion.p>
        </div>

        <Link
          href={siteConfig.links.whatsapp}
          className={cn(
            "w-full flex items-center justify-center px-8 py-5 rounded-[20px] text-[13px] uppercase tracking-widest font-bold transition-all duration-500 gap-4 overflow-hidden relative group/btn",
            isDark && "bg-white text-black hover:bg-white/90 shadow-lg shadow-white/5",
            !isDark && "bg-black text-white hover:bg-black/90 shadow-lg shadow-black/5"
          )}
        >
          <span className="relative z-10">{siteConfig.labels.learnMore}</span>
          <ArrowRight className="w-5 h-5 relative z-10 group-hover/btn:translate-x-3 transition-transform duration-500" />
        </Link>
      </div>
    </motion.div>
  );
}

export function Services({ services }: { services: Service[] }) {
  return (
    <section id="services" className="pt-8 md:pt-20 pb-20 bg-[#f8f5f2] scroll-mt-8 md:scroll-mt-15">
      <div className="container-fluid">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 md:mb-16 gap-2 md:gap-6 overflow-hidden">
          <FadeInLeft>
            <h2 className="text-[clamp(1.75rem,3.5vw,3rem)] font-light tracking-tight italic serif-font">
              {siteConfig.labels.servicesTitle} <span className="not-italic font-medium text-black">{siteConfig.labels.servicesSubTitle}</span>
            </h2>
          </FadeInLeft>

          <ScrollReveal delay={0.2} className="max-w-xs">
            <p className="text-gray-500 text-sm leading-relaxed">
              {siteConfig.labels.servicesDescription}
            </p>
          </ScrollReveal>
        </div>

        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,350px),1fr))] gap-8">
          {services.map((service, index) => (
            <ServiceCard key={service.service_code} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
