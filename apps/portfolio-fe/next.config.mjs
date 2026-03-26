import fs from 'fs';
import path from 'path';

const envPath = path.resolve(process.cwd(), '../../.env');
const localEnv = {};

if (fs.existsSync(envPath)) {
    const envFile = fs.readFileSync(envPath, 'utf8');
    envFile.split('\n').forEach(line => {
        const match = line.match(/^\s*([^#\s]+)\s*=\s*(.*)$/);
        if (match) {
            localEnv[match[1]] = match[2].trim();
        }
    });
}

// Parse domains from the loaded environment variables for the Next.js Image Optimizer.
// This guarantees we only whitelist domains strictly specified in the .env.
const apiURL = process.env.NEXT_PUBLIC_API_URL || localEnv.NEXT_PUBLIC_API_URL || '';
const assetURL = process.env.NEXT_PUBLIC_ASSET_URL || localEnv.NEXT_PUBLIC_ASSET_URL || '';

const dynamicRemotePatterns = [];

[apiURL, assetURL].forEach((urlStr) => {
    if (!urlStr) return;
    try {
        const u = new URL(urlStr);
        // Ensure no duplicate hostnames are added
        if (!dynamicRemotePatterns.some(p => p.hostname === u.hostname && p.port === u.port)) {
            dynamicRemotePatterns.push({
                protocol: u.protocol.replace(':', ''),
                hostname: u.hostname,
                port: u.port || '',
            });
        }
    } catch (error) {
        console.warn(`[next.config.mjs] Invalid URL parsing for remotePatterns: ${urlStr}`);
    }
});

// Fallback just in case parsing failed utterly, though strict .env should prevent this
if (dynamicRemotePatterns.length === 0) {
    dynamicRemotePatterns.push({ protocol: 'http', hostname: 'localhost' });
}

/** @type {import('next').NextConfig} */
const nextConfig = {
    env: {
        NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL || localEnv.NEXT_PUBLIC_SITE_URL,
        NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL || localEnv.NEXT_PUBLIC_API_URL,
        NEXT_PUBLIC_ASSET_URL: process.env.NEXT_PUBLIC_ASSET_URL || localEnv.NEXT_PUBLIC_ASSET_URL,
    },
    images: {
        remotePatterns: dynamicRemotePatterns,
    },
};

export default nextConfig;
