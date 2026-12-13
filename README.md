# PDFora

[PDFora](https://pdfora.nimradev.site) provides 21 PDF tools. The React frontend uses PDF.js for rendering, pdf-lib for document edits and Tesseract for OCR.

## File processing

Word, Excel and PowerPoint to PDF upload files to the Office conversion server. LibreOffice renders each file using its saved print settings in a temporary directory. A batch produces a ZIP of separate PDFs. Missing fonts and unsupported Office features can change the output. The Docker image supplies LibreOffice and common substitute fonts.

Other tools use the browser by default. Selectable text stays in its original language. For scanned documents, select the source languages in PDF to Text or editable PDF to Word. Urdu, Arabic, English, Russian and Hindi OCR models ship with the app. Other combinations may download language models from jsDelivr. PDF to Word uses page images in Preserve layout mode. Editable text mode extracts text and can change line breaks and layout. PowerPoint exports use page images and put extracted text in speaker notes. Excel infers table cells from text positions.

Less Compression preserves the original image streams. Recommended and Extreme can recompress embedded RGB JPEG photos. The size target is best effort. A crop changes the visible page area and does not redact hidden content.

## Local development

Use Node.js 24, npm and LibreOffice. For a local install outside the usual Windows install path, set LIBRE_OFFICE_EXE to the path of soffice.exe. Leave VITE_API_URL empty to use the built-in Vite or Express conversion endpoints.

### Setup & Run
1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/pdfora.git
   cd pdfora
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure environment variables (create a `.env.local` file):
   ```env
   VITE_API_URL=
   RESEND_API_KEY=your_resend_api_key
   VITE_AD_SLOT_HEADER=your_adsense_header_slot_id
   VITE_AD_SLOT_TOOL=your_adsense_tool_slot_id
   VITE_AD_SLOT_DOWNLOAD=your_adsense_download_slot_id
   ```

4. Run the development server:
   ```bash
   npm run dev
   ```

5. Build for production:
   ```bash
   npm run build
   ```

---

## Verification

Run `npm test` for document and layout checks. Run `npm run build` and then `npm run test:browser` for a Chrome upload-to-download check on each tool. The browser tests require a local Chrome installation and LibreOffice. They generate their own files and block external browser requests. Run a subset with `npm run test:browser -- split-pdf crop-pdf`.

Run `npm run test:languages` for multilingual TXT and DOCX exports from selectable and scanned PDFs. Browser checks exercise representative inputs. Scanned OCR, unusual fonts, complex forms, signed documents and very large files need separate testing.

## 📄 License & Compliance

* **License:** Distributed under the MIT License. See `LICENSE` for details.
* **Advertising Transparency:** Monitored by Google AdSense. Compliant with IAB TCF framework and standard cookie policies. See our [Privacy Policy](https://pdfora.nimradev.site/privacy-policy) for opt-out details.
