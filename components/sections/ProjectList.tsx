"use client";

import { Project } from "@/data/portfolio-data";
import { FadeInLeft, FadeIn } from "@/components/ui/motion";
import Link from "next/link";

export function ProjectList({ projects }: { projects: Project[] }) {
  return (
    <section id="experience" className="bg-[#F9F9F7] pt-16 pb-16 border-b border-[#111111] scroll-mt-24 relative">
      <div className="max-w-screen-xl mx-auto px-4">
        <div className="grid lg:grid-cols-12 gap-12">
          
          {/* Left Column (Editorial introduction) */}
          <div className="lg:col-span-5 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#111111] pb-8 lg:pb-0 lg:pr-8">
            <FadeInLeft>
              <div className="font-mono text-xs uppercase tracking-widest text-[#CC0000] font-bold mb-3">
                [ HISTORICAL RECORDS ]
              </div>
              <h2 className="text-4xl sm:text-5xl font-serif font-black leading-[1.0] tracking-tighter mb-6 text-[#111111]">
                Jejak rekam dari <span className="italic font-normal">berbagai peran</span> dalam dunia teknologi.
              </h2>
              <p className="font-body text-sm text-neutral-600 leading-relaxed text-justify">
                Mengeksplorasi spektrum lengkap rekayasa perangkat lunak—dari frontend interaktif hingga integrasi sistem IoT dan arsitektur backend.
              </p>
            </FadeInLeft>
            
            {/* Editorial detail stamp */}
            <div className="hidden lg:block pt-8 font-mono text-[9px] uppercase tracking-[0.25em] text-neutral-400">
              ARCHIVE LOG VOL. 1.0 // CLASSIFIED PROJECTS
            </div>
          </div>

          {/* Right Column (The List) */}
          <div className="lg:col-span-7">
            <div className="flex flex-col border-t border-[#111111]">
              {projects.map((project, index) => (
                <FadeIn key={project.slug} delay={index * 0.05}>
                  <Link href={`/project/${project.slug}`} className="block">
                    <div className="group border-b border-[#111111] py-6 hover:bg-neutral-100 transition-colors duration-200 cursor-pointer">
                      <div className="flex flex-col">
                        <div className="flex items-start justify-between gap-4 mb-2">
                          <h3 className="text-2xl font-serif font-black text-[#111111] group-hover:text-[#CC0000] group-hover:underline decoration-[#CC0000] decoration-2 transition-all">
                            {project.title}
                          </h3>
                          <span className="font-mono text-xs uppercase text-neutral-400 font-bold hidden sm:inline">
                            [ {index + 1} ]
                          </span>
                        </div>
                        
                        <div className="text-[10px] font-mono uppercase tracking-widest text-[#CC0000] font-bold mb-3 flex flex-wrap gap-2 items-center">
                          <span className="text-[#111111]">{project.role}</span>
                          <span>•</span>
                          <span className="text-neutral-500">{project.location}</span>
                          <span>•</span>
                          <span className="text-neutral-500">{project.period}</span>
                        </div>
                        
                        <p className="font-body text-sm text-neutral-600 leading-relaxed text-justify">
                          {project.summary}
                        </p>
                      </div>
                    </div>
                  </Link>
                </FadeIn>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

