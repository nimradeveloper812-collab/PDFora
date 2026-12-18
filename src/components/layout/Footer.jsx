import React from 'react';
import { Link } from 'react-router-dom';
import { FileCheck, ShieldCheck, Globe } from 'lucide-react';
import { TOOLS } from '../../data/toolsData';
import { useLanguage } from '../../context/LanguageContext';

const pdfTools = TOOLS.filter(t => t.category === 'pdf' && ['merge-pdf', 'split-pdf', 'compress-pdf', 'compress-to-kb', 'rotate-pdf', 'crop-pdf', 'remove-pages-pdf'].includes(t.id));
const documentTools = TOOLS.filter(t => ['word-to-pdf', 'excel-to-pdf', 'powerpoint-to-pdf', 'jpg-to-pdf', 'png-to-pdf', 'pdf-to-word', 'pdf-to-excel'].includes(t.id));
const securityEditTools = TOOLS.filter(t => ['protect-pdf', 'unlock-pdf', 'pdf-to-powerpoint', 'pdf-to-text', 'html-to-pdf', 'scan-to-pdf', 'base64-to-pdf'].includes(t.id));

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer
      className="mt-8 border-t border-slate-200 dark:border-[#2A2E45] bg-[#F8FAFC] dark:bg-[#0D0D14] transition-colors"
      role="contentinfo"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-6">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-6 gap-6">

          {/* Brand Column */}
          <div className="sm:col-span-2 space-y-3">
            <Link
              to="/"
              className="inline-flex items-center gap-2 group"
              aria-label="PDFora home"
            >
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center text-white transition-transform group-hover:scale-105 shadow-sm"
                style={{
                  background: 'linear-gradient(135deg, #1E3A8A 0%, #2563EB 100%)',
                }}
              >
                <FileCheck className="w-4 h-4" strokeWidth={2.2} aria-hidden="true" />
              </div>
              <span className="text-base font-extrabold tracking-tight text-slate-900 dark:text-white font-heading">
                PDF<span className="text-blue-600 dark:text-blue-400">ora</span>
              </span>
            </Link>

            <p className="text-xs leading-relaxed max-w-xs text-slate-600 dark:text-slate-400 font-sans">
              {t('footerDesc')}
            </p>

            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300 font-display">
              <ShieldCheck className="w-4 h-4 shrink-0 text-blue-600 dark:text-blue-400" />
              <span>{t('footerSandbox')}</span>
            </div>

            <div className="pt-0.5">
              <a
                href="https://nimradev.site/"
                target="_blank"
                rel="noopener"
                className="inline-flex items-center gap-1 min-h-6 leading-6 text-xs text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors"
              >
                <span>A</span>
                <span className="font-semibold text-blue-600 dark:text-blue-400 underline decoration-blue-300 dark:decoration-blue-700 underline-offset-2">NimraDev Labs</span>
                <span>Project</span>
              </a>
            </div>
          </div>

          {/* PDF Tools Column */}
          <div>
            <h2 className="text-[11px] font-bold uppercase tracking-wider mb-2.5 text-slate-900 dark:text-white font-display">
              {t('footerPdfSuite')}
            </h2>
            <ul className="space-y-1.5">
              {pdfTools.slice(0, 7).map(tool => (
                <li key={tool.id}>
                  <Link
                    to={tool.path}
                    className="min-h-6 leading-6 text-xs text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors font-sans truncate block"
                  >
                    {t(tool)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Document Tools Column */}
          <div>
            <h2 className="text-[11px] font-bold uppercase tracking-wider mb-2.5 text-slate-900 dark:text-white font-display">
              {t('footerConvertEdit')}
            </h2>
            <ul className="space-y-1.5">
              {documentTools.map(tool => (
                <li key={tool.id}>
                  <Link
                    to={tool.path}
                    className="min-h-6 leading-6 text-xs text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors font-sans truncate block"
                  >
                    {t(tool)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Security & Utilities Column */}
          <div>
            <h2 className="text-[11px] font-bold uppercase tracking-wider mb-2.5 text-slate-900 dark:text-white font-display">
              Security &amp; Formats
            </h2>
            <ul className="space-y-1.5">
              {securityEditTools.map(tool => (
                <li key={tool.id}>
                  <Link
                    to={tool.path}
                    className="min-h-6 leading-6 text-xs text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors font-sans truncate block"
                  >
                    {t(tool)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company & Support Column */}
          <div>
            <h2 className="text-[11px] font-bold uppercase tracking-wider mb-2.5 text-slate-900 dark:text-white font-display">
              {t('footerCompany')}
            </h2>
            <ul className="space-y-1.5">
              <li><Link to="/tools" className="min-h-6 leading-6 text-xs text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors font-sans block">{t('footerAllTools')}</Link></li>
              <li><Link to="/blog" className="min-h-6 leading-6 text-xs text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors font-sans block">Guides &amp; Articles</Link></li>
              <li><Link to="/about" className="min-h-6 leading-6 text-xs text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors font-sans block">{t('footerAbout')}</Link></li>
              <li><Link to="/contact" className="min-h-6 leading-6 text-xs text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors font-sans block">{t('footerContact')}</Link></li>
              <li><Link to="/privacy-policy" className="min-h-6 leading-6 text-xs text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors font-sans block">{t('footerPrivacy')}</Link></li>
              <li><Link to="/terms-of-service" className="min-h-6 leading-6 text-xs text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors font-sans block">{t('footerTerms')}</Link></li>
              <li><Link to="/disclaimer" className="min-h-6 leading-6 text-xs text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors font-sans block">Disclaimer</Link></li>
              <li>
                <a
                  href="https://nimradev.site/"
                  target="_blank"
                  rel="noopener"
                  className="min-h-6 leading-6 text-xs text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors font-sans inline-flex items-center gap-1 font-medium"
                >
                  <span>NimraDev Labs</span>
                  <span className="text-[10px] text-blue-600 dark:text-blue-400">↗</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-5 mt-6 border-t border-slate-200 dark:border-[#2A2E45] flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400 font-sans text-center sm:text-left">
          <div className="flex flex-wrap items-center gap-1.5 justify-center sm:justify-start">
            <Globe className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500 shrink-0" />
            <span>{t('copyright')}</span>
            <span className="hidden sm:inline text-slate-300 dark:text-slate-700 mx-0.5">•</span>
            <a
              href="https://nimradev.site/"
              target="_blank"
              rel="noopener"
              className="text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors font-medium"
            >
              A <span className="font-semibold text-blue-600 dark:text-blue-400">NimraDev Labs</span> Project
            </a>
          </div>

          <nav
            className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1"
            aria-label="Legal and advertising policy links"
          >
            <Link
              to="/privacy-policy"
              className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              {t('footerPrivacyCookies')}
            </Link>
            <Link
              to="/terms-of-service"
              className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              {t('footerTermsShort')}
            </Link>
            <Link
              to="/disclaimer"
              className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              Disclaimer
            </Link>
            <Link
              to="/about"
              className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              {t('about')}
            </Link>
            <Link
              to="/contact"
              className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              {t('support')}
            </Link>
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event('pdfora-cookie-settings'))}
              className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              Cookie settings
            </button>
            <a
              href="https://policies.google.com/technologies/partner-sites"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              {t('footerAds')}
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
