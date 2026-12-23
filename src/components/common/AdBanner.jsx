import React, { useEffect, useRef, useState } from 'react';

/** Named ad slot IDs — verified in AdSense under By ad unit */
export const AD_SLOTS = {
  HOME_HORIZONTAL:    '2947093463',
  TOOL_BELOW_CONTENT: '4990802870',
};

/**
 * Google AdSense Ad Unit Component
 * Renders a responsive AdSense ad block safely.
 *
 * Usage:
 *   <AdBanner slot={AD_SLOTS.HOME_HORIZONTAL} format="horizontal" />
 *   <AdBanner slot={AD_SLOTS.TOOL_BELOW_CONTENT} format="auto" />
 */
export default function AdBanner({
  slot = AD_SLOTS.TOOL_BELOW_CONTENT,
  format = 'auto',
  style = {},
  className = '',
  responsive = true,
}) {
  const [enabled, setEnabled] = useState(false);
  const insRef = useRef(null);
  const pushed = useRef(false);

  useEffect(() => {
    const enable = () => {
      if (!window.pdforaAdvertisingAllowed) return;
      if (!document.getElementById('pdfora-ads')) {
        const script = document.createElement('script');
        script.id = 'pdfora-ads';
        script.async = true;
        script.crossOrigin = 'anonymous';
        script.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4933513982054789';
        document.head.append(script);
      }
      setEnabled(true);
    };
    if (window.pdforaAdvertisingAllowed) enable();
    window.addEventListener('pdfora-ads-enabled', enable);
    return () => window.removeEventListener('pdfora-ads-enabled', enable);
  }, []);

  useEffect(() => {
    const ins = insRef.current;
    if (!enabled || !ins || pushed.current) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || !ins.clientWidth || pushed.current) return;
      observer.disconnect();
      if (ins.hasAttribute('data-adsbygoogle-status')) return;
      try {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
        pushed.current = true;
      } catch (err) {
        console.warn('AdSense push error:', err);
      }
    }, { rootMargin: '400px 0px' });

    observer.observe(ins.parentElement);
    return () => observer.disconnect();
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      className={`adsense-wrapper ${className}`}
      style={{ textAlign: 'center', minHeight: '116px' }}
      role="region"
      aria-label="Advertisement"
    >
      <span className="mb-2 block text-xs text-slate-600 dark:text-slate-300">Advertisement</span>
      <ins
        ref={insRef}
        className="adsbygoogle"
        style={{ display: 'block', ...style }}
        data-ad-client="ca-pub-4933513982054789"
        data-ad-slot={slot || ''}
        data-ad-format={format}
        data-full-width-responsive={responsive ? 'true' : 'false'}
      />
    </div>
  );
}
