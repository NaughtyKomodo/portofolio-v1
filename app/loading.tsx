"use client";

import { Skeleton, ProjectSkeleton } from "@/components/ui/Skeleton";

export default function Loading() {
  return (
    <div className="min-h-screen bg-[#f4f4f0] px-6">
      <div className="max-w-[1440px] mx-auto py-24 space-y-24">
        {/* Hero Section Skeleton */}
        <section className="space-y-8">
          <Skeleton className="h-[clamp(3rem,8vw,6rem)] w-3/4" />
          <Skeleton className="h-6 w-1/2" />
          <div className="flex gap-4 pt-4">
             <Skeleton className="h-12 w-40 rounded-none" />
             <Skeleton className="h-12 w-40 rounded-none" />
          </div>
        </section>

        {/* Marquee Skeleton */}
        <section className="py-12 border-y border-black/5">
          <Skeleton className="h-8 w-full" />
        </section>

        {/* Projects Grid Skeleton */}
        <section className="space-y-12">
          <Skeleton className="h-12 w-1/4" />
          <div className="grid md:grid-cols-2 gap-12">
            {[1, 2, 3, 4].map((i) => (
              <ProjectSkeleton key={i} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
