import AdBanner, { AD_SLOTS } from '../components/common/AdBanner';
import { DIRECTORY_TITLE, DIRECTORY_DESCRIPTION, taskChoices, guideSlugFor } from '../data/seo';
import React from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import SeoHelmet from '../components/common/SeoHelmet';
import { Search, X } from 'lucide-react';
import ToolCard from '../components/common/ToolCard';
import { TOOLS } from '../data/toolsData';
import { CATEGORIES_DATA } from '../data/categoriesData';
import { useLanguage } from '../context/LanguageContext';



export default function AllTools() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCatId = searchParams.get('category') || 'all';
  const searchQuery = searchParams.get('q') || '';
  const setSearchQuery = value => {
    const params = new URLSearchParams(searchParams);
    if (value) params.set('q', value);
    else params.delete('q');
    setSearchParams(params, { replace: true });
  };
  const { t, lang } = useLanguage();

  const normalize = text => text.toLowerCase().replace(/(\d)\s*kb/g, '$1kb').trim();
  const terms = normalize(searchQuery).split(/\s+/);
  const matches = TOOLS.filter(tool => {
    const choice = taskChoices.find(item => item.tool === tool.id);
    const text = normalize([tool.name, t(tool), tool.shortDesc, tool.metaDescription, choice?.title,
      ...(tool.primaryKeywords || [])].join(' '));
    return terms.every(term => text.includes(term));
  });
  const filteredCategories = CATEGORIES_DATA
    .filter(cat => activeCatId === 'all' || cat.id === activeCatId)
    .map(cat => ({
      ...cat,
      subcategories: cat.subcategories.map(sub => ({
        ...sub,
        tools: sub.toolIds.map(id => matches.find(tool => tool.id === id)).filter(Boolean),
      })).filter(sub => sub.tools.length),
    })).filter(cat => cat.subcategories.length);

  const directorySchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': 'https://pdfora.nimradev.site/tools#collection',
        'name': 'All Online PDF Tools Directory — PDFora',
        'url': 'https://pdfora.nimradev.site/tools',
        'description': DIRECTORY_DESCRIPTION,
        'mainEntity': {
          '@type': 'ItemList',
          'numberOfItems': TOOLS.length,
          'itemListElement': TOOLS.map((tool, idx) => ({
            '@type': 'ListItem',
            'position': idx + 1,
            'name': tool.name,
            'url': `https://pdfora.nimradev.site${tool.path}`
          }))
        }
      },
      {
        '@type': 'BreadcrumbList',
        'itemListElement': [
          { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': 'https://pdfora.nimradev.site/' },
          { '@type': 'ListItem', 'position': 2, 'name': 'All Tools', 'item': 'https://pdfora.nimradev.site/tools' }
        ]
      }
    ]
  };

  return (
    <div className="min-h-screen bg-zinc-50/50 dark:bg-[#0D0D14] text-zinc-900 dark:text-white pt-14 font-sans transition-colors">
      <SeoHelmet
        title={DIRECTORY_TITLE}
        description={DIRECTORY_DESCRIPTION}
        canonical="https://pdfora.nimradev.site/tools"
      >
        <script type="application/ld+json">
          {JSON.stringify(directorySchema)}
        </script>
      </SeoHelmet>

      {/* Header Banner */}
      <section className="py-9 px-4 sm:px-6 lg:px-8 text-center border-b border-zinc-200 dark:border-[#2A2E45] bg-white dark:bg-[#141622] transition-colors">
        <div className="max-w-4xl mx-auto space-y-2">
          <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-zinc-900 dark:text-white">
            {t('allToolsPageTitle')}
          </h1>
          <p className="text-xs text-zinc-600 dark:text-zinc-300 max-w-sm mx-auto">
            {t('allToolsPageDesc')}
          </p>

          <div className="max-w-md mx-auto">
            <div className="relative flex items-center">
              <Search className="w-3.5 h-3.5 absolute left-3 text-zinc-400 dark:text-zinc-500 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                aria-label={t('searchByName')}
                placeholder={t('searchByName')}
                className="w-full pl-9 pr-8 py-3 rounded-xl text-sm bg-zinc-50 dark:bg-[#1B1E2E] text-zinc-900 dark:text-white placeholder-zinc-400 dark:placeholder-zinc-500 border border-zinc-200 dark:border-[#2A2E45] focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
              {searchQuery && (
                <button
                  aria-label={t('showAll')}
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 p-0.5 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200"
                >
                  <X className="w-3 h-3" />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Category Filter Tabs */}
      <section className="py-4 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-4">
        <div className="flex items-center gap-1 overflow-x-auto pb-2 border-b border-zinc-200 dark:border-[#2A2E45] no-scrollbar">
          <button
            type="button"
            onClick={() => setSearchParams({})}
            className={`px-3 py-1.5 rounded-lg text-[11px] font-bold whitespace-nowrap transition-all cursor-pointer ${
              activeCatId === 'all'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'bg-white dark:bg-[#141622] text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-[#1B1E2E] border border-zinc-200 dark:border-[#2A2E45]'
            }`}
          >
            {t('allCategories')} ({CATEGORIES_DATA.length})
          </button>
          {CATEGORIES_DATA.map(cat => {
            const isActive = activeCatId === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSearchParams({ category: cat.id })}
                className={`px-3 py-1.5 rounded-lg text-[11px] font-bold whitespace-nowrap transition-all cursor-pointer ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'bg-white dark:bg-[#141622] text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-[#1B1E2E] border border-zinc-200 dark:border-[#2A2E45]'
                }`}
              >
                {t(cat.id) || cat.name}
              </button>
            );
          })}
        </div>

        {activeCatId !== 'all' && (
          <div className="flex items-center justify-between p-2.5 rounded-xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800 text-xs">
            <span className="font-bold text-blue-900 dark:text-blue-300">
              {t('filterLabel')} <span className="underline">{t(activeCatId) || activeCatId}</span>
            </span>
            <button
              type="button"
              onClick={() => setSearchParams({})}
              className="px-2.5 py-1 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-bold transition-all cursor-pointer text-[11px]"
            >
              {t('showAll')}
            </button>
          </div>
        )}

        {lang === 'en' && activeCatId === 'all' && !searchQuery.trim() && (
          <section className="space-y-3">
            <h2 className="text-lg font-bold">Which PDF tool should I use?</h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {taskChoices.map(choice => (
                <article key={choice.tool} className="rounded-xl border border-zinc-200 dark:border-slate-700 bg-white dark:bg-[#141622] p-4 flex flex-col gap-2">
                  <h3 className="text-sm font-bold">
                    <Link className="hover:underline" to={TOOLS.find(tool => tool.id === choice.tool).path}>{choice.title}</Link>
                  </h3>
                  <p className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-300">{choice.tip}</p>
                  <Link className="mt-auto text-xs font-bold text-blue-700 dark:text-blue-300 hover:underline" to={'/blog/' + guideSlugFor(choice.tool)}>{choice.guide} &rarr;</Link>
                </article>
              ))}
            </div>
          </section>
        )}
        {!filteredCategories.length && (
          <div role="status" className="text-center py-6">
            <p>{t('noToolsFound')}</p>
            <button className="text-blue-600 underline py-2" onClick={() => setSearchParams({})}>{t('showAll')}</button>
          </div>
        )}
        <div className="space-y-5">
          {filteredCategories.map(cat => {
            return (
              <section key={cat.id} className="space-y-4 py-3">
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight">{t(cat.id)}</h2>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
                  {cat.subcategories.flatMap(sub => sub.tools).map(tool => (
                    <ToolCard key={tool.id} tool={tool} />
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </section>
      {!searchQuery.trim() && activeCatId === 'all' && (
        <AdBanner slot={AD_SLOTS.TOOL_BELOW_CONTENT} format="horizontal" className="max-w-5xl mx-auto my-10 px-4" />
      )}
    </div>
  );
}
