import React, { useEffect, useState, lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import SeoHelmet from './SeoHelmet';
import Dropzone from './Dropzone';
import AdBanner, { AD_SLOTS } from './AdBanner';
const BackgroundRemoverTool = lazy(() => import('../image/BackgroundRemoverTool'));
const ImageCompressorTool = lazy(() => import('../image/ImageCompressorTool'));
const VideoToAudioTool = lazy(() => import('../media/VideoToAudioTool'));
const AudioCompressorTool = lazy(() => import('../media/AudioCompressorTool'));
const ImageConverterTool = lazy(() => import('../media/ImageConverterTool'));
const VideoConverterTool = lazy(() => import('../media/VideoConverterTool'));
const VideoCompressorTool = lazy(() => import('../media/VideoCompressorTool'));
const JsonToCsvTool = lazy(() => import('../pdf/JsonToCsvTool'));
const Base64ToPdfTool = lazy(() => import('../pdf/Base64ToPdfTool'));
const CompressToKbTool = lazy(() => import('../pdf/CompressToKbTool'));
const ChangeBackgroundTool = lazy(() => import('../image/ChangeBackgroundTool'));
const ResizeImageTool = lazy(() => import('../image/ResizeImageTool'));
const CropImageTool = lazy(() => import('../image/CropImageTool'));
const PngToSvgTool = lazy(() => import('../image/PngToSvgTool'));
const JsonFormatterTool = lazy(() => import('../pdf/JsonFormatterTool'));
const QrGeneratorTool = lazy(() => import('../pdf/QrGeneratorTool'));
const UnlockPdfTool = lazy(() => import('../pdf/UnlockPdfTool'));
const ProtectPdfTool = lazy(() => import('../pdf/ProtectPdfTool'));
const RotatePdfTool = lazy(() => import('../pdf/RotatePdfTool'));
const CropPdfTool = lazy(() => import('../pdf/CropPdfTool'));
const ScanToPdfTool = lazy(() => import('../pdf/ScanToPdfTool'));
const EditPdfTool = lazy(() => import('../pdf/EditPdfTool'));
const SignPdfTool = lazy(() => import('../pdf/SignPdfTool'));
const MergePdfTool = lazy(() => import('../pdf/MergePdfTool'));
const SplitPdfTool = lazy(() => import('../pdf/SplitPdfTool'));
const RemovePagesPdfTool = lazy(() => import('../pdf/RemovePagesPdfTool'));
const WatermarkPdfTool = lazy(() => import('../pdf/WatermarkPdfTool'));
const AddPageNumbersPdfTool = lazy(() => import('../pdf/AddPageNumbersPdfTool'));
const RedactPdfTool = lazy(() => import('../pdf/RedactPdfTool'));
const CompressPdfTool = lazy(() => import('../pdf/CompressPdfTool'));
const PdfToWordTool = lazy(() => import('../pdf/PdfToWordTool'));
const PdfToExcelTool = lazy(() => import('../pdf/PdfToExcelTool'));
const PdfToPowerpointTool = lazy(() => import('../pdf/PdfToPowerpointTool'));
const PdfToTextTool = lazy(() => import('../pdf/PdfToTextTool'));
import {
  CheckCircle2, HelpCircle, Sparkles, ArrowRight,
  ShieldCheck, Zap, FileText, Table, Presentation,
  Image as ImageIcon, FileImage, Layers, Minimize2,
  Scissors, ChevronDown, Smartphone, Globe, Video, Music, FileAudio, FileVideo, RefreshCw,
  BookOpen
} from 'lucide-react';
import { TOOLS, getToolTheme } from '../../data/toolsData';
import { getCategoryBreadcrumb } from '../../data/categoriesData';
import { BLOG_POSTS } from '../../data/blogData';
import { useLanguage } from '../../context/LanguageContext';

const iconMap = {
  FileText, Table, Presentation,
  Image: ImageIcon, FileImage, Layers, Minimize2, Scissors, Sparkles,
  Video, Music, FileAudio, FileVideo, RefreshCw
};

function getCategorySeoCopy(tool) {
  const isDevTool = ['json-formatter', 'json-to-csv', 'qr-generator'].includes(tool.id);

  if (isDevTool) {
    return {
      appCategory: 'DeveloperApplication',
      compatibilityText: 'Produces strict RFC-compliant UTF-8 text, JSON/CSV datasets, and high-contrast vector outputs verified across all major browsers and developer workflows.',
      overviewFallback: `${tool.name} by PDFora delivers fast, deterministic data formatting and code generation directly inside your web browser without exposing payloads or API schemas to third-party servers.`,
      overviewDetail: `Designed for software engineers, analysts, and digital creators, ${tool.name} handles UTF-8 text, structured payloads, and instant export with zero server persistence, zero sign-up friction, and complete compatibility across desktop and mobile browsers.`,
      specs: [
        { label: 'Supported Input Format', value: tool.acceptedFileLabel || 'UTF-8 JSON, Text & Web Payloads' },
        { label: 'Output Standard', value: 'RFC 8259 / UTF-8 Standard Output & Vector Export' },
        { label: 'Processing Architecture', value: 'Client-Side JavaScript Engine (Zero Server Persistence)' },
        { label: 'Security & Privacy', value: 'Sandboxed In-Browser Execution — Data Never Leaves Device' },
        { label: 'Operating System Compatibility', value: 'Windows, macOS, Linux, iOS, Android' },
        { label: 'Registration & Pricing', value: '100% Free / No Account or API Key Required' },
      ],
      tips: [
        'Validate syntax and bracket matching before exporting large structured datasets.',
        'Use UTF-8 encoding to preserve international characters and special symbols cleanly.',
        'Bookmark the direct tool URL for instant offline-ready browser workflow access.',
      ],
    };
  }

  if (tool.category === 'images') {
    return {
      appCategory: 'MultimediaApplication',
      compatibilityText: 'Outputs standard sRGB and transparent raster or vector assets verified for Chromium, Safari, Firefox, Shopify, WordPress, iOS, Android, and desktop design apps.',
      overviewFallback: `${tool.name} by PDFora delivers rapid, high-precision image optimization and format conversion directly in your browser without watermarks or account walls.`,
      overviewDetail: `Whether preparing product photos for e-commerce, shrinking web graphics to boost Core Web Vitals, or converting modern formats like HEIC, WebP, and AVIF for universal compatibility, ${tool.name} preserves sharp visual fidelity and alpha transparency across desktop and mobile devices.`,
      specs: [
        { label: 'Supported Input Format', value: tool.acceptedFileLabel || 'JPG, PNG, WebP, AVIF, HEIC, SVG, BMP, TIFF' },
        { label: 'Output Standard', value: 'Web-Ready Raster & Vector Formats (sRGB / Alpha)' },
        { label: 'Processing Architecture', value: 'In-Browser Canvas, WebAssembly & High-Speed Pipeline' },
        { label: 'Privacy & File Retention', value: 'Zero Permanent Storage — Instant Volatile Cleanup' },
        { label: 'Operating System Compatibility', value: 'Windows, macOS, Linux, iOS (iPhone/iPad), Android' },
        { label: 'Registration & Pricing', value: '100% Free / No Watermarks or Sign-Up Required' },
      ],
      tips: [
        'Export web photos in WebP or optimized JPEG to achieve faster page loading speeds.',
        'Use PNG or SVG when preserving crisp logos, UI icons, or transparent backgrounds.',
        'Maintain source resolution above 1200px before resizing or cropping for print output.',
      ],
    };
  }

  if (tool.category === 'video' || tool.category === 'audio') {
    return {
      appCategory: 'MultimediaApplication',
      compatibilityText: 'Encodes universally playable MP4, WebM, MP3, GIF, and audio formats tested across Chrome, Safari, iPhone, Android, YouTube, and Windows/macOS players.',
      overviewFallback: `${tool.name} by PDFora provides fast, reliable audio and video transcoding and size optimization with zero watermarks and strict ephemeral file handling.`,
      overviewDetail: `Built for creators, educators, and social media workflows, ${tool.name} produces universally playable MP4, WebM, MP3, and WAV outputs compatible with iOS, Android, YouTube, and desktop media players — with automatic immediate deletion after download.`,
      specs: [
        { label: 'Supported Input Format', value: tool.acceptedFileLabel || 'MP4, MOV, MKV, AVI, WebM, MP3, WAV, AAC' },
        { label: 'Output Standard', value: 'H.264 / AAC / MP3 / Opus Industry-Standard Codecs' },
        { label: 'Processing Engine', value: 'Hardware-Tuned FFmpeg Media Pipeline (256-bit TLS 1.3)' },
        { label: 'Privacy & Retention', value: 'Automatic Immediate Deletion After Download' },
        { label: 'Operating System Compatibility', value: 'Windows, macOS, Linux, iOS, Android' },
        { label: 'Registration & Pricing', value: '100% Free / Zero Watermarks or Subscriptions' },
      ],
      tips: [
        'Choose Balanced preset for optimal file size savings without visible compression artifacts.',
        'Select MP4 (H.264 + AAC) for widest playback compatibility across phones and browsers.',
        'Ensure stable internet connectivity when converting larger high-definition media clips.',
      ],
    };
  }

  return {
    appCategory: 'UtilitiesApplication',
    compatibilityText: 'Compliant with ISO 32000-1 international PDF specifications, ensuring flawless rendering on Adobe Acrobat, Apple Preview, Chrome, and mobile PDF viewers.',
    overviewFallback: `${tool.name} by PDFora provides instantaneous, high-fidelity document transformation directly inside your modern web browser without uploading sensitive contracts, resumes, or financial records to remote servers.`,
    overviewDetail: `Whether preparing multi-page PDF archives for academic submission, compressing slide decks for email delivery, or standardizing business invoices, ${tool.name} delivers clean output compliant with ISO 32000-1 PDF standards while keeping zero persistent copies on disk.`,
    specs: [
      { label: 'Supported Input Format', value: tool.acceptedFileLabel || 'Standard PDF, Office & Raster Formats' },
      { label: 'Output Standard', value: 'ISO 32000-1 International Document Specification' },
      { label: 'Processing Architecture', value: 'Client-Side WebAssembly (Zero Server Persistence)' },
      { label: 'Security & Encryption', value: '256-bit TLS 1.3 Transport / Sandboxed In-Memory Execution' },
      { label: 'Operating System Compatibility', value: 'Windows, macOS, Linux, iOS (iPhone/iPad), Android' },
      { label: 'Registration & Pricing', value: '100% Free / No Account or Subscription Required' },
    ],
    tips: [
      'Ensure source documents are free of corrupt font subsets or password locks before processing.',
      'For optimal clarity across desktop and mobile displays, maintain source images at 150 to 300 DPI.',
      'For multi-page bulk batches, close unused background browser tabs to maximize available client RAM.',
    ],
  };
}

export default function ToolLayout({ tool, defaultFormat }) {
  const [openFaq, setOpenFaq] = useState(null);
  const { t, lang } = useLanguage();

  useEffect(() => {
    window.scrollTo(0, 0);
    setOpenFaq(null);
  }, [tool.id]);

  const breadcrumbInfo = getCategoryBreadcrumb(tool.id);
  const categoryName = breadcrumbInfo.category;
  const categoryUrl = `https://pdfora.nimradev.site/tools?category=${breadcrumbInfo.categoryId}`;
  const seoCopy = getCategorySeoCopy(tool);

  const relatedTools = (tool.relatedToolIds && tool.relatedToolIds.length > 0)
    ? tool.relatedToolIds.map(id => TOOLS.find(t => t.id === id)).filter(Boolean)
    : TOOLS.filter(t => t.id !== tool.id).slice(0, 4);

  const canonicalUrl = `https://pdfora.nimradev.site${tool.path}`;
  const seoTitle = tool.metaTitle || `${tool.name} Online — Free, Fast & Private | PDFora`;
  const seoDesc = tool.metaDescription || `${tool.description} 100% free online utility with private processing, zero watermarks, and no registration required.`;
  const h1Title = lang === 'en' && tool.h1Title ? tool.h1Title : t(tool);
  const keywordsStr = (tool.primaryKeywords || []).join(', ');

  const webAppSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    'name': `${tool.name} - PDFora`,
    'url': canonicalUrl,
    'image': 'https://pdfora.nimradev.site/og-image.jpg',
    'screenshot': 'https://pdfora.nimradev.site/og-image.jpg',
    'description': seoDesc,
    'applicationCategory': seoCopy.appCategory,
    'operatingSystem': 'All',
    'browserRequirements': 'Requires JavaScript and HTML5 support',
    'offers': {
      '@type': 'Offer',
      'price': '0',
      'priceCurrency': 'USD'
    },
    'creator': {
      '@type': 'Organization',
      'name': 'PDFora',
      'url': 'https://pdfora.nimradev.site'
    }
  };

  const howToSchema = tool.steps && tool.steps.length > 0 ? {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    'name': `How to use ${tool.name} online with PDFora`,
    'description': `Follow these simple steps to use ${tool.name} for free in your browser with complete privacy.`,
    'step': tool.steps.map((stepText, idx) => ({
      '@type': 'HowToStep',
      'position': idx + 1,
      'name': `Step ${idx + 1}`,
      'text': stepText,
      'url': `${canonicalUrl}#step-${idx + 1}`
    }))
  } : null;

  const faqSchema = tool.faqs && tool.faqs.length > 0 ? {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    'mainEntity': tool.faqs.map(f => ({
      '@type': 'Question',
      'name': f.q,
      'acceptedAnswer': {
        '@type': 'Answer',
        'text': f.a
      }
    }))
  } : null;

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    'itemListElement': [
      {
        '@type': 'ListItem',
        'position': 1,
        'name': 'Home',
        'item': 'https://pdfora.nimradev.site/'
      },
      {
        '@type': 'ListItem',
        'position': 2,
        'name': categoryName,
        'item': categoryUrl
      },
      {
        '@type': 'ListItem',
        'position': 3,
        'name': tool.name,
        'item': canonicalUrl
      }
    ]
  };

  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-[#0D0D14] pt-14 transition-colors">
      <SeoHelmet
        title={seoTitle}
        description={seoDesc}
        keywords={keywordsStr || undefined}
        canonical={canonicalUrl}
      >
        <script type="application/ld+json">
          {JSON.stringify(webAppSchema)}
        </script>
        {howToSchema && (
          <script type="application/ld+json">
            {JSON.stringify(howToSchema)}
          </script>
        )}
        {faqSchema && (
          <script type="application/ld+json">
            {JSON.stringify(faqSchema)}
          </script>
        )}
        <script type="application/ld+json">
          {JSON.stringify(breadcrumbSchema)}
        </script>
      </SeoHelmet>

      {/* ── Breadcrumb ─────────────────────────────────────── */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-2 pb-1 w-full">
        <nav
          className="flex items-center gap-2 text-[11px] font-semibold text-zinc-500 dark:text-zinc-400"
          aria-label="Breadcrumb"
        >
          <Link
            to="/"
            className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
          >
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link
            to={`/tools?category=${breadcrumbInfo.categoryId}`}
            className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
          >
            {t(breadcrumbInfo.categoryId) || categoryName}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="font-bold text-zinc-900 dark:text-white" aria-current="page">
            {t(tool)}
          </span>
        </nav>
      </div>

      {/* ── Tool Hero ──────────────────────────────────────── */}
      <section
        className="py-4 sm:py-5 px-4 sm:px-6 lg:px-8 text-center bg-linear-to-b from-blue-50/50 to-[#F8FAFC] dark:from-blue-950/20 dark:to-[#141622] border-b border-zinc-200 dark:border-[#2A2E45] transition-colors"
        aria-labelledby="tool-heading"
      >
        <div className="max-w-3xl mx-auto space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-[11px] font-bold bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
            <Sparkles className="w-3 h-3 text-blue-600 dark:text-blue-400" aria-hidden="true" />
            <span>100% Free &amp; Private Online Tool</span>
          </div>

          <h1
            id="tool-heading"
            className="text-2xl sm:text-3xl font-extrabold text-zinc-900 dark:text-white tracking-tight"
          >
            {h1Title}
          </h1>

          <p className="text-xs sm:text-sm leading-relaxed max-w-xl mx-auto text-zinc-600 dark:text-zinc-300 font-normal">
            {tool.description}
          </p>
        </div>
      </section>

      {/* ── Tool Interactive Area ─────────────────────────── */}
      <section
        className="px-4 sm:px-6 lg:px-8 py-4 sm:py-6 bg-white dark:bg-[#0D0D14] border-b border-zinc-200 dark:border-[#2A2E45] transition-colors"
        aria-label={`${tool.name} interactive area`}
      >
        <Suspense
          fallback={
            <div className="max-w-3xl mx-auto h-56 rounded-2xl bg-zinc-50 dark:bg-[#141622] border border-dashed border-zinc-200 dark:border-[#2A2E45] flex items-center justify-center">
              <div className="w-8 h-8 rounded-full border-3 border-zinc-200 dark:border-zinc-800 border-t-blue-600 animate-spin" />
            </div>
          }
        >
        {tool.id === 'image-background-remover' ? (
          <BackgroundRemoverTool tool={tool} />
        ) : tool.id === 'image-compressor' ? (
          <ImageCompressorTool tool={tool} />
        ) : (tool.id === 'video-to-audio' || tool.id === 'mp4-to-mp3' || tool.id === 'mute-video') ? (
          <VideoToAudioTool key={tool.id} tool={tool} />
        ) : tool.id === 'audio-compressor' ? (
          <AudioCompressorTool />
        ) : tool.id === 'png-to-svg' ? (
          <PngToSvgTool />
        ) : (
          tool.id === 'image-converter' ||
          [
            'jpg-to-png', 'png-to-jpg', 'webp-to-jpg', 'jpg-to-webp',
            'png-to-webp', 'webp-to-png', 'heic-to-jpg', 'heic-to-png',
            'svg-to-png', 'bmp-to-jpg', 'tiff-to-jpg', 'jfif-to-jpeg',
            'avif-to-jpg', 'avif-to-png', 'gif-to-png'
          ].includes(tool.id)
        ) ? (
          <ImageConverterTool key={tool.id} tool={tool} defaultFormat={defaultFormat} />
        ) : (
          tool.id === 'video-converter' ||
          [
            'mp4-to-gif', 'mov-to-mp4', 'webm-to-mp4',
            'avi-to-mp4', 'mkv-to-mp4', 'mp4-to-webm',
            'mp4-to-mov', 'mp4-to-avi'
          ].includes(tool.id)
        ) ? (
          <VideoConverterTool key={tool.id} tool={tool} defaultFormat={defaultFormat} />
        ) : tool.id === 'video-compressor' ? (
          <VideoCompressorTool />
        ) : tool.id === 'json-to-csv' ? (
          <JsonToCsvTool />
        ) : tool.id === 'base64-to-pdf' ? (
          <Base64ToPdfTool />
        ) : tool.id === 'compress-to-kb' ? (
          <CompressToKbTool />
        ) : tool.id === 'change-background' ? (
          <ChangeBackgroundTool />
        ) : tool.id === 'resize-image' ? (
          <ResizeImageTool />
        ) : tool.id === 'crop-image' ? (
          <CropImageTool />
        ) : tool.id === 'json-formatter' ? (
          <JsonFormatterTool />
        ) : tool.id === 'qr-generator' ? (
          <QrGeneratorTool />
        ) : tool.id === 'unlock-pdf' ? (
          <UnlockPdfTool />
        ) : tool.id === 'protect-pdf' ? (
          <ProtectPdfTool />
        ) : tool.id === 'rotate-pdf' ? (
          <RotatePdfTool />
        ) : tool.id === 'crop-pdf' ? (
          <CropPdfTool />
        ) : tool.id === 'scan-to-pdf' ? (
          <ScanToPdfTool />
        ) : tool.id === 'edit-pdf' ? (
          <EditPdfTool />
        ) : tool.id === 'sign-pdf' ? (
          <SignPdfTool />
        ) : tool.id === 'merge-pdf' ? (
          <MergePdfTool />
        ) : tool.id === 'split-pdf' ? (
          <SplitPdfTool />
        ) : tool.id === 'remove-pages-pdf' ? (
          <RemovePagesPdfTool />
        ) : tool.id === 'watermark-pdf' ? (
          <WatermarkPdfTool />
        ) : tool.id === 'add-page-numbers-pdf' ? (
          <AddPageNumbersPdfTool />
        ) : tool.id === 'redact-pdf' ? (
          <RedactPdfTool />
        ) : tool.id === 'compress-pdf' ? (
          <CompressPdfTool />
        ) : tool.id === 'pdf-to-word' ? (
          <PdfToWordTool />
        ) : tool.id === 'pdf-to-excel' ? (
          <PdfToExcelTool />
        ) : tool.id === 'pdf-to-powerpoint' ? (
          <PdfToPowerpointTool />
        ) : tool.id === 'pdf-to-text' ? (
          <PdfToTextTool />
        ) : (
          <Dropzone key={tool.id} tool={tool} />
        )}
        </Suspense>

        {/* Trust highlights below dropzone */}
        <div className="max-w-4xl mx-auto mt-4 sm:mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { icon: Zap,        title: 'Fast Processing',   sub: 'In-browser engine'   },
            { icon: Sparkles,   title: 'High Quality',      sub: 'Original accuracy'   },
            { icon: ShieldCheck,title: 'Privacy Secured',   sub: 'Zero server uploads' },
            { icon: Smartphone, title: 'Works Everywhere',  sub: 'Mobile & Desktop'    },
          ].map(({ icon: Icon, title, sub }) => (
            <div
              key={title}
              className="flex items-center gap-2.5 p-3 rounded-lg bg-zinc-50 dark:bg-[#141622] border border-zinc-200 dark:border-[#2A2E45]"
            >
              <div className="w-8 h-8 rounded-md flex items-center justify-center shrink-0 bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 border border-blue-100 dark:border-blue-900">
                <Icon className="w-4 h-4" />
              </div>
              <div className="text-left min-w-0">
                <p className="text-xs font-bold text-zinc-900 dark:text-white truncate">{title}</p>
                <p className="text-[10px] text-zinc-500 dark:text-zinc-400 truncate font-normal">{sub}</p>
              </div>
            </div>
          ))}
        </div>

        {/* ── Below-Tool Ad Unit ────────────────────────────
             Fixed min-h-[270px] sm:min-h-[300px] pre-reserves space so no CLS occurs
             when the ad iframe loads. The rectangle variant (280px)
             is the highest-CPM IAB size for utility tool mid-content
             placements. Slot ID comes from VITE_AD_SLOT_TOOL in .env.local. */}
        <div className="max-w-4xl mx-auto mt-4 sm:mt-6 min-h-[90px]">
          <AdBanner
            slot={AD_SLOTS.TOOL_BELOW_CONTENT}
            format="auto"
            className="my-1 sm:my-2"
          />
        </div>
      </section>

      {/* ── About & How It Works (Deep Content Section) ──────────────── */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 border-b border-zinc-200 dark:border-[#2A2E45]">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-xs font-bold bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
            <Sparkles className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
            <span>Comprehensive Tool Guide</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-zinc-900 dark:text-white tracking-tight">
            About {tool.name} &amp; How It Works
          </h2>
          <div className="text-sm sm:text-base leading-relaxed text-zinc-700 dark:text-zinc-300 space-y-3.5 font-normal">
            <p>
              {tool.overview || seoCopy.overviewFallback}
            </p>
            <p>
              {seoCopy.overviewDetail}
            </p>
          </div>
        </div>
      </section>

      {/* ── 4 Core Advantages ────────────────────────────────── */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 border-b border-zinc-200 dark:border-[#2A2E45]">
        <div className="text-center mb-6 space-y-1">
          <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 dark:text-white tracking-tight">
            Why Choose PDFora for {tool.name}?
          </h2>
          <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400">
            Engineered for high performance, unconditional privacy, and total reliability.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-5 rounded-xl bg-white dark:bg-[#141622] border border-zinc-200 dark:border-[#2A2E45] space-y-2">
            <div className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center border border-blue-100 dark:border-blue-800">
              <ShieldCheck className="w-4.5 h-4.5" />
            </div>
            <h3 className="text-sm font-bold text-zinc-900 dark:text-white">100% In-Browser Privacy</h3>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
              Your confidential documents never touch third-party servers. Processing takes place locally in your device RAM via sandboxed WebAssembly execution.
            </p>
          </div>

          <div className="p-5 rounded-xl bg-white dark:bg-[#141622] border border-zinc-200 dark:border-[#2A2E45] space-y-2">
            <div className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center border border-blue-100 dark:border-blue-800">
              <Zap className="w-4.5 h-4.5" />
            </div>
            <h3 className="text-sm font-bold text-zinc-900 dark:text-white">Lightning Hardware Speed</h3>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
              Skip lengthy file upload and download wait times. Local device CPU execution completes most transformations in just 1 to 3 seconds.
            </p>
          </div>

          <div className="p-5 rounded-xl bg-white dark:bg-[#141622] border border-zinc-200 dark:border-[#2A2E45] space-y-2">
            <div className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center border border-blue-100 dark:border-blue-800">
              <Sparkles className="w-4.5 h-4.5" />
            </div>
            <h3 className="text-sm font-bold text-zinc-900 dark:text-white">No Watermarks &amp; 100% Free</h3>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
              No forced accounts, no credit card requirements, and zero advertising watermarks plastered on your final output files.
            </p>
          </div>

          <div className="p-5 rounded-xl bg-white dark:bg-[#141622] border border-zinc-200 dark:border-[#2A2E45] space-y-2">
            <div className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center border border-blue-100 dark:border-blue-800">
              <Globe className="w-4.5 h-4.5" />
            </div>
            <h3 className="text-sm font-bold text-zinc-900 dark:text-white">Universal Compatibility</h3>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {seoCopy.compatibilityText}
            </p>
          </div>
        </div>
      </section>

      {/* ── How to Use ─────────────────────────────────────── */}
      <section
        className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 border-b border-zinc-200 dark:border-[#2A2E45]"
        aria-labelledby="how-to-use-heading"
      >
        <div className="text-center mb-8 space-y-1">
          <h2
            id="how-to-use-heading"
            className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white tracking-tight"
          >
            How to Use {tool.name}
          </h2>
          <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 font-normal">
            Process your documents in three simple steps.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {tool.steps.map((step, idx) => (
            <div
              key={idx}
              className="p-5 rounded-lg bg-white dark:bg-[#141622] border border-zinc-200 dark:border-[#2A2E45] space-y-2.5"
            >
              <div
                className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white font-display bg-blue-600 dark:bg-blue-500"
              >
                {idx + 1}
              </div>
              <h3 className="text-sm font-bold text-zinc-900 dark:text-white">
                Step {idx + 1}
              </h3>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed font-normal">
                {step}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Technical Specifications Table ───────────────────── */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 border-b border-zinc-200 dark:border-[#2A2E45]">
        <div className="mb-4 space-y-1">
          <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 dark:text-white tracking-tight">
            Technical Specifications &amp; Standards
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            Standard compliance, encoding, and execution details for {tool.name}.
          </p>
        </div>

        <div className="overflow-x-auto rounded-xl border border-zinc-200 dark:border-[#2A2E45] bg-white dark:bg-[#141622]">
          <table className="w-full text-left text-xs sm:text-sm">
            <tbody className="divide-y divide-zinc-200 dark:divide-[#2A2E45]">
              {(tool.technicalSpecs || seoCopy.specs).map((spec, idx) => (
                <tr key={idx} className="hover:bg-zinc-50/50 dark:hover:bg-zinc-800/30">
                  <td className="p-3.5 font-bold text-zinc-900 dark:text-white w-1/3 bg-zinc-50 dark:bg-[#1B1E2E]/60 border-r border-zinc-200 dark:border-[#2A2E45]">
                    {spec.label}
                  </td>
                  <td className="p-3.5 text-zinc-600 dark:text-zinc-300">
                    {spec.value}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ── Pro Tips & Best Practices ────────────────────────── */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 border-b border-zinc-200 dark:border-[#2A2E45]">
        <div className="mb-4 space-y-1">
          <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 dark:text-white tracking-tight">
            Pro Tips for Optimal Results
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            Expert recommendations from our document engineering team.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {(tool.proTips || seoCopy.tips).map((tip, idx) => {
            const tipTitle = typeof tip === 'object' && tip !== null ? (tip.title || `Tip #${idx + 1}`) : `Tip #${idx + 1}`;
            const tipText = typeof tip === 'object' && tip !== null ? (tip.tip || tip.desc || tip.text || '') : tip;
            return (
              <div key={idx} className="p-4 rounded-xl bg-blue-50/50 dark:bg-[#141622] border border-blue-100 dark:border-[#2A2E45] space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold text-blue-700 dark:text-blue-400">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
                  <span>{tipTitle}</span>
                </div>
                <p className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-300">
                  {tipText}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── Real-World Use Cases ───────────────────────────── */}
      {tool.useCases?.length > 0 && (
        <section
          className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 border-b border-zinc-200 dark:border-[#2A2E45]"
          aria-labelledby="usecases-heading"
        >
          <div className="text-center mb-8 space-y-1">
            <h2
              id="usecases-heading"
              className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white tracking-tight"
            >
              Who Uses {tool.name}?
            </h2>
            <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 font-normal">
              Built for students, freelancers, accountants, and professionals.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {tool.useCases.map((uc, idx) => (
              <div
                key={idx}
                className="p-4 rounded-lg bg-white dark:bg-[#141622] border border-zinc-200 dark:border-[#2A2E45] space-y-1"
              >
                <h3 className="text-sm font-bold text-zinc-900 dark:text-white">
                  {uc.title}
                </h3>
                <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed font-normal">
                  {uc.desc}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ── Featured Guide Cross-Link ────────────────────────── */}
      {(() => {
        const guideMap = {
          'compress-pdf': 'how-to-compress-pdf-without-losing-quality',
          'compress-to-kb': 'how-to-compress-pdf-without-losing-quality',
          'merge-pdf': 'best-way-to-merge-pdfs',
          'word-to-pdf': 'pdf-vs-word-when-to-use-which',
          'pdf-to-word': 'pdf-vs-word-when-to-use-which',
          'protect-pdf': 'how-to-protect-pdf-with-password',
          'unlock-pdf': 'how-to-protect-pdf-with-password',
          'pdf-to-text': 'convert-scanned-pdf-to-text-ocr',
          'scan-to-pdf': 'convert-scanned-pdf-to-text-ocr',
          'excel-to-pdf': 'how-to-convert-excel-to-pdf-cleanly',
          'pdf-to-excel': 'how-to-convert-excel-to-pdf-cleanly',
          'powerpoint-to-pdf': 'powerpoint-to-pdf-best-practices',
          'pdf-to-powerpoint': 'powerpoint-to-pdf-best-practices',
          'remove-pages-pdf': 'how-to-rearrange-and-delete-pdf-pages',
          'split-pdf': 'how-to-rearrange-and-delete-pdf-pages',
          'rotate-pdf': 'how-to-rearrange-and-delete-pdf-pages',
          'crop-pdf': 'how-to-rearrange-and-delete-pdf-pages',
          'sign-pdf': 'how-to-sign-pdf-documents-online-safely',
          'edit-pdf': 'how-to-sign-pdf-documents-online-safely',
        };
        const targetSlug = guideMap[tool.id] || 'client-side-vs-server-side-pdf-tools';
        const guide = BLOG_POSTS.find(b => b.slug === targetSlug) || BLOG_POSTS[0];

        return (
          <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 border-b border-zinc-200 dark:border-[#2A2E45]">
            <div className="p-5 sm:p-6 rounded-2xl bg-zinc-50 dark:bg-[#141622] border border-zinc-200 dark:border-[#2A2E45] flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="space-y-1 text-center sm:text-left">
                <div className="flex items-center justify-center sm:justify-start gap-1.5 text-[11px] font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Related Educational Guide</span>
                </div>
                <h3 className="text-base sm:text-lg font-bold text-zinc-900 dark:text-white">
                  {guide.title}
                </h3>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 max-w-xl line-clamp-2">
                  {guide.excerpt}
                </p>
              </div>
              <Link
                to={`/blog/${guide.slug}`}
                className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-colors shadow-xs"
              >
                <span>Read Tutorial</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </section>
        );
      })()}

      {/* ── Tool FAQs ──────────────────────────────────────── */}
      {tool.faqs?.length > 0 && (
        <section
          className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-8"
          aria-labelledby="tool-faq-heading"
        >
          <div className="text-center mb-8 space-y-1">
            <h2
              id="tool-faq-heading"
              className="text-2xl font-bold text-zinc-900 dark:text-white tracking-tight"
            >
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3" role="list">
            {tool.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  role="listitem"
                  className={`rounded-lg border overflow-hidden bg-white dark:bg-[#141622] transition-colors ${
                    isOpen
                      ? 'border-blue-600 dark:border-blue-500'
                      : 'border-zinc-200 dark:border-[#2A2E45]'
                  }`}
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-5 py-3.5 text-left flex items-center justify-between gap-4 transition-colors cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <span className={`text-sm font-bold ${isOpen ? 'text-blue-600 dark:text-blue-400' : 'text-zinc-900 dark:text-white'}`}>{faq.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 shrink-0 transition-transform ${isOpen ? 'rotate-180 text-blue-600 dark:text-blue-400' : 'text-zinc-400 dark:text-zinc-500'}`}
                      aria-hidden="true"
                    />
                  </button>
                  <div className={isOpen ? 'px-5 pb-4 pt-1 text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed border-t border-zinc-100 dark:border-[#2A2E45] font-normal' : 'hidden'}>
                    {faq.a}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* ── Related Tools ──────────────────────────────────── */}
      <section
        className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-8"
        aria-labelledby="related-tools-heading"
      >
        <div className="flex items-center justify-between mb-6 pb-2 border-b border-zinc-200 dark:border-[#2A2E45]">
          <h3
            id="related-tools-heading"
            className="text-xs font-bold uppercase tracking-wider text-zinc-900 dark:text-white"
          >
            Explore Related Tools
          </h3>
          <Link
            to="/tools"
            className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300"
          >
            View All Tools
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {relatedTools.map(other => {
            const Icon = iconMap[other.iconName] || FileText;
            const theme = getToolTheme(other.id, other.category);
            return (
              <Link
                key={other.id}
                to={other.path}
                className="group flex flex-col justify-between p-4 rounded-lg bg-white dark:bg-[#141622] border border-zinc-200 dark:border-[#2A2E45] hover:border-blue-600 dark:hover:border-blue-500 hover:bg-zinc-50 dark:hover:bg-[#1B1E2E] transition-all shadow-xs"
                style={{ textDecoration: 'none' }}
              >
                <div>
                  <div className={`w-9 h-9 rounded-md flex items-center justify-center mb-2 border shrink-0 ${theme.iconBg}`}>
                    <Icon className="w-4 h-4" strokeWidth={2} />
                  </div>
                  <h4 className="text-sm font-bold text-zinc-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors mb-0.5">
                    {t(other)}
                  </h4>
                  <p className="text-[11px] text-zinc-500 dark:text-zinc-400 leading-relaxed line-clamp-2 font-normal">
                    {other.shortDesc}
                  </p>
                </div>
                <div className="flex items-center justify-between pt-2 mt-2 text-[11px] font-bold text-zinc-600 dark:text-zinc-300 group-hover:text-blue-600 dark:group-hover:text-blue-400 border-t border-zinc-100 dark:border-[#2A2E45]">
                  <span>Use Tool</span>
                  <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
