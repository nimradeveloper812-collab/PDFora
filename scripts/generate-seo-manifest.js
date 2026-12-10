import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { TOOLS } from '../src/data/toolsData.js';
import { CATEGORIES_DATA, getCategoryBreadcrumb } from '../src/data/categoriesData.js';
import { BLOG_POSTS } from '../src/data/blogData.js';
import { TRANSLATIONS } from '../src/data/translations.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const SITE_URL = 'https://pdfora.nimradev.site';
const DEFAULT_IMAGE = `${SITE_URL}/og-image.jpg`;

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function safeJsonLd(obj) {
  return JSON.stringify(obj).replace(/</g, '\\u003c');
}

function getCategorySeoCopy(tool) {
  const isDevTool = ['json-formatter', 'json-to-csv', 'qr-generator'].includes(tool.id);

  if (isDevTool) {
    return {
      appCategory: 'DeveloperApplication',
      overviewFallback: `${tool.name} by PDFora delivers fast, deterministic data formatting and code generation directly inside your web browser without exposing payloads or API schemas to third-party servers.`,
      overviewDetail: `Designed for software engineers, analysts, and digital creators, ${tool.name} handles UTF-8 text, structured payloads, and instant export with zero server persistence, zero sign-up friction, and complete compatibility across desktop and mobile browsers.`,
    };
  }
  if (tool.category === 'images') {
    return {
      appCategory: 'MultimediaApplication',
      overviewFallback: `${tool.name} by PDFora delivers rapid, high-precision image optimization and format conversion directly in your browser without watermarks or account walls.`,
      overviewDetail: `Whether preparing product photos for e-commerce, shrinking web graphics to boost Core Web Vitals, or converting modern formats like HEIC, WebP, and AVIF for universal compatibility, ${tool.name} preserves sharp visual fidelity and alpha transparency across desktop and mobile devices.`,
    };
  }
  if (tool.category === 'video' || tool.category === 'audio') {
    return {
      appCategory: 'MultimediaApplication',
      overviewFallback: `${tool.name} by PDFora provides fast, reliable audio and video transcoding and size optimization with zero watermarks and strict ephemeral file handling.`,
      overviewDetail: `Built for creators, educators, and social media workflows, ${tool.name} produces universally playable MP4, WebM, MP3, and WAV outputs compatible with iOS, Android, YouTube, and desktop media players — with automatic immediate deletion after download.`,
    };
  }
  return {
    appCategory: 'UtilitiesApplication',
    overviewFallback: `${tool.name} by PDFora provides instantaneous, high-fidelity document transformation directly inside your modern web browser without uploading sensitive contracts, resumes, or financial records to remote servers.`,
    overviewDetail: `Whether preparing multi-page PDF archives for academic submission, compressing slide decks for email delivery, or standardizing business invoices, ${tool.name} delivers clean output compliant with ISO 32000-1 PDF standards while keeping zero persistent copies on disk.`,
  };
}

function buildNavFooterHtml() {
  return `<header class="border-b border-slate-200 bg-white py-3 px-4">
    <nav aria-label="Primary navigation" class="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4 text-sm font-bold">
      <a href="/">PDFora</a>
      <div class="flex flex-wrap gap-4">
        <a href="/tools">All Tools</a>
        <a href="/blog">Guides</a>
        <a href="/about">About Us</a>
        <a href="/contact">Contact</a>
      </div>
    </nav>
  </header>`;
}

function buildFooterHtml() {
  return `<footer class="border-t border-slate-200 bg-slate-50 py-6 px-4 text-xs text-slate-600">
    <div class="max-w-7xl mx-auto flex flex-wrap justify-between gap-4">
      <p>© 2026 PDFora. Free, private online PDF &amp; media tools.</p>
      <nav aria-label="Footer navigation" class="flex flex-wrap gap-4">
        <a href="/tools">All Tools</a>
        <a href="/blog">Guides</a>
        <a href="/about">About</a>
        <a href="/contact">Contact</a>
        <a href="/privacy-policy">Privacy Policy</a>
        <a href="/terms-of-service">Terms of Service</a>
        <a href="/disclaimer">Disclaimer</a>
      </nav>
    </div>
  </footer>`;
}

