
export interface Project {
  slug: string;
  title: string;
  role: string;
  location: string;
  period: string;
  summary: string;
  is_featured: boolean;
  image_url: string;
  alt_text: string;
}

export interface Service {
  service_code: string;
  title: string;
  description: string;
  price: string;
  is_popular: boolean;
  theme: string;
}

const API_BASE = "https://api.abidfaizsaladin.com/v1";

// Helper untuk memastikan semua gambar lewat proxy API
function transformImageUrl(url: string | null | undefined): string {
  if (!url) return "";
  if (url.includes("backblazeb2.com")) {
    // Ekstrak path setelah bucket name
    const urlObj = new URL(url);
    const path = urlObj.pathname.split("/").slice(2).join("/"); // Ambil setelah /abidfaizsaladin/
    return `${API_BASE}/assets/${path}`;
  }
  return url;
}

export async function getServices(): Promise<Service[]> {
  try {
    const res = await fetch(`${API_BASE}/services`, {
      next: { revalidate: 3600 }, // Cache for 1 hour to reduce fetch failures
      signal: AbortSignal.timeout(5000), // Timeout after 5 seconds
    });
    if (!res.ok) return [];
    return res.json();
  } catch (error) {
    console.error("Services fetch failed:", error);
    return []; // Return empty array instead of crashing
  }
}

export async function getProjects(): Promise<Project[]> {
  try {
    const res = await fetch(`${API_BASE}/projects`, {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) return [];
    const data: Project[] = await res.json();
    return data.map(p => ({
      ...p,
      image_url: transformImageUrl(p.image_url)
    }));
  } catch (error) {
    console.error("Projects fetch failed:", error);
    return [];
  }
}

export async function getProjectBySlug(slug: string): Promise<Project | undefined> {
  const projects = await getProjects();
  const project = projects.find((p) => p.slug === slug);
  if (project) {
    return {
      ...project,
      image_url: transformImageUrl(project.image_url)
    };
  }
  return undefined;
}
