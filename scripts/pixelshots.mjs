// Before/after screenshots of the pixel pass at phone size, with a software-GL frame time for each.
//   npm run build && PLAYTEST_CHROME=... node scripts/pixelshots.mjs <outDir> [variants]
// variants: comma list of query fragments, default "pixel=0,pixel=1,pixel=3". Governor pinned (gov=0).
import { spawn } from 'node:child_process'
import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { chromium } from 'playwright'

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..')
const out = path.resolve(process.argv[2] ?? 'playtest/pixel')
const variants = (process.argv[3] ?? 'pixel=0,pixel=1,pixel=3').split(',')
const hours = (process.env.HOURS ?? 'noon').split(',')
const port = 4176
const origin = `http://127.0.0.1:${port}/guild-street/`
const vp = { width: Number(process.env.VW ?? 390), height: Number(process.env.VH ?? 844), dpr: Number(process.env.DPR ?? 3) }
const sampleMs = Number(process.env.SAMPLE_MS ?? 15000)

const server = spawn('npx', ['vite', 'preview', '--host', '127.0.0.1', '--port', String(port), '--strictPort'], { cwd: root, stdio: 'ignore' })
for (let i = 0; i < 100; i++) {
  try { if ((await fetch(origin)).ok) break } catch { /* not up */ }
  await new Promise((r) => setTimeout(r, 150))
}
await mkdir(out, { recursive: true })
const browser = await chromium.launch({
  executablePath: process.env.PLAYTEST_CHROME || undefined,
  args: ['--use-angle=swiftshader', '--use-gl=angle', '--ignore-gpu-blocklist', '--enable-webgl'],
})
const results = []
try {
  for (const v of variants) {
    for (const hour of hours) {
      const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, deviceScaleFactor: vp.dpr, isMobile: true, hasTouch: true })
      const page = await ctx.newPage()
      page.setDefaultTimeout(120000)
      const q = `?dev=1&gov=0&${v}`
      await page.goto(origin + q)
      await page.locator('[data-testid="inn-name"]').fill('The Last Lantern')
      await page.locator('[data-testid="hang-sign"]').click()
      // Every building at level 3: the heaviest street.
      await page.evaluate(() => {
        for (const ev of ['pagehide', 'beforeunload', 'visibilitychange']) window.addEventListener(ev, (e) => e.stopImmediatePropagation(), true)
        const key = Object.keys(localStorage).find((k) => k.includes('save'))
        const save = JSON.parse(localStorage.getItem(key))
        const st = save.state ?? save
        for (const b of Object.values(st.buildings)) { b.level = 3; b.upgradingTo = null }
        localStorage.setItem(key, JSON.stringify(save))
      })
      await page.reload()
      const canvas = '[data-testid="street-canvas"]'
      await page.waitForFunction((c) => Number(document.querySelector(c)?.getAttribute('data-frames') || 0) > 3, canvas)
      if (hour !== 'noon') await page.locator(`[data-testid="debug-${hour}"]`).click().catch(() => {})
      else await page.locator('[data-testid="debug-noon"]').click().catch(() => {})
      if (process.env.PANEL) {
        // Send a party so the dungeon panel draws too.
        await page.locator('[data-testid="tab-expeditions"]').click()
        await page.locator('[data-testid="party-hero"]').first().check()
        await page.locator('[data-testid="send-party"]').click()
        await page.locator('[data-testid="party-card"]').waitFor()
        await page.locator('[data-testid="tab-street"]').click().catch(() => {})
      }
      await page.evaluate(() => document.querySelector('[data-testid="sheet-grip"]')?.click())
      await page.waitForTimeout(6000)
      const f0 = Number(await page.getAttribute(canvas, 'data-frames'))
      const t0 = Date.now()
      await page.waitForTimeout(sampleMs)
      const f1 = Number(await page.getAttribute(canvas, 'data-frames'))
      const ms = (Date.now() - t0) / Math.max(1, f1 - f0)
      const info = await page.evaluate((c) => {
        const el = document.querySelector(c)
        return { w: el.width, h: el.height, tris: el.dataset.tris, calls: el.dataset.calls }
      }, canvas)
      const name = `${v.replace(/[=&]/g, '-')}-${hour}${process.env.PANEL ? '-panel' : ''}`
      await page.screenshot({ path: path.join(out, `${name}.png`) })
      results.push({ variant: v, hour, msPerFrame: Math.round(ms), frames: f1 - f0, ...info })
      console.log(JSON.stringify(results.at(-1)))
      await ctx.close()
    }
  }
} finally {
  await browser.close()
  server.kill()
}
await writeFile(path.join(out, 'timings.json'), JSON.stringify(results, null, 2))
