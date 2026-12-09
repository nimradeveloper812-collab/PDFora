import React, { useState, useRef, useEffect } from 'react';
import {
  UploadCloud, Music, Download, RotateCcw, AlertCircle,
  ShieldCheck, FileVideo, ArrowRight, CheckCircle2
} from 'lucide-react';
import {
  extractAudioFromVideo,
  muteVideo,
  SUPPORTED_VIDEO_INPUTS,
  SUPPORTED_AUDIO_OUTPUTS,
  formatBytes
} from '../../services/mediaService';
import AdBanner from '../common/AdBanner';

export default function VideoToAudioTool({ tool }) {
  const isMuteMode = tool?.id === 'mute-video';
  const [file, setFile] = useState(null);
  const [targetFormat, setTargetFormat] = useState('mp3');
  const [bitrate, setBitrate] = useState('192k');
  const [status, setStatus] = useState('idle'); // 'idle' | 'ready' | 'processing' | 'completed'
  const [progress, setProgress] = useState(0);
  const [progressText, setProgressText] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const [resultBlob, setResultBlob] = useState(null);
  const [resultUrl, setResultUrl] = useState(null);
  const [outputSize, setOutputSize] = useState(0);

  const fileInputRef = useRef(null);

  useEffect(() => {
    return () => {
      if (resultUrl) URL.revokeObjectURL(resultUrl);
    };
  }, [resultUrl]);

  const handleFileSelect = (incomingFile) => {
    if (!incomingFile) return;
    setErrorMsg('');
    setStatus('idle');

    if (resultUrl) {
      URL.revokeObjectURL(resultUrl);
      setResultUrl(null);
    }
    setResultBlob(null);

    const ext = incomingFile.name.split('.').pop()?.toLowerCase() || '';
    if (!SUPPORTED_VIDEO_INPUTS.includes(ext) && !incomingFile.type.startsWith('video/')) {
      setErrorMsg(`Unsupported video format (.${ext}). Please upload: ${SUPPORTED_VIDEO_INPUTS.slice(0, 8).join(', ').toUpperCase()}`);
      setFile(null);
      return;
    }

    if (incomingFile.size > 200 * 1024 * 1024) {
      setErrorMsg('File exceeds the 200 MB limit. Please upload a smaller video.');
      setFile(null);
      return;
    }

    setFile(incomingFile);
    setStatus('ready');
  };

  const onDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const onDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const onDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileSelect(e.dataTransfer.files[0]);
    }
  };

  const handleConvert = async () => {
    if (!file) return;
    setStatus('processing');
    setProgress(10);
    setProgressText(isMuteMode ? 'Removing audio track from video...' : 'Initializing FFmpeg audio extraction...');
    setErrorMsg('');

    try {
      const result = isMuteMode
        ? await muteVideo(file, (pct, text) => {
            setProgress(pct);
            setProgressText(text);
          })
        : await extractAudioFromVideo(
            file,
            { format: targetFormat, bitrate },
            (pct, text) => {
              setProgress(pct);
              setProgressText(text);
            }
          );

      const url = URL.createObjectURL(result.blob);
      setResultBlob(result.blob);
      setResultUrl(url);
      setOutputSize(result.outputSize);
      setStatus('completed');
    } catch (err) {
      console.error(isMuteMode ? 'Mute video error:' : 'Audio extraction error:', err);
      setErrorMsg(err.message || (isMuteMode ? 'Failed to mute video. Please try another video file.' : 'Failed to extract audio track. Please try another video file.'));
      setStatus('ready');
    }
  };

  const handleDownload = () => {
    if (!resultBlob || !file) return;
    const baseName = file.name.replace(/\.[^/.]+$/, '');
    const outName = isMuteMode ? `${baseName}_muted.mp4` : `${baseName}.${targetFormat}`;
    const a = document.createElement('a');
    a.href = resultUrl;
    a.download = outName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const handleReset = () => {
    if (resultUrl) URL.revokeObjectURL(resultUrl);
    setFile(null);
    setResultBlob(null);
    setResultUrl(null);
    setStatus('idle');
    setProgress(0);
    setErrorMsg('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-8">
      {/* Upload Zone */}
      {status === 'idle' && (
        <div
          onDragOver={onDragOver}
          onDragLeave={onDragLeave}
          onDrop={onDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`relative border-2 border-dashed rounded-3xl p-12 text-center cursor-pointer transition-all duration-200 bg-white dark:bg-[#141622] hover:bg-blue-50/30 dark:hover:bg-blue-950/20 ${
            isDragging ? 'border-blue-500 bg-blue-50/50 dark:bg-blue-950/30 scale-[0.99]' : 'border-zinc-300 dark:border-[#2A2E45] hover:border-blue-400'
          }`}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="video/*,.mp4,.webm,.mkv,.avi,.mov,.flv,.wmv,.mpeg,.mpg,.m4v,.3gp,.ogv,.ts"
            className="hidden"
            onChange={(e) => e.target.files?.[0] && handleFileSelect(e.target.files[0])}
          />
          <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-blue-100/70 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center shadow-inner">
            <UploadCloud className="w-10 h-10" />
          </div>
          <h3 className="text-2xl font-bold text-zinc-900 dark:text-white mb-2">
            {isMuteMode ? 'Upload Video to Remove Audio' : 'Upload Video to Extract Audio'}
          </h3>
          <p className="text-zinc-500 dark:text-zinc-400 max-w-md mx-auto mb-6 text-sm">
            Drag & drop your video file here, or click to browse. Supports MP4, WebM, MKV, AVI, MOV, WMV, FLV, and TS.
          </p>
          <div className="inline-flex flex-wrap items-center justify-center gap-2 px-4 py-2 rounded-full bg-zinc-100 dark:bg-[#1B1E2E] text-xs font-semibold text-zinc-600 dark:text-zinc-300 text-center">
            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>Max file size: 200 MB</span>
            <span className="hidden xs:inline">•</span>
            <span>100% Private & Cleaned up</span>
          </div>
        </div>
      )}

      {/* Error Alert */}
      {errorMsg && (
        <div className="mt-6 p-4 rounded-2xl bg-slate-50 dark:bg-[#1B1E2E] border border-slate-200 dark:border-[#2A2E45] text-slate-800 dark:text-slate-200 flex items-center gap-3">
          <AlertCircle className="w-5 h-5 flex-shrink-0 text-blue-600" />
          <p className="text-sm font-medium">{errorMsg}</p>
        </div>
      )}

      {/* Configuration & Processing View */}
      {(status === 'ready' || status === 'processing') && file && (
        <div className="bg-white dark:bg-[#141622] rounded-3xl border border-zinc-200 dark:border-[#2A2E45] shadow-sm p-6 sm:p-8">
          {/* File summary */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 rounded-2xl bg-zinc-50 dark:bg-[#1B1E2E] border border-zinc-200/80 dark:border-[#2A2E45] mb-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center flex-shrink-0">
                <FileVideo className="w-6 h-6" />
              </div>
              <div className="min-w-0">
                <p className="font-semibold text-zinc-900 dark:text-white truncate max-w-xs sm:max-w-md">{file.name}</p>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">{formatBytes(file.size)}</p>
              </div>
            </div>
            <button
              onClick={handleReset}
              disabled={status === 'processing'}
              className="text-xs font-semibold text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white px-3 py-1.5 rounded-lg border border-zinc-300 dark:border-[#2A2E45] hover:bg-zinc-100 dark:hover:bg-zinc-800 transition disabled:opacity-50"
            >
              Choose Different File
            </button>
          </div>

          {/* Options */}
          {!isMuteMode && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div>
              <label className="block text-sm font-bold text-zinc-800 dark:text-zinc-200 mb-2">
                Target Audio Format
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {SUPPORTED_AUDIO_OUTPUTS.map((fmt) => (
                  <button
                    key={fmt.id}
                    type="button"
                    onClick={() => setTargetFormat(fmt.id)}
                    disabled={status === 'processing'}
                    className={`p-3 rounded-xl border text-left transition ${
                      targetFormat === fmt.id
                        ? 'border-blue-600 bg-blue-50/60 dark:bg-blue-950/50 ring-2 ring-blue-600/20'
                        : 'border-zinc-200 dark:border-[#2A2E45] hover:border-zinc-300 dark:hover:border-zinc-600 bg-white dark:bg-[#1B1E2E]'
                    }`}
                  >
                    <p className={`font-bold text-sm ${targetFormat === fmt.id ? 'text-blue-700 dark:text-blue-300' : 'text-zinc-800 dark:text-white'}`}>
                      {fmt.id.toUpperCase()}
                    </p>
                    <p className="text-[11px] text-zinc-500 dark:text-zinc-400 truncate">{fmt.label.split(' ')[0]}</p>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-zinc-800 dark:text-zinc-200 mb-2">
                Audio Bitrate / Quality
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {[
                  { id: '320k', label: '320 kbps', badge: 'Ultra' },
                  { id: '256k', label: '256 kbps', badge: 'High' },
                  { id: '192k', label: '192 kbps', badge: 'Recommended' },
                  { id: '128k', label: '128 kbps', badge: 'Balanced' },
                  { id: '96k', label: '96 kbps', badge: 'Compact' },
                ].map((b) => (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => setBitrate(b.id)}
                    disabled={status === 'processing' || targetFormat === 'wav' || targetFormat === 'flac'}
                    className={`p-3 rounded-xl border text-left transition ${
                      bitrate === b.id
                        ? 'border-blue-600 bg-blue-50/60 dark:bg-blue-950/50 ring-2 ring-blue-600/20'
                        : 'border-zinc-200 dark:border-[#2A2E45] hover:border-zinc-300 dark:hover:border-zinc-600 bg-white dark:bg-[#1B1E2E]'
                    } ${targetFormat === 'wav' || targetFormat === 'flac' ? 'opacity-40 cursor-not-allowed' : ''}`}
                  >
                    <p className={`font-bold text-sm ${bitrate === b.id ? 'text-blue-700 dark:text-blue-300' : 'text-zinc-800 dark:text-white'}`}>
                      {b.label}
                    </p>
                    <p className="text-[11px] text-zinc-500 dark:text-zinc-400 truncate">{b.badge}</p>
                  </button>
                ))}
              </div>
              {(targetFormat === 'wav' || targetFormat === 'flac') && (
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-2">
                  * Lossless formats preserve exact studio PCM/FLAC depth without lossy bitrate restrictions.
                </p>
              )}
            </div>
          </div>
          )}

          {/* Action or Progress */}
          {status === 'processing' ? (
            <div className="p-6 rounded-2xl bg-blue-50/60 dark:bg-blue-950/30 border border-blue-100 dark:border-blue-900 text-center">
              <div className="w-10 h-10 mx-auto mb-3 border-3 border-blue-600 border-t-transparent rounded-full animate-spin" />
              <p className="font-bold text-zinc-900 dark:text-white mb-1">{progressText || (isMuteMode ? 'Removing Audio Track...' : 'Extracting Audio Track...')}</p>
              <div className="w-full max-w-md mx-auto bg-blue-200/60 dark:bg-blue-950 rounded-full h-2 mt-3 overflow-hidden">
                <div
                  className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          ) : (
            <button
              onClick={handleConvert}
              className="w-full py-4 px-6 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-lg shadow-lg shadow-blue-500/20 hover:shadow-blue-500/30 transition flex items-center justify-center gap-2 cursor-pointer"
            >
              {isMuteMode ? <FileVideo className="w-5 h-5" /> : <Music className="w-5 h-5" />}
              {isMuteMode ? 'Remove Audio & Mute Video' : `Extract ${targetFormat.toUpperCase()} Audio`}
              <ArrowRight className="w-5 h-5 ml-1" />
            </button>
          )}
        </div>
      )}

      {/* Completed Result View */}
      {status === 'completed' && resultBlob && (
        <div className="bg-white dark:bg-[#141622] rounded-3xl border border-zinc-200 dark:border-[#2A2E45] shadow-sm p-6 sm:p-8 text-center animate-fadeIn">
          <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-emerald-100 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h3 className="text-2xl font-bold text-zinc-900 dark:text-white mb-2">
            {isMuteMode ? 'Video Muted Successfully!' : 'Audio Extracted Successfully!'}
          </h3>
          <p className="text-zinc-600 dark:text-zinc-400 text-sm mb-6">
            {isMuteMode
              ? 'Your silent MP4 video file is ready for download.'
              : `Your ${targetFormat.toUpperCase()} audio file is ready for download.`}
          </p>

          {/* Metrics card */}
          <div className="max-w-md mx-auto grid grid-cols-2 gap-4 p-4 rounded-2xl bg-zinc-50 dark:bg-[#1B1E2E] border border-zinc-200 dark:border-[#2A2E45] mb-6 text-left">
            <div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 font-medium">Original Video</p>
              <p className="font-bold text-zinc-800 dark:text-zinc-200">{formatBytes(file?.size || 0)}</p>
            </div>
            <div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 font-medium">
                {isMuteMode ? 'Muted Video (MP4)' : `Extracted Audio (${targetFormat.toUpperCase()})`}
              </p>
              <p className="font-bold text-emerald-600 dark:text-emerald-400">{formatBytes(outputSize || resultBlob.size)}</p>
            </div>
          </div>

          {/* Media Player Preview */}
          {resultUrl && (
            <div className="max-w-md mx-auto mb-6 p-4 rounded-2xl bg-zinc-100/80 dark:bg-[#1B1E2E] border border-zinc-200 dark:border-[#2A2E45]">
              {isMuteMode ? (
                <video controls className="w-full max-h-64 object-contain rounded-xl bg-black">
                  <source src={resultUrl} type="video/mp4" />
                  Your browser does not support video playback.
                </video>
              ) : (
                <audio controls className="w-full">
                  <source src={resultUrl} type={`audio/${targetFormat === 'mp3' ? 'mpeg' : targetFormat}`} />
                  Your browser does not support audio playback.
                </audio>
              )}
            </div>
          )}

          {/* Download and Reset */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto">
            <button
              onClick={handleDownload}
              className="w-full sm:flex-1 py-3.5 px-6 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold shadow-md shadow-blue-500/20 hover:shadow-blue-500/30 transition flex items-center justify-center gap-2 cursor-pointer"
            >
              <Download className="w-5 h-5" />
              {isMuteMode ? 'Download Muted Video' : `Download ${targetFormat.toUpperCase()}`}
            </button>
            <button
              onClick={handleReset}
              className="w-full sm:w-auto py-3.5 px-5 rounded-2xl border border-zinc-300 dark:border-[#2A2E45] hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 font-bold transition flex items-center justify-center gap-2 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              Convert Another
            </button>
          </div>
        </div>
      )}

      {/* Ad placement */}
      <div className="mt-8">
        <AdBanner />
      </div>
    </div>
  );
}
