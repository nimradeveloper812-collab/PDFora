import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import Dropzone from './Dropzone';
import AdBanner, { AD_SLOTS } from './AdBanner';
import BackgroundRemoverTool from '../image/BackgroundRemoverTool';
import ImageCompressorTool from '../image/ImageCompressorTool';
import VideoToAudioTool from '../media/VideoToAudioTool';
import AudioCompressorTool from '../media/AudioCompressorTool';
import ImageConverterTool from '../media/ImageConverterTool';
import VideoConverterTool from '../media/VideoConverterTool';
import VideoCompressorTool from '../media/VideoCompressorTool';
import JsonToCsvTool from '../pdf/JsonToCsvTool';
import Base64ToPdfTool from '../pdf/Base64ToPdfTool';
import CompressToKbTool from '../pdf/CompressToKbTool';
import ChangeBackgroundTool from '../image/ChangeBackgroundTool';
import ResizeImageTool from '../image/ResizeImageTool';
import CropImageTool from '../image/CropImageTool';
import PngToSvgTool from '../image/PngToSvgTool';
import JsonFormatterTool from '../pdf/JsonFormatterTool';
import QrGeneratorTool from '../pdf/QrGeneratorTool';
import UnlockPdfTool from '../pdf/UnlockPdfTool';
import ProtectPdfTool from '../pdf/ProtectPdfTool';
import RotatePdfTool from '../pdf/RotatePdfTool';
import CropPdfTool from '../pdf/CropPdfTool';
import ScanToPdfTool from '../pdf/ScanToPdfTool';
import EditPdfTool from '../pdf/EditPdfTool';
import SignPdfTool from '../pdf/SignPdfTool';
import MergePdfTool from '../pdf/MergePdfTool';
import SplitPdfTool from '../pdf/SplitPdfTool';
import RemovePagesPdfTool from '../pdf/RemovePagesPdfTool';
import WatermarkPdfTool from '../pdf/WatermarkPdfTool';
import AddPageNumbersPdfTool from '../pdf/AddPageNumbersPdfTool';
import RedactPdfTool from '../pdf/RedactPdfTool';
import CompressPdfTool from '../pdf/CompressPdfTool';
import PdfToWordTool from '../pdf/PdfToWordTool';
import PdfToExcelTool from '../pdf/PdfToExcelTool';
import PdfToPowerpointTool from '../pdf/PdfToPowerpointTool';
import PdfToTextTool from '../pdf/PdfToTextTool';
import {
  CheckCircle2, HelpCircle, Sparkles, ArrowRight,
  ShieldCheck, Zap, FileText, Table, Presentation,
  Image as ImageIcon, FileImage, Layers, Minimize2,
  Scissors, ChevronDown, Smartphone, Globe, Video, Music, FileAudio, FileVideo, RefreshCw,
  BookOpen
} from 'lucide-react';
import { TOOLS, TOOLS_CATEGORIES, getToolTheme } from '../../data/toolsData';
import { BLOG_POSTS } from '../../data/blogData';
import { useLanguage } from '../../context/LanguageContext';

const iconMap = {
  FileText, Table, Presentation,
  Image: ImageIcon, FileImage, Layers, Minimize2, Scissors, Sparkles,
  Video, Music, FileAudio, FileVideo, RefreshCw
};

