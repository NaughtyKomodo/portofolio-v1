import type { MetadataRoute } from 'next';
import { API_BASE } from '@/lib/site-config';
import type { Project } from '@/types/portfolio';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL as string;

    // Base routes
    const routes: MetadataRoute.Sitemap = [
        {
            url: baseUrl,
            lastModified: new Date(),
            changeFrequency: 'weekly',
            priority: 1,
        },
    ];

    try {
        // Fetch projects to dynamically add them to sitemap for deep crawling
        const res = await fetch(`${API_BASE}/projects`, { next: { revalidate: 3600 } });
        if (res.ok) {
            const projects: Project[] = await res.json();

            const projectRoutes: MetadataRoute.Sitemap = projects
                .filter((p) => p.is_published)
                .map((project) => ({
                    url: `${baseUrl}/projects/${project.slug}`,
                    lastModified: new Date(project.updated_at || project.created_at || new Date()),
                    changeFrequency: 'monthly',
                    priority: 0.8,
                }));

            return [...routes, ...projectRoutes];
        }
    } catch (error) {
        console.error("Failed to generate sitemap for projects:", error);
    }

    return routes;
}
