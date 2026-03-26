-- Seed data for portfolio project
-- Inserts projects, assets, site settings, site assets, and skills

BEGIN;

-- Ensure schemas exist (init.sql already defines these)
CREATE SCHEMA IF NOT EXISTS content;
CREATE SCHEMA IF NOT EXISTS media;
CREATE SCHEMA IF NOT EXISTS config;

-- Projects
INSERT INTO content.projects (id, slug, title, category, year_range, summary, description, long_description, tech_stack, is_published, sort_order, created_at, updated_at)
VALUES
(15, 'abid-faiz-saladin-cybersecurity-thesis', 'Cybersecurity Investigation Tool — Thesis', 'Security', '2024 – 2025', 'Log analysis tool using K-Means clustering to identify attack patterns and anomalies for web server forensics.', 'Alat investigasi siber (Skripsi).', 'Proyek tugas akhir mendeteksi anomali log server.', '["Python","K-Means","Cybersecurity","BERT Embedding","Forensic Dashboard"]'::jsonb, TRUE, 0, '2026-03-08T09:08:22.605217Z', '2026-03-08T09:08:22.605217Z'),
(10, 'abid-faiz-saladin-cbt-system', 'CBT System for CPNS Examination', 'Edu Tech', 'Sep – Oct 2024', 'High-concurrency platform with secure test flow.', NULL, NULL, '["Node.js","PostgreSQL","Socket.io"]'::jsonb, TRUE, 1, '2026-03-08T09:08:22.605217Z', '2026-03-08T09:08:22.605217Z'),
(2, 'abid-faiz-saladin-sentiment-analysis', 'WeTV Market Intelligence', 'Data Sci', 'Jun – Jul 2025', 'Pipeline data end-to-end NLP.', NULL, NULL, '["Python","NLP","D3.js","Web Scraping","Market Intelligence"]'::jsonb, TRUE, 2, '2026-03-08T09:08:22.605217Z', '2026-03-08T09:08:22.605217Z'),
(11, 'abid-faiz-saladin-virtual-tour-360', '360° Virtual Tour — KPKNL Jember', 'VR / Web', 'Sep – Dec 2025', 'Immersive 360° tour office.', NULL, NULL, '["Pannellum.js","JavaScript","VR"]'::jsonb, TRUE, 3, '2026-03-08T09:08:22.605217Z', '2026-03-08T09:08:22.605217Z'),
(14, 'abid-faiz-saladin-data-viz-automation', 'Data Visualization & Automation', 'Data Eng', 'Aug – Sep 2025', 'Interactive dashboards records.', NULL, NULL, '["D3.js","Python","Automation"]'::jsonb, TRUE, 4, '2026-03-08T09:08:22.605217Z', '2026-03-08T09:08:22.605217Z'),
(9, 'abid-faiz-saladin-ai-culinary-quiz', 'AI Culinary Quiz Website', 'Full Stack', 'Feb – Mar 2025', 'Interactive AI-based quiz Indonesian dish.', NULL, NULL, '["HTML","CSS","JavaScript","Bootstrap","TensorFlow.js","Vercel"]'::jsonb, TRUE, 6, '2026-03-08T09:08:22.605217Z', '2026-03-08T09:08:22.605217Z'),
(5, 'abid-faiz-saladin-creative-tech-unity', 'Mobile, Game & Creative Projects', 'Software', 'Jun – Aug 2024', 'Wear OS apps, Unity games, C++ pixel engines.', NULL, NULL, '["Unity","C++","Blender"]'::jsonb, TRUE, 7, '2026-03-08T09:08:22.605217Z', '2026-03-08T09:08:22.605217Z'),
(12, 'abid-faiz-saladin-umkm-cashier', 'Mobile UMKM Calculator & Scanner', 'Mobile', 'Feb – Jun 2025', 'Native Android barcode scanner.', NULL, NULL, '["Kotlin","ZXing Library","Jetpack Compose","Android Studio"]'::jsonb, TRUE, 8, '2026-03-08T09:08:22.605217Z', '2026-03-08T09:08:22.605217Z'),
(7, 'abid-faiz-saladin-professional-certifications', 'Industry Certifications & Recognition', 'Cert', '2024 – 2026', 'Verified credentials Security, AI, Cloud.', NULL, NULL, '["ISC2","IBM","Alibaba","Huawei"]'::jsonb, TRUE, 9, '2026-03-08T09:08:22.605217Z', '2026-03-08T09:08:22.605217Z'),
(6, 'abid-faiz-saladin-sysadmin-network', 'System, Network & Infrastructure', 'SysAdmin', 'May – Jun 2024', 'MikroTik architectures and GNS3 simulations.', NULL, NULL, '["MikroTik","GNS3","VPS"]'::jsonb, TRUE, 10, '2026-03-08T09:08:22.605217Z', '2026-03-08T09:08:22.605217Z'),
(8, 'abid-faiz-saladin-school-dashboard', 'School Management Dashboard', 'Full Stack', 'Jan 2026', 'Role-based financial and academic dashboard.', NULL, NULL, '["CodeIgniter","SQL","Bootstrap"]'::jsonb, TRUE, 11, '2026-03-08T09:08:22.605217Z', '2026-03-08T09:08:22.605217Z'),
(4, 'abid-faiz-saladin-grozzy-studio', 'Digital Agency Web — Grozzy Studio', 'Agency', 'Aug 2024', 'Professional agency website.', NULL, NULL, '["Framer Motion","Next.js"]'::jsonb, TRUE, 12, '2026-03-08T09:08:22.605217Z', '2026-03-08T09:08:22.605217Z'),
(13, 'abid-faiz-saladin-village-profile', 'Village Profile Website — Garum', 'Web Dev', 'Jul – Aug 2025', 'Regional digitalization Blitar.', NULL, NULL, '["HTML","CSS","JavaScript","Bootstrap","Vercel"]'::jsonb, TRUE, 13, '2026-03-08T09:08:22.605217Z', '2026-03-08T09:08:22.605217Z'),
(3, 'abid-faiz-saladin-iot-agriculture', 'Autonomous Flood Mitigation', 'IoT & Automation', 'Apr – May 2025', 'Sistem otonom berbasis IoT.', NULL, NULL, '["Python","IoT","ThingSpeak","REST API","Automation"]'::jsonb, TRUE, 100, '2026-03-08T09:08:22.605217Z', '2026-03-08T09:08:22.605217Z')
ON CONFLICT (id) DO NOTHING;

