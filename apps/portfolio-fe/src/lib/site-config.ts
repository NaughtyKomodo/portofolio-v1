import type { SiteConfig } from "@/types/portfolio";

// Mengambil API URL dari ENV lokal atau fallback
export const API_BASE = process.env.NEXT_PUBLIC_API_URL as string;
export const ASSET_BASE = process.env.NEXT_PUBLIC_ASSET_URL as string;

export function proxyImage(path: string): string {
  if (!path) return "";
  const p = path.startsWith("/") ? path : "/" + path;
  return `${ASSET_BASE}${p}`;
}

export async function fetchSiteConfig(): Promise<SiteConfig | null> {
  try {
    // If running server-side, fetch the API directly
    if (typeof window === "undefined") {
      let res = await fetch(`${API_BASE}/site/config`, { cache: "no-store" });
      if (!res.ok) return null;
      return await res.json();
    }

    // Client-side fetch via Next.js proxy route
    const res = await fetch(`/api/site-config`, { cache: "no-store" });
    if (!res.ok) return null;
    return await res.json();
  } catch (e) {
    return null;
  }
}

// Resolve an asset key against a site config object.
// If `cfg` is provided and contains an `assets` mapping, the returned
// object will contain `src` and `alt`. Otherwise both fields are null.
export function resolveAssetFromConfig(key: string, cfg?: SiteConfig | null): { src: string | null; alt: string | null } {
  if (!key) return { src: null, alt: null };
  const src = cfg?.assets?.[key]?.src ?? null;
  const alt = cfg?.assets?.[key]?.alt ?? null;
  return { src, alt };
}

// Convenience: return a proxied image URL for an asset key when config is available.
export function resolveAssetSrc(key: string, cfg?: SiteConfig | null): string | null {
  const { src } = resolveAssetFromConfig(key, cfg);
  if (!src) return null;
  return proxyImage(src);
}

export default {
  API_BASE,
  proxyImage,
  fetchSiteConfig,
  // helper for resolving asset keys
  resolveAssetFromConfig,
  resolveAssetSrc,
};
