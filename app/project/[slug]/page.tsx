import React from 'react';
import { getProjects, getProjectBySlug } from '@/lib/api';
import { notFound } from "next/navigation";
import { ProjectDetailSection } from "@/components/sections/ProjectDetailSection";
import type { Metadata } from "next";

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const project = await getProjectBySlug(params.slug);
  if (!project) return {};
  return {
    title: `${project.title} | Abid Faiz Saladin`,
    description: project.summary || "Project detail summary",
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

  return (
    <main className="min-h-screen pt-12 pb-16 bg-[#F9F9F7]">
      <ProjectDetailSection 
        project={project} 
        nextProject={nextProject !== project ? nextProject : undefined} 
      />
    </main>
  );
}
