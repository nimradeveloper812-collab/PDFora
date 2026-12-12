import express from 'express';
import compression from 'compression';
import path from 'path';
import fs from 'fs';
import os from 'os';
import { fileURLToPath } from 'url';
import { promisify } from 'util';
import libre from 'libreoffice-convert';
import { Resend } from 'resend';
import dotenv from 'dotenv';
import multer from 'multer';

const convertDocxToPdfAsync = promisify(libre.convert);

dotenv.config();

const wordTempDir = path.join(os.tmpdir(), 'pdfora_word_temp');
if (!fs.existsSync(wordTempDir)) {
  fs.mkdirSync(wordTempDir, { recursive: true });
}

function cleanOrphanedTempFiles() {
  try {
    if (!fs.existsSync(wordTempDir)) return;
    const files = fs.readdirSync(wordTempDir);
    const now = Date.now();
    const maxAge = 15 * 60 * 1000;
    for (const file of files) {
      try {
        const filePath = path.join(wordTempDir, file);
        const stats = fs.statSync(filePath);
        if (now - stats.mtimeMs > maxAge) {
          fs.unlinkSync(filePath);
        }
      } catch {}
    }
  } catch (err) {
    console.warn('Temp cleaner notice:', err?.message);
  }
}
cleanOrphanedTempFiles();
setInterval(cleanOrphanedTempFiles, 15 * 60 * 1000);

const wordUpload = multer({
  dest: wordTempDir,
  limits: { fileSize: 50 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const ext = (path.extname(file.originalname || '') || '').toLowerCase();
    const allowedExts = ['.doc', '.docx', '.rtf', '.odt'];
    if (allowedExts.includes(ext) || (file.mimetype || '').includes('word') || (file.mimetype || '').includes('officedocument')) {
      cb(null, true);
    } else {
      cb(new Error('Unsupported document format. Please upload a valid Word file (.doc or .docx).'));
    }
  },
});

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 8080;

app.use(compression());
app.use(express.json({ limit: '2mb' }));
app.use(express.urlencoded({ extended: true, limit: '2mb' }));

