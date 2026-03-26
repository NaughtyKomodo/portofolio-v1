import Image from "next/image";

/* ===================================================================
   ABID HERO SECTION
   Server component — static hero header with profile frame.
   No client-side JS needed; all animation from CSS `.reveal` class.
   =================================================================== */

import { fetchSiteConfig, resolveAssetSrc } from "@/lib/site-config";

export default async function AbidHeroSection() {
  const cfg = await fetchSiteConfig();
  // use site config keys produced by the backend
  const profileSrc = resolveAssetSrc("main_avatar", cfg) ?? null;
  const profileAlt = cfg?.assets?.main_avatar?.alt ?? "";
  const backgroundSrc = resolveAssetSrc("lab_background", cfg) ?? null;
  const backgroundAlt = cfg?.assets?.lab_background?.alt ?? null;

  return (
    <header className="min-h-[70vh] flex flex-col justify-center px-6 md:px-24 pt-12 site-hero">
      <div className="reveal">
        <p className="text-xs font-bold tracking-[0.5em] abid-yellow uppercase mb-4 italic m-0">
          Universitas Brawijaya — Informatics Engineering
        </p>
        <h1 className="heading-abid text-[12vw] md:text-[8vw] font-extrabold mb-4 mt-2">
          Hi, I&apos;m
          <br />
          <span className="abid-yellow">Abid Faiz .</span>
        </h1>
        <div className="mb-6 text-sm font-mono uppercase tracking-widest opacity-60">
          LinkedIn | +62 823-3867-0766 | abid.faiz2003@gmail.com
        </div>
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-10">
          <p className="text-lg md:text-2xl text-slate-500 max-w-xl leading-snug font-light italic">
            {cfg?.settings?.hero_desc}
          </p>
        </div>
      </div>

      {/* Desktop-only decorative profile frame */}
      <div className="hero-profile-wrap hidden md:block" aria-hidden="true">
        <div className="hero-accent" aria-hidden="true" />
        {profileSrc ? (
          <Image
            src={profileSrc}
            alt={profileAlt}
            width={576}
            height={576}
            priority
            className="hero-profile-img object-cover rounded-lg"
          />
        ) : null}
        <div className="hero-profile-badge">Abid Faiz</div>
      </div>
      {/* Optional background from site config (low contrast behind hero) */}
      {backgroundSrc && (
        <Image 
          src={backgroundSrc} 
          alt={backgroundAlt ?? ""} 
          fill
          priority
          className="object-cover -z-10 opacity-20" 
        />
      )}
    </header>
  );
}
