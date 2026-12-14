import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { canonicalPath } from '../lib/seo';

export const prerender = true;

export const GET: APIRoute = async ({ site }) => {
  const paths = new Set(['/', '/beitragsrechner/', '/kalender/', '/sponsoren/', '/sitemap/']);
  for (const { id, data } of await getCollection('pages')) {
    const slug = data.permalink || id.replace(/\/index$/, '');
    paths.add(canonicalPath('/' + slug.replace(/^\/+/, '')));
  }
  const urls = Array.from(paths, path => {
    const url = new URL(path, site).href.replaceAll('&', '&amp;');
    return `  <url><loc>${url}</loc></url>`;
  });
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>`, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
