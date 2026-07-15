"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { ShareButton } from "@/components/ui/ShareButton";
import Image from "next/image";
import { siteConfig } from "@/data/portfolio-data";

interface Project {
  slug: string;
  title: string;
  role: string;
  location: string;
  period: string;
  summary: string;
  image_url: string;
  alt_text: string;
}

export function ProjectDetailSection({ 
  project, 
  nextProject 
}: { 
  project: Project; 
  nextProject?: Project;
}) {
  const metadata = [
    { label: 'Role', value: project.role },
    { label: 'Location', value: project.location },
    { label: 'Period', value: project.period }
  ];

  const firstParagraph = project.summary || "";
  const dropCap = firstParagraph.charAt(0);
  const remainingParagraph = firstParagraph.slice(1);

  return (
    <section className="bg-[#F9F9F7] text-[#111111] py-16 md:py-24 min-h-screen">
      {/* Editorial top masthead */}
      <div className="border-b-4 border-t-2 border-[#111111] py-3 mb-10 w-full">
        <div className="max-w-screen-xl mx-auto px-4 flex justify-between items-center text-[10px] font-mono uppercase tracking-widest text-[#111111]">
          <span>PROJECT STUDY // CASE REPORT</span>
          <span>THE DESIGN ARCHIVE</span>
          <span>PRINTED IN INDONESIA</span>
        </div>
      </div>

      <div className="max-w-screen-xl mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          
          {/* Back button and Share */}
          <div className="flex justify-between items-center mb-8 pb-4 border-b border-[#111111]/25">
            <Link 
              href="/#projects" 
              className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-[#111111] hover:text-[#CC0000] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{siteConfig.labels.backToProjects}</span>
            </Link>

            <ShareButton title={project.title} />
          </div>

          {/* Heading */}
          <div className="flex flex-col mb-10">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-black leading-tight tracking-tighter text-[#111111] mb-6">
              {project.title}
            </h1>

            {/* Monospace Metadata bar */}
            <div className="grid grid-cols-1 sm:grid-cols-3 border-t border-b border-[#111111] py-4 my-2 gap-4">
              {metadata.map((item) => (
                <div key={item.label} className="flex flex-col gap-1">
                  <span className="text-[9px] font-mono text-neutral-400 uppercase tracking-wider">{item.label}</span>
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#111111]">{item.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Main Visual Grayscale Image */}
          <div className="aspect-[16/9] w-full mb-12 relative overflow-hidden border border-[#111111] bg-neutral-200">
            {project.image_url ? (
              <Image
                src={project.image_url}
                fill
                priority={true}
                className="object-cover grayscale hover:sepia-[50%] transition-all duration-500 ease-in-out"
                alt={project.alt_text || project.title}
                sizes="(max-width: 1200px) 100vw, 1200px"
              />
            ) : (
              <div className="w-full h-full bg-[radial-gradient(#000_1px,transparent_1px)] opacity-10 [background-size:16px_16px]" />
            )}
            
            <div className="absolute bottom-2 left-2 bg-[#111111] text-[#F9F9F7] px-2 py-0.5 text-[9px] font-mono uppercase tracking-widest">
              FIG 3.1 // WORK DOCUMENTATION
            </div>
          </div>

          {/* Editorial Columns */}
          <div className="grid md:grid-cols-12 gap-12 mb-16">
            
            {/* Story brief with dropcap */}
            <div className="md:col-span-8 space-y-6">
              <h2 className="text-2xl font-serif font-black italic text-[#111111] mb-4">
                {siteConfig.labels.projectBrief}
              </h2>
              
              <p className="font-body text-base leading-relaxed text-[#111111] text-justify">
                <span className="text-5xl md:text-6xl font-serif font-black float-left mr-2.5 mt-[-1px] md:mt-[-5px] text-[#CC0000] leading-[0.75] md:leading-[0.7] uppercase">
                  {dropCap}
                </span>
                {remainingParagraph}
              </p>

              <div className="font-body text-sm text-neutral-600 space-y-4 text-justify border-t border-[#111111]/10 pt-6">
                <p>{siteConfig.labels.projectDetailSummary}</p>
                <p>{siteConfig.labels.projectDetailProcess}</p>
              </div>
            </div>

            {/* Scope of Work Sidebar */}
            <div className="md:col-span-4">
              <div className="bg-[#F9F9F7] p-6 border border-[#111111] sticky top-24">
                <h3 className="text-xs font-mono font-bold uppercase tracking-widest mb-4 pb-2 border-b border-[#111111] text-[#CC0000]">
                  {siteConfig.labels.scopeOfWork}
                </h3>
                
                <ul className="space-y-3">
                  {siteConfig.labels.scopeOfWorkItems.map((tech) => (
                    <li key={tech} className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-neutral-700">
                      <span className="w-1.5 h-1.5 bg-[#CC0000] shrink-0" />
                      {tech}
                    </li>
                  ))}
                </ul>

                <div className="mt-8 pt-6 border-t border-[#111111]/15">
                  <Link
                    href={`mailto:${siteConfig.links.email}`}
                    className="w-full text-center inline-block bg-[#111111] text-[#F9F9F7] border border-transparent px-4 py-3.5 text-xs font-mono font-bold uppercase tracking-widest hover:bg-transparent hover:text-[#111111] hover:border-[#111111] transition-all duration-200"
                    style={{ borderRadius: 0 }}
                  >
                    {siteConfig.labels.workWithMe}
                  </Link>
                </div>
              </div>
            </div>

          </div>

          {/* Next Project Link */}
          {nextProject && (
            <div className="border-t border-[#111111] pt-12 mt-12 mb-8">
              <p className="text-[10px] font-mono uppercase tracking-widest font-bold text-neutral-400 mb-6">
                [ NEXT ARTIFACT ]
              </p>
              <Link
                href={`/project/${nextProject.slug}`}
                className="group flex flex-col sm:flex-row sm:items-center justify-between gap-6 py-6 px-4 border border-[#111111]/10 hover:border-[#111111] hover:bg-neutral-100 transition-all duration-200"
              >
                <div className="flex flex-col gap-2">
                  <h4 className="text-3xl font-serif font-black text-[#111111] group-hover:text-[#CC0000] transition-colors leading-none tracking-tight">
                    {nextProject.title}
                  </h4>
                  <p className="text-xs font-mono text-neutral-500 max-w-sm line-clamp-1">
                    {siteConfig.labels.nextProjectExplore}
                  </p>
                </div>
                <div className="w-12 h-12 border border-[#111111] flex items-center justify-center bg-[#111111] text-[#F9F9F7] group-hover:bg-transparent group-hover:text-[#111111] transition-all duration-200 shrink-0">
                  <ArrowRight className="w-5 h-5" />
                </div>
              </Link>
            </div>
          )}

        </div>
      </div>
    </section>
  );
}
