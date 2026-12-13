import { chromium } from 'playwright-core';
import { preview } from 'vite';
import { PDFDocument, degrees } from 'pdf-lib';
import { encryptPDF } from '@pdfsmaller/pdf-encrypt';
import { createCanvas } from '@napi-rs/canvas';
import { Document, Packer, Paragraph } from 'docx';
import * as XLSX from 'xlsx';
import PPTX from 'pptxgenjs';
import assert from 'node:assert/strict';
import JSZip from 'jszip';
import { readFile } from 'node:fs/promises';

const source = await PDFDocument.create();
for (const [i, size] of [[320,480],[600,400],[400,700]].entries()) {
  const page = source.addPage(size);
  page.drawText('Report page ' + (i+1), { x: 20, y: 160, size: 14 });
  if (i === 2) page.setRotation(degrees(90));
}
function input(name, mimeType, bytes) {
  return { name, mimeType, buffer: Buffer.from(bytes) };
}
const photo = createCanvas(420, 280);
const context = photo.getContext('2d');
for (let i = 0; i < 900; i++) {
  context.fillStyle = 'rgb(' + [i * 17 % 256, i * 71 % 256, i * 37 % 256] + ')';
  context.fillRect(i * 31 % 420, i * 47 % 280, 20, 14);
}
const embedded = await source.embedJpg(photo.toBuffer('image/jpeg', 99));
source.getPage(0).drawImage(embedded, {x:5, y:200, width:300, height:200});
const pdf = input('report.pdf', 'application/pdf', await source.save());
const password = 'Example123';
const locked = input('locked.pdf', pdf.mimeType, await encryptPDF(new Uint8Array(pdf.buffer), password));
const canvas = createCanvas(400,200);
canvas.getContext('2d').fillRect(40, 40, 120, 80);
const png = input('sample.png', 'image/png', canvas.toBuffer('image/png'));
const jpeg = input('sample.jpg', 'image/jpeg', canvas.toBuffer('image/jpeg'));
const html = input('sample.html','text/html','<style>p{font-size:26px;color:red}</style><p>Example document</p>');
const word = input('sample.docx','application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  await Packer.toBuffer(new Document({sections:[{children:[new Paragraph('Word example')]}]})));
const book = XLSX.utils.book_new();
XLSX.utils.book_append_sheet(book, XLSX.utils.aoa_to_sheet([['Name','Total'],['Alice',500]]), 'Test');
const excel = input('sample.xlsx','application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  XLSX.write(book, { type:'buffer', bookType:'xlsx' }));
const deck = new PPTX();
deck.addSlide().addText('Slide example', { x:1, y:1, w:5, h:1 });
const powerpoint = input('sample.pptx','application/vnd.openxmlformats-officedocument.presentationml.presentation',
  await deck.write({outputType:'nodebuffer'}));
const files = {
  'merge-pdf':[pdf,{ ...pdf, name:'second.pdf' }], 'split-pdf':pdf, 'remove-pages-pdf':pdf,
  'rotate-pdf':pdf, 'crop-pdf':pdf, 'compress-pdf':pdf, 'compress-to-kb':pdf,
  'protect-pdf':pdf, 'unlock-pdf':locked, 'pdf-to-text':pdf, 'pdf-to-word':pdf,
  'pdf-to-excel':pdf, 'pdf-to-powerpoint':pdf, 'base64-to-pdf':null, 'html-to-pdf':html,
  'jpg-to-pdf':jpeg, 'png-to-pdf':png, 'scan-to-pdf':png,
  'word-to-pdf':word, 'excel-to-pdf':excel, 'powerpoint-to-pdf':powerpoint,
};
const server = await preview({preview:{host:'127.0.0.1',port:4185,open:false}});
const origin = server.resolvedUrls.local[0];
const browser = await chromium.launch({channel:'chrome', headless:true});
const actions = {
  'merge-pdf':'Merge PDF', 'split-pdf':'Split PDF', 'remove-pages-pdf':'Remove pages',
  'rotate-pdf':'Rotate PDF', 'crop-pdf':'Crop PDF', 'compress-pdf':'Compress PDF',
  'compress-to-kb':/^Compress to Under/, 'protect-pdf':'Protect PDF', 'unlock-pdf':'Unlock PDF',
  'pdf-to-text':'Extract Text (OCR)', 'pdf-to-word':'Convert to WORD', 'pdf-to-excel':'Convert to EXCEL',
  'pdf-to-powerpoint':'Convert to POWERPOINT', 'base64-to-pdf':'Decode & Generate PDF',
  'scan-to-pdf':/^Generate Scanned PDF/,
};
async function verify(tool, bytes) {
  if (tool === 'split-pdf') {
    const zip = await JSZip.loadAsync(bytes);
    const parts = zip.file(/\.pdf$/);
    assert.equal(parts.length, 3);
    for (const [index, part] of parts.entries()) {
      const doc = await PDFDocument.load(await part.async('uint8array'));
      assert.equal(doc.getPageCount(), 1);
      assert.equal(doc.getPage(0).getWidth(), [320,600,400][index]);
    }
    return;
  }
  if (tool === 'base64-to-pdf') return assert.deepEqual(bytes, pdf.buffer);
  if (tool === 'pdf-to-text') return assert.match(bytes.toString(), /Report page 3/);
  if (tool === 'pdf-to-excel') {
    const book = XLSX.read(bytes);
    return assert.equal(book.Sheets[book.SheetNames[0]].A1.v, 'Report page 1');
  }
  if (tool === 'pdf-to-word' || tool === 'pdf-to-powerpoint') {
    const zip = await JSZip.loadAsync(bytes);
    return assert.equal(zip.file(/media\/.*png$/).length, 3);
  }
  if (tool === 'protect-pdf') {
    const { PDFDocument: Reader } = await import('@cantoo/pdf-lib');
    await assert.rejects(PDFDocument.load(bytes));
    return assert.equal((await Reader.load(bytes,{password})).getPageCount(), 3);
  }
  const doc = await PDFDocument.load(bytes);
  const pages = doc.getPages();
  if (tool.endsWith('-to-pdf')) {
    assert.equal(pages.length, 1);
    if (tool === 'png-to-pdf') assert.equal(pages[0].getWidth(), 400);
    return;
  }
  const widths = [320,600,400];
  assert.deepEqual(pages.map(p=>p.getWidth()), tool === 'merge-pdf' ? widths.concat(widths)
    : tool === 'remove-pages-pdf' ? [320,400] : widths);
  assert.equal(pages.at(-1).getRotation().angle, tool === 'rotate-pdf' ? 180 : 90);
  if (tool === 'crop-pdf') assert.ok(pages[0].getCropBox().width < 320);
  if (tool === 'compress-pdf') assert.ok(bytes.length < pdf.buffer.length);
  if (tool.startsWith('compress')) assert.ok(bytes.length <= pdf.buffer.length);
}
try {
  for (const [tool, file] of Object.entries(files)) {
    if (process.argv.length > 2 && !process.argv.slice(2).includes(tool)) continue;
    const page = await browser.newPage({
      acceptDownloads:true, serviceWorkers:'block',
      ...(tool === 'crop-pdf' ? { viewport:{ width:390, height:844 }, hasTouch:true, isMobile:true } : {}),
    });
    page.setDefaultTimeout(5000);
    page.on('pageerror', error => { console.error(tool, error.message); process.exitCode = 1; });
    await page.route('**/*', route => {
      const url = route.request().url();
      return url.startsWith(origin) || !/^https?:/.test(url) ? route.continue() : route.abort();
    });
    try {
      await page.goto(origin + tool, {waitUntil:'domcontentloaded'});
      if (file) await page.locator('input[type=file]').first().setInputFiles(file);
      else await page.locator('textarea').first().fill(pdf.buffer.toString('base64'));
      const button = name => page.getByRole('button', {name, exact:typeof name === 'string'}).first();
      await button('Essential Only').click({timeout:1200}).catch(()=>{});
      if (tool === 'split-pdf') await button('Extract pages').click();
      if (tool === 'rotate-pdf') await button('Rotate Right (+90°)').click();
      if (tool === 'remove-pages-pdf') await button('Even').click();
      if (tool === 'protect-pdf' || tool === 'unlock-pdf') {
        const inputs = page.locator('input[type=password]');
        await inputs.first().waitFor();
        for (const field of await inputs.all()) await field.fill(password);
      }
      await button(actions[tool] || /^Process and convert/).click();
      const download = page.locator('a[download]:visible').or(button(/^Download/i)).first();
      await download.waitFor({timeout:[word,excel,powerpoint].includes(file) ? 120000 : 12000});
      const [result] = await Promise.all([page.waitForEvent('download'), download.click()]);
      await verify(tool, await readFile(await result.path()));
      console.log('PASS',tool);

    } catch (error) {
      console.error('FAIL',tool,error.message.slice(0,250),(await page.locator('main').first().innerText({timeout:500}).catch(()=>'' )).slice(0,380));
      process.exitCode = 1;
    } finally {
      await page.close();
    }
  }
} finally {
  await browser.close();
  await server.close();
}
