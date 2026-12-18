import { HOME_TITLE, HOME_DESCRIPTION, formatChoices, taskChoices, guideSlugFor } from '../data/seo';
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import SeoHelmet from '../components/common/SeoHelmet';
import {
  Search, ArrowRight, ShieldCheck, Zap, ChevronDown, CheckCircle, X
} from 'lucide-react';
import { TOOLS } from '../data/toolsData';
import { CATEGORIES_DATA } from '../data/categoriesData';
import { useLanguage } from '../context/LanguageContext';
import AdBanner, { AD_SLOTS } from '../components/common/AdBanner';
import ToolCard from '../components/common/ToolCard';

const popular = ['merge-pdf', 'split-pdf', 'compress-pdf', 'pdf-to-word',
  'word-to-pdf', 'jpg-to-pdf', 'pdf-to-excel', 'pdf-to-text'];
const normalize = value => value.toLowerCase().replace(/(\d)\s*kb/g, '$1kb').trim();

export default function Home() {
  const [category, setCategory] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [openFaq, setOpenFaq] = useState(null);
  const { t, lang } = useLanguage();
  const active = CATEGORIES_DATA.find(cat => cat.id === category);
  const ids = active?.subcategories.flatMap(sub => sub.toolIds) || popular;
  const terms = normalize(searchQuery).split(/\s+/);
  const results = searchQuery.trim() ? TOOLS.filter(tool => {
    const categories = CATEGORIES_DATA.flatMap(cat => cat.subcategories
      .filter(sub => sub.toolIds.includes(tool.id)).map(sub => [cat.name, t(cat.id), sub.name].join(' ')));
    const text = normalize([tool.name, t(tool), tool.shortDesc, tool.description,
      taskChoices.find(item => item.tool === tool.id)?.title, ...categories,
      ...(tool.primaryKeywords || [])].join(' '));
    return terms.every(term => text.includes(term));
  }) : ids.map(id => TOOLS.find(tool => tool.id === id)).filter(Boolean);

  const faqs = [
    { q: t('faq1q'), a: t('faq1a') },
    { q: t('faq2q'), a: t('faq2a') },
    { q: t('faq3q'), a: t('faq3a') },
    { q: t('faq4q'), a: t('faq4a') },
    { q: t('faq5q'), a: t('faq5a') },
  ];

  const homeSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': 'https://pdfora.nimradev.site/#website',
        'name': 'PDFora',
        'url': 'https://pdfora.nimradev.site',
        'description': HOME_DESCRIPTION,
        'potentialAction': {
          '@type': 'SearchAction',
          'target': 'https://pdfora.nimradev.site/tools?q={search_term_string}',
          'query-input': 'required name=search_term_string'
        }
      },
      {
        '@type': 'WebApplication',
        '@id': 'https://pdfora.nimradev.site/#webapp',
        'name': 'PDFora',
        'url': 'https://pdfora.nimradev.site',
        'image': 'https://pdfora.nimradev.site/og-image.jpg',
        'logo': 'https://pdfora.nimradev.site/pdfora-logo.png',
        'applicationCategory': 'UtilitiesApplication',
        'operatingSystem': 'All (Windows, macOS, Linux, iOS, Android)',
        'browserRequirements': 'HTML5, WebAssembly, JavaScript enabled',
        'description': HOME_DESCRIPTION,
        'applicationSubCategory': 'PDF Converter & Editor',
        'offers': {
          '@type': 'Offer',
          'price': '0',
          'priceCurrency': 'USD'
        },
        'featureList': [
          'In-Browser WebAssembly Processing',
          'Local PDF merging and splitting',
          'No Registration Required',
          'Word, Excel, PowerPoint & JPG conversions'
        ],
        'provider': {
          '@type': 'Organization',
          'name': 'PDFora',
          'url': 'https://pdfora.nimradev.site',
          'logo': 'https://pdfora.nimradev.site/pdfora-logo.png'
        }
      },
      {
        '@type': 'FAQPage',
        '@id': 'https://pdfora.nimradev.site/#faq',
        'mainEntity': faqs.map(f => ({
          '@type': 'Question',
          'name': f.q,
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': f.a
          }
        }))
      }
    ]
  };

  return (
    <div className="min-h-screen pt-14 font-sans bg-white dark:bg-[#0D0D14] text-zinc-900 dark:text-white transition-colors">
      <SeoHelmet
        title={HOME_TITLE}
        description={HOME_DESCRIPTION}
        keywords="PDF converter online, Word to PDF, Excel to PDF, compress PDF, merge PDF, split PDF, JPG to PDF, free PDF tools, PDF editor online"
        canonical="https://pdfora.nimradev.site/"
      >
        <script type="application/ld+json">
          {JSON.stringify(homeSchema)}
        </script>
      </SeoHelmet>

      <section className="pdf-hero">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between">
          <div className="hero-copy">
            <h1>{t('heroTitle')} <span>{t('heroTitleHighlight')}</span></h1>
            <p>{t('heroDesc')}</p>
            <form className="tool-search" role="search" onSubmit={event => {
              event.preventDefault();
              document.getElementById('tool-list').focus();
            }}>
              <Search aria-hidden size={21} />
              <input value={searchQuery} onChange={event => setSearchQuery(event.target.value)}
                placeholder={t('searchToolsHero')} aria-label="Search tools" />
              {searchQuery && <button type="button" aria-label={t('clearSearch')} onClick={() => setSearchQuery('')}><X size={18} /></button>}
              <button type="submit" aria-label={t('exploreTools')}><ArrowRight className="rtl:rotate-180" size={21} /></button>
            </form>
            <div className="hero-note"><ShieldCheck size={17} aria-hidden />{t('heroBadge')}</div>
          </div>
          <img className="hidden md:block w-[42%]" src="/pdf-workspace.svg" width="540" height="350" alt="" />
        </div>
      </section>

      <section id="tool-list" tabIndex={-1} className="max-w-7xl mx-auto px-5 sm:px-8 py-9 scroll-mt-20">
        <div className="flex flex-wrap justify-between items-center gap-3 mb-5">
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight" aria-live="polite">
            {searchQuery.trim() ? results.length + ' ' + t('searchResults') + ' “' + searchQuery + '”'
              : active ? t(category) : t('popularTools')}
          </h2>
          <div className="flex items-center gap-4 sm:gap-6 text-sm font-semibold">
            {searchQuery.trim() ? (
              <button type="button" onClick={() => setSearchQuery('')}>{t('clearSearch')}</button>
            ) : (
              <label className="relative flex items-center">
                <select className="category-picker" aria-label={t('toolCategories')} value={category} onChange={event => setCategory(event.target.value)}>
                  <option value="">{category ? t('popularTools') : t('toolsCategories')}</option>
                  {CATEGORIES_DATA.map(cat => <option value={cat.id} key={cat.id}>{t(cat.id)}</option>)}
                </select>
                <ChevronDown size={15} className="absolute end-3 pointer-events-none" />
              </label>
            )}
            <Link className="text-blue-600 dark:text-blue-400 inline-flex items-center gap-2 hover:underline" to="/tools">
              {t('viewAllTools')} <ArrowRight size={16} className="rtl:rotate-180" />
            </Link>
          </div>
        </div>
        {!results.length && <p className="py-8">{t('noToolsFound')}</p>}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          {results.map(tool => <ToolCard key={tool.id} tool={tool} />)}
        </div>
      </section>

      {/* ── 4. TRUST SECTION ─────────────────── */}
      <section className="py-8 bg-slate-50/80 dark:bg-[#0D0D14] border-t border-slate-200 dark:border-[#2A2E45]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white text-center">{t('whyPdfora')}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
            {[
              { icon: CheckCircle, iconCls: 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 border-emerald-100 dark:border-emerald-900', titleKey: 'trust100Free', descKey: 'trust100FreeDesc' },
              { icon: ShieldCheck, iconCls: 'bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 border-blue-100 dark:border-blue-900', titleKey: 'trustPrivate', descKey: 'trustPrivateDesc' },
              { icon: Zap, iconCls: 'bg-sky-50 dark:bg-sky-950/60 text-sky-600 dark:text-sky-400 border-sky-100 dark:border-sky-900', titleKey: 'trustFast', descKey: 'trustFastDesc' },
            ].map(({ icon: Icon, iconCls, titleKey, descKey }) => (
              <div key={titleKey} className="p-4 rounded-xl bg-white dark:bg-[#141622] border border-slate-200/80 dark:border-[#2A2E45] flex items-start gap-3.5 shadow-2xs">
                <div className={`w-9 h-9 rounded-lg flex items-center justify-center border shrink-0 ${iconCls}`}>
                  <Icon className="w-4.5 h-4.5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">{t(titleKey)}</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5 leading-relaxed">{t(descKey)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 5. HOW TO USE SECTION ─────────────────── */}
      {!searchQuery.trim() && (
        <AdBanner slot={AD_SLOTS.HOME_HORIZONTAL} format="horizontal" className="max-w-5xl mx-auto my-10 px-4" />
      )}
      <section className="py-10 bg-white dark:bg-[#141622] border-t border-slate-200 dark:border-[#2A2E45]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-center mb-6 text-slate-900 dark:text-white">Which PDF settings should you use?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {formatChoices.map(({ title, text, path, label }) => (
              <article key={path} className="flex flex-col p-5 rounded-xl bg-slate-50 dark:bg-[#1B1E2E] border border-slate-200 dark:border-[#2A2E45]">
                <h3 className="font-bold text-slate-900 dark:text-white">{title}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed my-3">{text}</p>
                <Link to={path} className="mt-auto text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline">{label}</Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── 6. CRAWLABLE ALL-TOOLS QUICK DIRECTORY ─────────────────── */}
      <section className="py-8 bg-slate-50/70 dark:bg-[#0D0D14] border-t border-slate-200 dark:border-[#2A2E45]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Complete Free PDF Tools Directory</h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">Direct access to every PDF organization, conversion, compression, and security tool on PDFora.</p>
            </div>
            <Link to="/tools" className="text-sm font-bold text-blue-600 dark:text-blue-400 hover:underline inline-flex items-center gap-1 shrink-0">
              <span>Browse by Category</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CATEGORIES_DATA.map(cat => {
              const catToolIds = cat.subcategories.flatMap(sub => sub.toolIds);
              return (
                <div key={cat.id} className="p-4 rounded-xl bg-white dark:bg-[#141622] border border-slate-200 dark:border-[#2A2E45] space-y-2">
                  <h3 className="text-sm font-extrabold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                    <Link to={`/tools?category=${cat.id}`} className="hover:underline">
                      {t(cat.id) || cat.name}
                    </Link>
                  </h3>
                  <ul className="grid grid-cols-1 gap-1 text-sm text-slate-600 dark:text-slate-300">
                    {catToolIds.map(tId => {
                      const tool = TOOLS.find(x => x.id === tId);
                      if (!tool) return null;
                      return (
                        <li key={tool.id}>
                          <Link to={tool.path} className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors block truncate py-0.5">
                            {t(tool)}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {lang === 'en' && !searchQuery.trim() && (
        <section className="max-w-5xl mx-auto px-4 py-8">
          <h2 className="text-lg font-bold text-center mb-4">PDF guides for common tasks</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {taskChoices.map(choice => (
              <Link key={choice.tool} to={'/blog/' + guideSlugFor(choice.tool)}
                className="rounded-xl border border-slate-200 dark:border-slate-700 p-4 text-sm font-bold text-blue-700 dark:text-blue-300 hover:underline">
                {choice.title}
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* ── 7. FAQ SECTION ─────────────────── */}
      <section className="py-8 max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-4">
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">{t('faqTitle')}</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">{t('faqSubtitle')}</p>
        </div>
        <div className="space-y-2">
          {faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={idx}
                className={`rounded-xl border transition-all overflow-hidden bg-white dark:bg-[#141622] ${
                  isOpen ? 'border-blue-500 shadow-sm' : 'border-slate-200 dark:border-[#2A2E45]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full px-4 py-3 text-left flex items-center justify-between gap-3 cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span className={`text-sm font-bold ${isOpen ? 'text-blue-600 dark:text-blue-400' : 'text-slate-900 dark:text-white'}`}>
                    {faq.q}
                  </span>
                  <ChevronDown className={`w-3.5 h-3.5 shrink-0 transition-transform ${isOpen ? 'rotate-180 text-blue-600 dark:text-blue-400' : 'text-slate-400'}`} />
                </button>
                <div className={isOpen ? 'px-4 pb-3 pt-1 text-sm text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-[#2A2E45]' : 'hidden'}>
                  {faq.a}
                </div>
              </div>
            );
          })}
        </div>
      </section>

    </div>
  );
}
