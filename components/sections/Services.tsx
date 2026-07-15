"use client";

import { Service, siteConfig } from "@/data/portfolio-data";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { FadeInLeft, ScrollReveal } from "@/components/ui/motion";

function ServiceCard({ service, index }: { service: Service; index: number }) {
  return (
    <div 
      className="group relative p-6 md:p-8 bg-[#F9F9F7] text-[#111111] flex flex-col justify-between border-r border-b border-[#111111] hover:bg-neutral-100 transition-colors duration-200"
    >
      {service.is_popular && (
        <div className="absolute -top-3 left-6 bg-[#CC0000] text-white px-3 py-1 text-[9px] font-mono tracking-widest font-bold z-20">
          [ MOST POPULAR ]
        </div>
      )}

      <div className="flex-grow text-left">
        {/* Service Code in a bordered square */}
        <div className="w-10 h-10 border border-[#111111] flex items-center justify-center mb-6 font-mono text-xs font-bold bg-[#111111] text-[#F9F9F7] group-hover:bg-[#CC0000] group-hover:text-white transition-all">
          {service.service_code}
        </div>

        <h3 className="text-2xl sm:text-3xl font-serif font-black mb-4 leading-tight text-[#111111]">
          {service.title}
        </h3>

        <p className="font-body text-sm text-neutral-600 leading-relaxed mb-6 text-justify">
          {service.description}
        </p>
      </div>

      <div className="mt-8">
        <div className="mb-6 pt-6 border-t border-[#111111]/10">
          <p className="text-[10px] font-mono uppercase tracking-widest font-bold mb-2 text-[#CC0000]">
            {siteConfig.labels.investmentStarts}
          </p>
          <p className="text-2xl font-mono font-bold tracking-tight text-[#111111]">
            {service.price}
          </p>
        </div>

        <Link
          href={siteConfig.links.whatsapp}
          className="w-full flex items-center justify-center px-6 py-4 text-xs font-mono font-bold tracking-widest uppercase border border-[#111111] bg-[#111111] text-[#F9F9F7] hover:bg-transparent hover:text-[#111111] transition-all duration-200 gap-3"
          style={{ borderRadius: 0 }}
        >
          <span>{siteConfig.labels.learnMore}</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-200" />
        </Link>
      </div>
    </div>
  );
}

export function Services({ services }: { services: Service[] }) {
  return (
    <section id="services" className="pt-16 pb-16 bg-[#F9F9F7] scroll-mt-24 border-b border-[#111111]">
      <div className="max-w-screen-xl mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6 pb-6 border-b border-[#111111]/20">
          <FadeInLeft>
            <div className="font-mono text-xs uppercase tracking-widest text-[#CC0000] font-bold mb-3">
              [ PROFESSIONAL COMMERCE ]
            </div>
            <h2 className="text-4xl sm:text-5xl font-serif font-black text-[#111111]">
              {siteConfig.labels.servicesTitle} <span className="italic font-normal">{siteConfig.labels.servicesSubTitle}</span>
            </h2>
          </FadeInLeft>

          <ScrollReveal delay={0.2} className="max-w-sm">
            <p className="font-body text-sm text-neutral-600 leading-relaxed text-justify md:text-left">
              {siteConfig.labels.servicesDescription}
            </p>
          </ScrollReveal>
        </div>

        {/* Collapsed grid layout */}
        <div className="grid md:grid-cols-3 border-l border-t border-[#111111]">
          {services.map((service, index) => (
            <ServiceCard key={service.service_code} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

