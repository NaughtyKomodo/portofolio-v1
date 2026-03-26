import { fetchSiteConfig, proxyImage } from "@/lib/site-config";
import BecakSectionClient from "./BecakSectionClient";

/* ===================================================================
   ABID BECAK SECTION
   Client component — animates becak approaching from right, pausing
   in centre, then exiting left in an infinite loop.
   =================================================================== */

export default async function AbidBecakSection() {
  const cfg = await fetchSiteConfig();
  const path = (k: string) => (cfg?.assets?.[k]?.src ? proxyImage(cfg.assets[k].src) : "");
  const alt = (k: string) => cfg?.assets?.[k]?.alt ?? "";
  const movePath = path("state_move_becak");
  const idlePath = path("state_idle_becak");
  const idleAlt = alt("state_idle_becak") ?? "";

  return (
    <section id="becak-section" aria-hidden="true">
      <BecakSectionClient assets={{ movePath, idlePath, idleAlt }} />
    </section>
  );
}
