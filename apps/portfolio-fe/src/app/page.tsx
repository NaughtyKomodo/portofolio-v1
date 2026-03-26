/* ===================================================================
   ABID HOME PAGE
   Server component — composes all sections in exact order matching
   index.html:  Nav → Becak → Hero → Lab → Projects → Skills → Footer
   =================================================================== */

import AbidNavbar from "@/components/layout/Navbar";
import AbidBecakSection from "@/components/sections/BecakSection";
import AbidHeroSection from "@/components/sections/HeroSection";
import AbidInteractiveLab from "@/components/sections/InteractiveLab";
import AbidProjectsSection from "@/components/sections/ProjectsSection";
import AbidSkillsSection from "@/components/sections/SkillsSection";
import AbidFooter from "@/components/layout/Footer";
import { Suspense } from "react";
import SkeletonLoader from "@/components/ui/SkeletonLoader";

export default function AbidHomePage() {
  return (
    <>
      <AbidNavbar />
      <AbidBecakSection />
      
      <Suspense fallback={<SkeletonLoader />}>
        <AbidHeroSection />
      </Suspense>

      <Suspense fallback={<SkeletonLoader />}>
        <AbidInteractiveLab />
      </Suspense>

      <Suspense fallback={<SkeletonLoader />}>
        <AbidProjectsSection />
      </Suspense>

      <Suspense fallback={<SkeletonLoader />}>
        <AbidSkillsSection />
      </Suspense>

      <AbidFooter />
    </>
  );
}
