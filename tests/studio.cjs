const test = require('node:test'),
  assert = require('node:assert/strict'),
  fs = require('node:fs')
const { start } = require('../studio/server.cjs')
const cuts = require('../cuts.json')
test('library and input validation', async () => {
  const { options, projects } = await import('../studio/catalog.mjs')
  for (const name of Object.keys(cuts))
    for (const folder of ['audio', 'mixes'])
      assert.ok(fs.statSync(folder + '/' + name + '.mp3').size > 0)
  for (const name of Object.keys(projects)) {
    const p = options(cuts, { name })
    assert.ok(fs.existsSync('previews/' + name + '.jpg'))
    assert.equal(p.scenes[0][0], 0)
    p.scenes.forEach(([t], i) => {
      assert.ok(t * 60 < p.frames)
      if (i) assert.ok(t > p.scenes[i - 1][0])
    })
  }
  assert.equal(options(cuts, { name: 'After-Hours', jr: false }).frames, 1308)
  for (const bad of [
    { name: '../x' },
    { name: 'Legacy', sound: 'constructor' },
    { name: 'Legacy', copy: ['x'.repeat(200)] },
  ])
    assert.throws(() => options(cuts, bad))
})
test('preview, editing, portrait layout and safe export endpoint', async (t) => {
  const { server, origin } = await start(0, true)
  t.after(() => {
    server.close()
    server.closeAllConnections()
  })
  const browser = await require('playwright').chromium.launch()
  t.after(() => browser.close())
  const p = await browser.newPage({ viewport: { width: 1480, height: 930 } })
  const errors = []
  p.on('pageerror', (err) => errors.push(err.message))
  await p.goto(origin)
  await p.waitForSelector('#play:enabled')
  const shot = async (name) => {
    if (process.env.STUDIO_CAPTURE) {
      fs.mkdirSync('output', { recursive: true })
      await p.screenshot({ path: 'output/' + name + '.png' })
    }
  }
  await shot('desktop')
  await p.click('[data-name=After-Hours]')
  await p.waitForSelector('#play:enabled')
  assert.equal(await p.locator('#strip button').count(), 8)
  await p.locator('#fields input').first().fill('Finals week.')
  await p.locator('#jr').uncheck()
  await p.waitForFunction(
    () =>
      document.querySelector('#seek').max === '1307' && !document.querySelector('#play').disabled,
  )
  await p.selectOption('#sound', 'silent')
  await p.click('#play')
  await p.waitForFunction(() => +document.querySelector('#seek').value > 7)
  await p.click('#play')
  for (const b of await p.locator('#library button').all()) {
    await b.click()
    await p.waitForSelector('#play:enabled')
    const name = await b.getAttribute('data-name')
    const [, w, h] = cuts[name]
    assert.deepEqual(await p.locator('#screen canvas').evaluate((c) => [c.width, c.height]), [w, h])
    for (const scene of await p.locator('#strip button').all())
      await scene.evaluate((b) => b.click())
  }
  await p.click('[data-name=Draws-With-You-Vertical]')
  await p.waitForSelector('#play:enabled')
  await p.setViewportSize({ width: 390, height: 844 })
  await shot('mobile')
  assert.equal(await p.evaluate(() => document.documentElement.scrollWidth), 390)
  assert.equal((await fetch(origin + '/package.json')).status, 404)
  assert.equal((await fetch(origin + '/export', { method: 'POST' })).status, 403)
  assert.deepEqual(errors, [])
})
test('saved projects round trip through the editor', async (t) => {
  const { server, origin } = await start(0, true)
  t.after(() => {
    server.close()
    server.closeAllConnections()
  })
  const browser = await require('playwright').chromium.launch()
  t.after(() => browser.close())
  const p = await browser.newPage()
  await p.goto(origin)
  await p.waitForSelector('#play:enabled')
  await p.setInputFiles('#file', 'examples/Quiz.json')
  await p.waitForFunction(
    () => document.querySelector('#status').textContent === 'Opened Quiz.json',
  )
  const download = p.waitForEvent('download')
  await p.click('#save')
  assert.deepEqual(
    JSON.parse(fs.readFileSync(await (await download).path())),
    require('../examples/Quiz.json'),
  )
  if (process.env.STUDIO_EXPORT_TEST) {
    await p.click('#export')
    await p.waitForSelector('#result:visible', { timeout: 240000 })
    const url = await p.locator('#result').getAttribute('href')
    const res = await fetch(origin + url)
    assert.equal(res.headers.get('content-type'), 'video/mp4')
    assert.ok((await res.arrayBuffer()).byteLength > 100000)
  }
})
