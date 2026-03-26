// Mengambil API URL dari ENV lokal
export const API_BASE = process.env.NEXT_PUBLIC_API_URL as string;

export async function fetchProjects() {
  try {
    const res = await fetch(`${API_BASE}/projects`, { cache: "no-store" });
    if (!res.ok) throw new Error("API Fetch failed");
    return await res.json();
  } catch (error) {
    console.error("Fetch Error:", error);
    return [];
  }
}

export async function getProjectDetail(slug: string) {
  try {
    const res = await fetch(`${API_BASE}/projects/${slug}`, { cache: "no-store" });
    if (!res.ok) throw new Error("Project Not Found");
    return await res.json();
  } catch (error) {
    console.error("Detail Fetch Error:", error);
    return null;
  }
}
