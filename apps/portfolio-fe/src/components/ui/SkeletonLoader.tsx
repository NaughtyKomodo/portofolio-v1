"use client";

export default function SkeletonLoader() {
  return (
    <div className="w-full space-y-4 animate-pulse p-8">
      <div className="h-12 bg-gray-200 rounded w-3/4"></div>
      <div className="h-64 bg-gray-200 rounded w-full"></div>
      <div className="space-y-2">
        <div className="h-4 bg-gray-200 rounded w-full"></div>
        <div className="h-4 bg-gray-200 rounded w-5/6"></div>
        <div className="h-4 bg-gray-200 rounded w-2/3"></div>
      </div>
    </div>
  );
}

export function ProjectSkeleton() {
  return (
    <div className="abid-card border-2 border-black bg-white overflow-hidden animate-pulse">
      <div className="h-48 bg-gray-200 w-full border-bottom-2 border-black"></div>
      <div className="p-4 bg-blue-100 flex-1 space-y-2">
        <div className="h-4 bg-gray-300 rounded w-1/2"></div>
        <div className="h-3 bg-gray-300 rounded w-full"></div>
      </div>
    </div>
  );
}
