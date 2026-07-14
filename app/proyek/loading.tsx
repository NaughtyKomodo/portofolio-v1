import { Skeleton } from "@/components/ui/Skeleton";
import { FadeIn, FadeInLeft } from "@/components/ui/motion";

export default function ProyekLoading() {
  return (
    <main className="pt-20">
      <section className="bg-[#e2622e] text-[#f4f4f0] py-24 md:py-32 min-h-screen overflow-hidden relative">
        <div className="absolute inset-0 opacity-10 pointer-events-none" />
        
        <div className="container-fluid relative z-10">
          <div className="max-w-4xl mx-auto text-center mb-20 md:mb-32">
            <FadeInLeft>
              <Skeleton className="h-[clamp(3.5rem,8vw,8.5rem)] w-3/4 mx-auto bg-white/20" />
            </FadeInLeft>
            
            <FadeIn delay={0.2} className="max-w-2xl mx-auto mt-8">
              <Skeleton className="h-6 w-full bg-white/10 mb-2" />
              <Skeleton className="h-6 w-2/3 mx-auto bg-white/10" />
            </FadeIn>
          </div>

          {/* Polaroid Grid Skeleton */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 md:gap-12 max-w-6xl mx-auto mb-20">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={i}
                className="bg-white p-3 md:p-5 shadow-2xl transform rotate-2"
              >
                <div className="relative aspect-[4/5] w-full mb-4 overflow-hidden bg-gray-100">
                  <Skeleton className="w-full h-full" animate={false} />
                </div>
                <Skeleton className="h-4 w-1/2 mx-auto" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
