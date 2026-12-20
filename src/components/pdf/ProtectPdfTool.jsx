import React, { useState, useRef } from 'react';
import { ShieldCheck, Download, RotateCcw, AlertCircle, FileText, Sparkles, Eye, File, Lock, Key } from 'lucide-react';
import { encryptPDF } from '@pdfsmaller/pdf-encrypt';

export default function ProtectPdfTool() {
  const [file, setFile] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [status, setStatus] = useState('idle'); // 'idle' | 'ready' | 'processing' | 'completed'
  const [progress, setProgress] = useState(0);
  const [progressText, setProgressText] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [resultBlobUrl, setResultBlobUrl] = useState(null);
  const [resultFilename, setResultFilename] = useState('');
  const [resultSize, setResultSize] = useState(0);
  const fileInputRef = useRef(null);

  const formatBytes = (bytes) => {
    if (!bytes) return '0 KB';
    const k = 1024, s = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / k ** i).toFixed(1)) + ' ' + s[i];
  };

  const handleFileSelect = (incomingFile) => {
    if (!incomingFile) return;
    setErrorMsg('');
    if (incomingFile.type !== 'application/pdf' && !incomingFile.name.endsWith('.pdf')) {
      setErrorMsg('Please select a valid PDF document.');
      return;
    }
    setFile(incomingFile);
    setStatus('ready');
  };

  const handleProtect = async () => {
    if (!file) return;
    if (!password.trim()) {
      setErrorMsg('Please enter a password to protect the PDF.');
      return;
    }
    if (password !== confirmPassword) {
      setErrorMsg('Passwords do not match. Please verify.');
      return;
    }

    setStatus('processing');
    setProgress(20);
    setProgressText('Loading document contents...');
    setErrorMsg('');

    // Yield for React render
    await new Promise(resolve => setTimeout(resolve, 80));

    try {
      setProgress(50);
      setProgressText('Applying strong encryption algorithms...');

      const arrayBuffer = await file.arrayBuffer();
      const encryptedBytes = await encryptPDF(new Uint8Array(arrayBuffer), password);

      setProgress(85);
      setProgressText('Finalizing secured file stream...');

      const blob = new Blob([encryptedBytes], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);

      setResultBlobUrl(url);
      setResultFilename(file.name.replace(/\.[^/.]+$/, '') + '_protected.pdf');
      setResultSize(blob.size);
      setProgress(100);
      setStatus('completed');
    } catch (err) {
      console.error(err);
      setErrorMsg('Failed to encrypt PDF file. Please try again.');
      setStatus('ready');
      setProgress(0);
    }
  };

  const handleReset = () => {
    setFile(null);
    setPassword('');
    setConfirmPassword('');
    setStatus('idle');
    setProgress(0);
    setProgressText('');
    setErrorMsg('');
    if (resultBlobUrl) {
      URL.revokeObjectURL(resultBlobUrl);
      setResultBlobUrl(null);
    }
    setResultFilename('');
    setResultSize(0);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="w-full max-w-4xl mx-auto font-sans space-y-6">
      <input
        ref={fileInputRef}
        type="file"
        accept=".pdf, application/pdf"
        className="hidden"
        onChange={e => e.target.files?.[0] && handleFileSelect(e.target.files[0])}
      />

      <div className="rounded-3xl overflow-hidden bg-white dark:bg-[#141622] border border-blue-200 dark:border-[#2A2E45] shadow-xl p-6 sm:p-8">
        {errorMsg && (
          <div className="mb-4 flex items-start gap-3 p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800">
            <AlertCircle className="w-4.5 h-4.5 mt-0.5 shrink-0 text-blue-600 dark:text-blue-400" />
            <div className="flex-1 text-left">
              <p className="text-xs font-bold text-slate-800 dark:text-slate-200">Protection Error</p>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">{errorMsg}</p>
            </div>
          </div>
        )}

        {status === 'idle' && (
          <div
            onDragOver={e => { e.preventDefault(); setIsDragging(true); }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={e => { e.preventDefault(); setIsDragging(false); if (e.dataTransfer.files?.[0]) handleFileSelect(e.dataTransfer.files[0]); }}
            onClick={() => fileInputRef.current?.click()}
            className="cursor-pointer text-center flex flex-col items-center justify-center p-12 rounded-2xl border-2 border-dashed border-blue-300 dark:border-blue-800 hover:border-blue-500 bg-linear-to-b from-white to-zinc-50 dark:from-[#141622] dark:to-zinc-950/20 min-h-[260px] transition-all"
          >
            <div className="w-16 h-16 rounded-2xl bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-4">
              <Lock className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-bold text-zinc-950 dark:text-white mb-2">
              Select PDF file to password protect
            </h3>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 mb-6">Drop your file here, or click to browse</p>
            <button
              type="button"
              className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold shadow-md transition-all active:scale-95"
            >
              Choose PDF File
            </button>
          </div>
        )}

        {status === 'ready' && file && (
          <div className="space-y-6 text-left animate-fade-in">
            <div className="pb-4 border-b border-zinc-100 dark:border-[#2A2E45] flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-950/60 text-blue-700 dark:text-blue-400 flex items-center justify-center">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-zinc-900 dark:text-white truncate max-w-xs sm:max-w-md">{file.name}</h4>
                  <p className="text-[11px] text-zinc-400 mt-0.5">{formatBytes(file.size)}</p>
                </div>
              </div>
              <button
                onClick={handleReset}
                className="text-xs font-bold text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-colors cursor-pointer"
              >
                Remove
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 rounded-2xl bg-zinc-50 dark:bg-[#1B1E2E] border border-zinc-200 dark:border-[#2A2E45]">
              <div className="space-y-4">
                <h4 className="text-sm font-bold text-zinc-950 dark:text-white flex items-center gap-1.5">
                  <Key className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  Set PDF Password
                </h4>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">Choose a secure password to restrict access to this document. Unauthorised users will not be able to view its contents.</p>
              </div>

              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-zinc-700 dark:text-zinc-300">Type Password:</label>
                  <input
                    type="password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    placeholder="Enter document password"
                    className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl border border-zinc-300 dark:border-[#2A2E45] bg-white dark:bg-[#141622] font-medium text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-zinc-700 dark:text-zinc-300">Repeat Password:</label>
                  <input
                    type="password"
                    value={confirmPassword}
                    onChange={e => setConfirmPassword(e.target.value)}
                    placeholder="Confirm document password"
                    className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl border border-zinc-300 dark:border-[#2A2E45] bg-white dark:bg-[#141622] font-medium text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-4 border-t border-zinc-100 dark:border-[#2A2E45]">
              <button
                onClick={handleReset}
                className="px-5 py-2.5 border border-zinc-200 dark:border-[#2A2E45] rounded-xl text-xs font-bold text-zinc-500 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-all"
              >
                Cancel
              </button>
              <button
                onClick={handleProtect}
                className="px-7 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-extrabold shadow-md flex items-center gap-1.5 transition-all"
              >
                <ShieldCheck className="w-4 h-4" />
                Protect PDF
              </button>
            </div>
          </div>
        )}

        {status === 'processing' && (
          <div className="py-12 text-center space-y-6">
            <div className="w-16 h-16 rounded-full border-4 border-blue-100 dark:border-blue-950 border-t-blue-600 animate-spin mx-auto flex items-center justify-center">
              <Lock className="w-6 h-6 text-blue-600 animate-pulse" />
            </div>
            <div className="space-y-1">
              <h4 className="text-sm font-bold text-zinc-900 dark:text-white">Encrypting PDF Document</h4>
              <p className="text-xs text-zinc-400">{progressText}</p>
            </div>
            <div className="max-w-xs mx-auto space-y-2">
              <div className="progress-track">
                <div className="progress-fill" style={{ width: `${progress}%` }} />
              </div>
              <span className="text-[10px] font-bold text-blue-600 dark:text-blue-400">{progress}% completed</span>
            </div>
          </div>
        )}

        {status === 'completed' && (
          <div className="py-8 text-center space-y-6 animate-scale-in">
            <div className="w-16 h-16 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 border border-emerald-200 dark:border-emerald-800 flex items-center justify-center mx-auto shadow-md">
              <ShieldCheck className="w-8 h-8" />
            </div>

            <div className="space-y-1">
              <h3 className="text-xl font-bold text-zinc-950 dark:text-white">PDF Encrypted Successfully!</h3>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">Your PDF file has been protected and is ready for download.</p>
            </div>

            <div className="max-w-md mx-auto p-4 rounded-2xl bg-zinc-50 dark:bg-[#1B1E2E] border border-zinc-200 dark:border-[#2A2E45] flex items-center justify-between text-left">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-950/60 text-blue-700 dark:text-blue-400 flex items-center justify-center shrink-0">
                  <File className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-bold text-zinc-900 dark:text-white truncate max-w-[200px] sm:max-w-xs">{resultFilename}</p>
                  <p className="text-[10px] text-zinc-400 mt-0.5">{formatBytes(resultSize)}</p>
                </div>
              </div>
              <span className="text-[10px] font-bold px-2 py-0.5 bg-blue-100 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 rounded-md border border-blue-200 dark:border-blue-800">
                Encrypted
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 max-w-md mx-auto">
              <button
                type="button"
                onClick={(e) => {
                  if (e) e.preventDefault();
                  if (!resultBlobUrl) return;
                  const link = document.createElement('a');
                  link.href = resultBlobUrl;
                  link.download = resultFilename || 'protected_document.pdf';
                  link.style.display = 'none';
                  document.body.appendChild(link);
                  link.click();
                  setTimeout(() => document.body.removeChild(link), 100);
                }}
                className="flex-1 min-w-[140px] py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5 shadow-md cursor-pointer"
              >
                <Download className="w-4 h-4" />
                Download PDF
              </button>
              <button
                onClick={handleReset}
                className="px-4 py-3 border border-zinc-200 dark:border-[#2A2E45] rounded-xl text-xs font-bold text-zinc-600 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800 flex items-center gap-1.5"
              >
                <RotateCcw className="w-4 h-4" />
                Protect Another
              </button>
            </div>

            <p className="text-[10px] text-zinc-400 mt-2 font-medium">
              🔒 In-browser encryption: Your password never leaves your browser.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
