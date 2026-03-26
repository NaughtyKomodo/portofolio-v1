export interface SiteSettings {
    footer_text: string;
    hero_desc: string;
}

export interface SiteAsset {
    src: string;
    alt: string;
    updated_at: string;
}

export interface SiteAssets {
    lab_background?: SiteAsset;
    lab_desk_setup?: SiteAsset;
    main_avatar?: SiteAsset;
    state_idle_android?: SiteAsset;
    state_idle_becak?: SiteAsset;
    state_idle_coding?: SiteAsset;
    state_idle_server?: SiteAsset;
    state_idle_vr?: SiteAsset;
    state_move_becak?: SiteAsset;
    state_move_left?: SiteAsset;
    state_move_right?: SiteAsset;
    [key: string]: SiteAsset | undefined;
}

export interface SkillCategory {
    category: string;
    items: string[];
}

export interface SiteConfig {
    settings: SiteSettings;
    assets: SiteAssets;
    skills: SkillCategory[];
}

export interface ProjectAsset {
    id: number;
    type: string;
    path: string;
    alt: string;
    caption: string;
    order: number;
    is_preview: boolean;
}

export interface ProjectPreview {
    path: string;
    alt: string;
}

export interface Project {
    id: string; // From summary API it's string, from detail it could be number if parsed differently, but string is safe
    slug: string;
    title: string;
    category: string;
    year_range: string;
    summary: string;
    description?: string;
    long_description?: string;
    tech_stack: string[];
    is_published: boolean;
    sort_order: number;
    created_at: string;
    updated_at: string;
    preview: ProjectPreview;
    assets: ProjectAsset[] | null;
}
