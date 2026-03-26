CREATE SCHEMA IF NOT EXISTS content;
CREATE SCHEMA IF NOT EXISTS media;
CREATE SCHEMA IF NOT EXISTS config;

-- 1. Projects Table
CREATE TABLE IF NOT EXISTS content.projects (
    id SERIAL PRIMARY KEY,
    slug VARCHAR(255) UNIQUE NOT NULL,
    title VARCHAR(255) NOT NULL,
    category VARCHAR(100),
    year_range VARCHAR(50),
    summary TEXT,
    description TEXT,
    long_description TEXT,
    tech_stack JSONB DEFAULT '[]',
    is_published BOOLEAN DEFAULT FALSE,
    sort_order INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. Assets Table (Real Relation)
CREATE TABLE IF NOT EXISTS media.assets (
    id SERIAL PRIMARY KEY,
    project_id INTEGER REFERENCES content.projects(id) ON DELETE CASCADE,
    type VARCHAR(50) DEFAULT 'image', 
    path TEXT NOT NULL,
    alt_text TEXT,
    caption TEXT,
    milestone_order INTEGER DEFAULT 0,
    is_preview BOOLEAN DEFAULT FALSE
);

-- 3. Site Settings (Zero Hardcode meta)
CREATE TABLE IF NOT EXISTS config.site_settings (
    key VARCHAR(100) PRIMARY KEY,
    value TEXT,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 4. Site Assets (Lab, states, Avatar)
CREATE TABLE IF NOT EXISTS config.site_assets (
    key VARCHAR(100) PRIMARY KEY,
    src TEXT NOT NULL,
    alt TEXT,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 5. Skills Table
CREATE TABLE IF NOT EXISTS config.skills (
    id SERIAL PRIMARY KEY,
    category VARCHAR(100) NOT NULL,
    items JSONB DEFAULT '[]',
    sort_order INTEGER DEFAULT 0
);
