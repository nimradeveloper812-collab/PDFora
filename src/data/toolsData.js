export const TOOLS_CATEGORIES = [
  {
    "id": "all",
    "name": "All Tools",
    "shortName": "All",
    "desc": "Complete suite of free online PDF organization, conversion, editing, compression, and security tools."
  },
  {
    "id": "pdf",
    "name": "PDF Tools",
    "shortName": "PDF",
    "desc": "Everything you need to merge, split, compress, and organize PDF documents."
  },
  {
    "id": "documents",
    "name": "Word & Document Tools",
    "shortName": "Documents",
    "desc": "Convert seamlessly between Microsoft Word (.docx), Excel (.xlsx), and PDF formats."
  }
];

export function getToolTheme(toolId, category) {
  // PDFora Primary Corporate Blue Theme
  if (toolId === 'compress-pdf' || toolId === 'split-pdf' || toolId === 'merge-pdf') {
    return {
      name: 'blue',
      iconBg: 'bg-blue-50 text-blue-600 border-blue-100',
      badgeBg: 'bg-blue-50 text-blue-700 border-blue-200',
      btnBg: 'bg-blue-600 hover:bg-blue-700 text-white shadow-blue-500/20',
      accentColor: '#2563EB',
      lightBg: '#EFF6FF',
      badgeTextColor: '#1E40AF',
    };
  }
  // Word & Document Tools
  if (toolId === 'word-to-pdf' || toolId === 'pdf-to-word') {
    return {
      name: 'indigo',
      iconBg: 'bg-indigo-50 text-indigo-600 border-indigo-100',
      badgeBg: 'bg-indigo-50 text-indigo-700 border-indigo-200',
      btnBg: 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-indigo-500/20',
      accentColor: '#4F46E5',
      lightBg: '#EEF2FF',
      badgeTextColor: '#4F46E5',
    };
  }
  // Spreadsheet Tools
  if (toolId === 'excel-to-pdf' || toolId === 'pdf-to-excel') {
    return {
      name: 'emerald',
      iconBg: 'bg-emerald-50 text-emerald-600 border-emerald-100',
      badgeBg: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      btnBg: 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-emerald-500/20',
      accentColor: '#059669',
      lightBg: '#ECFDF5',
      badgeTextColor: '#059669',
    };
  }
  // Presentation & Image-to-PDF Tools
  if (toolId === 'powerpoint-to-pdf' || toolId === 'jpg-to-pdf' || toolId === 'png-to-pdf') {
    return {
      name: 'sky',
      iconBg: 'bg-sky-50 text-sky-600 border-sky-100',
      badgeBg: 'bg-sky-50 text-sky-700 border-sky-200',
      btnBg: 'bg-sky-600 hover:bg-sky-700 text-white shadow-sky-500/20',
      accentColor: '#0284C7',
      lightBg: '#F0F9FF',
      badgeTextColor: '#0369A1',
    };
  }
  // Default PDFora Brand Theme -> Corporate Blue
  return {
    name: 'blue',
    iconBg: 'bg-blue-50 text-blue-600 border-blue-100',
    badgeBg: 'bg-blue-50 text-blue-700 border-blue-200',
    btnBg: 'bg-blue-600 hover:bg-blue-700 text-white shadow-blue-500/20',
    accentColor: '#2563EB',
    lightBg: '#EFF6FF',
    badgeTextColor: '#1E3A8A',
  };
}

