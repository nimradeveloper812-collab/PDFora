import { isRtlLine, needsRecognition } from '../src/services/documentLanguages.js';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { PDFDocument, degrees } from 'pdf-lib';
import { encryptPDF } from '@pdfsmaller/pdf-encrypt';
import { createCanvas } from '@napi-rs/canvas';
import JSZip from 'jszip';
import * as XLSX from 'xlsx';
import { cropVisiblePage, fitSlide, textLines, parsePageNumbers } from '../src/services/pageLayout.js';
import { clientPdfService as service } from '../src/services/clientPdfService.js';

async function sample() {
  const pdf = await PDFDocument.create();
  pdf.setTitle('Report');
  const page = pdf.addPage([300, 400]);
  for (const [text, x, y] of [['Name', 10, 350], ['Total', 130, 350], ['Alice', 10, 320], ['500', 172, 320]]) {
    page.drawText(text, { x, y, size: 12 });
  }
  pdf.addPage([480, 300]).drawText('Slide');
  pdf.addPage([350, 500]).drawText('Last');
  return new Blob([await pdf.save()], { type: 'application/pdf' });
}

test('crop respects existing origin and all four page rotations', async () => {
  const doc = await PDFDocument.create();
  const expected = [[30, 180, 60, 160], [50, 60, 80, 120], [130, 100, 60, 160], [90, 260, 80, 120]];
  for (const [i, box] of expected.entries()) {
    const page = doc.addPage([300, 500]);
    page.setCropBox(10, 20, 200, 400);
    page.setRotation(degrees(90 * i));
    cropVisiblePage(page, { x: 10, y: 20, w: 30, h: 40 });
    assert.deepEqual(Object.values(page.getCropBox()), box);
    assert.equal(page.getMediaBox().height, 500);
  }
});

test('slide placement fits portrait content without stretching', () => {
  for (const layout of ['LAYOUT_16x9', 'LAYOUT_4x3']) {
    const fit = fitSlide(300, 400, layout);
    assert.equal(fit.w / fit.h, 0.75);
    assert.equal(fit.x * 2 + fit.w, 10);
    assert.equal(fit.y, 0);
  }
});

test('line breaks and non-Latin text stay intact', () => {
  assert.equal(textLines([{ str: 'سلام', hasEOL: true }, { str: 'Hello' }]), 'سلام\nHello');
});

test('protected PDF opens with original pages and metadata', async () => {
  const encrypted = new Blob([await encryptPDF(new Uint8Array(await (await sample()).arrayBuffer()), 'sample123')]);
  await assert.rejects(service.unlockPdf(encrypted, 'wrong'));
  const result = await service.unlockPdf(encrypted, 'sample123');
  const pdf = await PDFDocument.load(await result.arrayBuffer());
  assert.equal(pdf.getTitle(), 'Report');
  assert.equal(pdf.getPageCount(), 3);
  assert.equal(pdf.getPage(1).getWidth(), 480);
});

test('spreadsheet keeps right-aligned values below their headings', async () => {
  const output = await service.convertPdfToExcel(await sample());
  const workbook = XLSX.read(await output.arrayBuffer());
  assert.equal(workbook.SheetNames.length, 3);
  const sheet = workbook.Sheets['Page 1'];
  assert.equal(sheet.B1.v, 'Total');
  assert.equal(sheet.B2.v, '500');
});

test('Word and PowerPoint include every page and preserve mixed dimensions', async t => {
  t.after(() => { delete globalThis.document; });
  globalThis.document = { createElement() {
    const canvas = createCanvas(1, 1);
    canvas.toBlob = cb => cb(new Blob([canvas.toBuffer('image/png')]));
    return canvas;
  } };
  const source = await sample();
  const doc = await service.convertPdfToWord(source);
  const word = await JSZip.loadAsync(await doc.arrayBuffer());
  const xml = await word.file('word/document.xml').async('string');
  assert.equal(xml.match(/<w:sectPr>/g).length, 3);
  assert.match(xml, /w:w="9600" w:h="6000"/);
  const slides = await service.pdfToPowerpoint(source);
  const ppt = await JSZip.loadAsync(await slides.arrayBuffer());
  assert.equal(ppt.file(/^ppt\/slides\/slide\d+\.xml$/).length, 3);
});

test('PNG dimensions, orientation and image margins survive page creation', async () => {
  const png = new File([createCanvas(200, 100).toBuffer('image/png')], 'sample.png', { type: 'image/png' });
  for (const [options, expected] of [
    [{}, [200, 100]], [{ margin: 'small' }, [236, 136]],
    [{ pageSize: 'us-letter', margin: 'large' }, [792, 612]],
  ]) {
    const output = await service.convertJpgToPdf([png], null, options);
    const pdf = await PDFDocument.load(await output.arrayBuffer());
    assert.deepEqual(Object.values(pdf.getPage(0).getSize()), expected);
  }
});

test('compression keeps text and never increases file size', async () => {
  const file = await sample();
  const compressed = await service.compressPdf(file);
  assert.ok(compressed.size <= file.size);
  const doc = await PDFDocument.load(await compressed.arrayBuffer());
  assert.equal(doc.getTitle(), 'Report');
  assert.equal(doc.getPageCount(), 3);
  const output = await service.convertPdfToWord(compressed, null, 'text');
  const word = await JSZip.loadAsync(await output.arrayBuffer());
  const xml = await word.file('word/document.xml').async('string');
  assert.match(xml, /Alice/);
  assert.match(xml, /Last/);
});

test('page selection rejects partial and out-of-bounds ranges', () => {
  assert.deepEqual([...parsePageNumbers('3–1, 2, 5', 5)], [1, 2, 3, 5]);
  for (const text of ['1-1000000000000', '0,2', '1,3a', '2-', '1,,3']) {
    assert.equal(parsePageNumbers(text, 5).size, 0);
  }
});

test('RTL fragments are read in order without reversing numbers or complete runs', () => {
  const visual = ['ر', 'ﻻ', 'دو', ' ', '500', ' ', 'ر', 'ﻌ', 'ﺳ'];
  const items = visual.map((str, index) => ({
    str, dir: isRtlLine(str) ? 'rtl' : 'ltr', transform: [1, 0, 0, 1, index * 10, 0],
  }));
  assert.equal(textLines(items), 'سعر 500 دولار');
  assert.equal(textLines([{str: 'שלום עולם', dir: 'rtl'}]), 'שלום עולם');
  assert.equal(textLines([{str:'日本語 中文 한국어 हिन्दी বাংলা தமிழ்'}]), '日本語 中文 한국어 हिन्दी বাংলা தமிழ்');
  assert.ok(isRtlLine('123 اردو'));
  assert.ok(!isRtlLine('English مثال'));
  assert.ok(needsRecognition('A\u0000B'));
  assert.ok(!needsRecognition('خوش آمدید'));
});
