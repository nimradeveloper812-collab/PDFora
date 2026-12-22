import assert from 'node:assert/strict';
import {once} from 'node:events';
import {chromium} from 'playwright-core';
import app from '../server.js';

const server = app.listen(0, '127.0.0.1');
await once(server, 'listening');
const origin = 'http://127.0.0.1:' + server.address().port;
const browser = await chromium.launch({channel:'chrome',headless:true});
try {
  for (const width of [390, 1366]) {
    const page = await browser.newPage({ viewport:{width,height:840} });
    page.setDefaultTimeout(10000);
    await page.route('**/*', r => r.request().url().startsWith(origin + '/') ? r.continue() : r.abort());
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.goto(origin);
    await page.locator('.hero-links').waitFor();
    assert.equal(await page.locator('.hero-links a').count(),3);
    assert(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth));
    await page.locator('.tool-search input').fill('xxxxnomatch');
    await page.locator('.empty-search button').click();
    assert.equal(await page.locator('.pdf-tool').count(),8);
    await page.locator('.hero-links a').first().click();
    await page.locator('.size-check').waitFor();
    assert(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth));
    const input=page.locator('.size-check input');
    const output=page.locator('.size-check output');
    for (const [size,match] of [[199999,/below/],[200000,/Exactly/],[204800,/4,800 bytes over/],[0,/non-empty/]]) {
      await input.setInputFiles({name:'example.pdf',mimeType:'application/pdf',buffer:Buffer.alloc(size)});
      assert.match(await output.innerText(),match);
    }
    await input.setInputFiles({name:'example.pdf',mimeType:'application/pdf',buffer:Buffer.alloc(102000)});
    await page.locator('.size-check select').selectOption('100');
    assert.match(await output.innerText(),/2,000 bytes over/);
    await page.locator('.size-check a').click();
    await page.waitForURL(origin+'/compress-to-kb');
    assert.deepEqual(errors,[]);
    console.log('PASS PDF size checker and home search at',width);
    await page.close();
  }
} finally {
  await browser.close();
  server.close();
}
