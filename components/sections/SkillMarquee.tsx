import { skillsMarquee } from "@/data/portfolio-data";
import Image from "next/image";

export function SkillMarquee() {
  return (
    <div className="relative flex overflow-hidden whitespace-nowrap w-screen border-y border-[#111111] py-4 bg-[#111111] text-[#F9F9F7] select-none">
      <div className="flex animate-marquee items-center" style={{ animationDuration: '80s' }}>
        {skillsMarquee.map((skill, i) => (
          <div key={i} className="mx-6 md:mx-8 flex items-center justify-center space-x-3">
            <span className="text-[#CC0000] font-mono text-sm font-bold">●</span>
            <span className="font-mono text-xs uppercase tracking-widest font-bold">
              {skill.name}
            </span>
            <div className="relative w-5 h-5 flex-shrink-0 opacity-80 invert brightness-200">
              <Image
                src={skill.icon}
                alt={skill.name}
                fill
                sizes="20px"
                className="object-contain"
                priority
              />
            </div>
          </div>
        ))}
        {/* Duplicate for infinite loop without gap */}
        {skillsMarquee.map((skill, i) => (
          <div key={`dup-${i}`} className="mx-6 md:mx-8 flex items-center justify-center space-x-3">
            <span className="text-[#CC0000] font-mono text-sm font-bold">●</span>
            <span className="font-mono text-xs uppercase tracking-widest font-bold">
              {skill.name}
            </span>
            <div className="relative w-5 h-5 flex-shrink-0 opacity-80 invert brightness-200">
              <Image
                src={skill.icon}
                alt={skill.name}
                fill
                sizes="20px"
                className="object-contain"
                priority
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