export const TOOLS = [
  {
    "id": "word-to-pdf",
    "name": "Word to PDF",
    "slug": "word-to-pdf",
    "path": "/word-to-pdf",
    "category": "documents",
    "popular": true,
    "shortDesc": "Convert DOCX and DOC files to PDF online with high accuracy and privacy.",
    "description": "Easily turn Microsoft Word documents (.docx, .doc) into clean, professional PDF files. Preserves layout, formatting, images, and tables.",
    "iconName": "FileText",
    "badge": "Popular",
    "acceptedTypes": ".docx, .doc, application/vnd.openxmlformats-officedocument.wordprocessingml.document, application/msword",
    "acceptedFileLabel": "DOCX, DOC files",
    "maxFiles": 10,
    "options": [
      {
        "id": "orientation",
        "label": "Page Orientation",
        "type": "select",
        "default": "auto",
        "choices": [
          {
            "value": "auto",
            "label": "Auto Detect"
          },
          {
            "value": "portrait",
            "label": "Portrait"
          },
          {
            "value": "landscape",
            "label": "Landscape"
          }
        ]
      },
      {
        "id": "margin",
        "label": "Page Margins",
        "type": "select",
        "default": "normal",
        "choices": [
          {
            "value": "normal",
            "label": "Normal (Standard)"
          },
          {
            "value": "narrow",
            "label": "Narrow"
          },
          {
            "value": "wide",
            "label": "Wide"
          }
        ]
      }
    ],
    "features": [
      "Original formatting, headings & typography retained",
      "Supports modern DOCX with embedded images and tables",
      "Supports multilingual scripts (Urdu, Arabic, Hindi, CJK, Cyrillic)",
      "100% private in-browser client-side processing"
    ],
    "steps": [
      "Upload your Word document (.docx or .doc) via drag & drop or file picker.",
      "Adjust orientation or page margins if necessary.",
      "Click \"Convert to PDF\" to instantly generate and download your PDF."
    ],
    "overview": "PDFora Word to PDF converter provides instantaneous, high-fidelity document transformation directly inside your modern web browser. Traditional online converters upload your sensitive contracts, resumes, and personal documents to distant third-party servers. PDFora executes text formatting, layout restructuring, and image embedding locally in your browser memory via WebAssembly and Canvas pipelines, ensuring zero latency and maximum privacy.",
    "useCases": [
      {
        "title": "Academic Papers & Theses",
        "desc": "Students and university researchers convert research submissions, assignments, and citations with strict layout preservation across any operating system."
      },
      {
        "title": "Resumes & Job Applications",
        "desc": "Job seekers lock their CV formatting so recruiters view consistent margins, fonts, and contact icons regardless of their Microsoft Word version."
      },
      {
        "title": "Legal Contracts & Agreements",
        "desc": "Legal professionals convert drafts to immutable PDF files ready for digital signatures, client review, and compliance archiving."
      },
      {
        "title": "Business Proposals & Invoices",
        "desc": "Small businesses and freelancers export client proposals, sales estimates, and billing sheets with crisp tables and brand logos."
      }
    ],
    "technicalSpecs": [
      {
        "label": "Supported Input Formats",
        "value": ".docx, .doc (Microsoft Word 97-2024, Office 365, LibreOffice Writer)"
      },
      {
        "label": "Output Standard",
        "value": "ISO 32000-1 PDF (Universal Reader Compatible)"
      },
      {
        "label": "Processing Architecture",
        "value": "In-Browser Client-Side Engine (Zero Server File Persistence)"
      },
      {
        "label": "Character Encodings",
        "value": "UTF-8, WinAnsi, Arabic/Urdu RTL, Indic, CJK, Cyrillic, Greek"
      },
      {
        "label": "Max File Batch",
        "value": "Up to 10 files per conversion session"
      }
    ],
    "proTips": [
      "Ensure standard font families (Arial, Times New Roman, Calibri, Georgia) are used for optimal cross-platform rendering.",
      "For complex multi-column documents, verify table boundaries before exporting to maintain exact column widths.",
      "Use high-resolution PNG or JPEG images in your Word file for crystal-clear printed results."
    ],
    "faqs": [
      {
        "q": "Will my document formatting and tables be preserved?",
        "a": "Yes. PDFora parses paragraph alignments, font styles (bold, italic, underline), embedded images, and data tables to recreate an exact visual representation in PDF format."
      },
      {
        "q": "Are my confidential documents uploaded to any remote server?",
        "a": "No. PDFora processes DOCX files natively in your browser session. Your documents never leave your device, ensuring complete privacy and compliance with data protection laws."
      },
      {
        "q": "Can I convert multilingual Word files containing Urdu, Arabic, or Chinese?",
        "a": "Absolutely. Our universal font cascade supports right-to-left (RTL) scripts, Devanagari, East Asian CJK characters, European accents, and math symbols seamlessly."
      },
      {
        "q": "Do I need Microsoft Office installed on my computer?",
        "a": "No software installation is required. PDFora works completely in your web browser across Windows, macOS, Linux, iPhone, iPad, and Android."
      }
    ],
    "metaTitle": "Word to PDF Converter Online Free — DOCX to PDF | PDFora",
    "metaDescription": "Convert Microsoft Word (.docx, .doc) documents to PDF online for free. Preserves formatting, tables, fonts, and images with 100% private in-browser processing.",
    "h1Title": "Word to PDF Converter Online",
    "primaryKeywords": [
      "word to pdf",
      "convert docx to pdf",
      "word to pdf online free",
      "doc to pdf",
      "convert word to pdf"
    ],
    "relatedToolIds": [
      "pdf-to-word",
      "excel-to-pdf",
      "powerpoint-to-pdf",
      "merge-pdf"
    ]
  },
  {
    "id": "excel-to-pdf",
    "name": "Excel to PDF",
    "slug": "excel-to-pdf",
    "path": "/excel-to-pdf",
    "category": "documents",
    "shortDesc": "Convert Excel spreadsheets (XLS, XLSX) into readable PDF documents.",
    "description": "Transform Microsoft Excel sheets into perfectly formatted PDFs. Control table scaling, page orientation, and sheet selection.",
    "iconName": "Table",
    "badge": "Popular",
    "acceptedTypes": ".xls, .xlsx, application/vnd.ms-excel, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    "acceptedFileLabel": "XLS, XLSX files",
    "maxFiles": 5,
    "options": [
      {
        "id": "fitPages",
        "label": "Table Scaling",
        "type": "select",
        "default": "fit-width",
        "choices": [
          {
            "value": "fit-width",
            "label": "Fit All Columns on One Page"
          },
          {
            "value": "actual-size",
            "label": "Actual Sheet Size"
          },
          {
            "value": "fit-sheet",
            "label": "Fit Whole Sheet on One Page"
          }
        ]
      },
      {
        "id": "orientation",
        "label": "Orientation",
        "type": "select",
        "default": "landscape",
        "choices": [
          {
            "value": "landscape",
            "label": "Landscape (Recommended for tables)"
          },
          {
            "value": "portrait",
            "label": "Portrait"
          }
        ]
      }
    ],
    "features": [
      "Auto-fits wide tables and columns cleanly on single pages",
      "Preserves cell grids, numbers, currencies, and formula outputs",
      "Supports multi-sheet workbooks in sequential order",
      "Client-side computation ensures sensitive financial figures remain private"
    ],
    "steps": [
      "Select or drag and drop your Excel spreadsheet (.xlsx or .xls).",
      "Choose your table scaling preference (Fit Width or Actual Size) and orientation.",
      "Click \"Convert to PDF\" and download your publication-ready document."
    ],
    "overview": "Converting spreadsheets to PDF is often frustrating due to cut-off columns, orphaned rows, and broken financial tables. PDFora Excel to PDF converter intelligently detects table boundaries and scales wide financial worksheets cleanly across landscape or portrait PDF pages. Financial analysts, accountants, and administrators can create polished reports without needing complex print-area configurations in Excel.",
    "useCases": [
      {
        "title": "Financial Statements & Audits",
        "desc": "Accountants export balance sheets, profit-and-loss statements, and cash-flow projections with aligned numbers and currency symbols."
      },
      {
        "title": "Project Timelines & Gantt Charts",
        "desc": "Project managers transform task schedules and milestone tracking sheets into easy-to-share executive PDF summaries."
      },
      {
        "title": "Inventory & Stock Records",
        "desc": "Warehouse and retail managers compile stock counts, product catalogs, and price lists into unalterable PDF files."
      },
      {
        "title": "Grade Books & Attendance Records",
        "desc": "Teachers and academic staff generate clean student scorecards and semester attendance sheets for printing."
      }
    ],
    "technicalSpecs": [
      {
        "label": "Supported Input Formats",
        "value": ".xlsx, .xls (Microsoft Excel 97-2024, Google Sheets export, CSV)"
      },
      {
        "label": "Scaling Modes",
        "value": "Fit Width, Actual Sheet Size, Fit Whole Sheet"
      },
      {
        "label": "Multi-Sheet Handling",
        "value": "Sequential page compilation across all workbook sheets"
      },
      {
        "label": "Data Security",
        "value": "100% In-Memory Processing (No financial data transmission)"
      },
      {
        "label": "Max File Size",
        "value": "Up to 50 MB spreadsheets per session"
      }
    ],
    "proTips": [
      "Choose Landscape orientation for sheets with more than 6 columns to prevent narrow cell text wrapping.",
      "Hide calculation scratchpad columns in Excel before conversion if you only want the summary table visible.",
      "Use the \"Fit All Columns\" option to guarantee your table never splits horizontally across pages."
    ],
    "faqs": [
      {
        "q": "Does it support workbooks with multiple sheets/tabs?",
        "a": "Yes. Every worksheet contained in your Excel workbook is compiled sequentially into the output PDF document."
      },
      {
        "q": "Will my cell formulas display correctly?",
        "a": "The converter calculates and outputs the final displayed values, formatted numbers, percentages, and currencies."
      },
      {
        "q": "Are my financial spreadsheets secure?",
        "a": "Completely. Files are parsed entirely in your browser without transmitting your numbers to remote servers."
      },
      {
        "q": "Can I convert .xls files created in older Excel versions?",
        "a": "Yes. Both modern XML-based .xlsx files and legacy binary .xls files from Excel 97–2003 are fully supported."
      }
    ],
    "metaTitle": "Excel to PDF Converter Online Free — XLSX to PDF | PDFora",
    "metaDescription": "Convert Excel spreadsheets (.xlsx, .xls) to PDF online for free. Auto-fit wide columns, keep formula values, and format clean PDF reports privately.",
    "h1Title": "Excel to PDF Converter Online",
    "primaryKeywords": [
      "excel to pdf",
      "xlsx to pdf converter",
      "convert excel to pdf online",
      "xls to pdf",
      "spreadsheet to pdf"
    ],
    "relatedToolIds": [
      "pdf-to-excel",
      "word-to-pdf",
      "powerpoint-to-pdf",
      "compress-pdf"
    ]
  },
  {
    "id": "powerpoint-to-pdf",
    "name": "PowerPoint to PDF",
    "slug": "powerpoint-to-pdf",
    "path": "/powerpoint-to-pdf",
    "category": "pdf",
    "shortDesc": "Convert PPT and PPTX presentations into PDF handouts.",
    "description": "Turn Microsoft PowerPoint slides into high-resolution PDF documents for easy sharing, viewing, and printing.",
    "iconName": "Presentation",
    "badge": "",
    "acceptedTypes": ".ppt, .pptx, application/vnd.ms-powerpoint, application/vnd.openxmlformats-officedocument.presentationml.presentation",
    "acceptedFileLabel": "PPT, PPTX files",
    "maxFiles": 5,
    "options": [
      {
        "id": "slidesPerPage",
        "label": "Slides Per Page",
        "type": "select",
        "default": "1",
        "choices": [
          {
            "value": "1",
            "label": "1 Slide per page (Full Screen 16:9)"
          },
          {
            "value": "2",
            "label": "2 Slides per page (Handout)"
          },
          {
            "value": "4",
            "label": "4 Slides per page (Grid)"
          }
        ]
      }
    ],
    "features": [
      "Widescreen 16:9 and standard 4:3 slide geometry preserved",
      "Maintains typography, diagrams, shapes, and color schemes",
      "Supports PPTX and legacy PPT presentations",
      "Creates compact, lightweight PDF handouts ideal for emailing"
    ],
    "steps": [
      "Upload your PowerPoint (.pptx or .ppt) presentation.",
      "Select your preferred slide layout (Full Screen 1 Slide per page or Handout).",
      "Click \"Convert to PDF\" to generate and download your PDF slides."
    ],
    "overview": "Presentations shared as raw PPTX files frequently suffer from missing fonts, broken slide layouts, or unwanted accidental edits on target computers. PDFora PowerPoint to PDF converter freezes your slides into standard, tamper-proof PDF documents. Every slide retains its exact dimensions, typography, embedded imagery, and visual hierarchy, ensuring your presentation looks identical on projectors, tablets, and smartphones.",
    "useCases": [
      {
        "title": "Conference Handouts & Slide Decks",
        "desc": "Speakers and keynote presenters export slide decks for attendees to review and annotate on laptops or mobile devices."
      },
      {
        "title": "Investor Pitch Decks",
        "desc": "Startup founders convert confidential pitch decks into secure, uneditable PDFs to share with venture capitalists and angel investors."
      },
      {
        "title": "Classroom Lecture Slides",
        "desc": "Professors and educators distribute lecture notes in 2-up or 4-up handout formats for student printing and note-taking."
      },
      {
        "title": "Corporate Training Modules",
        "desc": "HR and training departments produce standardized training manuals and compliance decks for employee onboarding."
      }
    ],
    "technicalSpecs": [
      {
        "label": "Supported Input Formats",
        "value": ".pptx, .ppt (Microsoft PowerPoint 97-2024, Google Slides export, Keynote export)"
      },
      {
        "label": "Slide Aspect Ratios",
        "value": "16:9 Widescreen, 16:10, 4:3 Standard"
      },
      {
        "label": "Output Document Format",
        "value": "Vector-enabled High DPI PDF"
      },
      {
        "label": "Processing Security",
        "value": "100% Client-Side In-Memory Execution"
      },
      {
        "label": "Max File Limit",
        "value": "Up to 5 presentations per batch"
      }
    ],
    "proTips": [
      "For printing physical notes, select \"2 Slides per page\" to balance readability with paper conservation.",
      "Ensure high-contrast text against slide background colors to ensure legibility when projected in bright rooms.",
      "Convert your presentation to PDF before uploading to LinkedIn Slides or SlideShare for perfect slide transitions."
    ],
    "faqs": [
      {
        "q": "Will slide animations and sound effects be included in the PDF?",
        "a": "PDF is a static page format. Animations and audio clips are flattened into their final visual appearance on each slide."
      },
      {
        "q": "Are custom embedded fonts and vector shapes preserved?",
        "a": "Yes. Slide layouts, vector geometries, shapes, and typography are rendered cleanly in the PDF output."
      },
      {
        "q": "Can I view the converted PDF in full screen like a slideshow?",
        "a": "Yes. Modern PDF readers (Adobe Acrobat, Chrome, Edge, Apple Preview) offer Full-Screen Presentation Mode (Ctrl+L or Cmd+L)."
      }
    ],
    "metaTitle": "PowerPoint to PDF Converter Online Free — PPTX to PDF | PDFora",
    "metaDescription": "Convert PowerPoint presentations (.pptx, .ppt) to high-resolution PDF handouts online for free. Fast, private slide conversion with zero uploads.",
    "h1Title": "PowerPoint to PDF Converter Online",
    "primaryKeywords": [
      "powerpoint to pdf",
      "pptx to pdf",
      "convert ppt to pdf online",
      "slides to pdf",
      "presentation to pdf"
    ],
    "relatedToolIds": [
      "word-to-pdf",
      "excel-to-pdf",
      "merge-pdf"
    ]
  },
  {
    "id": "jpg-to-pdf",
    "name": "JPG to PDF",
    "slug": "jpg-to-pdf",
    "path": "/jpg-to-pdf",
    "category": "pdf",
    "popular": true,
    "shortDesc": "Convert JPG, PNG, WEBP and BMP images into a clean single PDF.",
    "description": "Combine multiple images into one ordered PDF document. Reorder images, set custom margins, and adjust page dimensions.",
    "iconName": "Image",
    "badge": "Popular",
    "acceptedTypes": ".jpg, .jpeg, .png, .webp, .bmp, image/jpeg, image/png, image/webp",
    "acceptedFileLabel": "JPG, PNG, WEBP, BMP images",
    "maxFiles": 30,
    "options": [
      {
        "id": "pageSize",
        "label": "PDF Page Size",
        "type": "select",
        "default": "auto",
        "choices": [
          {
            "value": "auto",
            "label": "Auto (Match Image Aspect Ratio)"
          },
          {
            "value": "a4",
            "label": "A4 (Standard Paper)"
          },
          {
            "value": "us-letter",
            "label": "US Letter"
          }
        ]
      },
      {
        "id": "margin",
        "label": "Image Margin",
        "type": "select",
        "default": "small",
        "choices": [
          {
            "value": "none",
            "label": "No Margin (Full Bleed)"
          },
          {
            "value": "small",
            "label": "Small Margin"
          },
          {
            "value": "large",
            "label": "Large Margin"
          }
        ]
      }
    ],
    "features": [
      "Combine up to 30 mixed image formats (JPG, PNG, WEBP, BMP) into 1 PDF",
      "Smart page auto-orientation matching portrait and landscape photos",
      "Custom margin settings and standard A4/Letter page scaling",
      "100% private in-browser image assembly"
    ],
    "steps": [
      "Upload or drag & drop one or multiple images.",
      "Reorder images and customize page size and margin settings.",
      "Click \"Convert to PDF\" to generate and download your PDF document."
    ],
    "overview": "Assembling photographic evidence, scanned receipts, textbook notes, and presentation graphics into a single document is easiest in PDF format. PDFora JPG to PDF converter allows you to combine up to 30 images in any sequence. You can configure page orientation, margins, and paper sizes (A4 or US Letter) to ensure your photo document prints cleanly without clipping.",
    "useCases": [
      {
        "title": "Expense Receipts & Tax Invoices",
        "desc": "Freelancers and business travelers snap photos of expense receipts and compile them into a monthly PDF report for expense reimbursement."
      },
      {
        "title": "Scanned IDs, Passports & Certificates",
        "desc": "Applicants combine front and back photos of identification cards, driving licenses, and degree certificates into unified PDF submissions."
      },
      {
        "title": "Photography Portfolios & Lookbooks",
        "desc": "Photographers and graphic designers assemble high-resolution portfolio books for client presentation."
      },
      {
        "title": "Handwritten Notes & Exam Papers",
        "desc": "Students snap photos of physical notebook pages and combine them into single organized PDF documents for submission."
      }
    ],
    "technicalSpecs": [
      {
        "label": "Supported Image Formats",
        "value": "JPG, JPEG, PNG, WEBP, BMP, GIF (static)"
      },
      {
        "label": "Max Images Per Batch",
        "value": "Up to 30 high-resolution images"
      },
      {
        "label": "Page Sizing Options",
        "value": "Auto-fit, Standard A4, US Letter"
      },
      {
        "label": "Compression Quality",
        "value": "High-Fidelity 96% JPEG compression without artifacting"
      },
      {
        "label": "Privacy Standard",
        "value": "Pure Client-Side In-Memory Processing"
      }
    ],
    "proTips": [
      "Use \"Auto (Match Image Aspect Ratio)\" if you want each PDF page to match the exact dimensions of your original photo.",
      "Select \"No Margin\" for full-bleed photo albums and presentation artwork.",
      "Drag thumbnail cards in the dropzone to quickly arrange the exact page sequence before converting."
    ],
    "faqs": [
      {
        "q": "Can I combine different image formats (e.g. JPG and PNG together)?",
        "a": "Yes. You can upload any combination of JPG, PNG, WEBP, and BMP files in the same batch."
      },
      {
        "q": "Will image quality degrade during conversion?",
        "a": "No. PDFora embeds images at original DPI resolution to ensure crystal-clear text and sharp photo details."
      },
      {
        "q": "Is there a limit on how many images I can merge?",
        "a": "You can combine up to 30 images in a single batch on our free platform."
      }
    ],
    "metaTitle": "JPG to PDF Converter Online Free — Images to PDF | PDFora",
    "metaDescription": "Convert JPG, PNG, WEBP, and BMP images into a single PDF online for free. Reorder pages, set orientation and margins with instant client-side processing.",
    "h1Title": "JPG to PDF Converter Online",
    "primaryKeywords": [
      "jpg to pdf",
      "image to pdf converter",
      "convert jpg to pdf online",
      "png to pdf",
      "photos to pdf"
    ],
    "relatedToolIds": [
      "png-to-pdf",
      "merge-pdf",
      "compress-pdf",
      "scan-to-pdf"
    ]
  },
  {
    "id": "merge-pdf",
    "name": "Merge PDF",
    "slug": "merge-pdf",
    "path": "/merge-pdf",
    "category": "pdf",
    "popular": true,
    "shortDesc": "Combine multiple PDF documents into a single organized file.",
    "description": "Merge two or more PDF files into a single, unified document. Drag and drop to reorder files and preview page counts.",
    "iconName": "Layers",
    "badge": "Popular",
    "acceptedTypes": ".pdf, application/pdf",
    "acceptedFileLabel": "PDF documents",
    "maxFiles": 20,
    "options": [
      {
        "id": "sorting",
        "label": "File Sorting",
        "type": "select",
        "default": "custom",
        "choices": [
          {
            "value": "custom",
            "label": "Custom Drag & Drop Order"
          },
          {
            "value": "name-asc",
            "label": "Name (A to Z)"
          },
          {
            "value": "name-desc",
            "label": "Name (Z to A)"
          }
        ]
      }
    ],
    "features": [
      "Combine up to 20 PDF files simultaneously in one batch",
      "Drag-and-drop card reordering or automatic alphabetical sorting",
      "Preserves original vector bookmarks, hyperlinked structures, and metadata",
      "100% private in-browser document compilation"
    ],
    "steps": [
      "Upload two or more PDF files you want to join.",
      "Drag items into your preferred sequential order or choose A-Z sorting.",
      "Click \"Merge PDF\" to download the unified, single PDF file."
    ],
    "overview": "Combining multiple standalone documents—such as cover letters, project proposals, appendices, and scanned certificates—into one continuous PDF is essential for business and academic workflows. PDFora Merge PDF tool operates with zero server upload delay. Pages and metadata trees are concatenated directly in memory, producing a clean, unified PDF without re-compressing or degrading original graphics.",
    "useCases": [
      {
        "title": "Job & University Application Packages",
        "desc": "Combine cover letters, resumes, transcripts, and letters of recommendation into one professional submission file."
      },
      {
        "title": "Legal Dossiers & Case Files",
        "desc": "Lawyers merge evidence documents, client affidavits, and exhibit sheets into single sequential legal briefs."
      },
      {
        "title": "Monthly Financial Reports",
        "desc": "Finance teams unite departmental spending reports, audit sheets, and executive summaries into an annual ledger."
      },
      {
        "title": "E-Books & Manual Compilation",
        "desc": "Authors and publishers concatenate individual chapter drafts into complete digital books."
      }
    ],
    "technicalSpecs": [
      {
        "label": "Max Files Per Batch",
        "value": "Up to 20 PDF documents simultaneously"
      },
      {
        "label": "Page Limit",
        "value": "No artificial page count limit"
      },
      {
        "label": "Metadata Preservation",
        "value": "Retains embedded fonts, vector paths, and page dimensions"
      },
      {
        "label": "Execution Speed",
        "value": "Near-instantaneous in-memory stream concatenation"
      },
      {
        "label": "Privacy Standard",
        "value": "100% In-Browser Memory Processing"
      }
    ],
    "proTips": [
      "Arrange documents in the exact order you want them to appear in the final combined file before clicking Merge.",
      "Use alphabetical sorting (Name A-Z) if your files are numbered sequentially (e.g. 01_intro.pdf, 02_body.pdf).",
      "Compress your merged document afterward using our Compress PDF tool if the combined file exceeds email attachment limits."
    ],
    "faqs": [
      {
        "q": "Can I merge PDFs that have different page orientations or sizes?",
        "a": "Yes. PDFora preserves the individual orientation (portrait/landscape) and dimensions of every single page during merging."
      },
      {
        "q": "Will merging reduce the quality of text or photos in my PDFs?",
        "a": "No. The merging process joins the raw PDF streams without re-sampling images or converting text to bitmaps."
      },
      {
        "q": "How many PDF files can I merge at once?",
        "a": "You can merge up to 20 PDF files in a single batch on our free platform."
      }
    ],
    "metaTitle": "Merge PDF Files Online Free — Combine Multiple PDFs | PDFora",
    "metaDescription": "Merge multiple PDF files into one single document online for free. Reorder pages with drag & drop and combine unlimited PDFs securely in your browser.",
    "h1Title": "Merge PDF Files Online",
    "primaryKeywords": [
      "merge pdf",
      "combine pdf files",
      "merge pdf online free",
      "join pdf files",
      "pdf merger"
    ],
    "relatedToolIds": [
      "split-pdf",
      "compress-pdf",
      "word-to-pdf",
      "jpg-to-pdf"
    ]
  },
  {
    "id": "compress-pdf",
    "name": "Compress PDF",
    "slug": "compress-pdf",
    "path": "/compress-pdf",
    "category": "pdf",
    "popular": true,
    "shortDesc": "Reduce PDF file size while retaining maximum visual quality.",
    "description": "Optimize and shrink large PDF files for faster email attachment and web uploading without sacrificing readability.",
    "iconName": "Minimize2",
    "badge": "Essential",
    "acceptedTypes": ".pdf, application/pdf",
    "acceptedFileLabel": "PDF document",
    "maxFiles": 5,
    "options": [
      {
        "id": "compressionLevel",
        "label": "Compression Preset",
        "type": "radio",
        "default": "recommended",
        "choices": [
          {
            "value": "extreme",
            "label": "Extreme Compression",
            "desc": "Maximum size reduction (~70-80% smaller), optimized for strict upload limits"
          },
          {
            "value": "recommended",
            "label": "Recommended Compression",
            "desc": "Optimal balance between lightweight size and sharp visual quality (~50% smaller)"
          },
          {
            "value": "less",
            "label": "Less Compression",
            "desc": "High visual preservation with subtle stream deflation (~25% smaller)"
          }
        ]
      }
    ],
    "features": [
      "Reduce file size by up to 80% with smart vector and bitmap stream optimization",
      "3 tailored compression presets (Extreme, Recommended, Less)",
      "Removes redundant metadata and unused font objects",
      "Private in-browser compression ensures zero confidential data leakage"
    ],
    "steps": [
      "Upload your large PDF file.",
      "Choose your preferred compression preset (Recommended, Extreme, or Less).",
      "Click \"Compress PDF\" to download your lightweight, optimized document."
    ],
    "overview": "Oversized PDF files cause email bounces, slow web downloads, and trigger upload rejections on government and job portal forms with strict 2MB or 5MB limits. PDFora Compress PDF utility optimizes embedded image streams, deflates object streams, and strips redundant metadata without sacrificing text sharpness. The result is a lightweight, email-ready PDF that looks crisp on screens and prints clearly.",
    "useCases": [
      {
        "title": "Email Attachment Limit Compliance",
        "desc": "Shrink multi-megabyte presentations and catalogs to fit within Gmail, Outlook, and corporate 25MB attachment limits."
      },
      {
        "title": "Government & University Portal Uploads",
        "desc": "Meet strict 2MB or 5MB file-size limits on immigration, visa, civil service, and university admission portals."
      },
      {
        "title": "Fast Web Publishing & SEO Optimization",
        "desc": "Reduce PDF load times on business websites and blogs to improve Core Web Vitals and user retention."
      },
      {
        "title": "Mobile Storage & Cloud Archiving",
        "desc": "Save gigabytes of space when storing thousands of scanned invoices, receipts, and ebooks on cloud drives."
      }
    ],
    "technicalSpecs": [
      {
        "label": "Optimization Engine",
        "value": "Lossless Stream Deflation & High-Density Bitmap Resampling"
      },
      {
        "label": "Presets Available",
        "value": "Extreme (High Reduction), Recommended (Balanced), Less (High Quality)"
      },
      {
        "label": "Text & Vector Sharpness",
        "value": "100% Vector Text Preservation (Fonts remain sharp)"
      },
      {
        "label": "Execution Location",
        "value": "100% In-Browser Memory (Zero remote server storage)"
      },
      {
        "label": "Batch Processing",
        "value": "Up to 5 files per session"
      }
    ],
    "proTips": [
      "Use \"Recommended\" for general office documents, resumes, and business presentations.",
      "Select \"Extreme\" when an online portal strictly requires files under 2MB or 1MB.",
      "Text and vector lines will never become blurry because compression focuses primarily on image stream density."
    ],
    "faqs": [
      {
        "q": "Will my text become blurry after compression?",
        "a": "No. Vector text, outlines, and fonts remain 100% sharp. Compression optimizes high-density image elements and strips unneeded stream overhead."
      },
      {
        "q": "How much can I reduce my PDF file size?",
        "a": "Size reduction typically ranges from 25% to 80% depending on the volume and density of images in the original PDF."
      },
      {
        "q": "Is my compressed PDF safe from third-party interception?",
        "a": "Yes. Compression executes in your browser session using WebAssembly. Your files are not stored on any remote disk."
      }
    ],
    "metaTitle": "Compress PDF Online Free — Reduce PDF File Size | PDFora",
    "metaDescription": "Compress PDF files online for free without losing quality. Reduce document size for email, portals, and web publishing with 100% private in-browser processing.",
    "h1Title": "Compress PDF Online Free",
    "primaryKeywords": [
      "compress pdf",
      "reduce pdf size",
      "compress pdf online free",
      "shrink pdf",
      "pdf compressor"
    ],
    "relatedToolIds": [
      "compress-to-kb",
      "merge-pdf",
      "split-pdf",
      "pdf-to-word"
    ]
  },
  {
    "id": "split-pdf",
    "name": "Split PDF",
    "slug": "split-pdf",
    "path": "/split-pdf",
    "category": "pdf",
    "shortDesc": "Separate one PDF into individual pages or specific page ranges.",
    "description": "Extract specific pages or split a long PDF into multiple smaller documents effortlessly.",
    "iconName": "Scissors",
    "badge": "",
    "acceptedTypes": ".pdf, application/pdf",
    "acceptedFileLabel": "PDF document",
    "maxFiles": 1,
    "options": [
      {
        "id": "splitMode",
        "label": "Split Mode",
        "type": "select",
        "default": "range",
        "choices": [
          {
            "value": "range",
            "label": "Extract Specific Pages (e.g. 1, 3, 5-8)"
          },
          {
            "value": "all",
            "label": "Extract All Pages as Individual PDFs"
          },
          {
            "value": "odd-even",
            "label": "Separate Odd / Even Pages"
          }
        ]
      },
      {
        "id": "customRanges",
        "label": "Enter Exact Page Numbers (e.g. 1, 3, 5-8 or 2)",
        "type": "text",
        "default": "",
        "placeholder": "e.g. 1, 3, 5-8 or 2",
        "dependsOn": {
          "id": "splitMode",
          "value": "range"
        }
      },
      {
        "id": "oddEvenSelect",
        "label": "Select Which Pages to Extract",
        "type": "select",
        "default": "odd",
        "choices": [
          {
            "value": "odd",
            "label": "Odd Pages Only (1, 3, 5...)"
          },
          {
            "value": "even",
            "label": "Even Pages Only (2, 4, 6...)"
          }
        ],
        "dependsOn": {
          "id": "splitMode",
          "value": "odd-even"
        }
      }
    ],
    "features": [
      "Extract only the exact page numbers or ranges you specify",
      "Separate entire PDF documents into single-page files packed in a ZIP",
      "Odd and Even page extraction for double-sided manual printing",
      "Maintains original vector quality, hyperlinks, and document formatting"
    ],
    "steps": [
      "Upload the PDF document you wish to split.",
      "Enter specific page numbers (e.g. 1, 4, 7-10) or choose Odd/Even/All mode.",
      "Click \"Split PDF\" to generate and download your extracted document or ZIP."
    ],
    "overview": "Large PDF documents like books, government forms, contracts, and court filings often contain pages you do not need to share. PDFora Split PDF tool gives you surgical control to extract exactly the pages you specify (e.g. page 3, or pages 1, 4, 7-10). You can also extract all pages into individual single-page PDFs or separate odd and even pages for manual duplex printing.",
    "useCases": [
      {
        "title": "Extracting Specific Agreement Pages",
        "desc": "Extract and send only the signature page or summary clause of a 50-page commercial lease agreement."
      },
      {
        "title": "Chapter Extraction from E-Books & Textbooks",
        "desc": "Students and educators extract specific book chapters and study units to share with study groups."
      },
      {
        "title": "Double-Sided Printing Preparation",
        "desc": "Separate odd and even pages to easily print double-sided documents on standard single-sided desktop printers."
      },
      {
        "title": "Confidential Page Redaction / Removal",
        "desc": "Isolate and share public sections of a document while omitting confidential internal pages."
      }
    ],
    "technicalSpecs": [
      {
        "label": "Split Modes",
        "value": "Custom Page Ranges, Single Page Extraction, Odd/Even, Extract All"
      },
      {
        "label": "Range Syntax",
        "value": "Comma-separated lists & ranges (e.g. 1, 3, 5-8, 12)"
      },
      {
        "label": "Output Document Types",
        "value": "Standalone PDF or ZIP archive containing single pages"
      },
      {
        "label": "Stream Quality",
        "value": "100% Lossless Vector Copy (Zero re-rasterization)"
      },
      {
        "label": "Security Standard",
        "value": "Pure In-Browser Client Execution"
      }
    ],
    "proTips": [
      "To extract a single page, enter just its number (e.g. 3) in the range input box.",
      "Use commas and dashes together (e.g. 1, 3-5, 9) to extract non-consecutive sections in one operation.",
      "Extracting pages preserves the original vector typography and embedded links without quality loss."
    ],
    "faqs": [
      {
        "q": "Can I extract non-consecutive pages (e.g., pages 1, 4, and 7)?",
        "a": "Yes. Simply enter \"1, 4, 7\" in the page range box, and only those exact pages will be extracted into your new PDF."
      },
      {
        "q": "What happens if I select \"Extract All Pages\"?",
        "a": "Every single page of your PDF is extracted into its own individual PDF file, and all files are packaged into a clean ZIP archive for download."
      },
      {
        "q": "Will splitting damage the quality of text or embedded images?",
        "a": "No. PDFora extracts the raw page objects directly from the PDF stream without re-compression, preserving 100% of the original quality."
      }
    ],
    "metaTitle": "Split PDF Online Free — Extract & Separate PDF Pages | PDFora",
    "metaDescription": "Split PDF documents into individual pages or custom page ranges online for free. Fast, accurate, and completely private client-side page extraction.",
    "h1Title": "Split PDF Online Free",
    "primaryKeywords": [
      "split pdf",
      "extract pdf pages",
      "separate pdf pages",
      "split pdf online free",
      "pdf splitter"
    ],
    "relatedToolIds": [
      "merge-pdf",
      "compress-pdf",
      "pdf-to-word"
    ]
  },
  {
    "id": "pdf-to-word",
    "name": "PDF to Word",
    "slug": "pdf-to-word",
    "path": "/pdf-to-word",
    "category": "documents",
    "popular": true,
    "shortDesc": "Convert PDF documents to editable Microsoft Word (DOCX) files.",
    "description": "Transform PDF documents into fully editable Microsoft Word (.docx) documents. Preserves headings, paragraphs, bullet lists, formatting, and tables.",
    "iconName": "FileText",
    "badge": "Popular",
    "acceptedTypes": ".pdf, application/pdf",
    "acceptedFileLabel": "PDF document",
    "maxFiles": 1,
    "options": [],
    "features": [
      "Extracts text, headings, and formatting into real editable DOCX format",
      "Detects tabular data and reconstructs structured Word tables",
      "Supports multi-page documents with automatic page break preservation",
      "100% private in-browser client-side execution"
    ],
    "steps": [
      "Upload your PDF document via drag & drop or file selector.",
      "Our engine analyzes text hierarchy, font styles, and columnar data.",
      "Download your genuine, fully editable Microsoft Word (.docx) document."
    ],
    "overview": "Converting read-only PDF files into editable Word documents is essential for revising agreements, updating CVs, and extracting research text. PDFora PDF to Word converter parses text coordinates, detects font weights and headers, reconstructs table columns, and compiles a clean, standardized Office OpenXML (.docx) file directly in your browser.",
    "useCases": [
      {
        "title": "Contract & Agreement Amendments",
        "desc": "Edit contract terms, adjust clauses, and update agreement dates in Word without retyping from scratch."
      },
      {
        "title": "CV & Resume Customization",
        "desc": "Update employment history, contact info, and skills in existing PDF resumes for new job applications."
      },
      {
        "title": "Academic Research & Literature",
        "desc": "Extract quotations, bibliography citations, and journal excerpts into Word documents for thesis drafting."
      },
      {
        "title": "Business Reports & Proposals",
        "desc": "Repurpose existing marketing analyses and executive summaries into newly formatted slide decks or briefs."
      }
    ],
    "technicalSpecs": [
      {
        "label": "Input Standard",
        "value": "ISO 32000-1 PDF (Text-based & Vector PDFs)"
      },
      {
        "label": "Output Format",
        "value": "Microsoft Word Document (.docx - Office OpenXML Standard)"
      },
      {
        "label": "Table Extraction",
        "value": "Automatic multi-column baseline clustering & cell grid generation"
      },
      {
        "label": "Security Standard",
        "value": "100% Client-Side In-Memory Execution (Zero server file persistence)"
      },
      {
        "label": "Max File Batch",
        "value": "1 file per conversion session"
      }
    ],
    "proTips": [
      "Standard digital PDFs with selectable text yield the highest conversion fidelity.",
      "Tables with clear horizontal alignment will automatically convert into formatted Word tables.",
      "Headings and larger titles are mapped to Word Heading 1 and Heading 2 styles for easy navigation."
    ],
    "faqs": [
      {
        "q": "Will the generated file be an actual editable Word (.docx) document?",
        "a": "Yes. PDFora generates a genuine Microsoft Word Office OpenXML (.docx) file compatible with Microsoft Word, Google Docs, Apple Pages, and LibreOffice."
      },
      {
        "q": "Does it support scanned PDFs or image-only documents?",
        "a": "PDFora requires text-based PDFs for vector extraction. If an image-only scanned PDF is uploaded without selectable text, the converter will notify you."
      },
      {
        "q": "Are my confidential documents uploaded to third-party servers?",
        "a": "No. The conversion pipeline executes entirely inside your browser memory using WebAssembly. Your files are never stored or transmitted to external servers."
      }
    ],
    "metaTitle": "PDF to Word Converter Online Free — PDF to DOCX | PDFora",
    "metaDescription": "Convert PDF documents to editable Microsoft Word (.docx) files online for free. Preserves layout, paragraphs, and tables with 100% private processing.",
    "h1Title": "PDF to Word Converter Online",
    "primaryKeywords": [
      "pdf to word",
      "convert pdf to docx",
      "pdf to word converter online free",
      "pdf to doc",
      "edit pdf in word"
    ],
    "relatedToolIds": [
      "word-to-pdf",
      "pdf-to-excel",
      "compress-pdf",
      "merge-pdf"
    ]
  },
  {
    "id": "pdf-to-excel",
    "name": "PDF to Excel",
    "slug": "pdf-to-excel",
    "path": "/pdf-to-excel",
    "category": "documents",
    "shortDesc": "Extract tabular data from PDF files into Microsoft Excel spreadsheets.",
    "description": "Pull tables, financial figures, transaction rows, and data grids from PDF documents directly into clean Microsoft Excel (.xlsx) workbooks.",
    "iconName": "Table",
    "badge": "Popular",
    "acceptedTypes": ".pdf, application/pdf",
    "acceptedFileLabel": "PDF document",
    "maxFiles": 1,
    "options": [],
    "features": [
      "Intelligent table detection and column boundary clustering",
      "Automatic data type casting for numbers, currencies, dates, and text",
      "Creates structured worksheets for multi-page document tables",
      "Auto-sized column widths for immediate readability"
    ],
    "steps": [
      "Upload your PDF containing data tables or financial sheets.",
      "The engine scans coordinates and constructs structured 2D cell grids.",
      "Download your genuine Microsoft Excel (.xlsx) spreadsheet."
    ],
    "overview": "Re-entering data from PDF invoices, bank statements, financial ledgers, and academic tables into spreadsheets by hand is slow and prone to human error. PDFora PDF to Excel converter analyzes spatial positioning across rows and columns to reconstruct clean, typed spreadsheets ready for formulas and data analysis.",
    "useCases": [
      {
        "title": "Bank & Credit Card Statements",
        "desc": "Extract financial transactions, debit/credit amounts, and date columns for accounting reconciliation and tax prep."
      },
      {
        "title": "Vendor Invoices & Purchase Orders",
        "desc": "Import itemized pricing, quantity tables, and VAT calculations into Excel for ERP and inventory updates."
      },
      {
        "title": "Scientific Data & Survey Tables",
        "desc": "Extract research figures, laboratory metrics, and polling tables into Excel for graphing and statistical modeling."
      },
      {
        "title": "Corporate Financial Statements",
        "desc": "Convert balance sheets, P&L tables, and budget projections into malleable Excel workbooks."
      }
    ],
    "technicalSpecs": [
      {
        "label": "Supported Input",
        "value": "PDF Documents (.pdf) containing data tables"
      },
      {
        "label": "Output Standard",
        "value": "Microsoft Excel OpenXML Spreadsheet (.xlsx)"
      },
      {
        "label": "Data Type Detection",
        "value": "Numeric casting, currency stripping, date inference, UTF-8 strings"
      },
      {
        "label": "Multi-Page Handling",
        "value": "Individual page worksheets or combined table compilation"
      },
      {
        "label": "Privacy",
        "value": "100% In-Browser Client Computation"
      }
    ],
    "proTips": [
      "Ensure table columns in the PDF have consistent vertical alignment for optimal column separation.",
      "Numbers with commas or currency symbols are intelligently converted into native numeric cells.",
      "Multi-page PDFs will generate organized \"Page 1\", \"Page 2\" tabs within the same Excel workbook."
    ],
    "faqs": [
      {
        "q": "Will numbers be formatted as actual numbers in Excel?",
        "a": "Yes. PDFora detects numeric values and formats them as real spreadsheet numbers so you can immediately perform sums, averages, and formulas."
      },
      {
        "q": "How does it handle multi-page tables?",
        "a": "Each page of data is compiled into organized worksheet tabs within a single downloadable .xlsx workbook."
      },
      {
        "q": "Are my financial spreadsheets private?",
        "a": "Completely. Files are parsed 100% locally in your web browser session without transmitting sensitive numbers to remote disks."
      }
    ],
    "metaTitle": "PDF to Excel Converter Online Free — PDF to XLSX | PDFora",
    "metaDescription": "Extract tabular data from PDF files into editable Excel (.xlsx, .csv) spreadsheets online for free. Accurate column and row parsing with total privacy.",
    "h1Title": "PDF to Excel Converter Online",
    "primaryKeywords": [
      "pdf to excel",
      "convert pdf to xlsx",
      "pdf to spreadsheet converter",
      "extract tables from pdf",
      "pdf to excel online free"
    ],
    "relatedToolIds": [
      "excel-to-pdf",
      "pdf-to-word",
      "pdf-to-powerpoint",
      "pdf-to-text"
    ]
  },
  {
    "id": "rotate-pdf",
    "name": "Rotate PDF",
    "slug": "rotate-pdf",
    "path": "/rotate-pdf",
    "category": "pdf",
    "popular": true,
    "shortDesc": "Rotate PDF pages 90°, 180° or 270° clockwise or counter-clockwise online.",
    "description": "Permanently rotate specific pages or all pages of your PDF document. Fix sideways scans and inverted documents privately in your browser.",
    "iconName": "RefreshCw",
    "badge": "Popular",
    "acceptedTypes": ".pdf, application/pdf",
    "acceptedFileLabel": "PDF files",
    "maxFiles": 1,
    "options": [
      {
        "id": "rotationAngle",
        "label": "Global Rotation",
        "type": "select",
        "default": "90",
        "choices": [
          {
            "value": "90",
            "label": "90° Right (Clockwise)"
          },
          {
            "value": "180",
            "label": "180° (Upside Down)"
          },
          {
            "value": "270",
            "label": "90° Left (Counter-Clockwise)"
          }
        ]
      }
    ],
    "features": [
      "Rotate individual pages or all pages simultaneously",
      "Fix orientation of scanned PDF contracts and receipts",
      "Preserve vector graphics, fonts, and form fields intact",
      "100% private in-browser client-side execution"
    ],
    "steps": [
      "Upload the PDF document you want to rotate.",
      "Select your desired rotation angle (90°, 180°, or 270°).",
      "Click \"Rotate PDF Now\" to download your re-oriented document."
    ],
    "overview": "Scanned paper documents, smartphone camera captures, and landscape architectural blueprints frequently import upside down or sideways into standard PDF readers. Manually straining to read inverted tables or asking clients to turn their monitors sideways looks amateurish and disrupts workflows. PDFora's Rotate PDF utility provides instantaneous, permanent document re-orientation right inside your web browser. Rather than re-encoding and degrading your document's image raster streams, our WebAssembly engine simply updates the internal ISO 32000-1 /Rotate matrix dictionary tags. This means your text remains 100% vector-crisp, your hyperlinks and form fields remain fully active, and the operation completes in under two seconds with zero file degradation and absolute data privacy.",
    "useCases": [
      {
        "title": "Scanned Contracts & Legal Briefs",
        "desc": "Correct multi-page feeder scanner errors where alternate pages were fed upside down or rotated 90 degrees."
      },
      {
        "title": "Architectural Plans & Engineering Drawings",
        "desc": "Orient wide blueprints and CAD schematics into true landscape orientation for clear boardroom presentation."
      },
      {
        "title": "Medical Charts & Lab Results",
        "desc": "Align mobile-scanned hospital records, blood test panels, and radiological reports for easy diagnostic review."
      },
      {
        "title": "Academic Theses & Research Papers",
        "desc": "Ensure rotated data tables, foldout maps, and appendix exhibits align with university dissertation submission standards."
      }
    ],
    "technicalSpecs": [
      {
        "label": "Rotation Increments",
        "value": "90° Clockwise, 180° Inverted, 270° Counter-Clockwise"
      },
      {
        "label": "Engine Method",
        "value": "Lossless /Rotate Dictionary Modification (Zero Re-Compression)"
      },
      {
        "label": "Content Preservation",
        "value": "Preserves Vector Paths, Text Glyphs, Form Fields & Hyperlinks"
      },
      {
        "label": "Processing Architecture",
        "value": "Client-Side WebAssembly (Zero Server Persistence)"
      },
      {
        "label": "Standard Compliance",
        "value": "ISO 32000-1 / PDF 1.4 – 2.0 Universal Standards"
      }
    ],
    "proTips": [
      "Rotating a PDF via PDFora modifies internal metadata without re-compressing images, guaranteeing zero loss in visual quality.",
      "If only one or two pages are sideways, rotate just those specific pages rather than applying a global rotation to the whole file.",
      "After rotating, merge related documents together using our Merge PDF tool for a unified, clean portfolio."
    ],
    "faqs": [
      {
        "q": "Will rotating my PDF reduce text or image quality?",
        "a": "No, absolutely not. PDFora modifies the internal page viewport orientation metadata rather than re-rasterizing the underlying graphics. Your text, vector paths, and photographs retain 100% of their original digital clarity."
      },
      {
        "q": "Can I rotate only odd or even pages?",
        "a": "Yes. You can select specific individual pages in the visual thumbnail inspector or apply a global 90°, 180°, or 270° rotation to the entire document in one click."
      },
      {
        "q": "Is the rotation permanent when I email the file to someone else?",
        "a": "Yes. Unlike temporary view rotations in desktop viewers that reset upon closing, PDFora writes the rotation permanently into the PDF's binary dictionary, ensuring every recipient sees the correct orientation."
      },
      {
        "q": "Are my confidential contracts uploaded to any server?",
        "a": "Never. PDFora processes page rotation locally in your web browser memory. Your files are never uploaded, logged, or stored on external servers."
      }
    ],
    "metaTitle": "Rotate PDF Online Free — Turn PDF Pages Permanently | PDFora",
    "metaDescription": "Rotate PDF pages 90°, 180°, or 270° online for free. Fix sideways scanned PDFs privately in your browser with zero file uploads.",
    "h1Title": "Rotate PDF Pages Online",
    "primaryKeywords": [
      "rotate pdf",
      "turn pdf online",
      "rotate pdf pages free",
      "fix upside down pdf"
    ]
  },
  {
    "id": "protect-pdf",
    "name": "Protect PDF",
    "slug": "protect-pdf",
    "path": "/protect-pdf",
    "category": "pdf",
    "shortDesc": "Encrypt PDF files with strong password protection and permissions.",
    "description": "Secure confidential PDF documents with user passwords. Prevent unauthorized opening, text copying, or editing.",
    "iconName": "ShieldCheck",
    "badge": "Popular",
    "acceptedTypes": ".pdf, application/pdf",
    "acceptedFileLabel": "PDF files",
    "maxFiles": 1,
    "options": [
      {
        "id": "password",
        "label": "Enter Password",
        "type": "text",
        "default": "",
        "placeholder": "Choose a strong password"
      }
    ],
    "features": [
      "Standard PDF password encryption",
      "Restrict unauthorized viewing and document copying",
      "Client-side encryption ensures passwords never touch servers",
      "100% free and private"
    ],
    "steps": [
      "Upload the PDF file you wish to protect.",
      "Enter a strong password of your choice.",
      "Click \"Protect PDF Now\" to download your encrypted file."
    ],
    "overview": "Transmitting unprotected PDF files via standard email or public cloud links presents severe data security risks. Financial spreadsheets, patient medical records, legal contracts, employee payroll lists, and proprietary business proposals can easily be intercepted by unauthorized network sniffers or forwarded accidentally. PDFora's Protect PDF tool establishes an impenetrable cryptographic barrier around your sensitive documents. Utilizing 256-bit AES (Advanced Encryption Standard) encryption, the tool scrambles every internal binary object stream and metadata tree. You can enforce a mandatory Document Open password so that only intended recipients possess the cryptographic key. Crucially, the entire encryption calculation executes locally inside your web browser sandbox via WebAssembly. Neither your document nor your secret passphrase ever leaves your device, guaranteeing total compliance with HIPAA, GDPR, and ISO 27001 data privacy mandates.",
    "useCases": [
      {
        "title": "Confidential Business Proposals & NDAs",
        "desc": "Lock pricing schedules, technical specifications, and non-disclosure agreements before sending to prospective partners."
      },
      {
        "title": "Tax Returns & Financial Statements",
        "desc": "Protect IRS 1040 forms, bank statements, and accounting ledgers sent to CPAs or mortgage loan underwriters."
      },
      {
        "title": "Healthcare & Patient Records",
        "desc": "Comply with HIPAA standards by encrypting clinical diagnostic reports and medical charts prior to patient transmission."
      },
      {
        "title": "Academic Transcripts & Certificates",
        "desc": "Secure student grade reports and degree verification documents against tampering and unauthorized distribution."
      }
    ],
    "technicalSpecs": [
      {
        "label": "Encryption Standard",
        "value": "256-bit AES (Advanced Encryption Standard) & 128-bit RC4 Compatibility"
      },
      {
        "label": "Key Derivation Function",
        "value": "PBKDF2 with SHA-256 Hash Iterations"
      },
      {
        "label": "Protected Elements",
        "value": "Page Trees, Vector Graphics, Embedded Fonts, Raster Images & Metadata"
      },
      {
        "label": "Processing Architecture",
        "value": "Client-Side WebAssembly (Zero Server Persistence)"
      },
      {
        "label": "Standard Compliance",
        "value": "ISO 32000-1 / Adobe Acrobat Standard Password Security"
      }
    ],
    "proTips": [
      "Use passphrases of at least 14 to 16 characters (e.g., four random words separated by hyphens) for virtually uncrackable security.",
      "Always communicate the decryption password to your recipient through a separate communication channel (such as SMS or phone).",
      "Keep a secure backup of your unencrypted master document in case you forget the password."
    ],
    "faqs": [
      {
        "q": "Does PDFora ever see or store my password?",
        "a": "Never. Encryption algorithms execute entirely inside your device's web browser memory. Your password and your files never touch an external server or database."
      },
      {
        "q": "Can someone bypass the password without knowing it?",
        "a": "No. AES-256 encryption is a mathematical standard approved by international security agencies. Without the correct password or key, decrypting the file would require billions of years of brute-force computational time."
      },
      {
        "q": "Will recipients need special software to open the protected PDF?",
        "a": "No. Protected PDFs comply with universal ISO 32000-1 standards. Any modern PDF reader (including Chrome, Safari, Edge, Adobe Acrobat, and Apple Preview) will simply prompt for the password."
      },
      {
        "q": "How can I remove the password later if I no longer need it?",
        "a": "You can use PDFora's Unlock PDF tool to enter your password once and generate an unencrypted master copy for your personal archives."
      }
    ],
    "metaTitle": "Protect PDF Online Free — Encrypt PDF with Password | PDFora",
    "metaDescription": "Add password protection to PDF documents online for free. Secure sensitive files with standard PDF encryption privately in your browser.",
    "h1Title": "Password Protect PDF Online",
    "primaryKeywords": [
      "protect pdf",
      "encrypt pdf online",
      "pdf password protection free",
      "lock pdf file"
    ]
  },
  {
    "id": "unlock-pdf",
    "name": "Unlock PDF",
    "slug": "unlock-pdf",
    "path": "/unlock-pdf",
    "category": "pdf",
    "shortDesc": "Remove passwords and security permissions from PDF files.",
    "description": "Unlock password-protected PDFs and remove restriction flags to allow copying, editing, and printing.",
    "iconName": "Sparkles",
    "badge": "",
    "acceptedTypes": ".pdf, application/pdf",
    "acceptedFileLabel": "PDF files",
    "maxFiles": 1,
    "options": [
      {
        "id": "password",
        "label": "PDF Password (if required)",
        "type": "text",
        "default": "",
        "placeholder": "Enter document password"
      }
    ],
    "features": [
      "Remove owner restrictions and password protection",
      "Enable copy, edit, and print permissions",
      "In-browser decryption keeps passwords confidential",
      "Instant output generation"
    ],
    "steps": [
      "Upload your password-protected PDF document.",
      "Enter the password if prompted.",
      "Click \"Unlock PDF Now\" to download your unrestricted document."
    ],
    "overview": "Encountering a PDF document that refuses to let you copy text snippets, highlights, or print invoices is an immense productivity bottleneck. Often, documents you rightfully own are saddled with forgotten owner passwords or obsolete permissions restrictions that hinder routine office operations. PDFora's Unlock PDF tool decrypts and unbinds password-protected documents cleanly in your browser. By supplying the authorized open password or stripping orphaned owner permission locks, our client-side engine reconstructs an open, unrestricted ISO 32000-1 document ready for archiving, printing, editing, and sharing. Because decryption happens entirely on your local machine, your credentials and confidential records remain 100% private.",
    "useCases": [
      {
        "title": "Archiving Old Invoices & Tax Documents",
        "desc": "Permanently remove passwords from archived utility bills and financial records stored on secure offline hard drives."
      },
      {
        "title": "Enabling Printing for Restricted eBooks & Manuals",
        "desc": "Remove restrictive owner print locks to generate paper study guides and physical reference manuals."
      },
      {
        "title": "Re-Enabling Text Copying for Research",
        "desc": "Allow researchers and students to highlight and copy academic quotes from locked reference documents."
      },
      {
        "title": "Preparing Documents for Merging or Editing",
        "desc": "Decrypt protected chapters so they can be merged into comprehensive multi-section reports using Merge PDF."
      }
    ],
    "technicalSpecs": [
      {
        "label": "Decryption Compatibility",
        "value": "Standard User Passwords & Owner Permission Restriction Flags"
      },
      {
        "label": "Cryptographic Support",
        "value": "AES-128, AES-256, and Legacy RC4 Decryption"
      },
      {
        "label": "Output Structure",
        "value": "Clean Unrestricted ISO 32000-1 PDF"
      },
      {
        "label": "Processing Architecture",
        "value": "Client-Side WebAssembly (Zero Server Persistence)"
      },
      {
        "label": "Device Compatibility",
        "value": "Chrome, Edge, Firefox, Safari (iOS & macOS), Android"
      }
    ],
    "proTips": [
      "If a document requires a password to open, you must supply that password once so our engine can decrypt the stream.",
      "After unlocking, you can freely merge, split, or compress the resulting PDF using our other in-browser tools.",
      "Always ensure you have legal authorization to decrypt and remove restrictions from the documents you process."
    ],
    "faqs": [
      {
        "q": "Can PDFora unlock a document if I do not know the open password?",
        "a": "No. If a document is protected by an open password, strong AES-256 encryption mathematically prevents decryption without the key. You must provide the valid password once to allow the in-browser engine to decrypt the file."
      },
      {
        "q": "Does unlocking a PDF damage its layout or formatting?",
        "a": "Not at all. Decryption simply strips the encryption wrapper and permission restriction flags. All text, fonts, tables, and images remain completely untouched."
      },
      {
        "q": "Are my passwords sent to your server?",
        "a": "No. The decryption calculation occurs exclusively within your local browser sandbox memory. Your password never leaves your device."
      }
    ],
    "metaTitle": "Unlock PDF Online Free — Remove PDF Password | PDFora",
    "metaDescription": "Remove passwords and permissions from PDF documents online for free. Fast, private PDF unlocking in your browser.",
    "h1Title": "Unlock PDF Online",
    "primaryKeywords": [
      "unlock pdf",
      "remove pdf password",
      "decrypt pdf online free"
    ]
  },
  {
    "id": "crop-pdf",
    "name": "Crop PDF",
    "slug": "crop-pdf",
    "path": "/crop-pdf",
    "category": "pdf",
    "shortDesc": "Trim margins and cut unwanted whitespace from PDF pages.",
    "description": "Crop PDF margins to fit e-readers, eliminate scanner margins, or cut out unnecessary page borders.",
    "iconName": "Scissors",
    "badge": "New",
    "acceptedTypes": ".pdf, application/pdf",
    "acceptedFileLabel": "PDF files",
    "maxFiles": 1,
    "options": [
      {
        "id": "margin",
        "label": "Crop Margin Trim",
        "type": "select",
        "default": "10",
        "choices": [
          {
            "value": "5",
            "label": "Light Trim (5% Margins)"
          },
          {
            "value": "10",
            "label": "Medium Trim (10% Margins)"
          },
          {
            "value": "15",
            "label": "Aggressive Trim (15% Margins)"
          }
        ]
      }
    ],
    "features": [
      "Trim whitespace borders across all PDF pages",
      "Optimize documents for Kindle, iPad, and e-readers",
      "Clean up scanned paper margins",
      "100% private in-browser execution"
    ],
    "steps": [
      "Upload your PDF document.",
      "Select your preferred margin crop trim percentage.",
      "Click \"Crop PDF Now\" to download your trimmed PDF."
    ],
    "overview": "Remove unwanted black margins from scanned documents or shrink page borders for comfortable viewing on mobile screens and e-readers.",
    "faqs": [
      {
        "q": "Will cropping delete content?",
        "a": "Cropping adjusts the visible page boundary box (CropBox) without destroying original vector streams."
      }
    ],
    "metaTitle": "Crop PDF Online Free — Trim PDF Margins | PDFora",
    "metaDescription": "Crop PDF margins and trim whitespace borders online for free. Optimize PDF pages for e-readers and mobile devices privately.",
    "h1Title": "Crop PDF Pages Online",
    "primaryKeywords": [
      "crop pdf",
      "trim pdf margins",
      "pdf margin cropper free"
    ]
  },
  {
    "id": "remove-pages-pdf",
    "name": "Remove Pages",
    "slug": "remove-pages-pdf",
    "path": "/remove-pages-pdf",
    "category": "pdf",
    "shortDesc": "Delete unwanted pages from your PDF document easily.",
    "description": "Select and delete specific page numbers or ranges from any PDF document.",
    "iconName": "Scissors",
    "badge": "Popular",
    "acceptedTypes": ".pdf, application/pdf",
    "acceptedFileLabel": "PDF files",
    "maxFiles": 1,
    "options": [
      {
        "id": "pagesToRemove",
        "label": "Pages to Remove (e.g. 1, 3-5)",
        "type": "text",
        "default": "1",
        "placeholder": "e.g. 1, 3, 5-7"
      }
    ],
    "features": [
      "Delete specific pages or ranges",
      "Reduce PDF size by trimming filler pages",
      "Instant client-side removal"
    ],
    "steps": [
      "Upload your PDF document.",
      "Enter the page numbers you want to remove.",
      "Click \"Remove Pages Now\" to download your updated PDF."
    ],
    "overview": "Clean up reports by deleting blank pages, cover sheets, or sensitive annexes before sharing.",
    "faqs": [
      {
        "q": "Will deleting pages reduce file size?",
        "a": "Yes, removing pages eliminates associated fonts, images, and text streams."
      }
    ],
    "metaTitle": "Remove Pages from PDF Online Free | PDFora",
    "metaDescription": "Delete specific pages or ranges from PDF files online for free. Fast, private page deletion with zero file storage.",
    "h1Title": "Remove PDF Pages Online",
    "primaryKeywords": [
      "remove pages from pdf",
      "delete pdf pages free",
      "delete pages online"
    ]
  },
  {
    "id": "scan-to-pdf",
    "name": "Scan to PDF",
    "slug": "scan-to-pdf",
    "path": "/scan-to-pdf",
    "category": "pdf",
    "shortDesc": "Convert photos & camera scans into clean PDF documents.",
    "description": "Turn paper receipts, handwritten notes, and scanned photos into professional PDFs.",
    "iconName": "FileImage",
    "badge": "New",
    "acceptedTypes": ".jpg, .jpeg, .png, image/jpeg, image/png",
    "acceptedFileLabel": "Scanned Images",
    "maxFiles": 10,
    "features": [
      "Convert scanned photos to PDF",
      "Auto-fit aspect ratio",
      "Combine multiple photo scans"
    ],
    "steps": [
      "Upload your scanned photos or document snaps.",
      "Click \"Scan to PDF Now\".",
      "Download your clear PDF document."
    ],
    "overview": "Transform physical paperwork snaps into digital PDF archives instantly.",
    "faqs": [
      {
        "q": "Can I upload multiple scanned pages?",
        "a": "Yes, combine up to 10 scanned pages into a single PDF."
      }
    ],
    "metaTitle": "Scan to PDF Online Free — Photo Scan Converter | PDFora",
    "metaDescription": "Convert photo scans and camera images into PDF online for free. Fast, private scan conversion in your browser.",
    "h1Title": "Convert Scans to PDF Online",
    "primaryKeywords": [
      "scan to pdf",
      "photo scan to pdf",
      "convert camera photos to pdf"
    ]
  },
  {
    "id": "pdf-to-powerpoint",
    "name": "PDF to PowerPoint",
    "slug": "pdf-to-powerpoint",
    "path": "/pdf-to-powerpoint",
    "category": "pdf",
    "shortDesc": "Convert PDF documents into PowerPoint presentation decks (.pptx).",
    "description": "Transform PDF pages into editable PowerPoint presentation slides.",
    "iconName": "Presentation",
    "badge": "",
    "acceptedTypes": ".pdf, application/pdf",
    "acceptedFileLabel": "PDF files",
    "maxFiles": 1,
    "features": [
      "Convert PDF pages to PPT slides",
      "Preserve layout and aspect ratio",
      "100% private processing"
    ],
    "steps": [
      "Upload your PDF document.",
      "Click \"Convert to PowerPoint\".",
      "Download your editable slide presentation."
    ],
    "overview": "Re-purpose PDF reports and slide decks into editable PowerPoint files for meetings.",
    "faqs": [
      {
        "q": "Will slides be editable?",
        "a": "Yes, pages are converted into slide presentations for easy review."
      }
    ],
    "metaTitle": "PDF to PowerPoint Online Free — PDF to PPTX | PDFora",
    "metaDescription": "Convert PDF files into PowerPoint presentations online for free. Fast, private slide conversion with zero uploads.",
    "h1Title": "Convert PDF to PowerPoint Online",
    "primaryKeywords": [
      "pdf to powerpoint",
      "pdf to pptx",
      "convert pdf to slides free"
    ]
  },
  {
    "id": "html-to-pdf",
    "name": "HTML to PDF",
    "slug": "html-to-pdf",
    "path": "/html-to-pdf",
    "category": "pdf",
    "shortDesc": "Convert HTML code or web page files into PDF documents.",
    "description": "Turn raw HTML text or webpage files into formatted PDF files.",
    "iconName": "Code",
    "badge": "New",
    "acceptedTypes": ".html, .htm, text/html",
    "acceptedFileLabel": "HTML files",
    "maxFiles": 1,
    "features": [
      "Render HTML markup to PDF",
      "Preserve styling and headings",
      "Instant client conversion"
    ],
    "steps": [
      "Upload your .html file.",
      "Click \"Convert to PDF\".",
      "Download your rendered PDF."
    ],
    "overview": "Save web pages, email templates, and HTML invoices as publication-ready PDFs.",
    "faqs": [
      {
        "q": "Can I upload HTML files with CSS styling?",
        "a": "Yes, HTML elements and styles are rendered cleanly."
      }
    ],
    "metaTitle": "HTML to PDF Converter Online Free | PDFora",
    "metaDescription": "Convert HTML files and web code to PDF online for free. Fast, private rendering in your browser.",
    "h1Title": "Convert HTML to PDF Online",
    "primaryKeywords": [
      "html to pdf",
      "convert html code to pdf",
      "webpage to pdf free"
    ]
  },
  {
    "id": "base64-to-pdf",
    "name": "Base64 to PDF",
    "slug": "base64-to-pdf",
    "path": "/base64-to-pdf",
    "category": "pdf",
    "shortDesc": "Convert Base64 strings to downloadable PDF files (and vice versa).",
    "description": "Decode Base64 strings into PDF documents or encode PDF files into Base64 data URIs.",
    "iconName": "Code",
    "badge": "Developer Tool",
    "acceptedTypes": ".pdf, application/pdf",
    "acceptedFileLabel": "PDF files",
    "maxFiles": 1,
    "features": [
      "Decode Base64 string to downloadable PDF",
      "Encode PDF files to Base64 data URI",
      "Instant client-side encoding"
    ],
    "steps": [
      "Select mode (Base64 to PDF or PDF to Base64).",
      "Paste string or upload file.",
      "Click Convert to decode or copy Base64 string."
    ],
    "overview": "Essential utility for developers working with web APIs, PDF string streams, and database BLOBs.",
    "faqs": [
      {
        "q": "Is my Base64 data private?",
        "a": "Yes! All encoding and decoding runs in your browser memory."
      }
    ],
    "metaTitle": "Base64 to PDF Converter Online Free — Encode & Decode | PDFora",
    "metaDescription": "Convert Base64 strings to PDF files and encode PDFs to Base64 online for free. Developer PDF utility.",
    "h1Title": "Base64 to PDF Converter Online",
    "primaryKeywords": [
      "base64 to pdf",
      "convert base64 to pdf",
      "pdf to base64 converter"
    ]
  },
  {
    "id": "pdf-to-text",
    "name": "OCR PDF to Text",
    "slug": "pdf-to-text",
    "path": "/pdf-to-text",
    "category": "pdf",
    "shortDesc": "Extract editable text from scanned or digital PDF files with Optical Character Recognition (OCR).",
    "description": "Extract text content from any digital or scanned PDF file into editable text (.txt) with built-in OCR recognition.",
    "iconName": "FileText",
    "badge": "OCR Tool",
    "acceptedTypes": ".pdf, application/pdf",
    "acceptedFileLabel": "PDF files",
    "maxFiles": 1,
    "features": [
      "High-accuracy Optical Character Recognition (OCR)",
      "Works on scanned pages and images",
      "Instant text preview and one-click copy",
      "100% private in-browser neural processing"
    ],
    "steps": [
      "Upload your scanned or digital PDF document.",
      "Choose recognition language or leave as default auto-detect.",
      "Click \"Convert to Text (OCR)\" and download your clean text file."
    ],
    "overview": "Extracting text from scanned paper archives, photostat copies, and flat image-based PDFs has historically required cumbersome desktop software or unverified third-party web portals that expose your private records to remote servers. PDFora's OCR PDF to Text tool bridges this gap by executing high-accuracy Optical Character Recognition directly inside your web browser. Utilizing advanced WebAssembly neural models, our tool identifies character outlines, glyph contours, and multi-column formatting, converting raw visual pixels into selectable, editable UTF-8 text strings. Whether you are conducting academic research, indexing invoices, or digitizing historical records, our OCR pipeline delivers fast, dependable results while keeping your documents completely private on your own device.",
    "useCases": [
      {
        "title": "Academic Research & Thesis Citations",
        "desc": "Extract quotations, historical excerpts, and bibliography references from scanned library books and PDF manuscripts."
      },
      {
        "title": "Invoice & Financial Receipt Ingestion",
        "desc": "Extract invoice amounts, line-item descriptions, and transaction dates from camera photos for accounting entry."
      },
      {
        "title": "Legal Case Preparation & Discovery",
        "desc": "Make hundreds of pages of scanned trial transcripts, deposition notes, and court orders searchable in legal management tools."
      },
      {
        "title": "Corporate Document Digitization",
        "desc": "Migrate physical paper binders and legacy filing cabinets into indexed, cloud-searchable digital text archives."
      }
    ],
    "technicalSpecs": [
      {
        "label": "Recognition Engine",
        "value": "Tesseract WebAssembly In-Browser OCR Engine"
      },
      {
        "label": "Language Support",
        "value": "English, Latin Alphabets, Numeric & Punctuation Sets"
      },
      {
        "label": "Output Formatting",
        "value": "Plain Text (UTF-8 .txt) with Paragraph Flow Preservation"
      },
      {
        "label": "Privacy Standard",
        "value": "Zero Server Transmission / Complete Client Isolation"
      }
    ],
    "proTips": [
      {
        "title": "Scan at 300 DPI for Best Precision",
        "tip": "When digitizing paper with a flatbed scanner, set resolution to 300 DPI. This produces crisp character boundaries that maximize OCR confidence."
      },
      {
        "title": "Orient Pages Upright First",
        "tip": "Skewed or upside-down scans hinder optical recognition; run PDFora's Rotate PDF tool before OCR to ensure text reads horizontally."
      },
      {
        "title": "Avoid Glare on Smartphone Scans",
        "tip": "If photographing a document with your mobile camera, avoid intense overhead lighting or casting shadows across the page text."
      },
      {
        "title": "Proofread Specialized Technical Terms",
        "tip": "Check complex mathematical formulas or uncommon chemical notations after extraction, as optical systems occasionally transpose similar glyphs."
      }
    ],
    "faqs": [
      {
        "q": "Does PDFora OCR work on scanned receipts and photocopies?",
        "a": "Yes! Our OCR engine detects character geometries and letter shapes directly from scanned raster images and converts them into selectable, editable text."
      },
      {
        "q": "Is there a limit on how many pages I can extract?",
        "a": "No. You can extract text from documents without artificial page caps, subscription tiers, or usage meters."
      },
      {
        "q": "Are my sensitive scanned documents uploaded to your server?",
        "a": "No. The entire OCR neural processing pipeline executes inside your browser using WebAssembly. Your documents never touch external cloud servers."
      },
      {
        "q": "Can I copy the extracted text directly to my clipboard?",
        "a": "Yes. Once extraction finishes, you can preview the text on-screen, copy it with a single click, or download it as a clean .txt file."
      }
    ],
    "metaTitle": "OCR PDF to Text Online Free — Make PDF Searchable | PDFora",
    "metaDescription": "Extract editable text from scanned or digital PDF documents online for free using OCR. Fast, private OCR in your browser.",
    "h1Title": "OCR PDF to Text Online",
    "primaryKeywords": [
      "ocr pdf to text",
      "extract text from pdf ocr",
      "scanned pdf to text online free",
      "make pdf searchable"
    ]
  },
  {
    "id": "compress-to-kb",
    "name": "Compress to KB",
    "slug": "compress-to-kb",
    "path": "/compress-to-kb",
    "category": "pdf",
    "shortDesc": "Compress PDF & images under 100KB, 200KB, or 500KB limits.",
    "description": "Reduce file size of PDFs and images to specific target KB limits for government, passport, and job application forms.",
    "iconName": "Minimize2",
    "badge": "Popular",
    "acceptedTypes": ".pdf, .jpg, .jpeg, .png, application/pdf",
    "acceptedFileLabel": "PDF or Image files",
    "maxFiles": 1,
    "features": [
      "Target 100KB, 200KB, 500KB limits",
      "Ideal for online application portals",
      "Preserve visual clarity",
      "100% private local compression"
    ],
    "steps": [
      "Upload your PDF or Image file.",
      "Select target size limit (e.g. 100KB, 200KB, or 500KB).",
      "Click \"Compress Now\" and download your optimized file."
    ],
    "overview": "Submitting documentation to government portals, visa processing centers, university admissions systems, and corporate job boards often comes with frustrating upload restrictions. Many portals reject any attachment exceeding 100KB, 200KB, or 500KB, leaving applicants struggling to balance tight kilobyte limits against readable document quality. PDFora's Compress to KB tool is purpose-built to solve this challenge. By employing adaptive downsampling, intelligent color quantization, and lossless stream deflation, our tool tailors your files to satisfy strict institutional upload thresholds while maintaining razor-sharp text and clear biometric photographs. Best of all, because compression executes directly on your machine, your private passports, identity cards, and tax documents remain completely secure.",
    "useCases": [
      {
        "title": "Government & Visa Application Portals",
        "desc": "Fulfill strict 100KB or 200KB limits for passports, national ID cards, and utility verification bills on consular portals."
      },
      {
        "title": "University & Scholarship Admissions",
        "desc": "Upload transcripts, letters of recommendation, and financial declarations under strict university portal upload ceilings."
      },
      {
        "title": "Corporate Job Applications & ATS",
        "desc": "Ensure your resume, portfolio samples, and professional certifications submit cleanly through automated recruiting systems."
      },
      {
        "title": "Email Attachment Delivery",
        "desc": "Shrink large client proposals and contracts so they effortlessly slip through corporate 10MB or 25MB email attachment filters."
      }
    ],
    "technicalSpecs": [
      {
        "label": "Target Limit Presets",
        "value": "50KB, 100KB, 200KB, 300KB, 500KB & 1MB Targets"
      },
      {
        "label": "Compression Algorithm",
        "value": "Adaptive DCT Quantization & Deflate Stream Optimization"
      },
      {
        "label": "Supported File Formats",
        "value": "PDF Documents, JPG, JPEG, and PNG Images"
      },
      {
        "label": "Security Guarantee",
        "value": "Zero Server Uploads / Real-Time Client Processing"
      }
    ],
    "proTips": [
      {
        "title": "Start with the 200KB Preset",
        "tip": "For visa and passport submissions, 200KB represents the optimal balance between sharp biometric facial details and portal compliance."
      },
      {
        "title": "Verify Small Microprint Legibility",
        "tip": "After compressing an identity card or certificate, zoom in on national identity numbers and microprint to verify they remain 100% readable."
      },
      {
        "title": "Crop Blank Margins First",
        "tip": "Use PDFora's Crop PDF tool to trim excess scanner margins, which can shed 15% to 30% of file size before you even begin compression."
      },
      {
        "title": "Grayscale for Pure Text",
        "tip": "For black-and-white documents, convert color channels to grayscale to eliminate 66% of unnecessary color data overhead."
      }
    ],
    "faqs": [
      {
        "q": "Will my document remain readable under 100KB?",
        "a": "Yes. Our adaptive compression algorithms prioritize text clarity and font vector streams while intelligently optimizing photographic backgrounds to stay within your chosen KB limit."
      },
      {
        "q": "Why do government portals enforce 100KB or 200KB limits?",
        "a": "Government portals process millions of applications simultaneously. Imposing strict kilobyte caps protects database capacity and prevents server infrastructure from crashing under high load."
      },
      {
        "q": "Can I compress images as well as PDFs?",
        "a": "Yes! The Compress to KB tool accepts both PDF files and image formats (JPG, JPEG, PNG) and applies optimized compression algorithms to both."
      },
      {
        "q": "Are my sensitive identity documents uploaded to any server?",
        "a": "Zero uploads. All compression calculations are performed directly inside your web browser's memory, ensuring that your confidential documents remain strictly in your custody."
      }
    ],
    "metaTitle": "Compress PDF & Image to KB Online Free | PDFora",
    "metaDescription": "Compress PDF files and images under 100KB, 200KB, or 500KB online for free. Fast, private target size compression with zero uploads.",
    "h1Title": "Compress Files to Specific KB Size",
    "primaryKeywords": [
      "compress to kb",
      "compress pdf under 100kb",
      "resize pdf to 200kb free",
      "reduce pdf size to 500kb"
    ]
  },
  {
    "id": "png-to-pdf",
    "name": "PNG to PDF",
    "slug": "png-to-pdf",
    "path": "/png-to-pdf",
    "category": "pdf",
    "shortDesc": "Convert PNG images to professional PDF documents online, free and privately.",
    "description": "Turn one or multiple PNG image files into a single, clean PDF document. Ideal for sharing illustrations, screenshots, and graphics in a universally readable format.",
    "iconName": "FileImage",
    "badge": "",
    "acceptedTypes": ".png, image/png",
    "acceptedFileLabel": "PNG files",
    "maxFiles": 10,
    "features": [
      "Combine multiple PNG files into a single ordered PDF document",
      "Preserves full PNG image resolution and color depth in the output PDF",
      "100% private client-side processing — your images never leave your device",
      "Works on any device: Windows, Mac, iOS, and Android browsers"
    ],
    "steps": [
      "Upload one or more PNG images using the drag-and-drop area or file picker.",
      "Arrange the order of your images if you are combining multiple files.",
      "Click \"Convert to PDF\" and wait a few seconds for processing.",
      "Download your ready-to-share PDF document instantly."
    ],
    "overview": "PDFora's PNG to PDF converter is the fastest way to package your PNG images into a professionally formatted PDF document. Whether you are sharing a single screenshot, a set of illustrations, or a collection of infographics, this tool bundles everything into one clean, universally readable PDF. Processing happens entirely in your browser — your images are never uploaded to a remote server — making PDFora the safest choice for sensitive or personal visuals.",
    "faqs": [
      {
        "q": "Can I combine multiple PNG files into one PDF?",
        "a": "Yes! Upload as many as 10 PNG files at once. PDFora arranges them in your chosen order and compiles them into a single PDF document."
      },
      {
        "q": "Will image quality be reduced in the PDF?",
        "a": "No. PDFora embeds your PNG images at their original resolution. The output PDF retains full visual quality with no compression artifacts."
      },
      {
        "q": "Is my image data safe when I use this tool?",
        "a": "Absolutely. All processing happens locally in your browser. Your PNG files are never uploaded to or stored on any server."
      },
      {
        "q": "Does this tool work on iPhones and Android phones?",
        "a": "Yes. PDFora is fully responsive and optimized for mobile browsers on both iOS and Android devices — no app required."
      }
    ],
    "metaTitle": "PNG to PDF Converter Online Free — Combine PNGs | PDFora",
    "metaDescription": "Convert PNG images to PDF online for free. Combine multiple PNGs into one PDF document. 100% private, fast, no sign-up needed.",
    "h1Title": "Convert PNG to PDF Online Free",
    "primaryKeywords": [
      "png to pdf",
      "convert png to pdf",
      "png to pdf online free",
      "combine png to pdf",
      "png images to pdf converter"
    ],
    "useCases": [
      {
        "title": "Screenshots & Reports",
        "desc": "Compile multiple workflow screenshots or dashboard captures into a single shareable PDF report."
      },
      {
        "title": "Graphic Design Portfolios",
        "desc": "Bundle a series of PNG artwork files into one PDF portfolio for client presentations."
      },
      {
        "title": "Scanned Document Packaging",
        "desc": "Group scanned PNG pages of a physical document into one organized PDF file."
      },
      {
        "title": "Print-Ready Layouts",
        "desc": "Convert PNG layouts and design mockups into print-ready PDF documents."
      }
    ],
    "relatedToolIds": [
      "jpg-to-pdf",
      "merge-pdf",
      "compress-pdf",
      "scan-to-pdf"
    ]
  }
];

export const FAQS = [
  {
    "question": "Is PDFora completely free to use?",
    "answer": "Yes! PDFora offers free access to all core PDF conversion, compression, merging, and splitting tools with no hidden subscriptions or watermarks."
  },
  {
    "question": "Are my uploaded files private and secure?",
    "answer": "Security and privacy are our foundational principles. PDFora runs document transformations natively in your web browser memory using client-side WebAssembly. Your files are not stored on remote servers."
  },
  {
    "question": "Do I need to install any software or browser extensions?",
    "answer": "No installation required! PDFora is a 100% web-based platform that works seamlessly in modern browsers across Windows, macOS, Linux, iOS, and Android."
  },
  {
    "question": "Can I use PDFora on mobile devices?",
    "answer": "Yes! PDFora is fully responsive and optimized for touch interactions on smartphones and tablets, allowing you to convert and organize documents on the go."
  }
];
