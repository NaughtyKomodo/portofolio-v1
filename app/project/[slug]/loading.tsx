import { Skeleton } from "@/components/ui/Skeleton";
import { FadeIn, FadeInLeft, StaggerContainer } from "@/components/ui/motion";

export default function ProjectLoading() {
  return (
    <main className="min-h-screen pt-24 pb-16 bg-[#f4f4f0]">
      <section className="container-fluid">
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-between items-center mb-10">
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-10 w-10 rounded-full" />
          </div>
          
          <StaggerContainer>
            <div className="flex flex-col mb-10">
              <FadeInLeft>
                <Skeleton className="h-16 w-3/4 mb-6" />
              </FadeInLeft>
              
              <FadeIn delay={0.3}>
                <div className="flex gap-6 items-center border-y border-black/10 py-6">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="flex flex-col gap-2">
                      <Skeleton className="h-3 w-12" />
                      <Skeleton className="h-4 w-24" />
                    </div>
                  ))}
                </div>
              </FadeIn>
            </div>

            <FadeIn delay={0.5}>
              <Skeleton className="aspect-[16/9] w-full mb-16 rounded-[4px]" />
            </FadeIn>

            <div className="grid md:grid-cols-12 gap-12 mb-16">
              <div className="md:col-span-8">
                <FadeIn delay={0.6}>
                  <Skeleton className="h-8 w-1/3 mb-6" />
                  <Skeleton className="h-6 w-full mb-4" />
                  <Skeleton className="h-6 w-full mb-4" />
                  <Skeleton className="h-6 w-2/3" />
                </FadeIn>
              </div>
              
              <div className="md:col-span-4">
                <FadeIn delay={0.7}>
                  <Skeleton className="h-64 w-full rounded-[24px]" />
                </FadeIn>
              </div>
            </div>
          </StaggerContainer>
        </div>
      </section>
    </main>
  );
}
