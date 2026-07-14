import { skillsMarquee } from "@/data/portfolio-data";
import Image from "next/image";

export function SkillMarquee() {
  return (
    <div className="relative flex overflow-hidden whitespace-nowrap w-screen border-y border-black/10 py-4 md:py-6 bg-[#f4f4f0]">
      <div className="flex animate-marquee items-center">
        {skillsMarquee.map((skill, i) => (
          <div key={i} className="mx-6 md:mx-10 flex items-center justify-center">
            <div className="relative w-8 h-8 md:w-10 md:h-10 flex-shrink-0 opacity-60 hover:opacity-100 transition-all duration-300 flex items-center justify-center">
              <div className="relative w-full h-full">
                <Image 
                  src={skill.icon} 
                  alt={skill.name}
                  fill
                  sizes="40px"
                  className="object-contain"
                  priority
                />
              </div>
            </div>
          </div>
        ))}
        {/* Duplicate for infinite loop without gap */}
        {skillsMarquee.map((skill, i) => (
          <div key={`dup-${i}`} className="mx-6 md:mx-10 flex items-center justify-center">
            <div className="relative w-8 h-8 md:w-10 md:h-10 flex-shrink-0 opacity-60 hover:opacity-100 transition-all duration-300 flex items-center justify-center">
              <div className="relative w-full h-full">
                <Image 
                  src={skill.icon} 
                  alt={skill.name}
                  fill
                  sizes="40px"
                  className="object-contain"
                  priority
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
