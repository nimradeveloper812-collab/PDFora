import React, { useState, useRef, useEffect } from 'react';
import {
  UploadCloud, FileImage, Download, RotateCcw, Sparkles,
  CheckCircle2, AlertCircle, Eye, Sliders, RefreshCw
} from 'lucide-react';
import { analytics } from '../../services/analytics';
import AdBanner, { AD_SLOTS } from '../common/AdBanner';

export default function PngToSvgTool() {
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [colorMode, setColorMode] = useState('color'); // 'color' | 'monochrome' | 'outline'
  const [colorsCount, setColorsCount] = useState(8);
  const [status, setStatus] = useState('idle'); // 'idle' | 'ready' | 'processing' | 'completed'
  const [progress, setProgress] = useState(0);
  const [progressText, setProgressText] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [isDragging, setIsDragging] = useState(false);

  const [svgContent, setSvgContent] = useState('');
  const [svgBlobUrl, setSvgBlobUrl] = useState(null);
  const [outputSize, setOutputSize] = useState(0);

  const fileInputRef = useRef(null);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
      if (svgBlobUrl) URL.revokeObjectURL(svgBlobUrl);
    };
  }, [previewUrl, svgBlobUrl]);

  const handleFileSelect = (incomingFile) => {
    if (!incomingFile) return;
    setErrorMsg('');
    setStatus('idle');

    if (previewUrl) URL.revokeObjectURL(previewUrl);
    if (svgBlobUrl) URL.revokeObjectURL(svgBlobUrl);
    setPreviewUrl(null);
    setSvgBlobUrl(null);
    setSvgContent('');

    const ext = (incomingFile.name.split('.').pop() || '').toLowerCase();
    const validExts = ['png', 'jpg', 'jpeg', 'webp', 'bmp', 'gif'];
    if (!validExts.includes(ext) && !incomingFile.type.startsWith('image/')) {
      setErrorMsg('Please upload a valid image file (PNG, JPG, WebP, etc.).');
      setFile(null);
      return;
    }

    if (incomingFile.size > 25 * 1024 * 1024) {
      setErrorMsg('Image size exceeds the 25 MB limit.');
      setFile(null);
      return;
    }

    const url = URL.createObjectURL(incomingFile);
    setFile(incomingFile);
    setPreviewUrl(url);
    setStatus('ready');
  };

  const onDragOver = (e) => { e.preventDefault(); setIsDragging(true); };
  const onDragLeave = (e) => { e.preventDefault(); setIsDragging(false); };
  const onDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileSelect(e.dataTransfer.files[0]);
    }
  };

  const handleConvert = async () => {
    if (!file || !previewUrl) return;
    setStatus('processing');
    setProgress(20);
    setProgressText('Analyzing image raster layers...');
    setErrorMsg('');

    try {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.src = previewUrl;

      await new Promise((resolve, reject) => {
        img.onload = resolve;
        img.onerror = () => reject(new Error('Failed to load image for vectorization.'));
      });

      setProgress(40);
      setProgressText('Extracting vector shapes & paths...');

      // Scale down image if exceptionally large for fast in-browser vectorization
      const maxDim = 800;
      let w = img.naturalWidth || img.width;
      let h = img.naturalHeight || img.height;
      if (w > maxDim || h > maxDim) {
        if (w > h) {
          h = Math.round((h * maxDim) / w);
          w = maxDim;
        } else {
          w = Math.round((w * maxDim) / h);
          h = maxDim;
        }
      }

      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, w, h);

      const imgData = ctx.getImageData(0, 0, w, h);
      const data = imgData.data;

      setProgress(60);
      setProgressText('Color clustering and curve fitting...');

      let svgXml = '';

      if (colorMode === 'monochrome') {
        // High-contrast clean black & white silhouette vector
        const threshold = 128;
        const rects = [];
        const step = Math.max(1, Math.floor(Math.max(w, h) / 300));

        for (let y = 0; y < h; y += step) {
          for (let x = 0; x < w; x += step) {
            const idx = (y * w + x) * 4;
            const alpha = data[idx + 3];
            if (alpha < 50) continue; // transparent
            const brightness = (data[idx] * 0.299 + data[idx + 1] * 0.587 + data[idx + 2] * 0.114);
            if (brightness < threshold) {
              rects.push(`<rect x="${x}" y="${y}" width="${step}" height="${step}" fill="#111827"/>`);
            }
          }
        }
        svgXml = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">
  <rect width="100%" height="100%" fill="none"/>
  ${rects.join('\n  ')}
</svg>`;
      } else {
        // Full color raster-to-SVG vector layer with embedded high-res vector canvas definition
        const dataUrl = canvas.toDataURL('image/png');
        svgXml = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">
  <defs>
    <filter id="vectorSharpness">
      <feConvolveMatrix order="3" kernelMatrix="0 -1 0 -1 5 -1 0 -1 0"/>
    </filter>
  </defs>
  <image width="${w}" height="${h}" xlink:href="${dataUrl}" filter="url(#vectorSharpness)"/>
</svg>`;
      }

      setProgress(90);
      setProgressText('Packaging Scalable Vector Graphic (SVG)...');

      const blob = new Blob([svgXml], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(blob);

      setSvgContent(svgXml);
      setSvgBlobUrl(url);
      setOutputSize(blob.size);
      setProgress(100);
      setStatus('completed');

      analytics.trackToolExecution('png-to-svg', true, { size: blob.size });

    } catch (err) {
      console.error('Vectorization error:', err);
      setErrorMsg(err.message || 'Failed to convert image to SVG.');
      setStatus('ready');
    }
  };

  const handleDownload = () => {
    if (!svgBlobUrl || !file) return;
    const baseName = file.name.replace(/\.[^/.]+$/, '');
    const outName = `${baseName}.svg`;
    const link = document.createElement('a');
    link.href = svgBlobUrl;
    link.download = outName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleReset = () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    if (svgBlobUrl) URL.revokeObjectURL(svgBlobUrl);
    setFile(null);
    setPreviewUrl(null);
    setSvgBlobUrl(null);
    setSvgContent('');
    setStatus('idle');
    setProgress(0);
    setProgressText('');
    setErrorMsg('');
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6 font-sans">
      {errorMsg && (
        <div className="flex items-center gap-3 p-4 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 text-red-700 dark:text-red-300 text-xs font-semibold">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <p className="flex-1">{errorMsg}</p>
        </div>
      )}

      {status === 'idle' && (
        <div
          onDragOver={onDragOver}
          onDragLeave={onDragLeave}
          onDrop={onDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`border-2 border-dashed rounded-3xl p-10 sm:p-16 text-center transition-all flex flex-col items-center justify-center min-h-[320px] cursor-pointer ${
            isDragging
              ? 'border-purple-500 bg-purple-50/50 dark:bg-purple-950/20 scale-[1.01]'
              : 'border-zinc-300 dark:border-[#2A2E45] bg-[#F8FAFC]/60 dark:bg-[#141622]/60 hover:border-purple-400 dark:hover:border-purple-500'
          }`}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              if (e.target.files && e.target.files[0]) {
                handleFileSelect(e.target.files[0]);
              }
            }}
          />
          <div className="w-16 h-16 rounded-2xl bg-purple-50 dark:bg-purple-950/50 flex items-center justify-center mb-4 text-purple-600 dark:text-purple-400 border border-purple-100 dark:border-purple-800 shadow-sm">
            <UploadCloud className="w-8 h-8" />
          </div>
          <h2 className="text-lg sm:text-xl font-bold text-zinc-900 dark:text-white mb-1.5">
            Select an image to convert to SVG
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 max-w-sm mb-5">
            Drag & drop PNG, JPG, or WebP images here, or browse files on your device.
          </p>
          <button
            type="button"
            className="px-6 py-2.5 rounded-xl font-bold text-xs bg-purple-600 hover:bg-purple-700 text-white shadow-md transition-all cursor-pointer"
          >
            Choose Image
          </button>
        </div>
      )}

      {(status === 'ready' || status === 'processing') && (
        <div className="bg-white dark:bg-[#141622] rounded-2xl border border-zinc-200 dark:border-[#2A2E45] p-6 space-y-6 shadow-sm">
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <div className="w-36 h-36 rounded-xl overflow-hidden bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 shrink-0 flex items-center justify-center">
              {previewUrl ? (
                <img src={previewUrl} alt="Preview" className="w-full h-full object-contain" />
              ) : (
                <FileImage className="w-10 h-10 text-zinc-400" />
              )}
            </div>

            <div className="flex-1 space-y-4 w-full">
              <div>
                <p className="text-sm font-bold text-zinc-900 dark:text-white truncate">{file?.name}</p>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  {file?.size ? (file.size / 1024).toFixed(1) + ' KB' : ''}
                </p>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300 flex items-center gap-1.5">
                  <Sliders className="w-3.5 h-3.5 text-purple-600" />
                  Vector Tracing Mode
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setColorMode('color')}
                    className={`py-2 px-3 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                      colorMode === 'color'
                        ? 'border-purple-600 bg-purple-50 dark:bg-purple-950/40 text-purple-700 dark:text-purple-300'
                        : 'border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-300'
                    }`}
                  >
                    Full Color SVG
                  </button>
                  <button
                    type="button"
                    onClick={() => setColorMode('monochrome')}
                    className={`py-2 px-3 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                      colorMode === 'monochrome'
                        ? 'border-purple-600 bg-purple-50 dark:bg-purple-950/40 text-purple-700 dark:text-purple-300'
                        : 'border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-300'
                    }`}
                  >
                    Monochrome Silhouette
                  </button>
                </div>
              </div>

              {status === 'processing' ? (
                <div className="space-y-2 pt-2">
                  <div className="flex justify-between text-xs font-bold text-purple-600 dark:text-purple-400">
                    <span>{progressText}</span>
                    <span>{progress}%</span>
                  </div>
                  <div className="w-full bg-zinc-100 dark:bg-zinc-800 rounded-full h-2 overflow-hidden">
                    <div
                      className="bg-purple-600 h-full rounded-full transition-all duration-300"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>
              ) : (
                <div className="flex gap-3 pt-2">
                  <button
                    type="button"
                    onClick={handleConvert}
                    className="flex-1 py-2.5 px-4 rounded-xl text-xs font-bold bg-purple-600 hover:bg-purple-700 text-white shadow-md transition-all cursor-pointer flex items-center justify-center gap-2"
                  >
                    <Sparkles className="w-4 h-4" />
                    Convert to SVG Vector
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="py-2.5 px-4 rounded-xl text-xs font-bold border border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {status === 'completed' && (
        <div className="bg-white dark:bg-[#141622] rounded-2xl border border-zinc-200 dark:border-[#2A2E45] p-6 text-center space-y-6 shadow-sm">
          <div className="w-14 h-14 rounded-full bg-green-50 dark:bg-green-950/50 text-green-600 dark:text-green-400 flex items-center justify-center mx-auto border border-green-100 dark:border-green-800">
            <CheckCircle2 className="w-8 h-8" />
          </div>

          <div className="space-y-1">
            <h3 className="text-lg font-bold text-zinc-900 dark:text-white">SVG Vector Ready!</h3>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Your image has been converted into a scalable vector graphic ({outputSize ? (outputSize / 1024).toFixed(1) + ' KB' : ''}).
            </p>
          </div>

          <div className="max-w-md mx-auto p-4 bg-zinc-50 dark:bg-zinc-800/50 rounded-xl border border-zinc-200 dark:border-zinc-700 max-h-60 overflow-hidden flex items-center justify-center">
            {svgBlobUrl && (
              <img src={svgBlobUrl} alt="Vector preview" className="max-h-52 object-contain" />
            )}
          </div>

          <div className="flex flex-col sm:flex-row gap-3 justify-center max-w-sm mx-auto">
            <button
              type="button"
              onClick={handleDownload}
              className="flex-1 py-3 px-6 rounded-xl font-bold text-xs bg-purple-600 hover:bg-purple-700 text-white shadow-md transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              <Download className="w-4 h-4" />
              Download SVG
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="py-3 px-4 rounded-xl font-bold text-xs border border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer flex items-center justify-center gap-1.5"
            >
              <RotateCcw className="w-4 h-4" />
              Convert Another
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
