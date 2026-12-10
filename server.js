import express from 'express';
import compression from 'compression';
import path from 'path';
import fs from 'fs';
import os from 'os';
import { fileURLToPath } from 'url';
import { execFile } from 'child_process';
import { promisify } from 'util';
import libre from 'libreoffice-convert';
import { Resend } from 'resend';
import dotenv from 'dotenv';
import multer from 'multer';
import sharp from 'sharp';
import ffmpeg from 'fluent-ffmpeg';
import ffmpegStatic from 'ffmpeg-static';

const convertDocxToPdfAsync = promisify(libre.convert);

dotenv.config();

if (process.env.FFMPEG_PATH) {
  ffmpeg.setFfmpegPath(process.env.FFMPEG_PATH);
} else if (ffmpegStatic) {
  ffmpeg.setFfmpegPath(ffmpegStatic);
}

// Media temporary directory
const mediaTempDir = path.join(os.tmpdir(), 'pdfora_media_temp');
if (!fs.existsSync(mediaTempDir)) {
  fs.mkdirSync(mediaTempDir, { recursive: true });
}

// Keep Sharp memory footprint minimal (disables memory caching & restricts thread pool)
sharp.cache(false);
sharp.concurrency(1);

// Background Auto-Cleaner: Deletes orphaned temporary files older than 15 minutes to guarantee disk never fills up
function cleanOrphanedTempFiles() {
  try {
    if (!fs.existsSync(mediaTempDir)) return;
    const files = fs.readdirSync(mediaTempDir);
    const now = Date.now();
    const maxAge = 15 * 60 * 1000; // 15 mins
    for (const file of files) {
      try {
        const filePath = path.join(mediaTempDir, file);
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

// Disk upload for images to guarantee 0% RAM buffer bloat
const imageUpload = multer({
  dest: mediaTempDir,
  limits: { fileSize: 35 * 1024 * 1024 }, // 35MB
  fileFilter: (req, file, cb) => {
    const allowedMimes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/avif', 'image/tiff', 'image/gif', 'image/bmp', 'image/svg+xml', 'image/heic', 'image/heif', 'image/x-icon'];
    const ext = (path.extname(file.originalname || '') || '').toLowerCase();
    const allowedExts = ['.jpg', '.jpeg', '.jfif', '.png', '.webp', '.avif', '.tif', '.tiff', '.gif', '.bmp', '.svg', '.heic', '.heif', '.ico'];
    if (allowedMimes.includes(file.mimetype.toLowerCase()) || file.mimetype.startsWith('image/') || allowedExts.includes(ext)) {
      cb(null, true);
    } else {
      cb(new Error('Unsupported file format. Please upload a valid image file.'));
    }
  }
});

// Disk upload for larger media (video / audio up to 200MB)
const mediaUpload = multer({
  dest: mediaTempDir,
  limits: { fileSize: 200 * 1024 * 1024 }, // 200MB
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
  // Global 301 redirect: nimradev.site/ads.txt -> pdfora.nimradev.site/ads.txt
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

// Image Compression API (Sharp - Streamed via Disk to protect RAM)
app.post('/api/image/compress', (req, res) => {
  imageUpload.single('file')(req, res, async (err) => {
    if (err) {
      return res.status(400).json({ error: err.message || 'File upload failed.' });
    }

    if (!req.file || !req.file.path) {
      return res.status(400).json({ error: 'No image file uploaded.' });
    }

    const inputPath = req.file.path;
    const originalSize = req.file.size;
    let outputPath = null;

    try {
      const { preset = 'balanced', quality, format = 'original', maxWidth } = req.body;
      let qualityNum = 75;

      if (preset === 'high') qualityNum = 88;
      else if (preset === 'balanced') qualityNum = 72;
      else if (preset === 'max') qualityNum = 42;
      else if (quality) qualityNum = Math.max(10, Math.min(100, parseInt(quality, 10) || 75));

      let pipeline = sharp(inputPath);
      const metadata = await pipeline.metadata();

      if (maxWidth && parseInt(maxWidth, 10) > 0 && metadata.width > parseInt(maxWidth, 10)) {
        pipeline = pipeline.resize({ width: parseInt(maxWidth, 10), withoutEnlargement: true });
      }

      let targetMime = req.file.mimetype;
      let targetExt = 'jpg';

      if (format === 'image/webp' || format === 'webp') {
        pipeline = pipeline.webp({ quality: qualityNum, effort: 4 });
        targetMime = 'image/webp';
        targetExt = 'webp';
      } else if (format === 'image/jpeg' || format === 'jpeg' || format === 'jpg') {
        pipeline = pipeline.jpeg({ quality: qualityNum, mozjpeg: true });
        targetMime = 'image/jpeg';
        targetExt = 'jpg';
      } else if (format === 'image/png' || format === 'png') {
        pipeline = pipeline.png({ compressionLevel: 9, quality: qualityNum });
        targetMime = 'image/png';
        targetExt = 'png';
      } else {
        // Keep original
        if (metadata.format === 'png') {
          pipeline = pipeline.png({ compressionLevel: 9 });
          targetMime = 'image/png';
          targetExt = 'png';
        } else if (metadata.format === 'webp') {
          pipeline = pipeline.webp({ quality: qualityNum });
          targetMime = 'image/webp';
          targetExt = 'webp';
        } else {
          pipeline = pipeline.jpeg({ quality: qualityNum, mozjpeg: true });
          targetMime = 'image/jpeg';
          targetExt = 'jpg';
        }
      }

      outputPath = path.join(mediaTempDir, `out_img_${Date.now()}_${Math.random().toString(36).substring(2, 8)}.${targetExt}`);
      await pipeline.toFile(outputPath);

      const stats = fs.statSync(outputPath);
      const compressedSize = stats.size;
      const savedBytes = Math.max(0, originalSize - compressedSize);
      const savedPercent = originalSize > 0 ? ((savedBytes / originalSize) * 100).toFixed(1) : '0.0';

      const originalName = req.file.originalname || 'image';
      const baseName = originalName.replace(/\.[^/.]+$/, '');
      const outFilename = `${baseName}_compressed.${targetExt}`;

      res.setHeader('Content-Type', targetMime);
      res.setHeader('Content-Disposition', `attachment; filename="${encodeURIComponent(outFilename)}"`);
      res.setHeader('X-Original-Size', originalSize);
      res.setHeader('X-Compressed-Size', compressedSize);
      res.setHeader('X-Saved-Percent', savedPercent);

      const readStream = fs.createReadStream(outputPath);
      readStream.pipe(res);
      readStream.on('close', () => {
        try { if (fs.existsSync(inputPath)) fs.unlinkSync(inputPath); } catch {}
        try { if (outputPath && fs.existsSync(outputPath)) fs.unlinkSync(outputPath); } catch {}
      });
    } catch (processErr) {
      console.error('Image compression error:', processErr);
      try { if (fs.existsSync(inputPath)) fs.unlinkSync(inputPath); } catch {}
      try { if (outputPath && fs.existsSync(outputPath)) fs.unlinkSync(outputPath); } catch {}
      return res.status(500).json({ error: 'Failed to compress image file. File may be corrupted.' });
    }
  });
});

// ── 1. Video to Audio API ─────────────────────────────────────────────
app.post('/api/media/video-to-audio', (req, res) => {
  mediaUpload.single('file')(req, res, (err) => {
    if (err) return res.status(400).json({ error: err.message || 'File upload failed.' });
    if (!req.file) return res.status(400).json({ error: 'No video file uploaded.' });

    const inputPath = req.file.path;
    const { format = 'mp3', bitrate = '192k' } = req.body;
    const targetFormat = ['mp3', 'wav', 'aac', 'm4a', 'ogg', 'flac'].includes(format.toLowerCase())
      ? format.toLowerCase()
      : 'mp3';

    const outFilename = `${(req.file.originalname || 'audio').replace(/\.[^/.]+$/, '')}.${targetFormat}`;
    const outputPath = path.join(mediaTempDir, `out_${Date.now()}_${Math.random().toString(36).substring(2, 8)}.${targetFormat}`);

    let cmd = ffmpeg(inputPath)
      .noVideo()
      .outputOptions([
        '-threads', '0',
        '-preset', 'ultrafast'
      ]);

    if (targetFormat === 'mp3') {
      cmd = cmd.audioCodec('libmp3lame').audioBitrate(bitrate).toFormat('mp3');
    } else if (targetFormat === 'wav') {
      cmd = cmd.audioCodec('pcm_s16le').toFormat('wav');
    } else if (targetFormat === 'aac') {
      cmd = cmd.audioCodec('aac').audioBitrate(bitrate).toFormat('adts');
    } else if (targetFormat === 'm4a') {
      cmd = cmd.audioCodec('aac').audioBitrate(bitrate).toFormat('ipod');
    } else if (targetFormat === 'ogg') {
      cmd = cmd.audioCodec('libvorbis').audioBitrate(bitrate).toFormat('ogg');
    } else if (targetFormat === 'flac') {
      cmd = cmd.audioCodec('flac').toFormat('flac');
    }

    const mimeMap = {
      mp3: 'audio/mpeg',
      wav: 'audio/wav',
      aac: 'audio/aac',
      m4a: 'audio/mp4',
      ogg: 'audio/ogg',
      flac: 'audio/flac',
    };

    cmd
      .on('error', (ffmpegErr) => {
        console.error('FFmpeg extraction error:', ffmpegErr);
        try { if (fs.existsSync(inputPath)) fs.unlinkSync(inputPath); } catch {}
        try { if (fs.existsSync(outputPath)) fs.unlinkSync(outputPath); } catch {}
        return res.status(500).json({ error: 'Failed to extract audio track from video file.' });
      })
      .on('end', () => {
        try {
          const stats = fs.statSync(outputPath);
          res.setHeader('Content-Type', mimeMap[targetFormat] || 'application/octet-stream');
          res.setHeader('Content-Disposition', `attachment; filename="${encodeURIComponent(outFilename)}"`);
          res.setHeader('X-Output-Size', stats.size);

          const readStream = fs.createReadStream(outputPath);
          readStream.pipe(res);
          readStream.on('close', () => {
            try { if (fs.existsSync(inputPath)) fs.unlinkSync(inputPath); } catch {}
            try { if (fs.existsSync(outputPath)) fs.unlinkSync(outputPath); } catch {}
          });
        } catch (readErr) {
          console.error('File stream error:', readErr);
          try { if (fs.existsSync(inputPath)) fs.unlinkSync(inputPath); } catch {}
          try { if (fs.existsSync(outputPath)) fs.unlinkSync(outputPath); } catch {}
          return res.status(500).json({ error: 'Failed to deliver converted audio file.' });
        }
      })
      .save(outputPath);
  });
});

// Helper: Probe audio stream metadata using ffmpeg
function probeAudioMetadata(filePath) {
  return new Promise((resolve) => {
    const ffmpegBin = process.env.FFMPEG_PATH || ffmpegStatic || 'ffmpeg';
    execFile(ffmpegBin, ['-i', filePath], (err, stdout, stderr) => {
      const output = (stderr || '') + (stdout || '');
      let durationSec = null;
      let bitrateKbps = null;
      let sampleRate = null;
      let channels = null;

      // Extract duration: "Duration: 00:00:26.00"
      const durMatch = output.match(/Duration:\s*(\d+):(\d+):(\d+(\.\d+)?)/i);
      if (durMatch) {
        const hours = parseFloat(durMatch[1]);
        const minutes = parseFloat(durMatch[2]);
        const seconds = parseFloat(durMatch[3]);
        durationSec = hours * 3600 + minutes * 60 + seconds;
      }

      // Extract bitrate: "bitrate: 128 kb/s"
      const bitMatch = output.match(/bitrate:\s*(\d+)\s*kb\/s/i);
      if (bitMatch) {
        bitrateKbps = parseInt(bitMatch[1], 10);
      }

      // Extract audio stream details: "Audio: mp3, 44100 Hz, stereo/mono"
      const audioMatch = output.match(/Audio:\s*([^,]+),\s*(\d+)\s*Hz,\s*([^,]+)/i);
      if (audioMatch) {
        sampleRate = parseInt(audioMatch[2], 10);
        channels = audioMatch[3].trim().toLowerCase().includes('mono') ? 1 : 2;
      }

      // If bitrate wasn't in header, calculate accurately from file size and duration
      if ((!bitrateKbps || bitrateKbps <= 0) && durationSec && durationSec > 0) {
        try {
          const stats = fs.statSync(filePath);
          bitrateKbps = Math.max(8, Math.round((stats.size * 8) / (durationSec * 1000)));
        } catch {}
      }

      resolve({
        durationSec,
        bitrateKbps: bitrateKbps || 128,
        sampleRate: sampleRate || 44100,
        channels: channels || 2
      });
    });
  });
}

// Helper: Run audio encoder pass
function runAudioEncode(inputPath, outputPath, targetExt, targetBitrate, channels, sampleRate) {
  return new Promise((resolve, reject) => {
    let cmd = ffmpeg(inputPath).noVideo();

    if (channels && channels === 1) {
      cmd = cmd.audioChannels(1);
    }
    if (sampleRate && sampleRate < 44100) {
      cmd = cmd.audioFrequency(sampleRate);
    }

    if (targetExt === 'm4a') {
      cmd = cmd.audioCodec('aac').audioBitrate(`${targetBitrate}k`).toFormat('ipod');
    } else if (targetExt === 'ogg') {
      cmd = cmd.audioCodec('libvorbis').audioBitrate(`${targetBitrate}k`).toFormat('ogg');
    } else if (targetExt === 'opus') {
      cmd = cmd.audioCodec('libopus').audioBitrate(`${targetBitrate}k`).toFormat('ogg');
    } else {
      cmd = cmd.audioCodec('libmp3lame').audioBitrate(`${targetBitrate}k`).toFormat('mp3');
    }

    cmd
      .on('error', reject)
      .on('end', () => {
        try {
          const stats = fs.statSync(outputPath);
          resolve(stats.size);
        } catch (e) {
          reject(e);
        }
      })
      .save(outputPath);
  });
}

// ── 2. Audio Compression API ──────────────────────────────────────────
app.post('/api/media/compress-audio', (req, res) => {
  mediaUpload.single('file')(req, res, async (err) => {
    if (err) return res.status(400).json({ error: err.message || 'File upload failed.' });
    if (!req.file) return res.status(400).json({ error: 'No audio file uploaded.' });

    const inputPath = req.file.path;
    const originalSize = req.file.size;
    const { preset = 'balanced', bitrate, format = 'mp3' } = req.body;

    const targetExt = ['mp3', 'm4a', 'ogg', 'opus'].includes(format.toLowerCase()) ? format.toLowerCase() : 'mp3';
    const outFilename = `${(req.file.originalname || 'audio').replace(/\.[^/.]+$/, '')}_compressed.${targetExt}`;
    const outputPath = path.join(mediaTempDir, `out_audio_${Date.now()}_${Math.random().toString(36).substring(2, 8)}.${targetExt}`);

    try {
      const meta = await probeAudioMetadata(inputPath);
      const originalBitrate = meta.bitrateKbps || 128;

      let targetBitrate;
      let channels = meta.channels;
      let sampleRate = meta.sampleRate;

      if (bitrate) {
        targetBitrate = parseInt(bitrate, 10) || 64;
      } else if (preset === 'high') {
        // ~25% reduction relative to source
        targetBitrate = Math.max(16, Math.min(192, Math.round(originalBitrate * 0.75)));
        if (targetBitrate >= originalBitrate) {
          targetBitrate = Math.max(12, Math.round(originalBitrate * 0.70));
        }
      } else if (preset === 'max') {
        // ~65-75% reduction: aggressive mono + downsample
        targetBitrate = Math.max(12, Math.min(48, Math.round(originalBitrate * 0.35)));
        channels = 1;
        sampleRate = Math.min(sampleRate, 24000);
      } else {
        // Balanced (~50% reduction):
        targetBitrate = Math.max(16, Math.min(112, Math.round(originalBitrate * 0.50)));
        if (targetBitrate >= originalBitrate) {
          targetBitrate = Math.max(12, Math.round(originalBitrate * 0.60));
        }
        if (targetBitrate <= 48) {
          channels = 1;
        }
      }

      let compressedSize = await runAudioEncode(inputPath, outputPath, targetExt, targetBitrate, channels, sampleRate);

      // GUARANTEE: If compressed output is not smaller than original, trigger aggressive pass
      if (compressedSize >= originalSize) {
        try { if (fs.existsSync(outputPath)) fs.unlinkSync(outputPath); } catch {}
        const aggressiveBitrate = Math.max(8, Math.round(targetBitrate * 0.40));
        compressedSize = await runAudioEncode(inputPath, outputPath, targetExt, aggressiveBitrate, 1, 22050);
      }

      const savedBytes = Math.max(0, originalSize - compressedSize);
      const savedPercent = originalSize > 0 ? ((savedBytes / originalSize) * 100).toFixed(1) : '0.0';

      res.setHeader('Content-Type', targetExt === 'm4a' ? 'audio/mp4' : ((targetExt === 'ogg' || targetExt === 'opus') ? 'audio/ogg' : 'audio/mpeg'));
      res.setHeader('Content-Disposition', `attachment; filename="${encodeURIComponent(outFilename)}"`);
      res.setHeader('X-Original-Size', originalSize);
      res.setHeader('X-Compressed-Size', compressedSize);
      res.setHeader('X-Saved-Percent', savedPercent);

      const readStream = fs.createReadStream(outputPath);
      readStream.pipe(res);
      readStream.on('close', () => {
        try { if (fs.existsSync(inputPath)) fs.unlinkSync(inputPath); } catch {}
        try { if (fs.existsSync(outputPath)) fs.unlinkSync(outputPath); } catch {}
      });
    } catch (compressErr) {
      console.error('Audio compression failure:', compressErr);
      try { if (fs.existsSync(inputPath)) fs.unlinkSync(inputPath); } catch {}
      try { if (fs.existsSync(outputPath)) fs.unlinkSync(outputPath); } catch {}
      return res.status(500).json({ error: 'Failed to compress audio file. File may be corrupted.' });
    }
  });
});

// ── Word to PDF API (LibreOffice High-Fidelity Engine) ─────────────────
app.post('/api/pdf/word-to-pdf', (req, res) => {
  mediaUpload.single('file')(req, res, async (err) => {
    if (err) return res.status(400).json({ error: err.message || 'File upload failed.' });
    if (!req.file) return res.status(400).json({ error: 'No Word document uploaded.' });

    const inputPath = req.file.path;
    const originalName = req.file.originalname || 'document.docx';
    const baseName = originalName.replace(/\.[^/.]+$/, '');
    const outFilename = `${baseName}.pdf`;
    const outputPath = path.join(mediaTempDir, `out_word_${Date.now()}_${Math.random().toString(36).substring(2, 8)}.pdf`);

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

// ── 3. Image Conversion API (Sharp - Streamed via Disk to protect RAM) ──
app.post('/api/media/convert-image', (req, res) => {
  imageUpload.single('file')(req, res, async (err) => {
    if (err) return res.status(400).json({ error: err.message || 'File upload failed.' });
    if (!req.file || !req.file.path) return res.status(400).json({ error: 'No image uploaded.' });

    const inputPath = req.file.path;
    let outputPath = null;

    try {
      const { format = 'webp', quality = 80, lossless = 'false' } = req.body;
      const qualityNum = Math.max(10, Math.min(100, parseInt(quality, 10) || 80));
      const isLossless = lossless === 'true' || lossless === true;

      let pipeline = sharp(inputPath);
      const targetExt = (format || 'webp').toLowerCase();
      let targetMime = 'image/webp';

      if (targetExt === 'jpg' || targetExt === 'jpeg') {
        pipeline = pipeline.flatten({ background: '#ffffff' }).jpeg({ quality: qualityNum, mozjpeg: true });
        targetMime = 'image/jpeg';
      } else if (targetExt === 'png') {
        pipeline = pipeline.png({ compressionLevel: 9 });
        targetMime = 'image/png';
      } else if (targetExt === 'webp') {
        pipeline = pipeline.webp({ quality: qualityNum, lossless: isLossless });
        targetMime = 'image/webp';
      } else if (targetExt === 'avif') {
        pipeline = pipeline.avif({ quality: qualityNum, lossless: isLossless });
        targetMime = 'image/avif';
      } else if (targetExt === 'tiff' || targetExt === 'tif') {
        pipeline = pipeline.tiff({ quality: qualityNum });
        targetMime = 'image/tiff';
      } else if (targetExt === 'gif') {
        pipeline = pipeline.gif();
        targetMime = 'image/gif';
      } else {
        pipeline = pipeline.png();
        targetMime = 'image/png';
      }

      const baseName = (req.file.originalname || 'image').replace(/\.[^/.]+$/, '');
      const outFilename = `${baseName}.${targetExt}`;
      outputPath = path.join(mediaTempDir, `out_conv_${Date.now()}_${Math.random().toString(36).substring(2, 8)}.${targetExt}`);

      try {
        if (targetExt === 'bmp') {
          throw new Error('Use FFmpeg for BMP output');
        }
        await pipeline.toFile(outputPath);
      } catch (sharpErr) {
        // Fallback to FFmpeg (handles BMP, ICO, HEIC/HEIF or exotic encodings)
        const ffmpegSourcePath = path.join(mediaTempDir, `src_${Date.now()}_${Math.random().toString(36).substring(2, 8)}${path.extname(req.file.originalname || '') || '.img'}`);
        fs.copyFileSync(inputPath, ffmpegSourcePath);
        try {
          const ffmpegIntermediate = targetExt === 'avif' || targetExt === 'webp'
            ? path.join(mediaTempDir, `mid_${Date.now()}.png`)
            : outputPath;
          await new Promise((resolve, reject) => {
            ffmpeg(ffmpegSourcePath)
              .outputOptions(['-frames:v', '1'])
              .on('error', reject)
              .on('end', resolve)
              .save(ffmpegIntermediate);
          });
          if (ffmpegIntermediate !== outputPath) {
            let p2 = sharp(ffmpegIntermediate);
            if (targetExt === 'avif') p2 = p2.avif({ quality: qualityNum, lossless: isLossless });
            else if (targetExt === 'webp') p2 = p2.webp({ quality: qualityNum, lossless: isLossless });
            await p2.toFile(outputPath);
            try { if (fs.existsSync(ffmpegIntermediate)) fs.unlinkSync(ffmpegIntermediate); } catch {}
          }
        } finally {
          try { if (fs.existsSync(ffmpegSourcePath)) fs.unlinkSync(ffmpegSourcePath); } catch {}
        }
      }
      const stats = fs.statSync(outputPath);

      res.setHeader('Content-Type', targetMime);
      res.setHeader('Content-Disposition', `attachment; filename="${encodeURIComponent(outFilename)}"`);
      res.setHeader('X-Output-Size', stats.size);

      const readStream = fs.createReadStream(outputPath);
      readStream.pipe(res);
      readStream.on('close', () => {
        try { if (fs.existsSync(inputPath)) fs.unlinkSync(inputPath); } catch {}
        try { if (outputPath && fs.existsSync(outputPath)) fs.unlinkSync(outputPath); } catch {}
      });
    } catch (imgErr) {
      console.error('Image convert error:', imgErr);
      try { if (fs.existsSync(inputPath)) fs.unlinkSync(inputPath); } catch {}
      try { if (outputPath && fs.existsSync(outputPath)) fs.unlinkSync(outputPath); } catch {}
      return res.status(500).json({ error: 'Failed to convert image format.' });
    }
  });
});

// ── 4. Video Conversion API (FFmpeg) ──────────────────────────────────
app.post('/api/media/convert-video', (req, res) => {
  mediaUpload.single('file')(req, res, (err) => {
    if (err) return res.status(400).json({ error: err.message || 'File upload failed.' });
    if (!req.file) return res.status(400).json({ error: 'No video file uploaded.' });

    const inputPath = req.file.path;
    const { format = 'mp4', resolution = 'original', quality = 'balanced' } = req.body;
    const targetFormat = ['mp4', 'webm', 'mkv', 'avi', 'mov', 'flv', 'wmv', 'ogv', 'gif'].includes(format.toLowerCase())
      ? format.toLowerCase()
      : 'mp4';

    const outFilename = `${(req.file.originalname || 'video').replace(/\.[^/.]+$/, '')}.${targetFormat}`;
    const outputPath = path.join(mediaTempDir, `out_vid_${Date.now()}_${Math.random().toString(36).substring(2, 8)}.${targetFormat}`);

    let cmd = ffmpeg(inputPath);

    // Resolution scale filter with even dimensions guarantee
    let filterString = "pad=ceil(iw/2)*2:ceil(ih/2)*2";
    if (resolution === '1080p') {
      filterString = "scale='min(1920,iw)':'min(1080,ih)':force_original_aspect_ratio=decrease,pad=ceil(iw/2)*2:ceil(ih/2)*2";
    } else if (resolution === '720p') {
      filterString = "scale='min(1280,iw)':'min(720,ih)':force_original_aspect_ratio=decrease,pad=ceil(iw/2)*2:ceil(ih/2)*2";
    } else if (resolution === '480p') {
      filterString = "scale='min(854,iw)':'min(480,ih)':force_original_aspect_ratio=decrease,pad=ceil(iw/2)*2:ceil(ih/2)*2";
    } else if (resolution === '360p') {
      filterString = "scale='min(640,iw)':'min(360,ih)':force_original_aspect_ratio=decrease,pad=ceil(iw/2)*2:ceil(ih/2)*2";
    }
    if (targetFormat === 'gif') {
      const gifWidth = resolution === '1080p' ? 720 : resolution === '720p' ? 640 : resolution === '360p' ? 360 : 480;
      cmd = cmd.noAudio().outputOptions(['-vf', `fps=12,scale='min(${gifWidth},iw)':-1:flags=lanczos`]).toFormat('gif');
    } else {
      cmd = cmd.outputOptions(['-vf', filterString]);
    }

    // Quality CRF
    let crf = '23';
    if (quality === 'high') crf = '20';
    else if (quality === 'fast') crf = '28';

    if (targetFormat === 'mp4') {
      cmd = cmd
        .videoCodec('libx264')
        .audioCodec('aac')
        .outputOptions(['-crf', crf, '-preset', 'medium', '-movflags', '+faststart', '-pix_fmt', 'yuv420p'])
        .toFormat('mp4');
    } else if (targetFormat === 'webm') {
      cmd = cmd
        .videoCodec('libvpx-vp9')
        .audioCodec('libopus')
        .outputOptions(['-crf', crf, '-b:v', '0'])
        .toFormat('webm');
    } else if (targetFormat === 'mkv') {
      cmd = cmd
        .videoCodec('libx264')
        .audioCodec('aac')
        .outputOptions(['-crf', crf, '-preset', 'medium'])
        .toFormat('matroska');
    } else if (targetFormat === 'avi') {
      cmd = cmd
        .videoCodec('mpeg4')
        .audioCodec('libmp3lame')
        .outputOptions(['-q:v', '5'])
        .toFormat('avi');
    } else if (targetFormat === 'mov') {
      cmd = cmd
        .videoCodec('libx264')
        .audioCodec('aac')
        .outputOptions(['-crf', crf, '-pix_fmt', 'yuv420p'])
        .toFormat('mov');
    } else if (targetFormat === 'wmv') {
      cmd = cmd
        .videoCodec('wmv2')
        .audioCodec('wmav2')
        .toFormat('asf');
    } else if (targetFormat === 'flv') {
      cmd = cmd
        .videoCodec('flv')
        .audioCodec('libmp3lame')
        .toFormat('flv');
    } else if (targetFormat === 'ogv') {
      cmd = cmd
        .videoCodec('libtheora')
        .audioCodec('libvorbis')
        .toFormat('ogg');
    }

    const mimeMap = {
      mp4: 'video/mp4',
      webm: 'video/webm',
      mkv: 'video/x-matroska',
      avi: 'video/x-msvideo',
      mov: 'video/quicktime',
      wmv: 'video/x-ms-wmv',
      flv: 'video/x-flv',
      ogv: 'video/ogg',
      gif: 'image/gif',
    };

    cmd
      .on('error', (ffmpegErr) => {
        console.error('Video convert error:', ffmpegErr);
        try { if (fs.existsSync(inputPath)) fs.unlinkSync(inputPath); } catch {}
        try { if (fs.existsSync(outputPath)) fs.unlinkSync(outputPath); } catch {}
        return res.status(500).json({ error: 'Failed to convert video format.' });
      })
      .on('end', () => {
        try {
          const stats = fs.statSync(outputPath);
          res.setHeader('Content-Type', mimeMap[targetFormat] || 'application/octet-stream');
          res.setHeader('Content-Disposition', `attachment; filename="${encodeURIComponent(outFilename)}"`);
          res.setHeader('X-Output-Size', stats.size);

          const readStream = fs.createReadStream(outputPath);
          readStream.pipe(res);
          readStream.on('close', () => {
            try { if (fs.existsSync(inputPath)) fs.unlinkSync(inputPath); } catch {}
            try { if (fs.existsSync(outputPath)) fs.unlinkSync(outputPath); } catch {}
          });
        } catch (readErr) {
          console.error('Video deliver error:', readErr);
          try { if (fs.existsSync(inputPath)) fs.unlinkSync(inputPath); } catch {}
          try { if (fs.existsSync(outputPath)) fs.unlinkSync(outputPath); } catch {}
          return res.status(500).json({ error: 'Failed to deliver converted video stream.' });
        }
      })
      .save(outputPath);
  });
});

// Helper: Run video compression pass
function runVideoCompressPass(inputPath, outputPath, options) {
  return new Promise((resolve, reject) => {
    const { crf = 28, audioBitrate = '96k', resolution = 'original' } = options;

    let filterString = "pad=ceil(iw/2)*2:ceil(ih/2)*2";
    if (resolution === '1080p') {
      filterString = "scale='min(1920,iw)':'min(1080,ih)':force_original_aspect_ratio=decrease,pad=ceil(iw/2)*2:ceil(ih/2)*2";
    } else if (resolution === '720p') {
      filterString = "scale='min(1280,iw)':'min(720,ih)':force_original_aspect_ratio=decrease,pad=ceil(iw/2)*2:ceil(ih/2)*2";
    } else if (resolution === '480p') {
      filterString = "scale='min(854,iw)':'min(480,ih)':force_original_aspect_ratio=decrease,pad=ceil(iw/2)*2:ceil(ih/2)*2";
    } else if (resolution === '360p') {
      filterString = "scale='min(640,iw)':'min(360,ih)':force_original_aspect_ratio=decrease,pad=ceil(iw/2)*2:ceil(ih/2)*2";
    }

    let cmd = ffmpeg(inputPath)
      .videoCodec('libx264')
      .audioCodec('aac')
      .audioChannels(2)
      .audioBitrate(audioBitrate)
      .outputOptions([
        '-crf', String(crf),
        '-preset', 'superfast',
        '-threads', '0',
        '-movflags', '+faststart',
        '-pix_fmt', 'yuv420p',
        '-vf', filterString
      ])
      .toFormat('mp4');

    cmd
      .on('error', reject)
      .on('end', () => {
        try {
          const stats = fs.statSync(outputPath);
          resolve(stats.size);
        } catch (e) {
          reject(e);
        }
      })
      .save(outputPath);
  });
}

// ── 5. Video Compression API (FFmpeg) ─────────────────────────────────
app.post('/api/media/compress-video', (req, res) => {
  mediaUpload.single('file')(req, res, async (err) => {
    if (err) return res.status(400).json({ error: err.message || 'File upload failed.' });
    if (!req.file) return res.status(400).json({ error: 'No video file uploaded.' });

    const inputPath = req.file.path;
    const originalSize = req.file.size;
    const { preset = 'balanced', resolution = 'original' } = req.body;

    let crf = 28;
    let audioBitrate = '96k';

    if (preset === 'high') {
      crf = 24;
      audioBitrate = '128k';
    } else if (preset === 'balanced') {
      crf = 28;
      audioBitrate = '96k';
    } else if (preset === 'max') {
      crf = 33;
      audioBitrate = '64k';
    }

    const outFilename = `${(req.file.originalname || 'video').replace(/\.[^/.]+$/, '')}_compressed.mp4`;
    const outputPath = path.join(mediaTempDir, `out_comp_${Date.now()}_${Math.random().toString(36).substring(2, 8)}.mp4`);

    try {
      let compressedSize = await runVideoCompressPass(inputPath, outputPath, { crf, audioBitrate, resolution });

      // GUARANTEE: If compressed output is not smaller than original, re-run with higher CRF pass
      if (compressedSize >= originalSize) {
        try { if (fs.existsSync(outputPath)) fs.unlinkSync(outputPath); } catch {}
        const fallbackCrf = crf + 6;
        compressedSize = await runVideoCompressPass(inputPath, outputPath, {
          crf: fallbackCrf,
          audioBitrate: '64k',
          resolution: resolution === 'original' ? '720p' : resolution
        });
      }

      const savedBytes = Math.max(0, originalSize - compressedSize);
      const savedPercent = originalSize > 0 ? ((savedBytes / originalSize) * 100).toFixed(1) : '0.0';

      res.setHeader('Content-Type', 'video/mp4');
      res.setHeader('Content-Disposition', `attachment; filename="${encodeURIComponent(outFilename)}"`);
      res.setHeader('X-Original-Size', originalSize);
      res.setHeader('X-Compressed-Size', compressedSize);
      res.setHeader('X-Saved-Percent', savedPercent);

      const readStream = fs.createReadStream(outputPath);
      readStream.pipe(res);
      readStream.on('close', () => {
        try { if (fs.existsSync(inputPath)) fs.unlinkSync(inputPath); } catch {}
        try { if (fs.existsSync(outputPath)) fs.unlinkSync(outputPath); } catch {}
      });
    } catch (compressErr) {
      console.error('Video compression error:', compressErr);
      try { if (fs.existsSync(inputPath)) fs.unlinkSync(inputPath); } catch {}
      try { if (fs.existsSync(outputPath)) fs.unlinkSync(outputPath); } catch {}
      return res.status(500).json({ error: 'Failed to compress video file. Please ensure the video file is not corrupted.' });
    }
  });
});

// ── 6. Mute Video API (Strip Audio Track) ────────────────────────────
app.post('/api/media/mute-video', (req, res) => {
  mediaUpload.single('file')(req, res, async (err) => {
    if (err) return res.status(400).json({ error: err.message || 'File upload failed.' });
    if (!req.file) return res.status(400).json({ error: 'No video file uploaded.' });

    const inputPath = req.file.path;
    const outFilename = `${(req.file.originalname || 'video').replace(/\.[^/.]+$/, '')}_muted.mp4`;
    const outputPath = path.join(mediaTempDir, `out_mute_${Date.now()}_${Math.random().toString(36).substring(2, 8)}.mp4`);

    const runMute = (reencode) => new Promise((resolve, reject) => {
      let cmd = ffmpeg(inputPath).noAudio();
      if (reencode) {
        cmd = cmd
          .videoCodec('libx264')
          .outputOptions(['-crf', '22', '-preset', 'superfast', '-movflags', '+faststart', '-pix_fmt', 'yuv420p', '-vf', 'pad=ceil(iw/2)*2:ceil(ih/2)*2']);
      } else {
        cmd = cmd.videoCodec('copy').outputOptions(['-movflags', '+faststart']);
      }
      cmd.toFormat('mp4').on('error', reject).on('end', resolve).save(outputPath);
    });

    try {
      try {
        await runMute(false);
      } catch {
        try { if (fs.existsSync(outputPath)) fs.unlinkSync(outputPath); } catch {}
        await runMute(true);
      }
      const stats = fs.statSync(outputPath);
      res.setHeader('Content-Type', 'video/mp4');
      res.setHeader('Content-Disposition', `attachment; filename="${encodeURIComponent(outFilename)}"`);
      res.setHeader('X-Output-Size', stats.size);

      const readStream = fs.createReadStream(outputPath);
      readStream.pipe(res);
      readStream.on('close', () => {
        try { if (fs.existsSync(inputPath)) fs.unlinkSync(inputPath); } catch {}
        try { if (fs.existsSync(outputPath)) fs.unlinkSync(outputPath); } catch {}
      });
    } catch (muteErr) {
      console.error('Mute video error:', muteErr);
      try { if (fs.existsSync(inputPath)) fs.unlinkSync(inputPath); } catch {}
      try { if (fs.existsSync(outputPath)) fs.unlinkSync(outputPath); } catch {}
      return res.status(500).json({ error: 'Failed to remove audio from video file.' });
    }
  });
});

// Contact Us Form API (Resend)
app.post('/api/contact', async (req, res) => {
  const { name, email, topic, message, _hp, _ts } = req.body || {};

  // Honeypot anti-spam check
  if (_hp) {
    return res.status(200).json({ success: true, message: 'Received' });
  }

  // Submission time check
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
        // Vite content-hashed JS & CSS chunks are immutable
        res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
      } else {
        // Standard static files (favicons, manifest, robots, sitemap)
        res.setHeader('Cache-Control', 'public, max-age=86400');
      }
    },
  })
);

// Explicit routes for search crawlers & ad verifiers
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

  // Return 404 for missing static asset paths instead of soft-404 HTML
  if (/\.(?:js|css|map|png|jpe?g|gif|webp|svg|ico|woff2?|ttf|eot|wasm|onnx|json|xml|txt)$/i.test(req.path)) {
    return res.status(404).end();
  }

  // Normalize trailing slashes with 301 redirect (except root '/')
  if (req.path.length > 1 && req.path.endsWith('/')) {
    const cleanPath = req.path.replace(/\/+$/, '');
    const queryIdx = req.originalUrl.indexOf('?');
    const queryStr = queryIdx !== -1 ? req.originalUrl.slice(queryIdx) : '';
    return res.redirect(301, `${cleanPath}${queryStr}`);
  }

  const { templateHtml, manifest } = getSeoArtifacts();
  const reqPath = req.path || '/';

  // Handle legacy /guides/:slug -> /blog/:slug 301 redirects
  if (reqPath.startsWith('/guides/')) {
    const slug = reqPath.slice('/guides/'.length);
    if (slug && manifest.routes[`/blog/${slug}`]) {
      return res.redirect(301, `/blog/${slug}`);
    }
  }

  // Handle known alias 301 redirects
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

  // True HTTP 404 for unknown routes (prevents Soft 404 penalties in Google Search)
  const notFoundHtml = injectRouteSeo(
    templateHtml,
    {
      title: '404 — Page Not Found | PDFora',
      description: 'The requested page could not be found. Browse 70+ free online PDF, image, and media tools on PDFora.',
      ssrHtml: `<main class="max-w-3xl mx-auto px-4 py-16 text-center space-y-4">
        <h1>404 — Page Not Found</h1>
        <p>The page you requested could not be found.</p>
        <p><a href="/">Back to Homepage</a> | <a href="/tools">Browse All Tools</a> | <a href="/blog">Guides</a></p>
      </main>`,
    },
    true
  );
  return res.status(404).type('text/html').send(notFoundHtml);
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 PDFora server is running on http://0.0.0.0:${PORT}`);
});