// Security & CORS Headers
app.use((req, res, next) => {
  const host = req.headers.host || '';
  if (host === 'nimradev.site' || host === 'www.nimradev.site') {
    return res.redirect(301, `https://pdfora.nimradev.site${req.originalUrl}`);
  }
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader('X-XSS-Protection', '1; mode=block');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains; preload');
  next();
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

// Word to PDF API (LibreOffice High-Fidelity Engine with client fallback on 503)
app.post('/api/pdf/word-to-pdf', (req, res) => {
  wordUpload.single('file')(req, res, async (err) => {
    if (err) return res.status(400).json({ error: err.message || 'File upload failed.' });
    if (!req.file) return res.status(400).json({ error: 'No Word document uploaded.' });

    const inputPath = req.file.path;
    const originalName = req.file.originalname || 'document.docx';
    const baseName = originalName.replace(/\.[^/.]+$/, '');
    const outFilename = `${baseName}.pdf`;
    const outputPath = path.join(wordTempDir, `out_word_${Date.now()}_${Math.random().toString(36).substring(2, 8)}.pdf`);

    try {
      const docxBuffer = fs.readFileSync(inputPath);
      const pdfBuffer = await convertDocxToPdfAsync(docxBuffer, '.pdf', undefined);

      fs.writeFileSync(outputPath, pdfBuffer);

      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader('Content-Disposition', `attachment; filename="${encodeURIComponent(outFilename)}"`);
      res.setHeader('X-Output-Size', pdfBuffer.length);

      const readStream = fs.createReadStream(outputPath);
      readStream.pipe(res);
      readStream.on('close', () => {
        try { if (fs.existsSync(inputPath)) fs.unlinkSync(inputPath); } catch {}
        try { if (fs.existsSync(outputPath)) fs.unlinkSync(outputPath); } catch {}
      });
    } catch (conversionErr) {
      console.warn('Server Word to PDF conversion warning (LibreOffice missing or error):', conversionErr?.message);
      try { if (fs.existsSync(inputPath)) fs.unlinkSync(inputPath); } catch {}
      try { if (fs.existsSync(outputPath)) fs.unlinkSync(outputPath); } catch {}
      return res.status(503).json({ error: 'Server LibreOffice engine unavailable. Falling back to browser engine.' });
    }
  });
});

// Contact Us Form API (Resend)
app.post('/api/contact', async (req, res) => {
  const { name, email, topic, message, _hp, _ts } = req.body || {};

  if (_hp) {
    return res.status(200).json({ success: true, message: 'Received' });
  }

  if (_ts && typeof _ts === 'number' && Date.now() - _ts < 2000) {
    return res.status(400).json({ error: 'Please submit the form normally.' });
  }

  if (!name || !email || !topic || !message) {
    return res.status(400).json({ error: 'All fields are required.' });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.warn('RESEND_API_KEY is not configured in environment variables.');
    return res.status(503).json({ error: 'Email service is currently not configured.' });
  }

  try {
    const resend = new Resend(apiKey);
    const recipient = process.env.TO_EMAIL || 'nimra.developer.8122005@gmail.com';

    const cleanName = String(name).slice(0, 100);
    const cleanEmail = String(email).slice(0, 150);
    const cleanTopic = String(topic).slice(0, 100);
    const cleanMsg = String(message).slice(0, 5000);

    const emailHtml = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e2e8f0; border-radius: 12px; background: #ffffff;">
        <h2 style="color: #2563eb; margin-top: 0;">📩 New Contact Message - PDFora</h2>
        <p><strong>Name:</strong> ${cleanName}</p>
        <p><strong>Email:</strong> <a href="mailto:${cleanEmail}">${cleanEmail}</a></p>
        <p><strong>Topic:</strong> ${cleanTopic}</p>
        <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 16px 0;" />
        <p><strong>Message:</strong></p>
        <div style="background: #f8fafc; padding: 14px; border-radius: 8px; border: 1px solid #cbd5e1; white-space: pre-wrap; line-height: 1.6;">
${cleanMsg}
        </div>
      </div>
    `;

    const sendResult = await resend.emails.send({
      from: 'PDFora Support <contact@nimradev.site>',
      to: [recipient],
      replyTo: cleanEmail,
      subject: `[PDFora Contact] ${cleanTopic} — ${cleanName}`,
      html: emailHtml,
    });

    if (sendResult.error) {
      console.error('Resend error:', sendResult.error);
      return res.status(500).json({ error: sendResult.error.message });
    }

    return res.json({ success: true, id: sendResult.data?.id });
  } catch (err) {
    console.error('Contact endpoint error:', err);
    return res.status(500).json({ error: 'Failed to send message. Please try again later.' });
  }
});

// Serve static frontend assets from dist folder with high-performance caching
const distPath = path.join(__dirname, 'dist');
const seoManifestPath = path.join(distPath, '.seo', 'seo-manifest.json');
const indexHtmlPath = path.join(distPath, 'index.html');

let cachedTemplateHtml = null;
let cachedSeoManifest = null;

function getSeoArtifacts() {
  if (!cachedTemplateHtml && fs.existsSync(indexHtmlPath)) {
    cachedTemplateHtml = fs.readFileSync(indexHtmlPath, 'utf-8');
  }
  if (!cachedSeoManifest && fs.existsSync(seoManifestPath)) {
    try {
      cachedSeoManifest = JSON.parse(fs.readFileSync(seoManifestPath, 'utf-8'));
    } catch (e) {
      console.warn('Could not parse seo-manifest.json:', e?.message);
    }
  }
  return {
    templateHtml: cachedTemplateHtml || (fs.existsSync(indexHtmlPath) ? fs.readFileSync(indexHtmlPath, 'utf-8') : ''),
    manifest: cachedSeoManifest || { routes: {}, redirects: {} },
  };
}

function escapeHtmlAttr(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function injectRouteSeo(templateHtml, seoData, isNotFound = false) {
  const safeTitle = escapeHtmlAttr(seoData.title);
  const safeDesc = escapeHtmlAttr(seoData.description);
  const safeKeywords = seoData.keywords ? escapeHtmlAttr(seoData.keywords) : '';
  const safeCanonical = seoData.canonical ? escapeHtmlAttr(seoData.canonical) : '';
  const ogType = escapeHtmlAttr(seoData.ogType || 'website');
  const ogImage = 'https://pdfora.nimradev.site/og-image.jpg';
  const robots = isNotFound ? 'noindex, follow' : 'index, follow';

  const headTags = [
    `<title data-server-seo="true">${safeTitle}</title>`,
    `<meta data-server-seo="true" name="description" content="${safeDesc}" />`,
    safeKeywords ? `<meta data-server-seo="true" name="keywords" content="${safeKeywords}" />` : '',
    `<meta data-server-seo="true" name="author" content="PDFora" />`,
    `<meta data-server-seo="true" name="robots" content="${robots}" />`,
    `<meta data-server-seo="true" property="og:type" content="${ogType}" />`,
    safeCanonical ? `<meta data-server-seo="true" property="og:url" content="${safeCanonical}" />` : '',
    `<meta data-server-seo="true" property="og:title" content="${safeTitle}" />`,
    `<meta data-server-seo="true" property="og:description" content="${safeDesc}" />`,
    `<meta data-server-seo="true" property="og:site_name" content="PDFora" />`,
    `<meta data-server-seo="true" property="og:locale" content="en_US" />`,
    `<meta data-server-seo="true" property="og:image" content="${ogImage}" />`,
    `<meta data-server-seo="true" property="og:image:width" content="1200" />`,
    `<meta data-server-seo="true" property="og:image:height" content="630" />`,
    seoData.publishedTime ? `<meta data-server-seo="true" property="article:published_time" content="${escapeHtmlAttr(seoData.publishedTime)}" />` : '',
    seoData.modifiedTime ? `<meta data-server-seo="true" property="article:modified_time" content="${escapeHtmlAttr(seoData.modifiedTime)}" />` : '',
    `<meta data-server-seo="true" name="twitter:card" content="summary_large_image" />`,
    safeCanonical ? `<meta data-server-seo="true" name="twitter:url" content="${safeCanonical}" />` : '',
    `<meta data-server-seo="true" name="twitter:title" content="${safeTitle}" />`,
    `<meta data-server-seo="true" name="twitter:description" content="${safeDesc}" />`,
    `<meta data-server-seo="true" name="twitter:image" content="${ogImage}" />`,
  ].filter(Boolean).join('\n    ');

  const canonicalTag = (!isNotFound && safeCanonical)
    ? `<link data-server-seo="true" rel="canonical" href="${safeCanonical}" />`
    : '';

  const jsonLdTag = (!isNotFound && seoData.jsonLd)
    ? `<script data-server-seo="true" type="application/ld+json">${JSON.stringify(seoData.jsonLd).replace(/</g, '\\u003c')}</script>`
    : '';

  let html = templateHtml;
  html = html.replace(/<!-- SEO_HEAD_START -->[\s\S]*?<!-- SEO_HEAD_END -->/, headTags);
  html = html.replace(/<!-- SEO_CANONICAL_START -->[\s\S]*?<!-- SEO_CANONICAL_END -->/, canonicalTag);
  html = html.replace(/<!-- SEO_JSONLD_START -->[\s\S]*?<!-- SEO_JSONLD_END -->/, jsonLdTag);
  if (seoData.ssrHtml) {
    html = html.replace('<!-- SSR_APP_CONTENT -->', seoData.ssrHtml);
  }
  return html;
}

app.use(
  express.static(distPath, {
    index: false,
    dotfiles: 'ignore',
    setHeaders: (res, filePath) => {
      if (filePath.includes(path.sep + 'assets' + path.sep)) {
        res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
      } else {
        res.setHeader('Cache-Control', 'public, max-age=86400');
      }
    },
  })
);

app.get('/ads.txt', (req, res) => {
  res.type('text/plain');
  res.sendFile(path.join(distPath, 'ads.txt'));
});

app.get('/robots.txt', (req, res) => {
  res.type('text/plain');
  res.sendFile(path.join(distPath, 'robots.txt'));
});

app.get('/sitemap.xml', (req, res) => {
  res.type('application/xml');
  res.sendFile(path.join(distPath, 'sitemap.xml'));
});

// Route-aware SEO HTML injection, 301 canonical redirects, and proper 404 status codes
app.get('*', (req, res) => {
  if (req.path.startsWith('/api/')) {
    return res.status(404).json({ error: 'API endpoint not found.' });
  }

  if (/\.(?:js|css|map|png|jpe?g|gif|webp|svg|ico|woff2?|ttf|eot|wasm|onnx|json|xml|txt)$/i.test(req.path)) {
    return res.status(404).end();
  }

  if (req.path.length > 1 && req.path.endsWith('/')) {
    const cleanPath = req.path.replace(/\/+$/, '');
    const queryIdx = req.originalUrl.indexOf('?');
    const queryStr = queryIdx !== -1 ? req.originalUrl.slice(queryIdx) : '';
    return res.redirect(301, `${cleanPath}${queryStr}`);
  }

  const { templateHtml, manifest } = getSeoArtifacts();
  const reqPath = req.path || '/';

  if (reqPath.startsWith('/guides/')) {
    const slug = reqPath.slice('/guides/'.length);
    if (slug && manifest.routes[`/blog/${slug}`]) {
      return res.redirect(301, `/blog/${slug}`);
    }
  }

  if (manifest.redirects && manifest.redirects[reqPath]) {
    return res.redirect(301, manifest.redirects[reqPath]);
  }

  res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');

  if (!templateHtml) {
    return res.status(503).send('Application build not found. Run npm run build.');
  }

  const routeSeo = manifest.routes ? manifest.routes[reqPath] : null;
  if (routeSeo) {
    const renderedHtml = injectRouteSeo(templateHtml, routeSeo, false);
    return res.status(200).type('text/html').send(renderedHtml);
  }

  const notFoundHtml = injectRouteSeo(
    templateHtml,
    {
      title: '404 — Page Not Found | PDFora',
      description: 'The requested page could not be found. Browse 21 free online PDF tools on PDFora.',
      ssrHtml: `<main class="max-w-3xl mx-auto px-4 py-16 text-center space-y-4">
        <h1>404 — Page Not Found</h1>
        <p>The page you requested could not be found.</p>
        <p><a href="/">Back to Homepage</a> | <a href="/tools">Browse All PDF Tools</a> | <a href="/blog">Guides</a></p>
      </main>`,
    },
    true
  );
  return res.status(404).type('text/html').send(notFoundHtml);
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 PDFora server is running on http://0.0.0.0:${PORT}`);
});
