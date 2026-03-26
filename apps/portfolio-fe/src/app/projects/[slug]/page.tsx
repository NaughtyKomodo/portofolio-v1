import AbidNavbar from "@/components/layout/Navbar";
import AbidFooter from "@/components/layout/Footer";
import styles from "../project-detail.module.css";
import ImageLightbox from "@/components/ui/ImageLightbox";
import { Suspense } from "react";
import SkeletonLoader from "@/components/ui/SkeletonLoader";

import { API_BASE, ASSET_BASE } from "@/lib/site-config";

import type { Metadata } from "next";

type Props = { params: Promise<{ slug: string }> };

type Asset = {
	src: string;
	alt?: string;
	caption?: string;
	isPreview?: boolean;
};

async function fetchProjectBySlug(slug: string) {
	// updated to v1 API
	const res = await fetch(`${API_BASE}/projects/${slug}`, { 
		next: { revalidate: 3600 } 
	});
	if (!res.ok) return null;
	return (await res.json()) as any | null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const { slug } = await params;
	const project = await fetchProjectBySlug(slug);

	if (!project) return { title: "Project Not Found" };

	const featureImg = project.preview
		? (typeof project.preview === 'string'
			? `${ASSET_BASE}${project.preview}`
			: (project.preview.path ? `${ASSET_BASE}${project.preview.path}` : ""))
		: "";

	return {
		title: project.title,
		description: project.summary || project.description || "",
		openGraph: {
			title: `${project.title} | Abid Faiz Saladin`,
			description: project.summary || project.description || "",
			images: featureImg ? [{ url: featureImg, alt: project.title }] : [],
			type: "article",
		},
		twitter: {
			card: "summary_large_image",
			title: project.title,
			description: project.summary || project.description || "",
			images: featureImg ? [featureImg] : [],
		},
	};
}

export default async function ProjectPage({ params }: Props) {
	const { slug } = await params;
	const project = await fetchProjectBySlug(slug);

	if (!project) {
		// Additional debug: check the projects list to see if the slug is present
		try {
			const listRes = await fetch(`${API_BASE}/projects`, { cache: "no-store" });
			const list = listRes.ok ? await listRes.json() : null;
			const found = Array.isArray(list) ? list.find((x: any) => x.slug === slug) : null;
			if (found) {
				return (
					<div className="min-h-screen p-8">
						<h2 className="text-2xl font-bold mb-4">Project data found in API list but failed to fetch single resource</h2>
						<p className="mb-4">The projects index contains the slug, but the endpoint <code>{`${API_BASE}/projects/${slug}`}</code> returned an error. Showing the item from the list for debugging:</p>
						<pre className="whitespace-pre-wrap bg-gray-100 p-4 border">{JSON.stringify(found, null, 2)}</pre>
					</div>
				);
			}
		} catch (e) {
			// ignore and fall through to generic message
		}

		return <div className="min-h-screen flex items-center justify-center">Project not found</div>;
	}

	// determine feature image (used in right column) and also build assets list
	let featureImg = "";
	let featureAlt = "";
	if (project.preview) {
		if (typeof project.preview === 'string') {
			featureImg = `${ASSET_BASE}${project.preview}`;
		} else if ((project.preview as any).path) {
			featureImg = `${ASSET_BASE}${project.preview.path}`;
			featureAlt = project.preview.alt ?? "";
		}
	}

	const assets: Asset[] = Array.isArray(project.assets) && project.assets.length > 0
		? project.assets
			.slice()
			.sort((a: any, b: any) => (a.order ?? 0) - (b.order ?? 0))
			.map((a: any) => ({
				src: a.path ? `${ASSET_BASE}${a.path}` : "",
				alt: a.alt ?? '',
				caption: a.caption ?? '',
				isPreview: !!a.is_preview,
			}))
		: project.preview
			? (typeof project.preview === 'string'
				? [{ src: `${ASSET_BASE}${project.preview}`, alt: '', caption: '' }]
				: [{
					src: project.preview.path ? `${ASSET_BASE}${project.preview.path}` : "",
					alt: project.preview.alt ?? '',
					caption: project.preview.caption ?? '',
					isPreview: true,
				}])
			: [{ src: "", alt: '', caption: '' }];

	return (
		<div>
			<AbidNavbar />
			<Suspense fallback={<SkeletonLoader />}>
				<ProjectContent slug={slug} />
			</Suspense>
			<AbidFooter />
		</div>
	);
}

