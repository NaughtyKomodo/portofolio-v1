import { HeroSection } from "@/components/sections/HeroSection";
import { Philosophy } from "@/components/sections/Philosophy";
import { SkillMarquee } from "@/components/sections/SkillMarquee";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { Services } from "@/components/sections/Services";
import { ProjectList } from "@/components/sections/ProjectList";
import { FAQ } from "@/components/sections/FAQ";
import { getServices, getProjects } from "@/lib/api";

export default async function Home() {
  const [services, projects] = await Promise.all([
    getServices(),
    getProjects(),
  ]);

  const featuredProjects = projects.filter(p => p.is_featured);
  const regularProjects = projects.filter(p => !p.is_featured);

  return (
    <main>
      <HeroSection />
      <Philosophy />
      <SkillMarquee />
      <FeaturedProjects projects={featuredProjects} />
      <Services services={services} />
      <ProjectList projects={regularProjects} />
      <FAQ />
    </main>
  );
}
