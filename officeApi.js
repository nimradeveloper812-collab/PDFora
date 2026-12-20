import express from 'express';
import multer from 'multer';
import libre from 'libreoffice-convert';
import { extname } from 'node:path';

function convert(data, options) {
  return new Promise((resolve, reject) => {
    libre.convertWithOptions(data, 'pdf', undefined, options, (err, output) => {
      if (err) reject(err);
      else resolve(output);
    });
  });
}
const upload = multer({ limits: { fileSize: 50 * 1024 * 1024, files: 1 } }).single('file');
const router = express();

for (const [type, extensions] of Object.entries({
  word: ['.doc', '.docx', '.odt', '.rtf'],
  excel: ['.xls', '.xlsx'],
  powerpoint: ['.ppt', '.pptx'],
})) {
  router.post('/api/pdf/' + type + '-to-pdf', (req, res) => {
    upload(req, res, async error => {
      const ext = extname(req.file?.originalname || '').toLowerCase();
      if (error || !extensions.includes(ext)) {
        return res.status(400).json({ error: error?.message || 'Invalid Office file type.' });
      }
      try {
        const output = await convert(req.file.buffer, {
          fileName: 'source' + ext,
          execOptions: { timeout: 120000 },
        });
        if (!output.toString('ascii', 0, 5).startsWith('%PDF-')) throw Error('Invalid PDF');
        res.setHeader('Cache-Control', 'no-store');
        res.type('application/pdf').send(output);
      } catch (err) {
        console.warn('Office conversion failed', err.code || err.name);
        res.status(503).json({ error: 'Office conversion failed. Check the document and LibreOffice installation.' });
      }
    });
  });
}

export default router;
