// Screenshots, frame rate, LCP, layout shift, console and overflow in installed Edge.
// Usage: node scripts/check.mjs <output dir> <desktop|phone|still> [url]
import { chromium } from 'playwright-core'
const [out, mode, url = 'http://localhost:5198'] = process.argv.slice(2)
const phone = mode !== 'desktop'
const browser = await chromium.launch({ channel: 'msedge' })
const page = await browser.newPage({ viewport: phone ? { width: 390, height: 844 } : { width: 1440, height: 900 }, isMobile: phone, hasTouch: phone, reducedMotion: mode === 'still' ? 'reduce' : 'no-preference' })
const log = []
page.on('console', (m) => ['error', 'warning'].includes(m.type()) && log.push(m.text().slice(0, 200)))
page.on('pageerror', (e) => log.push('pageerror: ' + e.message))
page.on('response', (r) => r.status() >= 400 && log.push(r.status() + ' ' + r.url()))
await page.addInitScript(() => {
  window.__m = { lcp: 0, cls: 0 }
  new PerformanceObserver((l) => { for (const e of l.getEntries()) __m.lcp = e.startTime }).observe({ type: 'largest-contentful-paint', buffered: true })
  new PerformanceObserver((l) => { for (const e of l.getEntries()) if (!e.hadRecentInput) __m.cls += e.value }).observe({ type: 'layout-shift', buffered: true })
})
const net = await page.context().newCDPSession(page)
await net.send('Network.enable')
await net.send('Network.emulateNetworkConditions', { offline: false, latency: 85, downloadThroughput: 9e6 / 8, uploadThroughput: 3e6 / 8 })
await page.goto(url, { waitUntil: 'load' })
await page.waitForTimeout(1200)
const lcp = await page.evaluate(() => Math.round(__m.lcp))
const total = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight)
const n = 12
for (let i = 0; i < n; i++) { await page.evaluate((y) => scrollTo(0, y), (total * i) / (n - 1)); await page.waitForTimeout(1100); await page.screenshot({ path: `${out}/${mode}-${String(i).padStart(2, '0')}.png` }) }
await page.evaluate(() => scrollTo(0, 0)); await page.waitForTimeout(800)
const fps = await page.evaluate((h) => new Promise((res) => { let t0, c = 0; const f = (t) => { t0 ??= t; c++; const k = (t - t0) / 8000; scrollTo(0, h * k); k < 1 ? requestAnimationFrame(f) : res(+(c / 8).toFixed(1)) }; requestAnimationFrame(f) }), total)
console.log(mode, JSON.stringify({ fps, lcp, total, ...(await page.evaluate(() => ({ cls: __m.cls, overflow: document.documentElement.scrollWidth - innerWidth, broken: [...document.images].filter((i) => i.complete && !i.naturalWidth).length }))), log }))
await browser.close()
