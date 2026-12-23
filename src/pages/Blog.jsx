import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import SeoHelmet from '../components/common/SeoHelmet';
import { Search, ArrowRight, Clock, FileImage, BookOpen } from 'lucide-react';
import { articleAuthor, BLOG_POSTS } from '../data/blogData';
import AdBanner, { AD_SLOTS } from '../components/common/AdBanner';

export default function Blog() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = useMemo(() => {
    const set = new Set(BLOG_POSTS.map(p => p.category));
    return ['All', ...Array.from(set)];
  }, []);

  const filteredPosts = useMemo(() => {
    return BLOG_POSTS.filter(post => {
      const matchesCat = selectedCategory === 'All' || post.category === selectedCategory;
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch = !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.tags.some(t => t.toLowerCase().includes(q));
      return matchesCat && matchesSearch;
    });
  }, [searchQuery, selectedCategory]);

  const featuredPost = useMemo(() => {
    return BLOG_POSTS.find(p => p.featured) || BLOG_POSTS[0];
  }, []);

  const blogSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Blog',
        '@id': 'https://pdfora.nimradev.site/blog#blog',
        'name': 'PDFora Guides & Knowledge Base',
        'url': 'https://pdfora.nimradev.site/blog',
        'description': 'Practical guides, tutorials, and deep dives on PDF optimization, conversion, document security, and productivity.',
        'publisher': {
          '@type': 'Organization',
          'name': 'PDFora',
          'url': 'https://pdfora.nimradev.site',
          'logo': 'https://pdfora.nimradev.site/pdfora-logo.png'
        },
        'blogPost': BLOG_POSTS.map(p => ({
          '@type': 'BlogPosting',
          'headline': p.title,
          'url': `https://pdfora.nimradev.site/blog/${p.slug}`,
          'image': 'https://pdfora.nimradev.site/og-image.jpg',
          'datePublished': p.publishedAt,
          'dateModified': p.updatedAt,
          'description': p.excerpt,
          'author': articleAuthor(p)
        }))
      },
      {
        '@type': 'BreadcrumbList',
        'itemListElement': [
          { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': 'https://pdfora.nimradev.site/' },
          { '@type': 'ListItem', 'position': 2, 'name': 'Guides', 'item': 'https://pdfora.nimradev.site/blog' }
        ]
      }
    ]
  };

  return (
    <div className="pt-14 pb-16 min-h-screen bg-zinc-50/60 dark:bg-[#0D0D14] text-zinc-900 dark:text-white font-sans transition-colors">
      <SeoHelmet
        title="PDF Guides, Tutorials & Document Tips | PDFora"
        description="Explore expert guides, tutorials, and practical tips on PDF compression, format conversion, document security, OCR, and digital workflows."
        canonical="https://pdfora.nimradev.site/blog"
      >
        <script type="application/ld+json">
          {JSON.stringify(blogSchema)}
        </script>
      </SeoHelmet>

      <section className="guide-hero">
        <h1>PDF guides</h1>
        <p>Find the right settings for your documents, from scanned forms to spreadsheets.</p>
        <label className="tool-search">
          <Search size={20} aria-hidden />
          <input type="search" placeholder="Search guides by task or format" aria-label="Search guides"
            value={searchQuery} onChange={event => setSearchQuery(event.target.value)} />
        </label>
      </section>

      <div className="guide-library">
        <div className="guide-controls">
          <h2 aria-live="polite">{filteredPosts.length} {filteredPosts.length === 1 ? 'guide' : 'guides'}</h2>
          <select value={selectedCategory} onChange={event => setSelectedCategory(event.target.value)} aria-label="Filter guides by topic">
            {categories.map(cat => <option key={cat} value={cat}>{cat === 'All' ? 'All topics' : cat}</option>)}
          </select>
        </div>
        {!filteredPosts.length && (
          <div className="text-center py-12">
            <p>No guides match your search.</p>
            <button className="text-blue-600 mt-4 font-semibold" onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }}>Clear filters</button>
          </div>
        )}
        <div className="guide-grid">
          {filteredPosts.map(post => {
            const lead = post === featuredPost && !searchQuery.trim() && selectedCategory === 'All';
            return (
              <Link className={lead ? 'guide-entry lead-guide' : 'guide-entry'} key={post.slug} to={'/blog/' + post.slug}>
                {lead && <div className="guide-art" aria-hidden><FileImage size={92} strokeWidth={1.4} /><ArrowRight size={26} /><strong>PDF</strong></div>}
                <div className="guide-summary">
                  <span className="guide-topic"><BookOpen size={16} aria-hidden />{post.category}</span>
                  <h3>{post.seoTitle || post.title}</h3>
                  <p>{post.excerpt}</p>
                  <div className="guide-time"><Clock size={15} aria-hidden />{post.readTime}<ArrowRight size={19} aria-hidden /></div>
                </div>
              </Link>
            );
          })}
        </div>
        {selectedCategory === 'All' && !searchQuery.trim() && <AdBanner slot={AD_SLOTS.TOOL_BELOW_CONTENT} format="horizontal" className="max-w-5xl mx-auto my-10 px-4" />}
        <Link className="directory-link justify-center mt-8" to="/tools">Explore all 21 tools <ArrowRight size={18} /></Link>
      </div>
    </div>
  );
}
