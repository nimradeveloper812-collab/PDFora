import fs from 'node:fs';
import { TOOLS } from '../src/data/toolsData.js';
import { BLOG_POSTS } from '../src/data/blogData.js';
import { SITE_URL } from '../src/data/seo.js';

const pages = [
  ...['/', '/tools', '/blog', '/about', '/contact', '/privacy-policy', '/terms-of-service', '/disclaimer'].map(path => ({ path })),
  ...TOOLS.map(({ path }) => ({ path })),
  ...BLOG_POSTS.map(post => ({ path: '/blog/' + post.slug, modified: post.updatedAt || post.publishedAt })),
];
if (new Set(pages.map(page => page.path)).size !== pages.length) throw Error('Duplicate sitemap entry');

const entries = pages.map(({ path, modified }) => {
  const url = new URL(path, SITE_URL).href.replaceAll('&', '&amp;');
  const date = modified ? '<lastmod>' + modified + '</lastmod>' : '';
  return '  <url><loc>' + url + '</loc>' + date + '</url>';
});
const xml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...entries, '</urlset>', '',
].join('\n');
fs.writeFileSync(new URL('../public/sitemap.xml', import.meta.url), xml);
if (fs.existsSync(new URL('../dist/', import.meta.url))) fs.writeFileSync(new URL('../dist/sitemap.xml', import.meta.url), xml);
console.log('Generated sitemap with ' + pages.length + ' canonical URLs.');
