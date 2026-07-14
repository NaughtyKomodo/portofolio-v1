"use client";

import { Project } from "@/data/portfolio-data";
import { FadeInLeft, FadeIn } from "@/components/ui/motion";
import Link from "next/link";

export function ProjectList({ projects }: { projects: Project[] }) {
  return (
    <section id="experience" className="bg-white pt-24 pb-24 border-t border-gray-100 scroll-mt-16 relative">
      <div className="container-fluid">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-5">
            <FadeInLeft>
              <h2 className="text-[clamp(1.75rem,3.5vw,3.5rem)] font-medium leading-[1.1] tracking-tight mb-8">
                Jejak rekam dari <span className="italic serif-font font-light">berbagai peran</span> dalam dunia teknologi.
              </h2>
              <p className="text-gray-500 font-light leading-relaxed max-w-sm mb-8">
                Mengeksplorasi spektrum lengkap rekayasa perangkat lunak—dari frontend interaktif hingga integrasi sistem IoT dan arsitektur backend.
              </p>
            </FadeInLeft>
          </div>

          <div className="lg:col-span-7 pt-4">
            <div className="flex flex-col">
              {projects.map((project, index) => (
                <FadeIn key={project.slug} delay={index * 0.1}>
                  <Link href={`/project/${project.slug}`} className="block">
                    <div className="group border-t border-gray-200 py-6 md:py-8 hover:bg-gray-50/50 transition-all cursor-pointer">
                      <div className="flex flex-col">
                        <div className="flex items-start justify-between gap-4 mb-2">
                          <h3 className="text-xl md:text-2xl font-medium serif-font group-hover:text-blue-900 transition-colors">
                            {project.title}
                          </h3>
                        </div>
                        <div className="text-[10px] md:text-[12px] uppercase tracking-widest text-gray-500 font-bold mb-4 flex flex-wrap gap-2 items-center">
                          <span className="text-black">{project.role}</span>
                          <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                          <span>{project.location}</span>
                          <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                          <span>{project.period}</span>
                        </div>
                        <p className="text-gray-600 font-light leading-relaxed text-sm md:text-base">
                          {project.summary}
                        </p>
                      </div>
                    </div>
                  </Link>
                </FadeIn>
              ))}
              <div className="border-t border-gray-200" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
