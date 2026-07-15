import { MetadataRoute } from 'next';
import { Project } from '@/data/portfolio-data';
import { getProjects } from '@/lib/api';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://abidfaizsaladin.com';
  
  // Base website routes
  const routes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/tentang`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/proyek`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
  ];

  try {
    const projects = await getProjects();
    const projectRoutes = projects.map((project: Project) => ({
      url: `${baseUrl}/project/${project.slug}`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as 'weekly',
      priority: 0.6,
    }));
    return [...routes, ...projectRoutes];
  } catch (error) {
    return routes;
  }
}
