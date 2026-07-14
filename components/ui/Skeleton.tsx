"use client";

import { cn } from "@/lib/utils";

interface SkeletonProps {
  className?: string;
  variant?: "rect" | "circle" | "text";
  animate?: boolean;
}

export function Skeleton({ 
  className, 
  variant = "rect",
  animate = true 
}: SkeletonProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden bg-black/[0.04] dark:bg-white/[0.04]",
        variant === "circle" && "rounded-full",
        variant === "rect" && "rounded-xl",
        variant === "text" && "rounded h-4 w-full mb-2",
        className
      )}
    >
      {/* Shimmer Effect */}
      {animate && (
        <div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-black/[0.06] to-transparent" />
      )}
      
      <style jsx global>{`
        @keyframes shimmer {
          100% {
            transform: translateX(100%);
          }
        }
      `}</style>
    </div>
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

/**
 * Responsive Skeleton for Service Cards
 */
export function ServiceSkeleton() {
  return (
    <div className="rounded-[40px] p-8 border border-black/5 space-y-8 h-[520px]">
      <Skeleton variant="circle" className="w-14 h-14" />
      <div className="space-y-4">
        <Skeleton className="h-10 w-3/4" />
        <Skeleton className="h-24 w-full" />
      </div>
      <div className="mt-auto pt-8 border-t border-black/5">
        <Skeleton className="h-4 w-1/3 mb-4" />
        <Skeleton className="h-12 w-full rounded-2xl" />
      </div>
    </div>
  );
}
