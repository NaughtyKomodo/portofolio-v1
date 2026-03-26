/* ===================================================================
   ABID SKILLS SECTION
   Server component — marquee animation and tilted skill-grid are
   pure CSS; no client JS required.
   =================================================================== */

import { fetchSiteConfig } from "@/lib/site-config";

export default async function AbidSkillsSection() {
  const cfg = await fetchSiteConfig();
  const skills = cfg?.skills ?? [];

  // build marquee string from all skill items
  const marqueeItems: string[] = [];
  for (const s of skills) {
    if (Array.isArray(s.items)) marqueeItems.push(...s.items);
  }
  const marqueeText = marqueeItems.length ? `${marqueeItems.join(" // ")} //` : "";

  return (
    <section
      id="skills"
      className="bg-black text-white py-20 border-t-8 border-black overflow-hidden"
    >
      {/* Running marquee banner */}
      <div className="border-y-2 border-white/20 py-4 mb-20 bg-[#1a1a1a]">
        <div className="animate-marquee flex gap-12 items-center">
          <span className="text-6xl md:text-8xl font-black heading-abid opacity-50">
            {marqueeText}
          </span>
          <span className="text-6xl md:text-8xl font-black heading-abid opacity-50">
            {marqueeText}
          </span>
        </div>
      </div>

      <div className="px-6 md:px-24">
        {/* Section header */}
        <div className="flex flex-col md:flex-row justify-between items-start mb-12 gap-6">
          <div>
            <h2 className="text-5xl md:text-7xl font-black heading-abid text-[#f2c94c]">
              Tech Stack
            </h2>
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] opacity-60">
              Virtual Private Server v.1.0 // Capabilities &amp; Toolkits
            </p>
          </div>
          <div className="bg-[#f2c94c] text-black p-4 border-2 border-white font-black text-xs uppercase rotate-12">
            Status: Healthy
          </div>
        </div>

        {/* Skills grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {skills.map((s: any, idx: number) => (
            <div key={idx} className="border-2 border-white/20 p-6 hover:bg-[#67829a] transition-colors group">
              <h4 className="font-black uppercase text-sm mb-4 border-b border-white/20 pb-2 text-[#f2c94c]">
                {s.category}
              </h4>
              <div className="flex flex-wrap gap-2">
                {Array.isArray(s.items) && s.items.map((it: string, i: number) => (
                  <span key={i} className="skill-tag text-black">{it}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
