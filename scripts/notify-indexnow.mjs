import { readdirSync, readFileSync } from 'node:fs'

const root = new URL('../public/', import.meta.url)
const file = readdirSync(root).find(name => /^[a-f0-9]{32}\.txt$/.test(name))
if (!file) throw Error('No IndexNow verification file')
const key = readFileSync(new URL(file, root), 'utf8').trim()
if (file !== key + '.txt') throw Error('Verification file mismatch')
const base = 'https://pdfora.nimradev.site/'
const urls = [...readFileSync(new URL('sitemap.xml', root), 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1])
if (!urls.length || urls.some(url => !url.startsWith(base))) throw Error('Check sitemap URLs')
async function get(path) {
  const r = await fetch(base + path, { redirect: 'error', signal: AbortSignal.timeout(60000) })
  if (!r.ok) throw Error('Live verification failed (HTTP ' + r.status + ')')
  return r.text()
}
const live = await get('sitemap.xml')
if (!urls.every(u => live.includes('<loc>' + u + '</loc>'))) throw Error('New pages are not live yet')
if ((await get(file)).trim() !== key) throw Error('Verification file is not live')
if (!process.argv.includes('--submit')) {
  console.log('Verified URLs:', urls.length)
} else {
  const r = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST', redirect: 'error', signal: AbortSignal.timeout(30000),
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: new URL(base).host, key, urlList: urls })
  })
  console.log('IndexNow HTTP', r.status, 'URLs:', urls.length)
  if (![200, 202].includes(r.status)) process.exitCode = 1
}
