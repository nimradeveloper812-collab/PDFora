export const CATEGORIES_DATA = [
  {
    id: 'pdf-organization',
    name: 'PDF Organization',
    iconName: 'Layers',
    desc: 'Organize, merge, split, extract, and rearrange your PDF pages.',
    subcategories: [
      {
        id: 'merge-split',
        name: 'Merge & Split',
        desc: 'Combine multiple files or separate pages.',
        toolIds: ['merge-pdf', 'split-pdf']
      },
      {
        id: 'page-management',
        name: 'Page Management',
        desc: 'Delete, rotate, or crop PDF pages.',
        toolIds: ['remove-pages-pdf', 'rotate-pdf', 'crop-pdf']
      }
    ]
  },
  {
    id: 'pdf-conversion',
    name: 'PDF Conversion',
    iconName: 'ArrowRightLeft',
    desc: 'Convert PDFs to Word, Excel, PowerPoint, and text, or convert files to PDF.',
    subcategories: [
      {
        id: 'pdf-to-other',
        name: 'PDF → Other Formats',
        desc: 'Export PDF documents to editable Office files or plain text.',
        toolIds: [
          'pdf-to-word', 'pdf-to-excel', 'pdf-to-powerpoint',
          'pdf-to-text'
        ]
      },
      {
        id: 'other-to-pdf',
        name: 'Other Formats → PDF',
        desc: 'Convert Office documents, web pages, scans, and photos to PDF.',
        toolIds: [
          'word-to-pdf', 'excel-to-pdf', 'powerpoint-to-pdf',
          'jpg-to-pdf', 'png-to-pdf', 'html-to-pdf', 'scan-to-pdf', 'base64-to-pdf'
        ]
      }
    ]
  },
  {
    id: 'pdf-security',
    name: 'PDF Security',
    iconName: 'ShieldCheck',
    desc: 'Encrypt PDFs with password protection or unlock restricted PDF files.',
    subcategories: [
      {
        id: 'protection-passwords',
        name: 'Protection & Passwords',
        desc: 'Encrypt PDFs with passwords or unlock protected files.',
        toolIds: ['protect-pdf', 'unlock-pdf']
      }
    ]
  },
  {
    id: 'pdf-compression',
    name: 'PDF Compression & Size Target',
    iconName: 'Minimize2',
    desc: 'Shrink PDF file sizes for email, forms, and passport applications.',
    subcategories: [
      {
        id: 'compression-optimization',
        name: 'Optimization',
        desc: 'Reduce file sizes to under 100KB, 200KB, 500KB, or custom targets.',
        toolIds: ['compress-pdf', 'compress-to-kb']
      }
    ]
  }
];

export function getCategoryBreadcrumb(toolId) {
  for (const cat of CATEGORIES_DATA) {
    for (const sub of cat.subcategories) {
      if (sub.toolIds.includes(toolId)) {
        return {
          categoryId: cat.id,
          category: cat.name,
          subcategory: sub.name,
          fullPath: `${cat.name} → ${sub.name}`
        };
      }
    }
  }
  return { categoryId: 'pdf-organization', category: 'PDF Tools', subcategory: 'General', fullPath: 'PDF Tools' };
}