async function ProjectContent({ slug }: { slug: string }) {
	const project = await fetchProjectBySlug(slug);

	if (!project) {
		return <div className="min-h-screen flex items-center justify-center">Project not found</div>;
	}

	// determine feature image (used in right column) and also build assets list
	let featureImg = "";
	let featureAlt = "";
	if (project.preview) {
		if (typeof project.preview === 'string') {
			featureImg = `${ASSET_BASE}${project.preview}`;
		} else if ((project.preview as any).path) {
			featureImg = `${ASSET_BASE}${project.preview.path}`;
			featureAlt = project.preview.alt ?? "";
		}
	}

	const assets: Asset[] = Array.isArray(project.assets) && project.assets.length > 0
		? project.assets
			.slice()
			.sort((a: any, b: any) => (a.order ?? 0) - (b.order ?? 0))
			.map((a: any) => ({
				src: a.path ? `${ASSET_BASE}${a.path}` : "",
				alt: a.alt ?? '',
				caption: a.caption ?? '',
				isPreview: !!a.is_preview,
			}))
		: project.preview
			? (typeof project.preview === 'string'
				? [{ src: `${ASSET_BASE}${project.preview}`, alt: '', caption: '' }]
				: [{
					src: project.preview.path ? `${ASSET_BASE}${project.preview.path}` : "",
					alt: project.preview.alt ?? '',
					caption: project.preview.caption ?? '',
					isPreview: true,
				}])
			: [{ src: "", alt: '', caption: '' }];

	return (
		<main className={styles.pageWrapper}>
				<section className={styles.heroHeader}>
					{project.category && (
						<div className="mb-3">
							<span className="inline-block text-xs font-black uppercase tracking-[0.5em] text-yellow-500">{project.category}</span>
						</div>
					)}
					<h1 className={styles.heroTitle}>{project.title}</h1>
				</section>

				<ImageLightbox assets={assets} projectTitle={project.title} />
				<section className={styles.contentSection}>
					<div className="max-w-6xl mx-auto">
						<div className="grid md:grid-cols-12 gap-16">
							<div className="md:col-span-8">
								<h3 className="text-xs font-black uppercase tracking-[0.5em] text-[#2d3a30] mb-10 italic">
									Project Description
								</h3>
								<div className="space-y-8">
									<p className="text-3xl md:text-5xl font-light leading-[1.1] tracking-tight italic text-slate-800">{project.summary}</p>
									{project.description && (
										<p className="text-xl md:text-2xl font-normal leading-relaxed text-slate-600">{project.description}</p>
									)}
									{project.long_description && (
										<div className="text-base leading-relaxed text-slate-700 whitespace-pre-line text-justify">
											{project.long_description}
										</div>
									)}
								</div>
							</div>

							<aside className="md:col-span-4 bg-[#1a1a1a] text-[#fcfaf7] p-10 self-start">
								<div className="mb-8">
									<h4 className="text-[10px] font-black uppercase tracking-[0.5em] text-yellow-500 mb-4">Technical Stack</h4>
									<div className="flex flex-wrap gap-2 font-bold uppercase tracking-tighter text-sm">{project.tech_stack?.join(' • ')}</div>
								</div>
								<div className="mb-8">
									<h4 className="text-[10px] font-black uppercase tracking-[0.5em] text-yellow-500 mb-4">Production Year</h4>
									<div className="font-bold text-lg">{project.year_range ?? project.created_at?.slice(0, 4)}</div>
								</div>
							</aside>
						</div>
					</div>
				</section>
			</main>
	);
}