-- Media assets: add preview thumbnail as asset for each project
INSERT INTO media.assets (id, project_id, type, path, alt_text, caption, milestone_order, is_preview)
VALUES
(1, 15, 'image', '/media/projects/abid-faiz-saladin-cybersecurity-thesis/thumbnail.webp', 'Cybersecurity Investigation Tool — Thesis Preview', 'Thumbnail Utama', 1, TRUE),
(2, 10, 'image', '/media/projects/abid-faiz-saladin-cbt-system/thumbnail.webp', 'CBT System for CPNS Examination Preview', 'Thumbnail Utama', 1, TRUE),
(3, 2, 'image', '/media/projects/abid-faiz-saladin-sentiment-analysis/thumbnail.webp', 'WeTV Market Intelligence Preview', 'Thumbnail Utama', 1, TRUE),
(4, 11, 'image', '/media/projects/abid-faiz-saladin-virtual-tour-360/thumbnail.webp', '360° Virtual Tour — KPKNL Jember Preview', 'Thumbnail Utama', 1, TRUE),
(5, 14, 'image', '/media/projects/abid-faiz-saladin-data-viz-automation/thumbnail.webp', 'Data Visualization & Automation Preview', 'Thumbnail Utama', 1, TRUE),
(6, 9, 'image', '/media/projects/abid-faiz-saladin-ai-culinary-quiz/thumbnail.webp', 'AI Culinary Quiz Website Preview', 'Thumbnail Utama', 1, TRUE),
(7, 5, 'image', '/media/projects/abid-faiz-saladin-creative-tech-unity/thumbnail.webp', 'Mobile, Game & Creative Projects Preview', 'Thumbnail Utama', 1, TRUE),
(8, 12, 'image', '/media/projects/abid-faiz-saladin-umkm-cashier/thumbnail.webp', 'Mobile UMKM Calculator & Scanner Preview', 'Thumbnail Utama', 1, TRUE),
(9, 7, 'image', '/media/projects/abid-faiz-saladin-professional-certifications/thumbnail.webp', 'Industry Certifications & Recognition Preview', 'Thumbnail Utama', 1, TRUE),
(10, 6, 'image', '/media/projects/abid-faiz-saladin-sysadmin-network/thumbnail.webp', 'System, Network & Infrastructure Preview', 'Thumbnail Utama', 1, TRUE),
(11, 8, 'image', '/media/projects/abid-faiz-saladin-school-dashboard/thumbnail.webp', 'School Management Dashboard Preview', 'Thumbnail Utama', 1, TRUE),
(12, 4, 'image', '/media/projects/abid-faiz-saladin-grozzy-studio/thumbnail.webp', 'Digital Agency Web — Grozzy Studio Preview', 'Thumbnail Utama', 1, TRUE),
(13, 13, 'image', '/media/projects/abid-faiz-saladin-village-profile/thumbnail.webp', 'Village Profile Website — Garum Preview', 'Thumbnail Utama', 1, TRUE),
(14, 3, 'image', '/media/projects/flood-iot/preview.webp', 'Smart Flood Mitigation IoT Dashboard Preview', 'Thumbnail Utama', 1, TRUE)
ON CONFLICT (id) DO NOTHING;

