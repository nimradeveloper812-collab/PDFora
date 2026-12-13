export const SITE_URL = 'https://pdfora.nimradev.site';
export const DEFAULT_IMAGE = SITE_URL + '/og-image.jpg';
export const HOME_TITLE = 'Free Online PDF Tools to Merge, Compress & Convert | PDFora';
export const HOME_DESCRIPTION = 'Use 21 free PDF tools to merge, split, compress and crop PDFs, convert Office files and images, or extract text with multilingual OCR. No sign-up needed.';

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
};

export function guideSlugFor(toolId) {
  return guideMap[toolId] || 'client-side-vs-server-side-pdf-tools';
}

export function toolSchema(tool, breadcrumbInfo) {
  const canonicalUrl = SITE_URL + tool.path;
  const categoryUrl = SITE_URL + '/tools?category=' + breadcrumbInfo.categoryId;
  const seoDesc = tool.metaDescription;
  const graph = [
    {
      '@type': 'WebApplication',
      name: `${tool.name} - PDFora`,
      url: canonicalUrl,
      image: DEFAULT_IMAGE,
      description: seoDesc,
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'All',
      browserRequirements: 'Requires JavaScript and HTML5 support',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      creator: { '@type': 'Organization', name: 'PDFora', url: SITE_URL },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: breadcrumbInfo.category, item: categoryUrl },
        { '@type': 'ListItem', position: 3, name: tool.name, item: canonicalUrl },
      ],
    },
  ];

  if (tool.steps && tool.steps.length > 0) {
    graph.push({
      '@type': 'HowTo',
      name: `How to use ${tool.name} online with PDFora`,
      description: `How to use ${tool.name} and save the result.`,
      step: tool.steps.map((stepText, idx) => ({
        '@type': 'HowToStep',
        position: idx + 1,
        name: `Step ${idx + 1}`,
        text: stepText,
        url: `${canonicalUrl}#step-${idx + 1}`,
      })),
    });
  }

  if (tool.faqs && tool.faqs.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: tool.faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    });
  }

  return { '@context': 'https://schema.org', '@graph': graph };
}
