import React, { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation, Navigate, useParams } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';

import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import CookieConsent from './components/common/CookieConsent';
import AdBanner, { AD_SLOTS } from './components/common/AdBanner';

const Home = lazy(() => import('./pages/Home'));
const AllTools = lazy(() => import('./pages/AllTools'));
const About = lazy(() => import('./pages/About'));
const Contact = lazy(() => import('./pages/Contact'));
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'));
const TermsOfService = lazy(() => import('./pages/TermsOfService'));
const NotFound = lazy(() => import('./pages/NotFound'));
const Disclaimer = lazy(() => import('./pages/Disclaimer'));
const Blog = lazy(() => import('./pages/Blog'));
const BlogPost = lazy(() => import('./pages/BlogPost'));

// 21 PDF Tools
const WordToPdf = lazy(() => import('./pages/tools/WordToPdf'));
const ExcelToPdf = lazy(() => import('./pages/tools/ExcelToPdf'));
const PowerPointToPdf = lazy(() => import('./pages/tools/PowerPointToPdf'));
const JpgToPdf = lazy(() => import('./pages/tools/JpgToPdf'));
const PngToPdf = lazy(() => import('./pages/tools/PngToPdf'));
const MergePdf = lazy(() => import('./pages/tools/MergePdf'));
const CompressPdf = lazy(() => import('./pages/tools/CompressPdf'));
const SplitPdf = lazy(() => import('./pages/tools/SplitPdf'));
const PdfToWord = lazy(() => import('./pages/tools/PdfToWord'));
const PdfToExcel = lazy(() => import('./pages/tools/PdfToExcel'));
const PdfToPowerpoint = lazy(() => import('./pages/tools/PdfToPowerpoint'));
const PdfToText = lazy(() => import('./pages/tools/PdfToText'));
const RotatePdf = lazy(() => import('./pages/tools/RotatePdf'));
const ProtectPdf = lazy(() => import('./pages/tools/ProtectPdf'));
const UnlockPdf = lazy(() => import('./pages/tools/UnlockPdf'));
const CropPdf = lazy(() => import('./pages/tools/CropPdf'));
const RemovePagesPdf = lazy(() => import('./pages/tools/RemovePagesPdf'));
const ScanToPdf = lazy(() => import('./pages/tools/ScanToPdf'));
const HtmlToPdf = lazy(() => import('./pages/tools/HtmlToPdf'));
const Base64ToPdf = lazy(() => import('./pages/tools/Base64ToPdf'));
const CompressToKb = lazy(() => import('./pages/tools/CompressToKb'));

function GuideSlugRedirect() {
  const { slug } = useParams();
  return <Navigate to={`/blog/${slug}`} replace />;
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

function LoadingFallback() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-zinc-50 dark:bg-[#0D0D14]">
      <div
        className="w-10 h-10 rounded-full border-3 border-zinc-200 dark:border-zinc-800 animate-spin"
        style={{ borderTopColor: '#2563EB' }}
      />
    </div>
  );
}

function AppLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-white font-sans">
      <Header />
      <main className="flex-1">
        <Suspense fallback={<LoadingFallback />}>
          <Routes>
            {/* Core Pages */}
            <Route path="/" element={<Home />} />
            <Route path="/tools" element={<AllTools />} />
            <Route path="/all-tools" element={<Navigate to="/tools" replace />} />

            {/* 21 Canonical PDF Tool Routes */}
            <Route path="/word-to-pdf" element={<WordToPdf />} />
            <Route path="/excel-to-pdf" element={<ExcelToPdf />} />
            <Route path="/powerpoint-to-pdf" element={<PowerPointToPdf />} />
            <Route path="/jpg-to-pdf" element={<JpgToPdf />} />
            <Route path="/png-to-pdf" element={<PngToPdf />} />
            <Route path="/merge-pdf" element={<MergePdf />} />
            <Route path="/compress-pdf" element={<CompressPdf />} />
            <Route path="/compress-to-kb" element={<CompressToKb />} />
            <Route path="/split-pdf" element={<SplitPdf />} />
            <Route path="/rotate-pdf" element={<RotatePdf />} />
            <Route path="/protect-pdf" element={<ProtectPdf />} />
            <Route path="/unlock-pdf" element={<UnlockPdf />} />
            <Route path="/crop-pdf" element={<CropPdf />} />
            <Route path="/remove-pages-pdf" element={<RemovePagesPdf />} />
            <Route path="/remove-pages" element={<Navigate to="/remove-pages-pdf" replace />} />
            <Route path="/scan-to-pdf" element={<ScanToPdf />} />
            <Route path="/pdf-to-word" element={<PdfToWord />} />
            <Route path="/pdf-to-excel" element={<PdfToExcel />} />
            <Route path="/pdf-to-powerpoint" element={<PdfToPowerpoint />} />
            <Route path="/pdf-to-text" element={<PdfToText />} />
            <Route path="/html-to-pdf" element={<HtmlToPdf />} />
            <Route path="/base64-to-pdf" element={<Base64ToPdf />} />

            {/* Canonical /tools/* Redirects for PDF Tools */}
            <Route path="/tools/word-to-pdf" element={<Navigate to="/word-to-pdf" replace />} />
            <Route path="/tools/excel-to-pdf" element={<Navigate to="/excel-to-pdf" replace />} />
            <Route path="/tools/powerpoint-to-pdf" element={<Navigate to="/powerpoint-to-pdf" replace />} />
            <Route path="/tools/jpg-to-pdf" element={<Navigate to="/jpg-to-pdf" replace />} />
            <Route path="/tools/png-to-pdf" element={<Navigate to="/png-to-pdf" replace />} />
            <Route path="/tools/merge-pdf" element={<Navigate to="/merge-pdf" replace />} />
            <Route path="/tools/compress-pdf" element={<Navigate to="/compress-pdf" replace />} />
            <Route path="/tools/split-pdf" element={<Navigate to="/split-pdf" replace />} />
            <Route path="/tools/pdf-to-word" element={<Navigate to="/pdf-to-word" replace />} />
            <Route path="/tools/pdf-to-excel" element={<Navigate to="/pdf-to-excel" replace />} />
            <Route path="/tools/pdf-to-powerpoint" element={<Navigate to="/pdf-to-powerpoint" replace />} />
            <Route path="/tools/pdf-to-text" element={<Navigate to="/pdf-to-text" replace />} />

            <Route path="/privacy" element={<Navigate to="/privacy-policy" replace />} />
            <Route path="/terms" element={<Navigate to="/terms-of-service" replace />} />
            <Route path="/terms-and-conditions" element={<Navigate to="/terms-of-service" replace />} />
            <Route path="/terms-conditions" element={<Navigate to="/terms-of-service" replace />} />
            <Route path="/tos" element={<Navigate to="/terms-of-service" replace />} />
            <Route path="/about-us" element={<Navigate to="/about" replace />} />
            <Route path="/support" element={<Navigate to="/contact" replace />} />
            <Route path="/contact-us" element={<Navigate to="/contact" replace />} />
            <Route path="/help" element={<Navigate to="/contact" replace />} />
            <Route path="/faq" element={<Navigate to="/contact" replace />} />
            <Route path="/faqs" element={<Navigate to="/contact" replace />} />

            {/* Core Institutional & Trust Pages */}
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/terms-of-service" element={<TermsOfService />} />
            <Route path="/disclaimer" element={<Disclaimer />} />

            {/* Educational Knowledge Base & Blog / Guides */}
            <Route path="/blog" element={<Blog />} />
            <Route path="/guides" element={<Navigate to="/blog" replace />} />
            <Route path="/blog/:slug" element={<BlogPost />} />
            <Route path="/guides/:slug" element={<GuideSlugRedirect />} />

            {/* 404 */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>

      {/* ABOVE FOOTER AD */}
      <div className="w-full bg-white dark:bg-[#0D0D14]">
        <div className="max-w-7xl mx-auto px-4 py-4 border-t border-zinc-200 dark:border-zinc-800">
          <AdBanner slot={AD_SLOTS.ABOVE_FOOTER} format="horizontal" />
        </div>
      </div>

      <Footer />
      <CookieConsent />
    </div>
  );
}

export default function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <ScrollToTop />
        <AppLayout />
      </BrowserRouter>
    </HelmetProvider>
  );
}
