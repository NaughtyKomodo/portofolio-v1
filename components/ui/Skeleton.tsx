"use client";

import { cn } from "@/lib/utils";

export function Skeleton({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("animate-pulse bg-[#111111]/10 dark:bg-[#F9F9F7]/10", className)}
      {...props}
    />
  );
}

/**
 * Responsive Skeleton Grid for Projects
 */
export function ProjectSkeleton() {
  return (
    <div className="space-y-6 animate-pulse-slow">
      <Skeleton className="aspect-[16/10] w-full" />
      <div className="flex space-x-3">
        <Skeleton className="h-3 w-16" />
        <Skeleton className="h-3 w-20" />
      </div>
      <Skeleton className="h-8 w-3/4" />
      <Skeleton className="h-16 w-full" />
    </div>
  );
}
