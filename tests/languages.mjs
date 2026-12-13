import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { chromium } from 'playwright-core';
import { preview } from 'vite';
import { PDFDocument } from 'pdf-lib';
import JSZip from 'jszip';

const browser = await chromium.launch({channel:'chrome', headless:true});
const server = await preview({preview:{host:'127.0.0.1',port:4186,open:false}});
const origin = server.resolvedUrls.local[0];
try {
  const sample = await browser.newPage({viewport:{width:1200,height:400}});
  await sample.setContent('<body style="font:48px Arial;padding:20px"><div dir="rtl">پاکستان میں خوش آمدید</div><p>Welcome to Pakistan</p><p>Москва Россия</p></body>');
  const digital = await sample.pdf({width:'1200px',height:'400px'});
  const pdf = await PDFDocument.create();
  const image = await pdf.embedPng(await sample.screenshot());
  pdf.addPage([600,200]).drawImage(image,{x:0,y:0,width:600,height:200});
  const scan = Buffer.from(await pdf.save());
  await sample.close();
  for (const tool of ['pdf-to-text','pdf-to-word']) {
    for (const scanned of [false,true]) {
      const page = await browser.newPage({serviceWorkers:'block', acceptDownloads:true});
      page.on('pageerror', e=>console.error(e.message));
      await page.route('**/*',route=>{
        const url = route.request().url();
        return url.startsWith(origin) || !/^https?:/.test(url) ? route.continue() : route.abort();
      });
      try {
        await page.goto(origin+tool,{waitUntil:'domcontentloaded'});
        await page.locator('input[type=file]').first().setInputFiles({
          name:'اردو.pdf', mimeType:'application/pdf', buffer:scanned ? scan : digital
        });
        await page.getByRole('button',{name:'Essential Only'}).click({timeout:1500}).catch(()=>{});
        if (tool === 'pdf-to-word') await page.getByText('Editable text',{exact:true}).first().click();
        const select = page.locator('select').first();
        await select.waitFor();
        assert.ok(await select.locator('option').count() > 100);
        if (scanned) {
          await select.selectOption('urd');
          await select.selectOption('eng');
          await select.selectOption('rus');
        }
        await page.getByRole('button',{name:tool === 'pdf-to-word'?'Convert to WORD':'Extract Text (OCR)',exact:true}).click();
        const link = page.locator('a[download]:visible').first();
        await link.waitFor({timeout:30000});
        const [result] = await Promise.all([page.waitForEvent('download'), link.click()]);
        const bytes = await readFile(await result.path());
        const isWord = tool === 'pdf-to-word';
        const content = isWord ? await (await JSZip.loadAsync(bytes)).file('word/document.xml').async('string') : bytes.toString();
        const text = content.replace(/<[^>]*>/g,'');
        console.log(tool,scanned ? 'scan' : 'digital', JSON.stringify(text));
        assert.match(text,/Welcome/);
        assert.match(text,/پاکستان/);
        if (!scanned) {
          assert.match(text,/پاکستان میں خوش آمدید/);
        }
        assert.match(text,/Москва/);
        if (isWord) assert.match(content,/<w:bidi[ />]/);
      } catch (err) {
        console.error(tool,err.message.slice(0,240), (await page.locator('main').first().innerText()).slice(0,350));
        process.exitCode = 1;
      } finally { await page.close(); }
    }
  }
} finally {
  await browser.close();
  await server.close();
}
