"use client";

import { heroContent, siteConfig } from "@/data/portfolio-data";
import Link from "next/link";
import { StaggerContainer, FadeIn } from "@/components/ui/motion";
import { Magnetic } from "@/components/ui/Magnetic";
import { useLenis } from "@/components/ui/SmoothScroll";

export function HeroSection() {
  const lenis = useLenis();

  const handleViewProjects = (e: React.MouseEvent) => {
    e.preventDefault();
    if (lenis) {
      // Different offset for mobile and desktop
      const isMobile = window.innerWidth < 768;
      lenis.scrollTo("#projects", { 
        duration: 1.5,
        offset: isMobile ? 60 : 20, 
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t))
      });
    }
  };

  return (
    <section className="relative pt-[clamp(8rem,10vw,9rem)] pb-5 overflow-hidden flex flex-col justify-center">
      {/* AFS Studio custom signature breathing gradient */}
      <div className="gradient-bg animate-bg-rotate">
        <div className="w-full h-full animate-bg-breathe" />
      </div>

      {/* Background Melter (Transition to next section) */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-[#f4f4f0] to-transparent z-0 pointer-events-none" />

      <div className="container-fluid relative z-10">
        <StaggerContainer className="grid lg:grid-cols-12 gap-8 lg:gap-12 lg:items-end">

          {/* Left Column (Title) */}
          <div className="lg:col-span-7">
            <FadeIn>
              <h1 className="text-[clamp(2rem,4.5vw,4.5rem)] leading-[1.05] tracking-tight font-medium whitespace-pre-line">
                {heroContent.title}
              </h1>
            </FadeIn>
          </div>

          {/* Right Column (Description & Buttons) */}
          <div className="lg:col-span-5 lg:pb-[0.2vw]">
            <FadeIn>
              <p className="text-[clamp(1rem,1.2vw,1.1rem)] text-gray-700 max-w-[42ch] font-light leading-relaxed mb-6">
                {heroContent.description}
              </p>
            </FadeIn>

            <FadeIn>
              <div className="flex flex-wrap gap-4">
                <Magnetic strength={0.2}>
                  <Link
                    href={heroContent.hireMeLink}
                    className="bg-black text-[#f4f4f0] px-7 py-3 text-sm font-medium hover:bg-zinc-800 transition-colors inline-block"
                  >
                    {siteConfig.labels.hireMe}
                  </Link>
                </Magnetic>
                <Magnetic strength={0.2}>
                  <Link
                    href="#projects"
                    onClick={handleViewProjects}
                    className="bg-transparent border border-black text-black px-7 py-3 text-sm font-medium hover:bg-black hover:text-[#f4f4f0] transition-colors inline-block"
                  >
                    {siteConfig.labels.viewProjects}
                  </Link>
                </Magnetic>
              </div>
            </FadeIn>
          </div>

        </StaggerContainer>
      </div>
    </section>
  );
}
