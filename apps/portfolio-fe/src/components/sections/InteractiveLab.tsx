/* eslint-disable @next/next/no-img-element */
import Image from "next/image";
import { fetchSiteConfig, proxyImage } from "@/lib/site-config";
import InteractiveLabClient from "./InteractiveLabClient";
import SwipeHint from "@/components/ui/SwipeHint";

export default async function AbidInteractiveLab() {
  const cfg = await fetchSiteConfig();
  const path = (k: string) => (cfg?.assets?.[k]?.src ? proxyImage(cfg.assets[k].src) : undefined);
  const alt = (k: string) => cfg?.assets?.[k]?.alt ?? undefined;

  const site_background = path("lab_background") as string;
  const site_background_alt = alt("lab_background") || "";
  const idle_coding = path("state_idle_coding") as string;
  const idle_coding_alt = alt("state_idle_coding") || "";
  const hero_setup = path("lab_desk_setup") as string;
  const hero_setup_alt = alt("lab_desk_setup") || "";
  const move_left = path("state_move_left") as string;
  const move_right = path("state_move_right") as string;
  const idle_android = path("state_idle_android") as string;
  const idle_server = path("state_idle_server") as string;
  const idle_vr = path("state_idle_vr") as string;

  // Helper untuk menyamakan URL format dengan yang akan dipanggil di Client
  const getOptimized = (src: string) => `/_next/image?url=${encodeURIComponent(src)}&w=1080&q=75`;

  return (
    <section id="hero-lab-section">
      <div id="hero-pan" className="relative w-full h-full">
        <div className="absolute inset-0 z-0">
          <Image
            id="hero-bg"
            src={site_background}
            className="w-full h-full object-cover opacity-40 grayscale"
            alt={site_background_alt}
            width={2400}
            height={1200}
            priority
          />
        </div>

        <div id="character-anchor" className="absolute inset-0 z-10 pointer-events-none">
          <Image
            id="main-character"
            src={idle_coding}
            data-idle-coding={idle_coding}
            data-idle-android={idle_android}
            data-idle-server={idle_server}
            data-idle-vr={idle_vr}
            data-move-left={move_left}
            data-move-right={move_right}
            className="absolute transition-transform duration-75 ease-out"
            style={{ bottom: "12%", left: "50%", transform: "translateX(-50%)", width: "auto" }}
            alt={idle_coding_alt}
            width={800}
            height={1200}
            priority
          />
        </div>

        <div
          id="desk-wrap"
          className="absolute left-1/2 -translate-x-1/2 z-20 pointer-events-none overflow-hidden"
        >
          <Image
            id="desk-img"
            src={hero_setup}
            data-hero-setup={hero_setup}
            className="object-cover"
            alt={hero_setup_alt}
            style={{ width: "110%", height: "auto", transform: "translateY(5%)" }}
            width={2400}
            height={1000}
            priority
          />
        </div>

        <div className="absolute bottom-6 left-6 z-30 font-mono text-[9px] uppercase tracking-widest bg-black text-white px-3 py-1">
          System Status: <span id="anim-status" className="abid-yellow">Standby</span>
        </div>

        <div className="md:hidden">
          <SwipeHint />
        </div>

        {/* --- FIXED PRELOADS --- */}
        {/* Menggunakan tag img biasa dengan URL yang sudah di-optimize agar identik dengan Client side */}
        <div aria-hidden="true" className="absolute w-0 h-0 overflow-hidden opacity-0 pointer-events-none">
          <img src={getOptimized(idle_android)} alt="" />
          <img src={getOptimized(idle_server)} alt="" />
          <img src={getOptimized(idle_vr)} alt="" />
          <img src={getOptimized(move_left)} alt="" />
          <img src={getOptimized(move_right)} alt="" />
        </div>
      </div>
      <InteractiveLabClient />
    </section>
  );
}