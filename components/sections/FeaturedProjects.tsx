"use client";

import { Project, siteConfig } from "@/data/portfolio-data";
import Image from "next/image";
import Link from "next/link";
import { FadeInLeft, ScrollReveal } from "@/components/ui/motion";
import { ParallaxImage } from "@/components/ui/ParallaxImage";
import { Skeleton } from "@/components/ui/Skeleton";

export function FeaturedProjects({ projects }: { projects: Project[] }) {
  return (
    <section id="projects" className="pt-12 pb-5 bg-white scroll-mt-16 relative">
      <div className="container-fluid">
        <FadeInLeft>
          <h2 className="text-[clamp(1.75rem,3.5vw,3rem)] font-medium mb-12 tracking-tight">
            {siteConfig.labels.featuredProjects}
          </h2>
        </FadeInLeft>

        <div className="grid md:grid-cols-2 gap-x-12 gap-y-16">
          {projects.map((project, index) => (
            <ScrollReveal
              key={project.slug}
              delay={index * 0.15}
            >
              <Link 
                href={`/project/${project.slug}`} 
                className="block group"
                data-cursor="View"
              >
                <div className="aspect-[16/10] bg-[#f4f4f0] mb-6 overflow-hidden border border-gray-100 group-hover:shadow-lg transition-all duration-700 relative">
                  <ParallaxImage offset={30}>
                    {project.image_url ? (
                      <>
                        <Image
                          src={project.image_url}
                          alt={project.alt_text || project.title}
                          fill
                          priority={index < 2}
                          sizes="(max-width: 768px) 100vw, 50vw"
                          className="object-cover grayscale opacity-100 group-hover:grayscale-0 transition-all duration-700 ease-in-out"
                        />
                        {/* Shimmer Overlay while image loads */}
                        <div className="absolute inset-0 -z-10">
                          <Skeleton className="w-full h-full rounded-none" />
                        </div>
                      </>
                    ) : (
                      <Skeleton className="w-full h-full" />
                    )}
                  </ParallaxImage>
                </div>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-3 text-[11px] uppercase tracking-[0.15em] text-gray-500 font-bold">
                  <span className="text-black">{project.role}</span>
                  <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                  <span>{project.location}</span>
                  <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                  <span>{project.period}</span>
                </div>
                <h3 className="text-2xl font-medium serif-font mb-4 group-hover:text-blue-900 transition-colors">
                  {project.title}
                </h3>
                <p className="text-[clamp(1rem,1.4vw,1.15rem)] text-gray-500 font-light leading-relaxed">
                  {project.summary}
                </p>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
