import { DIRECTORY_TITLE, DIRECTORY_DESCRIPTION, formatChoices, taskChoices, SITE_URL, DEFAULT_IMAGE, HOME_TITLE, HOME_DESCRIPTION, guideSlugFor, toolSchema } from '../src/data/seo.js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { TOOLS } from '../src/data/toolsData.js';
import { CATEGORIES_DATA, getCategoryBreadcrumb } from '../src/data/categoriesData.js';
import { articleAuthor, BLOG_POSTS, getRelatedBlogPosts } from '../src/data/blogData.js';
import { TRANSLATIONS } from '../src/data/translations.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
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
      <p>© 2026 PDFora. Free, private online PDF tools.</p>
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

function inlineMarkdown(text) {
  return escapeHtml(text)
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\[([^\]]+)\]\((\/[a-z0-9/-]+)\)/gi, '<a href="$2">$1</a>');
}

function markdownToSimpleHtml(content) {
  const lines = content.split('\n').map(line => line.trim());
  const html = [];
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (!line || line === '---') continue;
    if (line.startsWith('|')) {
      const rows = [];
      while (lines[i]?.startsWith('|')) {
        const cells = lines[i++].split('|').slice(1, -1).map(cell => cell.trim());
        if (cells.every(cell => /^:?-+:?$/.test(cell))) continue;
        const tag = rows.length ? 'td' : 'th';
        rows.push('<tr>' + cells.map(cell => '<' + tag + '>' + inlineMarkdown(cell) + '</' + tag + '>').join('') + '</tr>');
      }
      i--;
      html.push('<table>' + rows.join('') + '</table>');
      continue;
    }
    const heading = line.match(/^(#{1,3}) (.+)/);
    const tag = heading ? 'h' + Math.max(2, heading[1].length) : 'p';
    html.push('<' + tag + '>' + inlineMarkdown(heading ? heading[2] : line.replace(/^[-*] /, '• ')) + '</' + tag + '>');
  }
  return html.join('\n');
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
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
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
          description: HOME_DESCRIPTION,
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
          description: HOME_DESCRIPTION,
          applicationSubCategory: 'PDF Converter & Editor',
          offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
          featureList: [
            'In-Browser WebAssembly Processing',
            'Local PDF merging and splitting',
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
          <nav aria-label="Popular guides">
            <a href="/blog/pdf-under-200-kb-for-online-forms">Check PDF size</a>
            <a href="/blog/urdu-pdf-to-text-ocr">Urdu OCR</a>
            <a href="/jpg-to-pdf">Photos to PDF</a>
          </nav>
          <section><h2>Which PDF settings should you use?</h2>
            ${formatChoices.map(({title,text,path,label}) => `<article><h3>${escapeHtml(title)}</h3><p>${escapeHtml(text)}</p><a href="${escapeHtml(path)}">${escapeHtml(label)}</a></article>`).join('')}
          </section>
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
        <section>
          <h2>PDF guides for common tasks</h2>
          <ul>${taskChoices.map(choice => '<li><a href="/blog/' + guideSlugFor(choice.tool) + '">' +
            escapeHtml(choice.title) + '</a></li>').join('')}</ul>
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
    title: DIRECTORY_TITLE,
    description: DIRECTORY_DESCRIPTION,
    keywords: 'all PDF tools, free online PDF converters, PDF utilities directory, merge PDF, compress PDF',
    canonical: `${SITE_URL}/tools`,
    ogType: 'website',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'CollectionPage',
          '@id': `${SITE_URL}/tools#collection`,
          name: 'All Online PDF Tools Directory — PDFora',
          url: `${SITE_URL}/tools`,
          description: DIRECTORY_DESCRIPTION,
          mainEntity: {
            '@type': 'ItemList',
            numberOfItems: TOOLS.length,
            itemListElement: TOOLS.map((tool, idx) => ({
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
        <section><h2>Which PDF tool should I use?</h2>
          ${taskChoices.map(choice => {
            const tool = TOOLS.find(item => item.id === choice.tool);
            return '<article><h3><a href="' + tool.path + '">' + escapeHtml(choice.title) +
              '</a></h3><p>' + escapeHtml(choice.tip) + '</p><a href="/blog/' +
              guideSlugFor(tool.id) + '">' + escapeHtml(choice.guide) + '</a></article>';
          }).join('')}
        </section>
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
            author: articleAuthor(p),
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
      title: `${post.seoTitle || post.title} | PDFora`,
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
            author: articleAuthor(post),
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
          <section><h2>Related guides</h2><ul>${getRelatedBlogPosts(post.slug, 3).map(item => `<li><a href="/blog/${escapeHtml(item.slug)}">${escapeHtml(item.title)}</a></li>`).join("")}</ul></section>
        </main>
        ${buildFooterHtml()}`,
    };
  }

  // 5. Tool routes
  for (const tool of TOOLS) {
    const canonicalUrl = `${SITE_URL}${tool.path}`;
    const seoTitle = tool.metaTitle || `${tool.name} Online — Free, Fast & Private | PDFora`;
    const seoDesc = tool.metaDescription || `${tool.description} 100% free online utility with private processing and zero watermarks.`;
    const h1Title = tool.h1Title || tool.name;
    const breadcrumbInfo = getCategoryBreadcrumb(tool.id);

    const relatedTools = (tool.relatedToolIds && tool.relatedToolIds.length > 0)
      ? tool.relatedToolIds.map((id) => TOOLS.find((t) => t.id === id)).filter(Boolean)
      : TOOLS.filter((t) => t.id !== tool.id).slice(0, 4);

    const guide = BLOG_POSTS.find(post => post.slug === guideSlugFor(tool.id));

    routes[tool.path] = {
      title: seoTitle,
      description: seoDesc,
      keywords: (tool.primaryKeywords || []).join(', '),
      canonical: canonicalUrl,
      ogType: 'website',
      jsonLd: toolSchema(tool, breadcrumbInfo),
      ssrHtml: `${buildNavFooterHtml()}
        <main class="max-w-4xl mx-auto px-4 py-12 space-y-6">
          <nav aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/tools?category=${escapeHtml(breadcrumbInfo.categoryId)}">${escapeHtml(breadcrumbInfo.category)}</a> / <span>${escapeHtml(tool.name)}</span></nav>
          <section class="text-center space-y-2">
            <h1>${escapeHtml(h1Title)}</h1>
            <p>${escapeHtml(tool.description)}</p>
          </section>
          <section class="space-y-2">
            <h2>About ${escapeHtml(tool.name)} &amp; How It Works</h2>
            <p>${escapeHtml(tool.overview || tool.description)}</p>
            <p>${escapeHtml(tool.usageTip)}</p>
          </section>
          ${tool.steps?.length ? `<section><h2>How to Use ${escapeHtml(tool.name)}</h2><ol>${tool.steps.map((s, i) => `<li id="step-${i + 1}">${escapeHtml(s)}</li>`).join('')}</ol></section>` : ''}
          ${tool.faqs?.length ? `<section><h2>Frequently Asked Questions</h2>${tool.faqs.map((f) => `<div><h3>${escapeHtml(f.q)}</h3><p>${escapeHtml(f.a)}</p></div>`).join('')}</section>` : ''}
          <section>
            <p><a href="/blog/${escapeHtml(guide.slug)}">${escapeHtml(guide.shortTitle || guide.title)}</a></p>
            <h2>Explore Related Tools</h2>
            <ul>${relatedTools.map((r) => `<li><a href="${escapeHtml(r.path)}">${escapeHtml(r.name)}</a> — ${escapeHtml(r.shortDesc || r.description)}</li>`).join('')}</ul>
          </section>
        </main>
        ${buildFooterHtml()}`,
    };
  }

  // 6. Core Trust & Institutional Pages
  routes['/about'] = {
    title: 'About PDFora | Free PDF Tools and File Processing',
    description: 'Meet the team behind PDFora and learn how the free PDF tools work, which conversions use LibreOffice and how files are handled.',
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
        <p>PDFora offers 21 free tools for working with PDFs. Most run locally in your browser. Word, Excel and PowerPoint to PDF use temporary LibreOffice processing on the server.</p>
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
    description: 'Read the PDFora Privacy Policy. Learn which tools process files locally and when temporary server processing is used.',
    keywords: 'PDFora privacy policy, temporary Office conversions, cookie settings',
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
          description: 'Read how PDFora handles files, temporary Office conversions, analytics and cookies.',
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
        <p>Most tools run in your browser. Office to PDF conversions use temporary server processing. Read how PDFora handles uploaded files, analytics and cookies.</p>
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
