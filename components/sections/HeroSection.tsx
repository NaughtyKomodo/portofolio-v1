"use client";

import { heroContent, siteConfig } from "@/data/portfolio-data";
import Link from "next/link";
import { StaggerContainer, FadeIn } from "@/components/ui/motion";
import { useLenis } from "@/components/ui/SmoothScroll";

export function HeroSection() {
  const lenis = useLenis();

  const handleViewProjects = (e: React.MouseEvent) => {
    e.preventDefault();
    if (lenis) {
      const isMobile = window.innerWidth < 768;
      lenis.scrollTo("#projects", { 
        duration: 1.5,
        offset: isMobile ? 60 : 20, 
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t))
      });
    }
  };

  return (
    <section className="relative pt-24 pb-12 overflow-hidden flex flex-col justify-center bg-[#F9F9F7]">
      {/* Decorative Editorial Border Top */}
      <div className="border-t-4 border-b-2 border-[#111111] py-3 mb-10 w-full">
        <div className="max-w-screen-xl mx-auto px-4 text-center text-[10px] font-mono uppercase tracking-widest text-[#111111] w-full">
          <span>ARCHITECTURE • CYBER SECURITY • DEVELOPMENT</span>
        </div>
      </div>

      <div className="max-w-screen-xl mx-auto px-4 relative z-10 w-full">
        <StaggerContainer className="grid lg:grid-cols-12 gap-8 lg:gap-12 lg:items-end">

          {/* Left Column (Title) */}
          <div className="lg:col-span-8 border-b lg:border-b-0 lg:border-r border-[#111111] pb-8 lg:pb-0 lg:pr-8">
            <FadeIn>
              <h1 className="font-serif font-black text-4xl sm:text-6xl lg:text-7xl leading-[0.95] tracking-tighter text-[#111111] text-left">
                {heroContent.title}
              </h1>
            </FadeIn>
          </div>

          {/* Right Column (Description & Buttons) */}
          <div className="lg:col-span-4 lg:pb-2">
            <FadeIn>
              <div className="font-mono text-xs uppercase tracking-widest text-[#CC0000] font-bold mb-4">
                [ BREAKING DEVIATION ]
              </div>
              <p className="font-body text-base text-neutral-700 leading-relaxed mb-8 text-justify">
                {heroContent.description}
              </p>
            </FadeIn>

            <FadeIn>
              <div className="flex flex-col sm:flex-row gap-4 w-full">
                <Link
                  href={heroContent.hireMeLink}
                  className="w-full sm:w-auto text-center bg-[#111111] text-[#F9F9F7] px-6 py-3.5 text-xs font-mono font-bold tracking-widest uppercase border border-transparent hover:bg-white hover:text-[#111111] hover:border-[#111111] transition-all duration-200"
                  style={{ borderRadius: 0 }}
                >
                  {siteConfig.labels.hireMe}
                </Link>
                <Link
                  href="#projects"
                  onClick={handleViewProjects}
                  className="w-full sm:w-auto text-center bg-transparent border border-[#111111] text-[#111111] px-6 py-3.5 text-xs font-mono font-bold tracking-widest uppercase hover:bg-[#111111] hover:text-[#F9F9F7] transition-all duration-200"
                  style={{ borderRadius: 0 }}
                >
                  {siteConfig.labels.viewProjects}
                </Link>
              </div>
            </FadeIn>
          </div>

        </StaggerContainer>
      </div>

      {/* Editorial horizontal rule */}
      <div className="max-w-screen-xl mx-auto px-4 w-full mt-12">
        <hr className="border-[#111111] border-t" />
      </div>
    </section>
  );
}

