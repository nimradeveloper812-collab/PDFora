export const SITE_URL = 'https://pdfora.nimradev.site';
export const DEFAULT_IMAGE = SITE_URL + '/og-image.jpg';
export const HOME_TITLE = 'Free Online PDF Tools to Merge, Compress & Convert | PDFora';
export const HOME_DESCRIPTION = 'Use 21 free PDF tools to merge, split, compress and crop PDFs, convert Office files and images, or extract text with multilingual OCR. No sign-up needed.';

export const formatChoices = [
  {
    title: 'Need a Word file that looks like the PDF?',
    text: 'Use page images to preserve signatures, stamps and columns. If you need to rewrite paragraphs, choose editable text and check line breaks in Word.',
    path: '/pdf-to-word', label: 'Convert PDF to Word',
  },
  {
    title: 'Form rejected a 200 KB file?',
    text: 'Some forms check for 200,000 bytes while a file shown as 200 KB can contain 204,800 bytes. Try a custom target of 195 KB, then check the byte count and read the smallest print.',
    path: '/compress-to-kb', label: 'Compress PDF to a target size',
  },
  {
    title: 'Cannot select Urdu text in a scan?',
    text: 'Rotate sideways pages before running OCR. Select Urdu for the scan and check names, dates and mixed English numbers against the original before copying the text.',
    path: '/pdf-to-text', label: 'Extract text from a scanned PDF',
  },
];

const guideMap = {
  'compress-pdf': 'how-to-compress-pdf-without-losing-quality',
  'compress-to-kb': 'pdf-under-200-kb-for-online-forms',
  'merge-pdf': 'best-way-to-merge-pdfs',
  'word-to-pdf': 'pdf-vs-word-when-to-use-which',
  'pdf-to-word': 'pdf-to-word-keep-formatting',
  'jpg-to-pdf': 'combine-photos-into-one-pdf',
  'png-to-pdf': 'combine-photos-into-one-pdf',
  'protect-pdf': 'how-to-protect-pdf-with-password',
  'unlock-pdf': 'how-to-protect-pdf-with-password',
  'pdf-to-text': 'urdu-pdf-to-text-ocr',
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

export const DIRECTORY_TITLE = 'Free PDF Tools by Task: Convert, Compress, Merge & OCR | PDFora';
export const DIRECTORY_DESCRIPTION = 'Choose from 21 PDF tools by task. Meet a 200 KB upload limit, copy Urdu text from scans, combine documents or save spreadsheets without cut-off columns.';

export const taskChoices = [
  {
    tool: 'compress-to-kb', title: 'Fit a PDF under a 200 KB upload limit',
    tip: 'If the form accepts fewer than 200,000 bytes, try a custom target of 195 KB and check the exact result before uploading.',
    guide: 'Check file size in bytes',
  },
  {
    tool: 'pdf-to-text', title: 'Copy Urdu and English text from a scan',
    tip: 'Try selecting a sentence first. For a picture of a page, choose the main scan language, then add the second language before running OCR.',
    guide: 'Check mixed-language OCR',
  },
  {
    tool: 'merge-pdf', title: 'Send several documents as one PDF',
    tip: 'Add the cover letter first, followed by the CV and certificates. Check the page order before merging and review the final page count.',
    guide: 'Plan the merge order',
  },
  {
    tool: 'excel-to-pdf', title: 'Save a wide spreadsheet without cutting off columns',
    tip: 'Check the print area in Excel. Set the width to one page and leave the height automatic so long tables continue on the next page.',
    guide: 'Prepare a sheet for PDF',
  },
];