export default function ToolLayout({ tool, defaultFormat }) {
  const [openFaq, setOpenFaq] = useState(null);
  const { t } = useLanguage();

  useEffect(() => {
    window.scrollTo(0, 0);
    setOpenFaq(null);
  }, [tool.id]);

  const categoryObj = TOOLS_CATEGORIES.find(c => c.id === tool.category);
  const categoryName = categoryObj ? categoryObj.name : 'Tools';
  const categoryUrl = `https://pdfora.nimradev.site/tools?category=${tool.category}`;

  const relatedTools = (tool.relatedToolIds && tool.relatedToolIds.length > 0)
    ? tool.relatedToolIds.map(id => TOOLS.find(t => t.id === id)).filter(Boolean)
    : TOOLS.filter(t => t.id !== tool.id).slice(0, 4);

  const canonicalUrl = `https://pdfora.nimradev.site${tool.path}`;
  const seoTitle = tool.metaTitle || `${tool.name} Online — Free, Fast & Private | PDFora`;
  const seoDesc = tool.metaDescription || `${tool.description} 100% free online PDF utility with private in-browser WebAssembly processing, zero file limits, and zero server file persistence.`;
  const h1Title = tool.h1Title || tool.name;
  const keywordsStr = (tool.primaryKeywords || []).join(', ');

  const webAppSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    'name': `${tool.name} - PDFora`,
    'url': canonicalUrl,
    'description': tool.description,
    'applicationCategory': 'BusinessApplication',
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
      <Helmet>
        <title>{seoTitle}</title>
        <meta name="description" content={seoDesc} />
        {keywordsStr && <meta name="keywords" content={keywordsStr} />}
        <link rel="canonical" href={canonicalUrl} />

        <meta property="og:type" content="website" />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:title" content={seoTitle} />
        <meta property="og:description" content={seoDesc} />
        <meta property="og:image" content="https://pdfora.nimradev.site/og-image.jpg" />
        <meta property="og:site_name" content="PDFora" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:url" content={canonicalUrl} />
        <meta name="twitter:title" content={seoTitle} />
        <meta name="twitter:description" content={seoDesc} />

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
      </Helmet>

      {/* ── Breadcrumb ─────────────────────────────────────── */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-2 pb-1 w-full">
        <nav
          className="flex items-center gap-2 text-[11px] font-semibold text-zinc-500 dark:text-zinc-400"
          aria-label="Breadcrumb"
        >
          <Link
            to="/"
            className="hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
          >
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link
            to={`/tools?category=${tool.category}`}
            className="hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
          >
            {t(tool.category) || categoryName}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="font-bold text-zinc-900 dark:text-white" aria-current="page">
            {t(tool)}
          </span>
        </nav>
      </div>

      {/* ── Tool Hero ──────────────────────────────────────── */}
      <section
        className="py-2 sm:py-3 px-4 sm:px-6 lg:px-8 text-center bg-[#F8FAFC] dark:bg-[#141622] border-b border-zinc-100 dark:border-[#2A2E45] transition-colors"
        aria-labelledby="tool-heading"
      >
        <div className="max-w-3xl mx-auto space-y-1.5">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-purple-50 dark:bg-purple-950/50 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800">
            <Sparkles className="w-3 h-3 text-purple-600 dark:text-purple-400" aria-hidden="true" />
            <span>100% Free &amp; Private In-Browser Tool</span>
          </div>

          <h1
            id="tool-heading"
            className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-zinc-900 dark:text-white tracking-tight"
          >
            {t(tool)}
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
              <div className="w-8 h-8 rounded-md flex items-center justify-center shrink-0 bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 border border-purple-100 dark:border-purple-900">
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
          <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-xs font-bold bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800">
            <Sparkles className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
            <span>Comprehensive Tool Guide</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-zinc-900 dark:text-white tracking-tight">
            About {tool.name} &amp; How It Works
          </h2>
          <div className="text-sm sm:text-base leading-relaxed text-zinc-700 dark:text-zinc-300 space-y-3.5 font-normal">
            <p>
              {tool.overview || `${tool.name} by PDFora provides instantaneous, high-fidelity document transformation directly inside your modern web browser. Traditional online utility websites force users to upload their sensitive personal contracts, resumes, financial ledgers, and confidential records to distant third-party servers. PDFora executes all primary text formatting, layout restructuring, raster optimization, and stream packaging locally in your browser memory via WebAssembly and Canvas pipelines.`}
            </p>
            <p>
              Whether you are preparing multi-page PDF archives for academic submission, compressing high-resolution slide presentations for email delivery, or standardizing business invoices for accounting compliance, {tool.name} delivers precision output while ensuring zero server file persistence and 100% data confidentiality. Every file operation complies with universal ISO 32000-1 document standards for seamless viewing across all desktop and mobile PDF readers.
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
            <div className="w-8 h-8 rounded-lg bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 flex items-center justify-center border border-purple-100 dark:border-purple-800">
              <ShieldCheck className="w-4.5 h-4.5" />
            </div>
            <h3 className="text-sm font-bold text-zinc-900 dark:text-white">100% In-Browser Privacy</h3>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
              Your confidential documents never touch third-party servers. Processing takes place locally in your device RAM via sandboxed WebAssembly execution.
            </p>
          </div>

          <div className="p-5 rounded-xl bg-white dark:bg-[#141622] border border-zinc-200 dark:border-[#2A2E45] space-y-2">
            <div className="w-8 h-8 rounded-lg bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 flex items-center justify-center border border-purple-100 dark:border-purple-800">
              <Zap className="w-4.5 h-4.5" />
            </div>
            <h3 className="text-sm font-bold text-zinc-900 dark:text-white">Lightning Hardware Speed</h3>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
              Skip lengthy file upload and download wait times. Local device CPU execution completes most transformations in just 1 to 3 seconds.
            </p>
          </div>

          <div className="p-5 rounded-xl bg-white dark:bg-[#141622] border border-zinc-200 dark:border-[#2A2E45] space-y-2">
            <div className="w-8 h-8 rounded-lg bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 flex items-center justify-center border border-purple-100 dark:border-purple-800">
              <Sparkles className="w-4.5 h-4.5" />
            </div>
            <h3 className="text-sm font-bold text-zinc-900 dark:text-white">No Watermarks &amp; 100% Free</h3>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
              No forced accounts, no credit card requirements, and zero advertising watermarks plastered on your final output files.
            </p>
          </div>

          <div className="p-5 rounded-xl bg-white dark:bg-[#141622] border border-zinc-200 dark:border-[#2A2E45] space-y-2">
            <div className="w-8 h-8 rounded-lg bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 flex items-center justify-center border border-purple-100 dark:border-purple-800">
              <Globe className="w-4.5 h-4.5" />
            </div>
            <h3 className="text-sm font-bold text-zinc-900 dark:text-white">Universal Compatibility</h3>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
              Compliant with ISO 32000-1 international PDF specifications, ensuring flawless rendering on Adobe Acrobat, Apple Preview, Chrome, and mobile PDF viewers.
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
                className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white font-display bg-purple-600 dark:bg-purple-500"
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
              {(tool.technicalSpecs || [
                { label: 'Supported Input Format', value: tool.acceptedFileLabel || 'Standard PDF, Office & Raster Formats' },
                { label: 'Output Standard', value: 'ISO 32000-1 International Document Specification' },
                { label: 'Processing Architecture', value: 'Client-Side WebAssembly (Zero Server Persistence)' },
                { label: 'Security & Encryption', value: '256-bit TLS 1.3 Transport / Sandboxed In-Memory Execution' },
                { label: 'Operating System Compatibility', value: 'Windows, macOS, Linux, iOS (iPhone/iPad), Android' },
                { label: 'Registration & Pricing', value: '100% Free / No Account or Subscription Required' }
              ]).map((spec, idx) => (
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
          {(tool.proTips || [
            'Ensure source documents are free of corrupt font subsets or password locks before processing.',
            'For optimal clarity across desktop and mobile displays, maintain source images at 150 to 300 DPI.',
            'For multi-page bulk batches, close unused background browser tabs to maximize available client RAM.'
          ]).map((tip, idx) => {
            const tipTitle = typeof tip === 'object' && tip !== null ? (tip.title || `Tip #${idx + 1}`) : `Tip #${idx + 1}`;
            const tipText = typeof tip === 'object' && tip !== null ? (tip.tip || tip.desc || tip.text || '') : tip;
            return (
              <div key={idx} className="p-4 rounded-xl bg-purple-50/50 dark:bg-[#141622] border border-purple-100 dark:border-[#2A2E45] space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold text-purple-700 dark:text-purple-400">
                  <CheckCircle2 className="w-4 h-4 text-purple-600 shrink-0" />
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
                <div className="flex items-center justify-center sm:justify-start gap-1.5 text-[11px] font-bold text-purple-600 dark:text-purple-400 uppercase tracking-wider">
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
                className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold transition-colors shadow-xs"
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
                      ? 'border-purple-600 dark:border-purple-500'
                      : 'border-zinc-200 dark:border-[#2A2E45]'
                  }`}
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-5 py-3.5 text-left flex items-center justify-between gap-4 transition-colors cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <span className={`text-sm font-bold ${isOpen ? 'text-purple-600 dark:text-purple-400' : 'text-zinc-900 dark:text-white'}`}>{faq.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 shrink-0 transition-transform ${isOpen ? 'rotate-180 text-purple-600 dark:text-purple-400' : 'text-zinc-400 dark:text-zinc-500'}`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 pt-1 text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed border-t border-zinc-100 dark:border-[#2A2E45] font-normal">
                      {faq.a}
                    </div>
                  )}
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
            className="inline-flex items-center gap-1 text-xs font-bold text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300"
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
                className="group flex flex-col justify-between p-4 rounded-lg bg-white dark:bg-[#141622] border border-zinc-200 dark:border-[#2A2E45] hover:border-purple-600 dark:hover:border-purple-500 hover:bg-zinc-50 dark:hover:bg-[#1B1E2E] transition-all shadow-xs"
                style={{ textDecoration: 'none' }}
              >
                <div>
                  <div className={`w-9 h-9 rounded-md flex items-center justify-center mb-2 border shrink-0 ${theme.iconBg}`}>
                    <Icon className="w-4 h-4" strokeWidth={2} />
                  </div>
                  <h4 className="text-sm font-bold text-zinc-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors mb-0.5">
                    {t(other)}
                  </h4>
                  <p className="text-[11px] text-zinc-500 dark:text-zinc-400 leading-relaxed line-clamp-2 font-normal">
                    {other.shortDesc}
                  </p>
                </div>
                <div className="flex items-center justify-between pt-2 mt-2 text-[11px] font-bold text-zinc-600 dark:text-zinc-300 group-hover:text-purple-600 dark:group-hover:text-purple-400 border-t border-zinc-100 dark:border-[#2A2E45]">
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
