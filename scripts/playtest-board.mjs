// Run with node scripts/playtest-board.mjs. All saves live in an isolated browser context.
import assert from 'node:assert/strict'
import { mkdir } from 'node:fs/promises'
import { chromium } from 'playwright'
import { createServer } from 'vite'

const server = await createServer({ server: { host: '127.0.0.1', port: 5184 } })
let browser
try {
  await server.listen()
  await mkdir('playtest', { recursive: true })
  const base = server.resolvedUrls.local[0]
  browser = await chromium.launch({ executablePath: process.env.PLAYTEST_CHROME || undefined,
    args: ['--use-angle=swiftshader', '--enable-webgl'] })
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true })
  page.setDefaultTimeout(120_000)
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  page.on('console', msg => { if (msg.type() === 'error') errors.push(msg.text()) })
  // Seed before opening the game so a live session cannot overwrite the fixture.
  await page.goto(base + '?monsters')
  await page.evaluate(async () => {
    const mod = path => import(new URL('src/sim/' + path + '.ts', location.href).href)
    const { createGame } = await mod('create')
    const { nameInn } = await mod('actions')
    const { makeHero, levelUp } = await mod('heroes')
    const { writeSave } = await mod('save')
    const s = createGame(104)
    nameInn(s, 'River House')
    s.stats.king = s.stats.abbess = s.flags.returnedOnce = s.flags.bellDismissed = true
    s.quay.cleared = 4
    s.buildings.guild.level = 3
    s.onboard = 'done'
    s.gold = 800
    const species = ['goblin', 'elf', 'stonebound', 'human', 'drake', 'dwarf', 'mirefolk', 'corvi']
    s.heroes = Array.from({ length: 16 }, (_, i) => {
      const classId = ['warden', 'scout', 'mage', 'striker'][i % 4]
      const h = makeHero(s, { classId, species: species[i % species.length] })
      while (h.level < (i ? 10 : 3)) levelUp(h)
      return h
    })
    writeSave(localStorage, s, Date.now())
  })
  await page.goto(base, { waitUntil: 'networkidle' })
  const test = id => page.getByTestId(id)
  const hit = locator => locator.evaluate(node => node.click())
  async function capture(selector, file) {
    await page.locator(selector).first().evaluate(node => node.scrollIntoView({ block: 'start' }))
    await page.waitForTimeout(600)
    const overflow = await page.locator('.sheet-scroll').first().evaluate(node => node.scrollWidth - node.clientWidth)
    assert.equal(overflow, 0, file)
    await page.screenshot({ path: 'playtest/' + file + '.png' })
  }
  // At rest the paw can overhang the sheet. The hit box must stop at its rim.
  await page.emulateMedia({ reducedMotion: 'reduce' })
  const pudding = page.locator('.pudding')
  await pudding.locator('.lounge').waitFor({ state: 'visible' })
  const aligned = () => pudding.evaluate(cat => {
    const rim = document.querySelector('.sheet').getBoundingClientRect().top
    return Math.abs(cat.getBoundingClientRect().bottom - rim) <= 1
      && cat.querySelector('.lounge').getBoundingClientRect().bottom > rim
  })
  assert.ok(await aligned(), 'Pudding should rest on the sheet')
  await page.screenshot({ path: 'playtest/pudding.png' })
  await test('sheet-grip').click()
  await page.waitForFunction(() => document.querySelector('.sheet.collapsed'))
  await page.waitForTimeout(300)
  assert.ok(await aligned(), 'Pudding should follow the lowered sheet')
  await pudding.click()
  await page.locator('.aside-cat').waitFor({ state: 'visible' })
  await page.screenshot({ path: 'playtest/pudding-advice.png' })
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await test('tab-heroes').click()
  await hit(page.getByRole('button', { name: 'Make the panel full height' }))
  await hit(page.locator('[data-group=Ready]'))
  await capture('.crew-tools', 'roster-next')
  await hit(test('hero-row').first())
  await hit(page.locator('.class-book summary'))
  await capture('.class-book', 'tutor')
  await hit(page.locator('.tuition button'))
  await page.getByText('Ready to level at dawn.').first().waitFor()
  await hit(test('tab-expeditions'))
  await hit(page.locator('[data-zone=gardens]'))
  const tools = page.locator('.dispatch .crew-tools button')
  await hit(tools.first())
  assert.equal(await page.locator('.rank.filled').count(), 4)
  await capture('.dispatch', 'board-next')
  await hit(page.locator('.route-steps button').nth(3))
  await hit(page.locator('.odds summary'))
  await hit(test('tab-stock'))
  await hit(test('tab-expeditions'))
  await page.locator('.floor-note').filter({ hasText: 'Warm Cistern' }).waitFor()
  assert.equal(await page.locator('.odds details').evaluate(node => node.open), true)
  await page.setViewportSize({ width: 320, height: 810 })
  await capture('.dispatch', 'board320')
  assert.match(await page.locator('.outlook').innerText(), /Start on F15.*\nF18 · Power .*Threat /)
  await page.evaluate(() => document.documentElement.style.setProperty('--ui-scale', '1.2'))
  await capture('.dispatch', 'board320-large')
  assert.ok(await page.evaluate(() => {
    const fits = n => n.scrollWidth <= n.clientWidth && getComputedStyle(n).fontSize === '16.8px'
    return [...document.querySelectorAll('.tab span:not(.mark,.tab-badge)')].every(fits)
      && document.querySelector('.street-hud').getBoundingClientRect().bottom <= document.querySelector('.sheet').getBoundingClientRect().top
      && document.querySelector('.coin').clientWidth > 0
  }), 'Large navigation, goal and currency must fit')
  await page.evaluate(() => document.documentElement.style.setProperty('--ui-scale', '1'))
  await hit(tools.last())
  assert.equal(await page.locator('.rank.filled').count(), 0)
  await hit(test('party-hero').first())
  const leader = await page.locator('.rank strong').first().textContent()
  await hit(tools.first())
  assert.equal(await page.locator('.rank strong').first().textContent(), leader)
  await hit(test('send-party'))
  await test('party-card').first().waitFor()
  assert.deepEqual(errors, [])
  console.log('Tutor, roster, saved forecast and dispatch passed.')
} finally {
  await browser?.close()
  await server.close()
}
