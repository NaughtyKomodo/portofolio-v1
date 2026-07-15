import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
      },
      {
        userAgent: [
          'GPTBot',
          'ChatGPT-User',
          'ClaudeBot',
          'Claude-Web',
          'Google-Extended',
          'PerplexityBot',
          'OAI-SearchBot',
          'facebookexternalhit'
        ],
        allow: '/',
      }
    ],
    sitemap: 'https://abidfaizsaladin.com/sitemap.xml',
  };
}
