import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { once } from 'node:events';
import app from '../server.js';
import { SITE_URL } from '../src/data/seo.js';

const { routes, redirects } = JSON.parse(await readFile('dist/.seo/seo-manifest.json', 'utf8'));
const server = app.listen(0, '127.0.0.1');
await once(server, 'listening');
const origin = 'http://127.0.0.1:' + server.address().port;
const get = path => fetch(origin + path, { redirect: 'manual' });
try {
  const sitemap = await (await get('/sitemap.xml')).text();
  const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
  assert.deepEqual(urls.sort(), Object.keys(routes).map(path => SITE_URL + path).sort());
  assert.ok((await (await get('/robots.txt')).text()).includes('Sitemap: ' + SITE_URL + '/sitemap.xml'));
  const ads = await get('/ads.txt');
  assert.equal(ads.status, 200);
  assert.equal((await ads.text()).trim(), 'google.com, pub-4933513982054789, DIRECT, f08c47fec0942fa0');
  const titles = new Set();
  const descriptions = new Set();
  const links = new Set();
  for (const [path, route] of Object.entries(routes)) {
    const response = await get(path);
    assert.equal(response.status, 200, path);
    const html = await response.text();
    assert.ok(html.includes('name="google-adsense-account" content="ca-pub-4933513982054789"'), path);
    assert.equal(html.match(/<title\b/g)?.length, 1, path);
    assert.equal(html.match(/<h1\b/g)?.length, 1, path);
    assert.equal(html.match(/name="description"/g)?.length, 1, path);
    assert.equal(html.match(/rel="canonical"/g)?.length, 1, path);
    assert.ok(html.includes('rel="canonical" href="' + SITE_URL + path + '"'), path);
    assert.ok(html.includes('property="og:url" content="' + SITE_URL + path + '"'), path);
    assert.ok(html.includes('name="robots" content="index, follow'), path);
    assert.ok(route.title && !titles.has(route.title), path);
    assert.ok(route.description && !descriptions.has(route.description), path);
    titles.add(route.title);
    descriptions.add(route.description);
    const schema = JSON.parse(html.match(/type="application\/ld\+json">([^<]+)<\/script>/)?.[1]);
    assert.ok(schema['@graph'].length, path);
    for (const node of schema['@graph']) {
      if (node['@type'] === 'HowTo') {
        for (const step of node.step) assert.ok(html.includes('id="' + step.url.split('#')[1] + '"'), path);
      }
    }
    for (const [, href] of html.matchAll(/<a [^>]*href="(\/[^"]*)"/g)) {
      const target = new URL(href, SITE_URL).pathname;
      assert.ok(Object.hasOwn(routes,target), path + ' -> ' + href);
      links.add(target);
    }
  }
  for (const path of Object.keys(routes)) assert.ok(links.has(path), 'No internal links to ' + path);
  for (const [from,to] of Object.entries({...redirects, '/index.html':'/', '/merge-pdf/':'/merge-pdf'})) {
    const res = await get(from);
    assert.equal(res.status, 301, from);
    assert.equal(res.headers.get('location'),to,from);
    assert.ok(Object.hasOwn(routes,to),to);
  }
  const missing = await get('/missing-seo-test-page');
  assert.equal(missing.status,404);
  const html = await missing.text();
  assert.match(html,/name="robots" content="noindex/);
  assert.ok(!html.includes('rel="canonical"'));
  assert.equal((await get('/og-image.jpg')).headers.get('content-type'),'image/jpeg');
  console.log('PASS', urls.length, 'pages, sitemap, internal links, structured data, redirects and 404');
  if (process.argv.includes('--browser')) {
    const { chromium } = await import('playwright-core');
    const browser = await chromium.launch({channel:'chrome',headless:true});
    try {
      const page = await browser.newPage({serviceWorkers:'block'});
      page.setDefaultTimeout(15000);
      await page.route('**/*',route=>route.request().url().startsWith(origin + '/') ? route.continue() : route.abort());
      for (const path of Object.keys(routes)) {
        await page.goto(origin + path,{waitUntil:'domcontentloaded'});
        await page.locator('head [data-server-seo]').first().waitFor({state:'detached'});
        assert.equal(await page.title(),routes[path].title,path);
        assert.equal(await page.locator('head link[rel=canonical]').getAttribute('href'),routes[path].canonical,path);
        assert.equal(await page.locator('head meta[name=description]').getAttribute('content'),routes[path].description,path);
        assert.equal(await page.locator('h1').count(),1,path);
        const schemas = await page.locator('script[type="application/ld+json"]').allTextContents();
        assert.ok(schemas.length,path);
        schemas.forEach(json=>JSON.parse(json));
      }
      console.log('PASS browser metadata');
      await page.goto(origin);
      await page.locator('.filter-list').waitFor();
      assert.equal(await page.locator('.pdf-tool').count(), 8);
      for (const category of ['pdf-security','pdf-conversion','pdf-compression','pdf-organization']) {
        await page.locator('[data-category="' + category + '"]').click();
        assert.ok(await page.locator('.pdf-tool').count());
      }
      await page.locator('.pdf-tool[href="/merge-pdf"]').waitFor();
      await page.locator('.tool-search input').fill('Urdu OCR');
      await page.locator('.pdf-tool[href="/pdf-to-text"]').waitFor();
      await page.locator('.tool-search input').fill('');
      await page.locator('.pdf-tool[href="/merge-pdf"]').waitFor();
      console.log('PASS homepage category and multilingual search');
      await page.goto(origin + '/tools');
      await page.getByRole('heading', {name:'Which PDF tool should I use?'}).waitFor();
      for (const [query, target] of [['200 KB','compress-to-kb'],['Urdu OCR','pdf-to-text']]) {
        await page.locator('main input[type=text]').fill(query);
        await page.locator('main a[href="/' + target + '"]').first().waitFor();
      }
      await page.locator('main input[type=text]').fill('unknown-file-type-9876');
      await page.getByText('No tools found', {exact:true}).waitFor();
      console.log('PASS directory search');
      await page.goto(origin + '/blog');
      await page.getByRole('searchbox', {name:'Search guides'}).fill('multiple photos');
      await page.getByRole('link', {name:/How to Combine Multiple Photos/}).click();
      await page.getByRole('heading', {name:'Which size should you choose?'}).waitFor();
      await page.locator('main a[href="/jpg-to-pdf"]').first().waitFor();
      await page.goto(origin + '/pdf-to-word');
      await page.locator('main a[href="/blog/pdf-to-word-keep-formatting"]').first().waitFor();
      console.log('PASS guide search and tool links');
      await page.goto(origin + '/compress-to-kb');
      const sample = Buffer.alloc(202000);
      sample.write('%PDF-1.7');
      await page.locator('input[type=file]').first().setInputFiles({name:'size-check.pdf', mimeType:'application/pdf', buffer:sample});
      await page.getByRole('button',{name:/Compress to Under 200 KB/i}).click();
      await page.getByText(/202,000 bytes/).waitFor();
      await page.getByText(/smaller custom size/).waitFor();
      console.log('PASS decimal upload limit warning');
      const tags = page.locator('script[src*="googletagmanager.com"], script[src*="googlesyndication.com"]');
      await page.goto(origin);
      await page.getByRole('button', { name: 'Essential Only' }).click();
      assert.equal(await tags.count(), 0);
      for (const analytics of [false, true]) {
        for (const advertising of [false, true]) {
          await page.evaluate(p => localStorage.setItem('pdfora_cookie_consent', JSON.stringify(p)), {analytics, advertising});
          await page.reload();
          await page.locator('head [data-server-seo]').first().waitFor({state:'detached'});
          assert.equal(await tags.count(), Number(analytics) + Number(advertising));
          assert.equal(await page.locator('#pdfora-ads').count(), Number(advertising));
          if (!advertising) assert.equal(await page.locator('ins.adsbygoogle').count(), 0);
          if (advertising) {
            await page.locator('ins.adsbygoogle').first().scrollIntoViewIfNeeded();
            await page.waitForFunction(() => window.adsbygoogle?.length > 0);
          }
        }
      }
      await page.getByRole('button', {name:'Cookie settings'}).click();
      for (const selector of ['#toggle-analytics', '#toggle-ads']) {
        assert.ok(await page.isChecked(selector));
        await page.uncheck(selector);
      }
      await Promise.all([
        page.waitForEvent('load'),
        page.getByRole('button', {name:'Save and reload'}).click()
      ]);
      await page.getByRole('button', {name:'Cookie settings'}).click();
      assert.equal(await tags.count(), 0);
      assert.equal(await page.isChecked('#toggle-ads'), false);
      assert.equal(await page.isChecked('#toggle-analytics'), false);
      await page.getByRole('button', {name:'Cancel', exact:true}).click();
      await page.evaluate(() => localStorage.setItem('pdfora_cookie_consent', JSON.stringify({analytics:false, advertising:true})));
      console.log('PASS analytics and ad preferences');
      const { PDFDocument } = await import('pdf-lib');
      const inputs = [];
      for (const width of [300, 450]) {
        const doc = await PDFDocument.create();
        doc.addPage([width, 600]).drawText(String(width), {x:50, y:300});
        inputs.push({name:width + '.pdf', mimeType:'application/pdf', buffer:Buffer.from(await doc.save())});
      }
      await page.goto(origin + '/merge-pdf');
      const [picker] = await Promise.all([
        page.waitForEvent('filechooser'),
        page.getByRole('button', {name:'Select PDF files', exact:true}).click(),
      ]);
      assert.ok(picker.isMultiple());
      await picker.setFiles(inputs);
      await page.getByRole('button', {name:'Merge PDF', exact:true}).click({timeout:15000});
      const [output] = await Promise.all([
        page.waitForEvent('download', {timeout:15000}),
        page.getByRole('link', {name:'Download Merged PDF'}).click({timeout:15000}),
      ]);
      const merged = await PDFDocument.load(await readFile(await output.path()));
      assert.deepEqual(merged.getPages().map(p => p.getWidth()), [300, 450]);
      console.log('PASS file chooser, merge, download and page dimensions');
      await page.setViewportSize({ width: 375, height: 812 });
      for (const path of ['/', '/tools', '/compress-pdf', '/pdf-to-word', '/merge-pdf', '/blog', '/blog/urdu-pdf-to-text-ocr', '/contact', '/privacy-policy', '/missing-page']) {
        await page.goto(origin + path);
        await page.locator('head [data-server-seo]').first().waitFor({state:'detached'});
        const ad = page.locator('ins.adsbygoogle');
        if (!['/', '/tools', '/blog', '/blog/urdu-pdf-to-text-ocr'].includes(path)) {
          assert.equal(await page.locator('#pdfora-ads').count(), 0, path);
          assert.equal(await ad.count(), 0, path);
          continue;
        }
        await ad.first().waitFor({state:'attached'});
        assert.equal(await ad.count(), 1, path);
        assert.equal(await ad.getAttribute('data-ad-slot'), path === '/' ? '2947093463' : '4990802870');
        await ad.scrollIntoViewIfNeeded();
        await page.waitForFunction(() => window.adsbygoogle?.length === 1);
        await ad.evaluate(el => el.setAttribute('data-ad-status', 'unfilled'));
        await page.locator('.adsense-wrapper').waitFor({state:'hidden'});
      }
      console.log('PASS mobile ad placement and empty slots');
    } finally { await browser.close(); }
  }
} finally {
  server.close();
}
