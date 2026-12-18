import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Cookie, X, Check, Lock } from 'lucide-react';

const STORAGE_KEY = 'pdfora_cookie_consent';

function enableServices({ analytics, advertising }) {
  if (analytics && !window.gtag) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', 'G-XSP3S147ZY', { allow_google_signals: advertising });
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=G-XSP3S147ZY';
    document.head.append(script);
  }
  if (advertising && !document.getElementById('pdfora-ads')) {
    const script = document.createElement('script');
    script.id = 'pdfora-ads';
    script.async = true;
    script.crossOrigin = 'anonymous';
    script.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4933513982054789';
    document.head.append(script);
    window.dispatchEvent(new Event('pdfora-ads-enabled'));
  }
}

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const [showPreferences, setShowPreferences] = useState(false);
  const [analyticsEnabled, setAnalyticsEnabled] = useState(false);
  const [adsEnabled, setAdsEnabled] = useState(false);

  const [current, setCurrent] = useState(null);
  const reloadNeeded = (current?.analytics && !analyticsEnabled) || (current?.advertising && !adsEnabled);

  useEffect(() => {
    function reopen() {
      setAnalyticsEnabled(current?.analytics ?? false);
      setAdsEnabled(current?.advertising ?? false);
      setShowPreferences(true);
      setVisible(true);
    }
    window.addEventListener('pdfora-cookie-settings', reopen);
    return () => window.removeEventListener('pdfora-cookie-settings', reopen);
  }, [current]);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (typeof saved?.analytics === 'boolean' && typeof saved.advertising === 'boolean') {
        setCurrent(saved);
        enableServices(saved);
        return;
      }
    } catch {
      // The visitor can still choose preferences for this page.
    }
    const timer = setTimeout(() => setVisible(true), 800);
    return () => clearTimeout(timer);
  }, []);

  function save(analytics, advertising) {
    const preferences = { essential: true, analytics, advertising, timestamp: new Date().toISOString() };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(preferences));
    } catch (err) {
      console.debug('Cookie consent storage error:', err);
    }
    if (reloadNeeded) {
      window.location.reload();
      return;
    }
    setCurrent(preferences);
    enableServices(preferences);
    setVisible(false);
  }

  const handleAcceptAll = () => save(true, true);
  const handleEssentialOnly = () => save(false, false);
  const handleSaveCustom = () => save(analyticsEnabled, adsEnabled);

  if (!visible) return null;

  return (
    <aside
      aria-label="Cookie and Data Privacy Consent"
      role="region"
      className="fixed bottom-0 inset-x-0 z-50 p-4 sm:p-6 pointer-events-none"
    >
      <div
        className="max-h-[85dvh] overflow-y-auto max-w-4xl mx-auto rounded-2xl p-5 sm:p-6 pointer-events-auto transition-all duration-300 bg-white dark:bg-[#141622] border border-blue-200 dark:border-[#2A2E45] shadow-2xl"
      >
        {!showPreferences ? (
          /* ── Main Compact Consent Notice ── */
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
            <div className="flex items-start gap-4">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 mt-0.5 bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 border border-blue-100 dark:border-blue-900"
                aria-hidden="true"
              >
                <Cookie className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                    Cookie &amp; Privacy Preferences
                  </h3>
                  <span
                    className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800"
                  >
                    <Lock className="w-2.5 h-2.5" /> Your choice
                  </span>
                </div>
                <p className="text-xs leading-relaxed max-w-2xl text-slate-600 dark:text-slate-300">
                  Every tool works with essential storage only. With your permission, Google Analytics measures usage and Google AdSense can show ads. Change your choices in Cookie settings in the footer. Learn more in our{' '}
                  <Link to="/privacy-policy" className="font-semibold underline text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300">
                    Privacy Policy
                  </Link>.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0 w-full md:w-auto">
              <button
                type="button"
                onClick={() => setShowPreferences(true)}
                className="text-xs font-semibold px-3.5 py-2.5 rounded-xl transition-all cursor-pointer text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-[#1B1E2E] border border-slate-200 dark:border-[#2A2E45] hover:bg-slate-100 dark:hover:bg-[#23273B]"
              >
                Customize
              </button>
              <button
                type="button"
                onClick={handleEssentialOnly}
                className="text-xs font-semibold px-4 py-2.5 rounded-xl transition-all cursor-pointer text-slate-800 dark:text-blue-200 bg-blue-50 dark:bg-blue-950/50 border border-blue-200 dark:border-blue-800 hover:bg-blue-100 dark:hover:bg-blue-900/50"
              >
                Essential Only
              </button>
              <button
                type="button"
                onClick={handleAcceptAll}
                className="text-xs font-bold px-5 py-2.5 rounded-xl text-white transition-all shadow-sm active:scale-95 cursor-pointer bg-blue-600 hover:bg-blue-700"
              >
                Accept All
              </button>
            </div>
          </div>
        ) : (
          /* ── Granular Preferences Modal ── */
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-[#2A2E45]">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  Custom Privacy Preferences
                </h3>
              </div>
              <button
                type="button"
                onClick={() => current ? setVisible(false) : setShowPreferences(false)}
                className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-[#1B1E2E] text-slate-500 dark:text-slate-400 cursor-pointer"
                aria-label="Close custom preferences"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1">
              {/* Essential Cookies */}
              <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-[#1B1E2E] border border-slate-200 dark:border-[#2A2E45]">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-bold text-slate-900 dark:text-white">Essential storage</span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-100 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300">Always Active</span>
                </div>
                <p className="text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                  Remembers your cookie choices and interface settings in this browser.
                </p>
              </div>

              {/* Analytics */}
              <div className="p-3.5 rounded-2xl bg-white dark:bg-[#1B1E2E]/60 border border-blue-100 dark:border-[#2A2E45]">
                <div className="flex items-center justify-between mb-1.5">
                  <label htmlFor="toggle-analytics" className="text-xs font-bold cursor-pointer text-slate-900 dark:text-white">
                    Google Analytics
                  </label>
                  <input
                    id="toggle-analytics"
                    type="checkbox"
                    checked={analyticsEnabled}
                    onChange={e => setAnalyticsEnabled(e.target.checked)}
                    className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500 cursor-pointer"
                  />
                </div>
                <p className="text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                  Uses cookies to measure visits and tool usage.
                </p>
              </div>

              {/* Advertising */}
              <div className="p-3.5 rounded-2xl bg-white dark:bg-[#1B1E2E]/60 border border-blue-100 dark:border-[#2A2E45]">
                <div className="flex items-center justify-between mb-1.5">
                  <label htmlFor="toggle-ads" className="text-xs font-bold cursor-pointer text-slate-900 dark:text-white">
                    Google AdSense
                  </label>
                  <input
                    id="toggle-ads"
                    type="checkbox"
                    checked={adsEnabled}
                    onChange={e => setAdsEnabled(e.target.checked)}
                    className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500 cursor-pointer"
                  />
                </div>
                <p className="text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                  Google and its partners may use cookies to personalize and measure ads.
                </p>
              </div>
            </div>

            {reloadNeeded && (
              <p role="alert" className="text-sm text-amber-800 dark:text-amber-300">
                Download your work first. Turning off an active service reloads this page and clears unsaved files.
              </p>
            )}
            <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-slate-200 dark:border-[#2A2E45]">
              <button
                type="button"
                onClick={() => current ? setVisible(false) : setShowPreferences(false)}
                className="text-xs font-semibold px-4 py-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#1B1E2E] cursor-pointer"
              >
                {current ? 'Cancel' : 'Back'}
              </button>
              <button
                type="button"
                onClick={handleSaveCustom}
                className="text-xs font-bold px-5 py-2 rounded-xl text-white flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 cursor-pointer"
              >
                <Check className="w-3.5 h-3.5" /> {reloadNeeded ? 'Save and reload' : 'Save Choices'}
              </button>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