-- Site settings
INSERT INTO config.site_settings (key, value, updated_at)
VALUES
('footer_text', '© 2026 Abid Faiz Saladin. Built with Go Engine & Next.js.', now()),
('hero_desc', 'I design and build reliable, high-performance systems — specializing in backend architecture, cybersecurity research, and interactive data visualizations.', now())
ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_at = EXCLUDED.updated_at;

-- Site assets
INSERT INTO config.site_assets (key, src, alt, updated_at)
VALUES
('lab_background', '/media/site/background.webp', 'Abid Faiz Saladin - Abid Server Lab Background', '2026-02-23T08:13:57Z'),
('lab_desk_setup', '/media/site/desk-setup.webp', 'Abid Faiz Saladin - Abid Digital Station', '2026-02-23T08:13:57Z'),
('main_avatar', '/media/site/me.webp', 'Abid Faiz Saladin - Professional Avatar', '2026-02-23T08:15:14Z'),
('professional_developer', '/media/site/certification.webp', 'Abid Faiz Saladin - Professional Developer Certifications & Credentials', '2026-03-02T10:45:18Z'),
('server_architecture', '/media/site/server-diagram.webp', 'Abid Faiz Saladin - Enterprise CI/CD Server Architecture Diagram', '2026-03-09T08:41:38.922525Z'),
('state_idle_android', '/media/states/idle-android.webp', 'Abid Faiz Saladin - Android Dev State', '2026-02-23T08:13:57Z'),
('state_idle_becak', '/media/states/idle-becak.webp', 'Abid Faiz Saladin - Becak State', '2026-02-23T08:13:57Z'),
('state_idle_coding', '/media/states/idle-coding.webp', 'Abid Faiz Saladin - Coding State', '2026-02-23T08:15:14Z'),
('state_idle_server', '/media/states/idle-server.webp', 'Abid Faiz Saladin - SysAdmin State', '2026-02-23T08:13:57Z'),
('state_idle_vr', '/media/states/idle-vr.webp', 'Abid Faiz Saladin - VR State', '2026-02-23T08:13:57Z'),
('state_move_becak', '/media/states/move-becak.webp', 'Abid Faiz Saladin - Moving Becak', '2026-02-23T08:13:57Z'),
('state_move_left', '/media/states/move-left.webp', 'Abid Faiz Saladin - Moving Left', '2026-02-23T08:13:57Z'),
('state_move_right', '/media/states/move-right.webp', 'Abid Faiz Saladin - Moving Right', '2026-02-23T08:13:57Z')
ON CONFLICT (key) DO UPDATE SET src = EXCLUDED.src, alt = EXCLUDED.alt, updated_at = EXCLUDED.updated_at;

-- Skills (categories)
INSERT INTO config.skills (category, items, sort_order)
VALUES
('01. Core Tech', '["GOLANG","TYPE SCRIPT","PYTHON","JAVA","KOTLIN","C++","JAVASCRIPT","PHP","SQL","HTML CSS JS","JSON"]'::jsonb, 1),
('02. Frameworks', '["NEXT.JS","ASTRO.JS","ECHO (GO)","BUN.JS","D3.JS","JETPACK COMPOSE","TAILWIND","REST API","BOOTSTRAP","CODEIGNITER"]'::jsonb, 2),
('03. Tools & Infra', '["AWS","CLOUDFLARE","DOCKER","KALI LINUX","NETWORKING","JENKINS","GNS3","ESP32","VPS ARCHITECTURE","MINIO (S3)","GRAFANA","NGINX","POSTGRESQL","MONGO DB","MYSQL","MIKROTIK","WINBOX","UBUNTU","GIT","BRUNO"]'::jsonb, 3)
ON CONFLICT (category) DO UPDATE SET items = EXCLUDED.items, sort_order = EXCLUDED.sort_order;

-- Reset sequences to max values
SELECT setval(pg_get_serial_sequence('content.projects','id'), COALESCE((SELECT MAX(id) FROM content.projects), 1), true);
SELECT setval(pg_get_serial_sequence('media.assets','id'), COALESCE((SELECT MAX(id) FROM media.assets), 1), true);

COMMIT;

-- End of seed
