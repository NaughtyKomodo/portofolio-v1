import React from 'react';
import Link from 'next/link';
import { getProjects, getProjectBySlug } from '@/lib/api';
import { FadeIn, FadeInLeft, StaggerContainer } from "@/components/ui/motion";
import { Skeleton } from "@/components/ui/Skeleton";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { notFound } from "next/navigation";
import { ShareButton } from "@/components/ui/ShareButton";
import Image from "next/image";
import { siteConfig } from "@/data/portfolio-data";
import type { Metadata } from "next";

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const project = await getProjectBySlug(params.slug);
  if (!project) return {};
  return {
    title: `${project.title} | Abid Faiz Saladin`,
    description: project.summary || siteConfig.metadata.description,
    alternates: {
      canonical: `/project/${params.slug}`,
    }
  };
}

export default async function ProjectDetail({ params }: { params: { slug: string } }) {
  const [project, allProjects] = await Promise.all([
    getProjectBySlug(params.slug),
    getProjects()
  ]);

  if (!project) {
    notFound();
  }

  const currentIndex = allProjects.findIndex(p => p.slug === params.slug);
  const nextProject = allProjects[(currentIndex + 1) % allProjects.length];

  const metadata = [
    { label: 'Role', value: project.role },
    { label: 'Location', value: project.location },
    { label: 'Period', value: project.period }
  ];

  return (
    <main className="min-h-screen pt-24 pb-16 bg-[#f4f4f0]">
      <section className="container-fluid">
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-between items-center mb-10">
            <FadeIn delay={0.1}>
              <Link href="/#projects" className="group flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] font-bold hover:text-black/60 transition-colors">
                <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
                <span>{siteConfig.labels.backToProjects}</span>
              </Link>
            </FadeIn>

            <FadeIn delay={0.15}>
              <ShareButton title={project.title} />
            </FadeIn>
          </div>

          <StaggerContainer>
            <div className="flex flex-col mb-10">
              <FadeInLeft>
                <h1 className="text-[clamp(1.75rem,3.5vw,3rem)] font-medium serif-font leading-[1.1] tracking-tight mb-6">
                  {project.title}
                </h1>
              </FadeInLeft>

              <FadeIn delay={0.3}>
                <div className="flex flex-wrap gap-6 items-center text-[10px] uppercase tracking-[0.2em] text-gray-500 font-bold border-y border-black/10 py-6">
                  {metadata.map((item, idx) => (
                    <React.Fragment key={item.label}>
                      <div className="flex flex-col gap-1.5">
                        <span className="text-[9px] text-gray-400 opacity-60 font-semibold">{item.label}</span>
                        <span className="text-black">{item.value}</span>
                      </div>
                      {idx < metadata.length - 1 && (
                        <div className="w-[1px] h-8 bg-black/10 hidden md:block"></div>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </FadeIn>
            </div>

            <FadeIn delay={0.5}>
              <div className="aspect-[16/9] w-full mb-16 relative overflow-hidden rounded-[4px] group shadow-xl shadow-black/5 bg-[#f4f4f0]">
                {project.image_url ? (
                  <>
                    <Image
                      src={project.image_url}
                      fill
                      priority={true}
                      className="object-cover grayscale opacity-100 group-hover:grayscale-0 transition-opacity duration-500 ease-in-out"
                      alt={project.alt_text || project.title}
                      sizes="(max-width: 1200px) 100vw, 1200px"
                    />
                    <div className="absolute inset-0 -z-10">
                      <Skeleton className="w-full h-full rounded-none" />
                    </div>
                  </>
                ) : (
                  <div className="w-full h-full flex items-center justify-center relative">
                    <Skeleton className="w-full h-full absolute inset-0 rounded-none" />
                    <div className="relative z-10 text-gray-400 font-light italic serif-font text-xl tracking-tight opacity-50">
                      Visual documentation...
                    </div>
                  </div>
                )}
              </div>
            </FadeIn>

            <div className="grid md:grid-cols-12 gap-12 mb-16">
              <div className="md:col-span-8">
                <FadeIn delay={0.6}>
                  <h2 className="text-2xl font-medium serif-font mb-6 italic text-gray-900 leading-tight">{siteConfig.labels.projectBrief}</h2>
                  <p className="text-lg md:text-xl text-gray-800 font-light leading-relaxed mb-8 serif-font">
                    {project.summary}
                  </p>
                  <div className="prose prose-stone max-w-none prose-p:text-gray-600 prose-p:font-light prose-p:text-base prose-p:leading-relaxed">
                    <p>
                      {siteConfig.labels.projectDetailSummary}
                    </p>
                    <p>
                      {siteConfig.labels.projectDetailProcess}
                    </p>
                  </div>
                </FadeIn>
              </div>

              <div className="md:col-span-4">
                <FadeIn delay={0.7}>
                  <div className="bg-white p-8 border border-black/5 rounded-[24px] shadow-sm sticky top-24">
                    <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] mb-6 text-black/40 border-b border-black/5 pb-3">{siteConfig.labels.scopeOfWork}</h3>
                    <ul className="space-y-3">
                      {siteConfig.labels.scopeOfWorkItems.map((tech) => (
                        <li key={tech} className="flex items-center gap-2.5 text-[13px] font-medium text-gray-700">
                          <span className="w-1 h-1 bg-black rounded-full shrink-0"></span>
                          {tech}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-10 pt-6 border-t border-black/5">
                      <Link
                        href={`mailto:${siteConfig.links.email}`}
                        className="w-full inline-flex items-center justify-center bg-black text-white px-5 py-3.5 rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-gray-800 transition-all active:scale-95 shadow-lg shadow-black/5"
                      >
                        {siteConfig.labels.workWithMe}
                      </Link>
                    </div>
                  </div>
                </FadeIn>
              </div>
            </div>
          </StaggerContainer>

          {/* Next Project Interaction */}
          {nextProject && (
            <FadeIn delay={0.2} className="border-t border-black/10 pt-16 mt-16 mb-8">
              <p className="text-[9px] uppercase tracking-[0.4em] font-bold text-gray-400 mb-6">{siteConfig.labels.nextUp}</p>
              <Link
                href={`/project/${nextProject.slug}`}
                className="group flex flex-col md:flex-row md:items-center justify-between gap-6 py-8 px-4 rounded-[32px] hover:bg-black/5 transition-all duration-700"
              >
                <div className="flex flex-col gap-3">
                  <h4 className="text-3xl md:text-5xl font-medium serif-font group-hover:text-blue-900 transition-all duration-700 tracking-tight leading-none">
                    {nextProject.title}
                  </h4>
                  <p className="text-xs text-gray-500 font-light max-w-sm line-clamp-1 group-hover:translate-x-1 transition-transform duration-700">
                    {siteConfig.labels.nextProjectExplore}
                  </p>
                </div>
                <div className="w-16 h-16 md:w-20 md:h-20 rounded-full border border-black/10 flex items-center justify-center group-hover:bg-black group-hover:text-white group-hover:scale-105 transition-all duration-700 shrink-0">
                  <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform duration-700" />
                </div>
              </Link>
            </FadeIn>
          )}
        </div>
      </section>
    </main>
  );
}
