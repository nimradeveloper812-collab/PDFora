import { HOME_TITLE, HOME_DESCRIPTION, taskChoices, guideSlugFor } from '../data/seo';
import React, { useState, useRef, useMemo } from 'react';
import { Link } from 'react-router-dom';
import SeoHelmet from '../components/common/SeoHelmet';
import {
  FileText, Search, Sparkles, ArrowRight, ShieldCheck, Zap,
  ChevronDown, Layers, ArrowRightLeft, Edit3, Minimize2, Cpu,
  CheckCircle, X, ChevronRight
} from 'lucide-react';
import { TOOLS } from '../data/toolsData';
import { CATEGORIES_DATA } from '../data/categoriesData';
import { useLanguage } from '../context/LanguageContext';
import AdBanner, { AD_SLOTS } from '../components/common/AdBanner';



const iconComponentMap = {
  Layers, ArrowRightLeft, Edit3, ShieldCheck, Minimize2, Cpu, FileText
};

export default function Home() {
  const [selectedCatId, setSelectedCatId] = useState('pdf-organization');
  const [searchQuery, setSearchQuery]     = useState('');
  const [openFaq, setOpenFaq]             = useState(null);
  const explorerRef                       = useRef(null);
  const { t, lang }                             = useLanguage();

  // Selected Category Object
  const currentCategory = useMemo(() => {
    return CATEGORIES_DATA.find(c => c.id === selectedCatId) || CATEGORIES_DATA[0];
  }, [selectedCatId]);

  // Search Filtering with Category Path
  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const q = searchQuery.toLowerCase().trim();

    const results = [];
    CATEGORIES_DATA.forEach(cat => {
      cat.subcategories.forEach(sub => {
        sub.toolIds.forEach(tId => {
          const tool = TOOLS.find(t => t.id === tId);
          if (tool) {
            const matches =
              tool.name.toLowerCase().includes(q) ||
              tool.shortDesc?.toLowerCase().includes(q) ||
              tool.description?.toLowerCase().includes(q) ||
              cat.name.toLowerCase().includes(q) ||
              sub.name.toLowerCase().includes(q) ||
              (tool.primaryKeywords || []).some(k => k.toLowerCase().includes(q));

            if (matches) {
              results.push({
                tool,
                categoryName: cat.name,
                subcategoryName: sub.name,
              });
            }
          }
        });
      });
    });
    return results;
  }, [searchQuery]);

  const scrollToExplorer = (catId) => {
    setSelectedCatId(catId);
    if (explorerRef.current) {
      explorerRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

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
          'Zero Server Document Storage',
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
    <div className="min-h-screen pt-14 font-sans bg-zinc-50/50 dark:bg-[#0D0D14] text-zinc-900 dark:text-white transition-colors">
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

      {/* ── 1. HERO SECTION ────────────────────────────────────────── */}
      <section className="pt-10 pb-10 sm:pt-12 sm:pb-12 px-4 sm:px-6 lg:px-8 text-center bg-linear-to-b from-blue-50/70 via-white to-white dark:from-blue-950/25 dark:via-[#141622] dark:to-[#141622] border-b border-slate-200 dark:border-[#2A2E45]">
        <div className="max-w-4xl mx-auto space-y-5">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 shadow-2xs">
            <ShieldCheck className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
            <span>{t('heroBadge')}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-black tracking-tight text-slate-900 dark:text-white leading-[1.15]">
            {t('heroTitle')}{' '}
            <span className="text-blue-600 dark:text-blue-400">{t('heroTitleHighlight')}</span>
          </h1>

          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-xl mx-auto leading-relaxed">
            {t('heroDesc')}
          </p>

          {/* Primary Action Button */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => scrollToExplorer(selectedCatId)}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 shadow-md shadow-blue-600/20 transition-all cursor-pointer active:scale-95"
            >
              <span>{t('exploreTools')}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <Link
              to="/tools"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold text-slate-700 dark:text-slate-200 bg-white dark:bg-[#1B1E2E] hover:bg-slate-50 dark:hover:bg-[#2A2E45] border border-slate-200 dark:border-[#2A2E45] shadow-2xs transition-all"
            >
              <span>{t('viewAllTools')}</span>
            </Link>
          </div>

          {/* Global Search Bar */}
          <div className="max-w-lg mx-auto pt-1">
            <div className="relative flex items-center">
              <Search className="w-4 h-4 absolute left-3.5 text-slate-400 dark:text-slate-500 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder={t('searchToolsHero')}
                className="w-full pl-10 pr-9 py-2.5 rounded-xl text-sm bg-white dark:bg-[#1B1E2E] text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 border border-slate-200 dark:border-[#2A2E45] shadow-xs focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600 transition-all"
                aria-label="Search tools"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 p-0.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Popular Quick-Launch Shortcuts */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mr-1">
              Popular:
            </span>
            {[
              { label: 'Merge PDF', to: '/merge-pdf' },
              { label: 'Compress PDF', to: '/compress-pdf' },
              { label: 'Word to PDF', to: '/word-to-pdf' },
              { label: 'PDF to Word', to: '/pdf-to-word' },
              { label: 'Split PDF', to: '/split-pdf' },
              { label: 'Protect PDF', to: '/protect-pdf' },
            ].map(item => (
              <Link
                key={item.to}
                to={item.to}
                className="px-2.5 py-1 rounded-lg text-[11px] font-semibold text-slate-600 dark:text-slate-300 bg-slate-100/80 dark:bg-[#1B1E2E] hover:bg-blue-50 hover:text-blue-700 dark:hover:bg-blue-950/60 dark:hover:text-blue-300 border border-slate-200/70 dark:border-[#2A2E45] transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── SEARCH RESULTS ─────────────────────────── */}
      {searchQuery.trim() ? (
        <section className="py-5 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-3">
          <div className="flex items-center justify-between text-xs font-bold text-zinc-500 dark:text-zinc-400">
            <span>{searchResults.length} {t('searchResults')} "{searchQuery}"</span>
            <button onClick={() => setSearchQuery('')} className="text-blue-600 dark:text-blue-400 hover:underline cursor-pointer">
              {t('clearSearch')}
            </button>
          </div>

          {searchResults.length === 0 ? (
            <div className="text-center py-8 bg-white dark:bg-[#141622] rounded-xl border border-zinc-200 dark:border-[#2A2E45] p-5 space-y-1.5 max-w-sm mx-auto">
              <Search className="w-6 h-6 text-zinc-400 mx-auto" />
              <h3 className="text-xs font-bold text-zinc-900 dark:text-white">{t('noToolsFound')}</h3>
              <p className="text-[10px] text-zinc-500">{t('noToolsHint')}</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
              {searchResults.map(({ tool, subcategoryName }) => (
                <Link
                  key={tool.id}
                  to={tool.path}
                  className="group flex flex-col justify-between p-3.5 bg-white dark:bg-[#141622] rounded-xl border border-slate-200/90 dark:border-[#2A2E45] hover:border-blue-500 hover:shadow-md transition-all"
                >
                  <div className="space-y-1.5">
                    <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 uppercase inline-block truncate max-w-full">
                      {subcategoryName}
                    </span>
                    <h3 className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-1">
                      {t(tool)}
                    </h3>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-2">
                      {tool.shortDesc || tool.description}
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-2 mt-2 border-t border-slate-100 dark:border-[#2A2E45] text-[11px] font-bold text-blue-600 dark:text-blue-400">
                    <span>{t('openTool')}</span>
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </Link>
              ))}
            </div>
          )}
        </section>
      ) : (
        <>
          {/* ── 2. CATEGORY CARDS ───────────────────── */}
          <section className="py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-5">
            <div className="text-center space-y-1">
              <h2 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white tracking-tight">
                {t('toolCategories')}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Select a category below to filter the tool explorer
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {CATEGORIES_DATA.map(cat => {
                const Icon = iconComponentMap[cat.iconName] || Layers;
                const totalTools = cat.subcategories.reduce((acc, sub) => acc + sub.toolIds.length, 0);
                const isSelected = selectedCatId === cat.id;

                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => scrollToExplorer(cat.id)}
                    aria-pressed={isSelected}
                    className={`group cursor-pointer text-left p-4 rounded-2xl border transition-all duration-200 flex flex-col justify-between ${
                      isSelected
                        ? 'bg-linear-to-br from-blue-600 to-blue-700 text-white border-blue-600 shadow-lg shadow-blue-600/20'
                        : 'bg-white dark:bg-[#141622] border-slate-200/90 dark:border-[#2A2E45] hover:border-blue-500 hover:shadow-md'
                    }`}
                  >
                    <div className="space-y-2.5 w-full">
                      <div className={`w-9 h-9 rounded-xl flex items-center justify-center border ${
                        isSelected
                          ? 'bg-white/15 text-white border-white/25'
                          : 'bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 border-blue-100 dark:border-blue-900 group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600'
                      } transition-colors`}>
                        <Icon className="w-4.5 h-4.5" strokeWidth={2} aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className={`text-sm font-extrabold ${isSelected ? 'text-white' : 'text-slate-900 dark:text-white'}`}>
                          {t(cat.id) || cat.name}
                        </h3>
                        <p className={`text-xs mt-1 line-clamp-2 leading-relaxed ${isSelected ? 'text-blue-50' : 'text-slate-600 dark:text-slate-400'}`}>
                          {cat.desc}
                        </p>
                      </div>
                    </div>
                    <div className={`pt-2.5 mt-3 border-t flex items-center justify-between w-full ${isSelected ? 'border-white/20' : 'border-slate-100 dark:border-[#2A2E45]'}`}>
                      <span className={`text-xs font-bold ${isSelected ? 'text-white' : 'text-blue-600 dark:text-blue-400'}`}>
                        {totalTools} Tools
                      </span>
                      <ChevronRight className={`w-3.5 h-3.5 group-hover:translate-x-1 transition-transform ${isSelected ? 'text-white' : 'text-blue-600 dark:text-blue-400'}`} aria-hidden="true" />
                    </div>
                  </button>
                );
              })}

              {/* 8th Balanced Card: View Full Directory */}
              <Link
                to="/tools"
                className="group text-left p-4 rounded-2xl border border-dashed border-blue-300 dark:border-blue-800 bg-blue-50/40 dark:bg-blue-950/20 hover:bg-blue-50 dark:hover:bg-blue-950/40 hover:border-blue-500 transition-all duration-200 flex flex-col justify-between"
              >
                <div className="space-y-2.5 w-full">
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center bg-blue-600 text-white shadow-xs">
                    <Sparkles className="w-4.5 h-4.5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-sm font-extrabold text-slate-900 dark:text-white group-hover:text-blue-700 dark:group-hover:text-blue-300 transition-colors">
                      {t('viewAllTools')}
                    </h3>
                    <p className="text-xs mt-1 line-clamp-2 leading-relaxed text-slate-600 dark:text-slate-400">
                      Browse the complete A–Z directory of all 21 free PDF organization, conversion, compression &amp; security utilities.
                    </p>
                  </div>
                </div>
                <div className="pt-2.5 mt-3 border-t border-blue-200/60 dark:border-blue-800/50 flex items-center justify-between w-full">
                  <span className="text-xs font-bold text-blue-700 dark:text-blue-400">
                    All 21 PDF Tools
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                </div>
              </Link>
            </div>
          </section>

          {/* ── 3. TOOL EXPLORER ────────────────────── */}
          <section ref={explorerRef} className="py-8 bg-white dark:bg-[#141622] border-t border-slate-200 dark:border-[#2A2E45]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
              
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 pb-3 border-b border-slate-200 dark:border-[#2A2E45]">
                <div>
                  <div className="flex items-center gap-1.5 text-[11px] font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
                    <span>{t('toolExplorer')}</span><span>/</span>
                    <span className="text-slate-900 dark:text-white">{t(currentCategory.id) || currentCategory.name}</span>
                  </div>
                  <h3 className="text-base font-black text-slate-900 dark:text-white mt-0.5">{t(currentCategory.id) || currentCategory.name}</h3>
                </div>
                <select
                  id="tool-category-select"
                  aria-label="Select tool category"
                  value={selectedCatId}
                  onChange={e => setSelectedCatId(e.target.value)}
                  className="text-xs font-bold px-3.5 py-2 rounded-xl border border-slate-200 dark:border-[#2A2E45] bg-slate-50 dark:bg-[#1B1E2E] text-slate-800 dark:text-slate-200 outline-none focus:ring-2 focus:ring-blue-600 cursor-pointer"
                >
                  {CATEGORIES_DATA.map(c => (
                    <option key={c.id} value={c.id}>{t(c.id) || c.name}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-6">
                {currentCategory.subcategories.map(sub => (
                  <div key={sub.id} className="space-y-3">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-blue-600" />
                      <div>
                        <h4 className="text-xs font-extrabold text-slate-900 dark:text-white">{sub.name}</h4>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400">{sub.desc}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
                      {sub.toolIds.map(tId => {
                        const tool = TOOLS.find(t => t.id === tId);
                        if (!tool) return null;
                        const Icon = iconComponentMap[currentCategory.iconName] || FileText;
                        return (
                          <div
                            key={tool.id}
                            className="p-3.5 rounded-xl bg-slate-50/70 dark:bg-[#1B1E2E]/60 border border-slate-200/80 dark:border-[#2A2E45] hover:border-blue-500 hover:bg-white dark:hover:bg-[#1B1E2E] hover:shadow-sm transition-all flex flex-col justify-between space-y-2.5 group"
                          >
                            <div className="space-y-1.5">
                              <div className="flex items-center justify-between">
                                <div className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center border border-blue-100 dark:border-blue-900 group-hover:bg-blue-600 group-hover:text-white transition-all">
                                  <Icon className="w-4 h-4" />
                                </div>
                              </div>
                              <h5 className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors leading-tight">
                                {t(tool)}
                              </h5>
                              <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                                {tool.shortDesc || tool.description}
                              </p>
                            </div>
                            <Link
                              to={tool.path}
                              className="w-full py-1.5 rounded-lg text-[11px] font-bold text-center text-white bg-blue-600 hover:bg-blue-700 transition-all flex items-center justify-center gap-1"
                            >
                              {t('launch')} <ArrowRight className="w-3 h-3" />
                            </Link>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </>
      )}

      {/* ── 4. TRUST SECTION ─────────────────── */}
      <section className="py-8 bg-slate-50/80 dark:bg-[#0D0D14] border-t border-slate-200 dark:border-[#2A2E45]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <h2 className="text-lg font-black text-slate-900 dark:text-white text-center">{t('whyPdfora')}</h2>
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
                  <h3 className="text-xs font-bold text-slate-900 dark:text-white">{t(titleKey)}</h3>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 leading-relaxed">{t(descKey)}</p>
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
          <div className="text-center mb-6">
            <h2 className="text-lg font-black text-slate-900 dark:text-white">How to Use PDFora</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Get your result in 5 simple steps — no account, no software, no hassle.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
            {[
              { step: '1', title: 'Choose a Tool', desc: 'Browse 21 PDF tools by category or use the search bar to find exactly what you need.' },
              { step: '2', title: 'Upload Your File', desc: 'Click the upload area or drag & drop your file. Supports PDF, Word, Excel, PowerPoint, JPG, PNG, and HTML.' },
              { step: '3', title: 'Adjust Settings', desc: 'Customize options like page ranges, compression level, or output format — or use smart defaults.' },
              { step: '4', title: 'Process', desc: 'Click the action button. Our engine processes your document in seconds using your device\'s power.' },
              { step: '5', title: 'Download', desc: 'Your result is instantly ready. Click download and save it — no email, no waiting room.' },
            ].map(({ step, title, desc }) => (
              <div key={step} className="flex flex-col items-center text-center p-4 rounded-xl bg-slate-50 dark:bg-[#1B1E2E] border border-slate-200 dark:border-[#2A2E45] space-y-2">
                <div className="w-8 h-8 rounded-full bg-blue-600 text-white text-xs font-black flex items-center justify-center shrink-0">
                  {step}
                </div>
                <h3 className="text-xs font-bold text-slate-900 dark:text-white">{title}</h3>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 6. CRAWLABLE ALL-TOOLS QUICK DIRECTORY ─────────────────── */}
      <section className="py-8 bg-slate-50/70 dark:bg-[#0D0D14] border-t border-slate-200 dark:border-[#2A2E45]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-black text-slate-900 dark:text-white">Complete Free PDF Tools Directory</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">Direct access to every PDF organization, conversion, compression, and security tool on PDFora.</p>
            </div>
            <Link to="/tools" className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline inline-flex items-center gap-1 shrink-0">
              <span>Browse by Category</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CATEGORIES_DATA.map(cat => {
              const catToolIds = cat.subcategories.flatMap(sub => sub.toolIds);
              return (
                <div key={cat.id} className="p-4 rounded-xl bg-white dark:bg-[#141622] border border-slate-200 dark:border-[#2A2E45] space-y-2">
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                    <Link to={`/tools?category=${cat.id}`} className="hover:underline">
                      {t(cat.id) || cat.name}
                    </Link>
                  </h3>
                  <ul className="grid grid-cols-1 gap-1 text-xs text-slate-600 dark:text-slate-300">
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
          <p className="text-xs text-slate-500 dark:text-slate-400">{t('faqSubtitle')}</p>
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
                  <span className={`text-xs font-bold ${isOpen ? 'text-blue-600 dark:text-blue-400' : 'text-slate-900 dark:text-white'}`}>
                    {faq.q}
                  </span>
                  <ChevronDown className={`w-3.5 h-3.5 shrink-0 transition-transform ${isOpen ? 'rotate-180 text-blue-600 dark:text-blue-400' : 'text-slate-400'}`} />
                </button>
                <div className={isOpen ? 'px-4 pb-3 pt-1 text-xs text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-[#2A2E45]' : 'hidden'}>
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
