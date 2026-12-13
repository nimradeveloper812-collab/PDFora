import { PDFDocument, PDFName, PDFRawStream, PDFNumber } from 'pdf-lib';

// Only replace ordinary RGB JPEG streams. The original page operators, masks,
// color spaces, fonts and interactive objects must survive compression.
function canOptimize(stream) {
  if (!(stream instanceof PDFRawStream) || stream.getContentsSize() < 16384) return false;
  const value = key => stream.dict.lookup(PDFName.of(key))?.toString();
  return value('Subtype') === '/Image' && value('Filter') === '/DCTDecode'
    && value('ColorSpace') === '/DeviceRGB' && value('BitsPerComponent') === '8'
    && !['Decode', 'DecodeParms', 'Mask', 'SMask', 'ImageMask', 'F'].some(key => stream.dict.has(PDFName.of(key)));
}

async function optimizePhoto(pdf, ref, stream, quality) {
  const width = stream.dict.lookup(PDFName.of('Width'), PDFNumber).asNumber();
  const height = stream.dict.lookup(PDFName.of('Height'), PDFNumber).asNumber();
  if (width * height > 24000000 || Math.max(width, height) > 8192) return;
  const bytes = stream.getContents();
  const bitmap = await createImageBitmap(new Blob([bytes], { type: 'image/jpeg' }), {
    imageOrientation: 'none', colorSpaceConversion: 'none',
  });
  try {
    if (bitmap.width !== width || bitmap.height !== height) return;
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    canvas.getContext('2d').drawImage(bitmap, 0, 0);
    const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/jpeg', quality));
    canvas.width = canvas.height = 0;
    if (!blob || blob.type !== 'image/jpeg' || blob.size >= bytes.length) return;
    const output = new Uint8Array(await blob.arrayBuffer());
    pdf.context.assign(ref, PDFRawStream.of(stream.dict.clone(), output));
  } finally {
    bitmap.close();
  }
}

export async function compressDocument(buffer, level = 'recommended', target = 0, progress) {
  const pdf = await PDFDocument.load(buffer, { updateMetadata: false });
  const save = () => pdf.save({ useObjectStreams: true, updateFieldAppearances: false, addDefaultPage: false });
  let best = await save();
  if (best.length >= buffer.byteLength) best = new Uint8Array(buffer);
  if (level !== 'low' && best.length > target && typeof createImageBitmap === 'function') {
    const photos = pdf.context.enumerateIndirectObjects().filter(([, obj]) => canOptimize(obj));
    const qualities = target ? [0.88, 0.72, 0.52] : [level === 'extreme' ? 0.52 : 0.86];
    for (const quality of qualities) {
      if (!photos.length) break;
      for (const [index, [ref, stream]] of photos.entries()) {
        progress?.(`Optimizing photo ${index + 1} of ${photos.length}…`);
        try {
          await optimizePhoto(pdf, ref, stream, quality);
        } catch {
          // Leave images the browser cannot decode in their original encoding.
        }
      }
      const candidate = await save();
      if (candidate.length < best.length) best = candidate;
      if (best.length <= target) break;
    }
  }
  return new Blob([best], { type: 'application/pdf' });
}
