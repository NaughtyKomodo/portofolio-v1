import Image from "next/image";

/* ===================================================================
   ABID PROJECTS SECTION
   Server component — renders project cards from centralised data.
   No client JS needed; cards are pre-rendered at build-time.
   =================================================================== */

import Link from "next/link";
import type { Project } from "@/types/portfolio";
import { API_BASE, ASSET_BASE, fetchSiteConfig } from "@/lib/site-config";

export const dynamic = 'force-dynamic';

async function fetchProjects(): Promise<Project[]> {
  // use v1 endpoint per new API contract
  const res = await fetch(`${API_BASE}/projects`, { cache: "no-store" });
  if (!res.ok) return [];
  const data = await res.json();
  return data as Project[];
}

export default async function AbidProjectsSection() {
  const projects = await fetchProjects();
  const cfg = await fetchSiteConfig();

  // ensure we have a stable array
  const items = Array.isArray(projects) ? projects : [];

  // dynamic feature image: use first project's preview if available
  let dynamicFeature = "";
  let dynamicFeatureAlt = "";

  // Try professional_developer asset first as requested
  if (cfg) {
    const assetKey = "professional_developer";
    const src = cfg.assets?.[assetKey]?.src;
    const alt = cfg.assets?.[assetKey]?.alt;
    if (src) {
      dynamicFeature = src.startsWith("/") ? `${ASSET_BASE}${src}` : src;
      dynamicFeatureAlt = alt ?? '';
    } else if (items.length > 0) {
      // fallback to existing logic if professional_developer not found
      const first = items[0];
      if (first.preview) {
        if (typeof first.preview === 'string') {
          dynamicFeature = `${ASSET_BASE}${first.preview}`;
        } else if ((first.preview as any).path) {
          dynamicFeature = `${ASSET_BASE}${(first.preview as any).path}`;
          dynamicFeatureAlt = (first.preview as any).alt ?? '';
        }
      }
    }
  } else if (items.length > 0) {
    const first = items[0];
    if (first.preview) {
      if (typeof first.preview === 'string') {
        dynamicFeature = `${ASSET_BASE}${first.preview}`;
      } else if ((first.preview as any).path) {
        dynamicFeature = `${ASSET_BASE}${(first.preview as any).path}`;
        dynamicFeatureAlt = (first.preview as any).alt ?? '';
      }
    }
  }

  return (
    <section id="projects" className="px-6 md:px-24 py-40 bg-white">
      {/* Section header */}
      <div className="flex flex-col md:flex-row justify-between items-baseline mb-24 border-b-8 border-black pb-6">
        <h2 className="text-4xl md:text-6xl font-extrabold heading-abid">
          Projects
        </h2>
        <p className="font-mono text-[10px] opacity-40 uppercase mt-4 md:mt-0 italic tracking-widest">
          Selected Projects // 2024 - 2026
        </p>
      </div>

      {/* Two-column layout: scrollable cards left, feature image right */}
      <div className="projects-layout">
        <div className="projects-left">
          <div className="right-grid" id="cards-grid">
            {items.map((p) => {
              // prefer assets with is_preview === true, then top-level preview, then fallback
              let previewSrc = "";
              let previewAlt = p.title ?? "";
              try {
                if (Array.isArray((p as any).assets)) {
                  const previewAsset = (p as any).assets.find((a: any) => a.is_preview === true);
                  if (previewAsset && previewAsset.path) {
                    previewSrc = `${ASSET_BASE}${previewAsset.path}`;
                    previewAlt = previewAsset.alt ?? previewAlt;
                  }
                }
                if (previewSrc === "" && p.preview) {
                  if (typeof p.preview === 'string') {
                    previewSrc = `${ASSET_BASE}${p.preview}`;
                  } else if ((p.preview as any).path) {
                    previewSrc = `${ASSET_BASE}${(p.preview as any).path}`;
                    previewAlt = (p.preview as any).alt ?? previewAlt;
                  }
                }
              } catch (e) {
                // ignore errors and keep fallback
              }

              return (
                <Link key={p.slug} href={`/projects/${p.slug}`} className="abid-card group no-underline">
                  <div className="abid-card-img-wrapper relative h-36">
                    {previewSrc && (
                      <Image
                        src={previewSrc}
                        alt={previewAlt}
                        fill
                        className="object-cover md:grayscale group-hover:grayscale-0 transition-all duration-700"
                      />
                    )}
                  </div>
                  <div className="abid-card-content">
                    <h3 className="font-black text-lg md:text-xl leading-[1.1] mb-2 tracking-tighter">
                      {p.title}
                    </h3>
                    <p className="text-[10px] italic opacity-90 mb-2">
                      {p.summary}
                    </p>
                  </div>
                  <div className="abid-card-meta flex justify-between items-center px-2 py-1">
                    <span className="text-[12px] uppercase font-semibold opacity-80 tracking-widest">
                      {p.category}
                    </span>
                    <span className="text-[12px] opacity-80">{p.year_range}</span>
                  </div>
                  <div className="abid-card-footer flex justify-between items-center">
                    <span>View Details</span>
                    <span className="text-lg group-hover:translate-x-1 transition-transform">→</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        <div className="projects-right">
          <div className="relative w-full h-full min-h-[400px]">
            {dynamicFeature && (
              <Image
                id="projects-feature-image"
                src={dynamicFeature}
                alt={dynamicFeatureAlt || ""}
                fill
                className="big-image object-cover border-4 border-black"
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
