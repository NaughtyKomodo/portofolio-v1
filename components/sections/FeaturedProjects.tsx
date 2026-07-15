"use client";

import { Project, siteConfig } from "@/data/portfolio-data";
import Image from "next/image";
import Link from "next/link";
import { FadeInLeft, ScrollReveal } from "@/components/ui/motion";
import { Skeleton } from "@/components/ui/Skeleton";

export function FeaturedProjects({ projects }: { projects: Project[] }) {
  return (
    <section id="projects" className="pt-16 pb-16 bg-[#F9F9F7] scroll-mt-24 relative border-b border-[#111111]">
      <div className="max-w-screen-xl mx-auto px-4">
        <FadeInLeft>
          <div className="font-mono text-xs uppercase tracking-widest text-[#CC0000] font-bold mb-3">
            [ FRONT PAGE FEATURES ]
          </div>
          <h2 className="text-4xl sm:text-5xl font-serif font-black mb-12 tracking-tighter text-[#111111]">
            {siteConfig.labels.featuredProjects}
          </h2>
        </FadeInLeft>

        {/* Collapsed grid layout: container has border-l and border-t, cells have border-r and border-b */}
        <div className="grid md:grid-cols-2 border-l border-t border-[#111111]">
          {projects.map((project, index) => (
            <div 
              key={project.slug}
              className="border-r border-b border-[#111111] p-6 md:p-8 bg-[#F9F9F7] hover:bg-neutral-100 transition-colors duration-200"
            >
              <ScrollReveal delay={index * 0.1}>
                <Link 
                  href={`/project/${project.slug}`} 
                  className="block group"
                >
                  {/* Grayscale image container with sharp borders */}
                  <div className="aspect-[16/10] bg-neutral-200 mb-6 overflow-hidden border border-[#111111] relative">
                    {project.image_url ? (
                      <>
                          <Image
                            src={project.image_url}
                            alt={project.alt_text || project.title}
                            fill
                            priority={index < 2}
                            sizes="(max-width: 768px) 100vw, 50vw"
                            className="object-cover grayscale group-hover:grayscale-0 group-hover:sepia-[50%] transition-all duration-700 ease-in-out scale-100 group-hover:scale-105"
                          />
                          <div className="absolute inset-0 -z-10">
                            <Skeleton className="w-full h-full rounded-none" />
                          </div>
                      </>
                    ) : (
                      <div className="w-full h-full bg-[radial-gradient(#000_1px,transparent_1px)] opacity-10 [background-size:16px_16px]" />
                    )}
                    
                    {/* Newspaper caption numbering */}
                    <div className="absolute bottom-2 left-2 bg-[#111111] text-[#F9F9F7] px-2 py-0.5 text-[9px] font-mono uppercase tracking-widest">
                      FIG. {index + 1}
                    </div>
                  </div>

                  {/* Metadata tags */}
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-4 text-[10px] font-mono uppercase tracking-widest text-[#CC0000] font-bold">
                    <span className="text-[#111111]">{project.role}</span>
                    <span>•</span>
                    <span className="text-neutral-500">{project.location}</span>
                    <span>•</span>
                    <span className="text-neutral-500">{project.period}</span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-serif font-black mb-4 text-[#111111] group-hover:text-[#CC0000] group-hover:underline decoration-[#CC0000] decoration-2 underline-offset-4 transition-all duration-200">
                    {project.title}
                  </h3>

                  <p className="font-body text-sm text-neutral-600 leading-relaxed text-justify line-clamp-3">
                    {project.summary}
                  </p>
                </Link>
              </ScrollReveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