function markdownToSimpleHtml(contentStr) {
  return String(contentStr || '')
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .slice(0, 60)
    .map((line) => {
      if (line.startsWith('## ')) return `<h2>${escapeHtml(line.slice(3))}</h2>`;
      if (line.startsWith('### ')) return `<h3>${escapeHtml(line.slice(4))}</h3>`;
      if (line.startsWith('- ') || line.startsWith('* ')) return `<p>• ${escapeHtml(line.slice(2).replace(/\*\*/g, ''))}</p>`;
      if (line.startsWith('|') || line === '---') return '';
      return `<p>${escapeHtml(line.replace(/\*\*/g, '').replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$1'))}</p>`;
    })
    .filter(Boolean)
    .join('\n');
}

function generateManifest() {
  const routes = {};
  const en = TRANSLATIONS.en;

  const homeFaqs = [
    { q: en.faq1q, a: en.faq1a },
    { q: en.faq2q, a: en.faq2a },
    { q: en.faq3q, a: en.faq3a },
    { q: en.faq4q, a: en.faq4a },
    { q: en.faq5q, a: en.faq5a },
  ];

  // 1. Homepage (/)
  routes['/'] = {
    title: 'PDFora — Free Online PDF Tools | Convert, Merge, Compress & Split',
    description: 'Fast, secure, and 100% free online PDF suite. Convert, compress, split, and merge files privately in your browser with zero server uploads.',
    keywords: 'PDF converter online, Word to PDF, Excel to PDF, compress PDF, merge PDF, split PDF, JPG to PDF, free PDF tools, PDF editor online',
    canonical: `${SITE_URL}/`,
    ogType: 'website',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebSite',
          '@id': `${SITE_URL}/#website`,
          name: 'PDFora',
          url: SITE_URL,
          description: 'Free online PDF suite for converting, merging, splitting, and compressing documents privately in your browser.',
          potentialAction: {
            '@type': 'SearchAction',
            target: `${SITE_URL}/tools?q={search_term_string}`,
            'query-input': 'required name=search_term_string',
          },
        },
        {
          '@type': 'WebApplication',
          '@id': `${SITE_URL}/#webapp`,
          name: 'PDFora',
          url: SITE_URL,
          image: DEFAULT_IMAGE,
          logo: `${SITE_URL}/pdfora-logo.png`,
          applicationCategory: 'UtilitiesApplication',
          operatingSystem: 'All (Windows, macOS, Linux, iOS, Android)',
          browserRequirements: 'HTML5, WebAssembly, JavaScript enabled',
          description: 'Free, privacy-first online PDF tools. Converts, merges, splits, and compresses documents locally inside browser memory sandbox without cloud uploads.',
          applicationSubCategory: 'PDF Converter & Editor',
          offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
          featureList: [
            'In-Browser WebAssembly Processing',
            'Zero Server Document Storage',
            'No Registration Required',
            'Word, Excel, PowerPoint & JPG conversions',
          ],
          provider: {
            '@type': 'Organization',
            name: 'PDFora',
            url: SITE_URL,
            logo: `${SITE_URL}/pdfora-logo.png`,
          },
        },
        {
          '@type': 'FAQPage',
          '@id': `${SITE_URL}/#faq`,
          mainEntity: homeFaqs.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a },
          })),
        },
      ],
    },
    ssrHtml: `${buildNavFooterHtml()}
      <main class="max-w-5xl mx-auto px-4 py-12 space-y-8">
        <section class="text-center space-y-3">
          <h1 class="text-3xl font-black">${escapeHtml(en.heroTitle)} ${escapeHtml(en.heroTitleHighlight)}</h1>
          <p class="text-base text-slate-600">${escapeHtml(en.heroDesc)}</p>
        </section>
        <section class="space-y-4">
          <h2 class="text-xl font-bold">Complete Free Tools Directory</h2>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            ${CATEGORIES_DATA.map((cat) => {
              const ids = cat.subcategories.flatMap((s) => s.toolIds);
              return `<div>
                <h3><a href="/tools?category=${escapeHtml(cat.id)}">${escapeHtml(cat.name)}</a></h3>
                <ul>${ids.map((id) => {
                  const t = TOOLS.find((x) => x.id === id);
                  return t ? `<li><a href="${escapeHtml(t.path)}">${escapeHtml(t.name)}</a></li>` : '';
                }).join('')}</ul>
              </div>`;
            }).join('\n')}
          </div>
        </section>
        <section class="space-y-3">
          <h2>${escapeHtml(en.faqTitle)}</h2>
          ${homeFaqs.map((f) => `<div><h3>${escapeHtml(f.q)}</h3><p>${escapeHtml(f.a)}</p></div>`).join('')}
        </section>
      </main>
      ${buildFooterHtml()}`,
  };

  // 2. All Tools (/tools)
  routes['/tools'] = {
    title: 'All Tools Directory — 70+ Free PDF & Media Tools | PDFora',
    description: 'Browse all 70+ free online PDF, document, image, video, audio, and developer tools organized by category on PDFora.',
    keywords: 'all PDF tools, free online file converters, PDF utilities directory, image converter, video compressor',
    canonical: `${SITE_URL}/tools`,
    ogType: 'website',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'CollectionPage',
          '@id': `${SITE_URL}/tools#collection`,
          name: 'All Online PDF, Image & Media Tools Directory — PDFora',
          url: `${SITE_URL}/tools`,
          description: 'Browse all 70+ free online PDF, document, image, video, audio, and developer tools organized by category on PDFora.',
          mainEntity: {
            '@type': 'ItemList',
            numberOfItems: TOOLS.length,
            itemListElement: TOOLS.slice(0, 30).map((tool, idx) => ({
              '@type': 'ListItem',
              position: idx + 1,
              name: tool.name,
              url: `${SITE_URL}${tool.path}`,
            })),
          },
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
            { '@type': 'ListItem', position: 2, name: 'All Tools', item: `${SITE_URL}/tools` },
          ],
        },
      ],
    },
    ssrHtml: `${buildNavFooterHtml()}
      <main class="max-w-5xl mx-auto px-4 py-12 space-y-6">
        <h1 class="text-2xl font-black">${escapeHtml(en.allToolsPageTitle)}</h1>
        <p>${escapeHtml(en.allToolsPageDesc)}</p>
        ${CATEGORIES_DATA.map((cat) => `
          <section>
            <h2>${escapeHtml(cat.name)}</h2>
            <p>${escapeHtml(cat.desc)}</p>
            <ul>
              ${cat.subcategories.flatMap((s) => s.toolIds).map((id) => {
                const t = TOOLS.find((x) => x.id === id);
                return t ? `<li><a href="${escapeHtml(t.path)}">${escapeHtml(t.name)}</a> — ${escapeHtml(t.shortDesc || t.description)}</li>` : '';
              }).join('')}
            </ul>
          </section>
        `).join('\n')}
      </main>
      ${buildFooterHtml()}`,
  };

  // 3. Blog Index (/blog)
  routes['/blog'] = {
    title: 'PDF Guides, Tutorials & Document Tips | PDFora',
    description: 'Explore expert guides, tutorials, and practical tips on PDF compression, format conversion, document security, OCR, and digital workflows.',
    keywords: 'PDF tutorials, how to compress PDF, merge PDF guide, OCR PDF guide, document productivity tips',
    canonical: `${SITE_URL}/blog`,
    ogType: 'website',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Blog',
          '@id': `${SITE_URL}/blog#blog`,
          name: 'PDFora Guides & Knowledge Base',
          url: `${SITE_URL}/blog`,
          description: 'Practical guides, tutorials, and deep dives on PDF optimization, conversion, document security, and productivity.',
          publisher: {
            '@type': 'Organization',
            name: 'PDFora',
            url: SITE_URL,
            logo: `${SITE_URL}/pdfora-logo.png`,
          },
          blogPost: BLOG_POSTS.map((p) => ({
            '@type': 'BlogPosting',
            headline: p.title,
            url: `${SITE_URL}/blog/${p.slug}`,
            image: DEFAULT_IMAGE,
            datePublished: p.publishedAt,
            dateModified: p.updatedAt,
            description: p.excerpt,
            author: { '@type': 'Person', name: p.author.name },
          })),
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
            { '@type': 'ListItem', position: 2, name: 'Guides', item: `${SITE_URL}/blog` },
          ],
        },
      ],
    },
    ssrHtml: `${buildNavFooterHtml()}
      <main class="max-w-5xl mx-auto px-4 py-12 space-y-6">
        <h1>PDF Guides, Tutorials &amp; Tips</h1>
        <p>In-depth, actionable tutorials on compressing, converting, merging, and protecting PDF files.</p>
        <ul>
          ${BLOG_POSTS.map((p) => `<li><article><h2><a href="/blog/${escapeHtml(p.slug)}">${escapeHtml(p.title)}</a></h2><p>${escapeHtml(p.excerpt)}</p></article></li>`).join('\n')}
        </ul>
      </main>
      ${buildFooterHtml()}`,
  };

  // 4. Blog Posts (/blog/:slug)
  for (const post of BLOG_POSTS) {
    const postPath = `/blog/${post.slug}`;
    const postUrl = `${SITE_URL}${postPath}`;
    routes[postPath] = {
      title: `${post.title} | PDFora`,
      description: post.excerpt,
      keywords: (post.tags || []).join(', '),
      canonical: postUrl,
      ogType: 'article',
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'BlogPosting',
            mainEntityOfPage: { '@type': 'WebPage', '@id': postUrl },
            headline: post.title,
            description: post.excerpt,
            image: DEFAULT_IMAGE,
            datePublished: post.publishedAt,
            dateModified: post.updatedAt,
            author: { '@type': 'Person', name: post.author.name, jobTitle: post.author.role },
            publisher: {
              '@type': 'Organization',
              name: 'PDFora',
              url: SITE_URL,
              logo: { '@type': 'ImageObject', url: `${SITE_URL}/pdfora-logo.png` },
            },
            keywords: (post.tags || []).join(', '),
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
              { '@type': 'ListItem', position: 2, name: 'Guides', item: `${SITE_URL}/blog` },
              { '@type': 'ListItem', position: 3, name: post.shortTitle || post.title, item: postUrl },
            ],
          },
        ],
      },
      ssrHtml: `${buildNavFooterHtml()}
        <main class="max-w-4xl mx-auto px-4 py-12 space-y-6">
          <nav aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/blog">Guides</a> / <span>${escapeHtml(post.shortTitle || post.title)}</span></nav>
          <article class="space-y-4">
            <h1>${escapeHtml(post.title)}</h1>
            <p>${escapeHtml(post.excerpt)}</p>
            ${post.toolLink ? `<p><a href="${escapeHtml(post.toolLink)}">Use ${escapeHtml(post.toolName || 'Tool')} Free</a></p>` : ''}
            ${markdownToSimpleHtml(post.content)}
          </article>
        </main>
        ${buildFooterHtml()}`,
    };
  }

  // 5. All 70 Tool Routes
  for (const tool of TOOLS) {
    const canonicalUrl = `${SITE_URL}${tool.path}`;
    const seoTitle = tool.metaTitle || `${tool.name} Online — Free, Fast & Private | PDFora`;
    const seoDesc = tool.metaDescription || `${tool.description} 100% free online utility with private processing and zero watermarks.`;
    const h1Title = tool.h1Title || tool.name;
    const breadcrumbInfo = getCategoryBreadcrumb(tool.id);
    const categoryUrl = `${SITE_URL}/tools?category=${breadcrumbInfo.categoryId}`;
    const seoCopy = getCategorySeoCopy(tool);

    const relatedTools = (tool.relatedToolIds && tool.relatedToolIds.length > 0)
      ? tool.relatedToolIds.map((id) => TOOLS.find((t) => t.id === id)).filter(Boolean)
      : TOOLS.filter((t) => t.id !== tool.id).slice(0, 4);

    const graph = [
      {
        '@type': 'WebApplication',
        name: `${tool.name} - PDFora`,
        url: canonicalUrl,
        image: DEFAULT_IMAGE,
        screenshot: DEFAULT_IMAGE,
        description: seoDesc,
        applicationCategory: seoCopy.appCategory,
        operatingSystem: 'All',
        browserRequirements: 'Requires JavaScript and HTML5 support',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        creator: { '@type': 'Organization', name: 'PDFora', url: SITE_URL },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: breadcrumbInfo.category, item: categoryUrl },
          { '@type': 'ListItem', position: 3, name: tool.name, item: canonicalUrl },
        ],
      },
    ];

    if (tool.steps && tool.steps.length > 0) {
      graph.push({
        '@type': 'HowTo',
        name: `How to use ${tool.name} online with PDFora`,
        description: `Follow these simple steps to use ${tool.name} for free in your browser with complete privacy.`,
        step: tool.steps.map((stepText, idx) => ({
          '@type': 'HowToStep',
          position: idx + 1,
          name: `Step ${idx + 1}`,
          text: stepText,
          url: `${canonicalUrl}#step-${idx + 1}`,
        })),
      });
    }

    if (tool.faqs && tool.faqs.length > 0) {
      graph.push({
        '@type': 'FAQPage',
        mainEntity: tool.faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      });
    }

    routes[tool.path] = {
      title: seoTitle,
      description: seoDesc,
      keywords: (tool.primaryKeywords || []).join(', '),
      canonical: canonicalUrl,
      ogType: 'website',
      jsonLd: { '@context': 'https://schema.org', '@graph': graph },
      ssrHtml: `${buildNavFooterHtml()}
        <main class="max-w-4xl mx-auto px-4 py-12 space-y-6">
          <nav aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/tools?category=${escapeHtml(breadcrumbInfo.categoryId)}">${escapeHtml(breadcrumbInfo.category)}</a> / <span>${escapeHtml(tool.name)}</span></nav>
          <section class="text-center space-y-2">
            <h1>${escapeHtml(h1Title)}</h1>
            <p>${escapeHtml(tool.description)}</p>
          </section>
          <section class="space-y-2">
            <h2>About ${escapeHtml(tool.name)} &amp; How It Works</h2>
            <p>${escapeHtml(tool.overview || seoCopy.overviewFallback)}</p>
            <p>${escapeHtml(seoCopy.overviewDetail)}</p>
          </section>
          ${tool.steps?.length ? `<section><h2>How to Use ${escapeHtml(tool.name)}</h2><ol>${tool.steps.map((s) => `<li>${escapeHtml(s)}</li>`).join('')}</ol></section>` : ''}
          ${tool.faqs?.length ? `<section><h2>Frequently Asked Questions</h2>${tool.faqs.map((f) => `<div><h3>${escapeHtml(f.q)}</h3><p>${escapeHtml(f.a)}</p></div>`).join('')}</section>` : ''}
          <section>
            <h3>Explore Related Tools</h3>
            <ul>${relatedTools.map((r) => `<li><a href="${escapeHtml(r.path)}">${escapeHtml(r.name)}</a> — ${escapeHtml(r.shortDesc || r.description)}</li>`).join('')}</ul>
          </section>
        </main>
        ${buildFooterHtml()}`,
    };
  }

  // 6. Core Trust & Institutional Pages
  routes['/about'] = {
    title: 'About Us — PDFora | Free & Private In-Browser Document Suite',
    description: 'Learn about PDFora — a fast, 100% private in-browser document suite built by Nimra and the engineering team. Discover our privacy architecture and mission.',
    keywords: 'about PDFora, privacy-first PDF tools, in-browser WebAssembly PDF',
    canonical: `${SITE_URL}/about`,
    ogType: 'website',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'AboutPage',
          '@id': `${SITE_URL}/about#about`,
          name: 'About PDFora — Privacy-First Document & File Productivity Platform',
          url: `${SITE_URL}/about`,
          description: 'Learn about PDFora, our privacy-first in-browser document processing architecture, our mission, and the engineering team behind the platform.',
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
            { '@type': 'ListItem', position: 2, name: 'About Us', item: `${SITE_URL}/about` },
          ],
        },
      ],
    },
    ssrHtml: `${buildNavFooterHtml()}
      <main class="max-w-4xl mx-auto px-4 py-12 space-y-4">
        <h1>About PDFora</h1>
        <p>PDFora is a free, privacy-first in-browser document and media productivity suite processing files locally via WebAssembly without cloud file storage.</p>
        <p><a href="/tools">Browse All Tools</a> | <a href="/contact">Contact Support</a></p>
      </main>
      ${buildFooterHtml()}`,
  };

  routes['/contact'] = {
    title: 'Contact & Support — PDFora | Help Desk & Inquiries',
    description: 'Need assistance with PDFora? Contact our support team directly via email or our secure contact form. We respond within 24-48 business hours.',
    keywords: 'PDFora contact, PDF tool support, help desk',
    canonical: `${SITE_URL}/contact`,
    ogType: 'website',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'ContactPage',
          '@id': `${SITE_URL}/contact#contact`,
          name: 'Contact & Support — PDFora',
          url: `${SITE_URL}/contact`,
          description: 'Contact the PDFora support and engineering team for assistance, technical help, bug reports, and feedback.',
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
            { '@type': 'ListItem', position: 2, name: 'Contact', item: `${SITE_URL}/contact` },
          ],
        },
      ],
    },
    ssrHtml: `${buildNavFooterHtml()}
      <main class="max-w-4xl mx-auto px-4 py-12 space-y-4">
        <h1>Contact &amp; Support</h1>
        <p>Reach out to our support team at contact@nimradev.site for bug reports, feature ideas, or privacy questions.</p>
      </main>
      ${buildFooterHtml()}`,
  };

  routes['/privacy-policy'] = {
    title: 'Privacy Policy — PDFora | Secure & In-Browser PDF Suite',
    description: 'Read the PDFora Privacy Policy. Learn how our in-browser client-side engine ensures 100% private file processing with zero server file storage.',
    keywords: 'PDFora privacy policy, GDPR, CCPA, zero server file storage',
    canonical: `${SITE_URL}/privacy-policy`,
    ogType: 'website',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebPage',
          '@id': `${SITE_URL}/privacy-policy#webpage`,
          name: 'Privacy Policy — PDFora',
          url: `${SITE_URL}/privacy-policy`,
          description: 'Read the PDFora Privacy Policy covering client-side file processing, zero server file storage, cookies, and data protection.',
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
            { '@type': 'ListItem', position: 2, name: 'Privacy Policy', item: `${SITE_URL}/privacy-policy` },
          ],
        },
      ],
    },
    ssrHtml: `${buildNavFooterHtml()}
      <main class="max-w-4xl mx-auto px-4 py-12 space-y-4">
        <h1>Privacy Policy</h1>
        <p>PDFora processes standard document tools locally inside your browser sandbox with zero permanent server file storage.</p>
      </main>
      ${buildFooterHtml()}`,
  };

  routes['/terms-of-service'] = {
    title: 'Terms of Service — PDFora | Free Online PDF Suite',
    description: 'Review the Terms of Service for PDFora. Free, secure, and in-browser online PDF conversion and management utilities.',
    keywords: 'PDFora terms of service, legal terms',
    canonical: `${SITE_URL}/terms-of-service`,
    ogType: 'website',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebPage',
          '@id': `${SITE_URL}/terms-of-service#webpage`,
          name: 'Terms of Service — PDFora',
          url: `${SITE_URL}/terms-of-service`,
          description: 'Review the Terms of Service governing fair and lawful use of PDFora online PDF, image, video, and audio utilities.',
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
            { '@type': 'ListItem', position: 2, name: 'Terms of Service', item: `${SITE_URL}/terms-of-service` },
          ],
        },
      ],
    },
    ssrHtml: `${buildNavFooterHtml()}
      <main class="max-w-4xl mx-auto px-4 py-12 space-y-4">
        <h1>Terms of Service</h1>
        <p>Review the terms governing fair and lawful use of PDFora online tools.</p>
      </main>
      ${buildFooterHtml()}`,
  };

  routes['/disclaimer'] = {
    title: 'Disclaimer — PDFora | Terms & Limitations',
    description: "Read PDFora's full disclaimer covering file processing accuracy, limitation of liability, third-party advertising, copyright responsibility, and professional advice limitations.",
    keywords: 'PDFora disclaimer, limitation of liability',
    canonical: `${SITE_URL}/disclaimer`,
    ogType: 'website',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebPage',
          '@id': `${SITE_URL}/disclaimer#webpage`,
          name: 'Disclaimer — PDFora',
          url: `${SITE_URL}/disclaimer`,
          description: "Read PDFora's disclaimer covering client-side file processing accuracy, limitation of liability, and copyright responsibilities.",
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
            { '@type': 'ListItem', position: 2, name: 'Disclaimer', item: `${SITE_URL}/disclaimer` },
          ],
        },
      ],
    },
    ssrHtml: `${buildNavFooterHtml()}
      <main class="max-w-4xl mx-auto px-4 py-12 space-y-4">
        <h1>Disclaimer</h1>
        <p>General disclaimer covering client-side file processing accuracy and copyright responsibilities on PDFora.</p>
      </main>
      ${buildFooterHtml()}`,
  };

  const redirects = {
    '/all-tools': '/tools',
    '/guides': '/blog',
    '/remove-pages': '/remove-pages-pdf',
    '/compress-image': '/image-compressor',
    '/remove-bg': '/image-background-remover',
    '/privacy': '/privacy-policy',
    '/terms': '/terms-of-service',
    '/terms-and-conditions': '/terms-of-service',
    '/terms-conditions': '/terms-of-service',
    '/tos': '/terms-of-service',
    '/about-us': '/about',
    '/support': '/contact',
    '/contact-us': '/contact',
    '/help': '/contact',
    '/faq': '/contact',
    '/faqs': '/contact',
  };

  for (const tool of TOOLS) {
    redirects[`/tools${tool.path}`] = tool.path;
  }

  const outDir = path.join(__dirname, '../dist/.seo');
  fs.mkdirSync(outDir, { recursive: true });
  const outPath = path.join(outDir, 'seo-manifest.json');
  fs.writeFileSync(outPath, JSON.stringify({ routes, redirects }), 'utf-8');
  console.log(`Generated dist/.seo/seo-manifest.json with ${Object.keys(routes).length} canonical routes and ${Object.keys(redirects).length} 301 redirects.`);
}

generateManifest();
