const fs = require('node:fs'),
  path = require('node:path'),
  { once } = require('node:events'),
  { spawn, spawnSync } = require('node:child_process'),
  { randomUUID } = require('node:crypto')
const cuts = require('./cuts.json')
async function withStage(origin, fn) {
  const browser = await require('playwright').chromium.launch()
  try {
    const page = await browser.newPage()
    await page.goto(origin + '/stage')
    await page.evaluate(async () => {
      window.openProject = (await import('/studio/player.mjs')).player
    })
    await fn({
      load: (input) =>
        page.evaluate(async (input) => {
          window.movie = await openProject(input)
          return movie.config
        }, input),
      frame: async (i) =>
        Buffer.from(
          await page.evaluate((i) => movie.draw(i).toDataURL('image/jpeg', 0.955).split(',')[1], i),
          'base64',
        ),
    })
  } finally {
    await browser.close()
  }
}
async function stream(stage, config, dest) {
  for (let i = 0; i < config.frames; i++) {
    const data = await stage.frame(i)
    if (dest.destroyed) throw Error('Encoder closed the stream')
    if (!dest.write(data)) await once(dest, 'drain')
  }
}
async function exportMovie(origin, input, customTrack) {
  const { options } = await import('./studio/catalog.mjs')
  const config = options(cuts, input)
  const track = customTrack || path.join(__dirname, config.track)
  if (!fs.statSync(track).isFile()) throw Error('Missing soundtrack')
  const ffmpeg = process.env.FFMPEG || 'ffmpeg'
  if (spawnSync(ffmpeg, ['-version'], { stdio: 'ignore' }).status !== 0)
    throw Error('Install FFmpeg or set FFMPEG to the binary path before starting Studio.')
  const dir = path.join(__dirname, 'output')
  fs.mkdirSync(dir, { recursive: true })
  const file = path.join(dir, config.name + '-' + randomUUID().slice(0, 8) + '.mp4')
  try {
    await withStage(origin, async (stage) => {
      await stage.load(input)
      const proc = spawn(
        ffmpeg,
        [
          '-nostdin',
          '-v',
          'error',
          '-n',
          '-framerate',
          '60',
          '-f',
          'image2pipe',
          '-vcodec',
          'mjpeg',
          '-i',
          '-',
          '-i',
          path.resolve(track),
          '-map',
          '0:v',
          '-map',
          '1:a:0',
          '-af',
          'apad',
          '-shortest',
          '-vf',
          'scale=in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p',
          '-c:v',
          'libx264',
          '-crf',
          '15',
          '-preset',
          'veryfast',
          '-c:a',
          'aac',
          '-b:a',
          '256k',
          '-movflags',
          '+faststart',
          file,
        ],
        { stdio: ['pipe', 'ignore', 'inherit'] },
      )
      const done = once(proc, 'close')
      proc.stdin.on('error', () => {})
      try {
        await stream(stage, config, proc.stdin)
      } finally {
        proc.stdin.end()
        const [status] = await done
        if (status !== 0) throw Error('FFmpeg failed. Check the terminal for details.')
      }
    })
    return file
  } catch (err) {
    fs.rmSync(file, { force: true })
    throw err
  }
}
module.exports = { exportMovie }
async function run() {
  const { projects } = await import('./studio/catalog.mjs')
  const [action, name = 'Stuart-Overload', track] = process.argv.slice(2)
  if (!action || action === 'list') {
    console.log(Object.keys(projects).join('\n'))
    return
  }
  const { server, origin } = await require('./studio/server.cjs').start()
  try {
    if (action === 'export') {
      const input = name.endsWith('.json') ? JSON.parse(fs.readFileSync(name, 'utf8')) : { name }
      console.log(await exportMovie(origin, input, track))
      return
    }
    await withStage(origin, async (stage) => {
      if (action !== 'proof') {
        const config = await stage.load({ name: action })
        return stream(stage, config, process.stdout)
      }
      const dir = path.join(__dirname, 'output', 'proofs')
      fs.mkdirSync(dir, { recursive: true })
      for (const name of Object.keys(projects)) {
        const config = await stage.load({ name })
        for (let i = 0; i < config.frames; i += 30) await stage.frame(i)
        for (const [time, label] of config.scenes) {
          const i = Math.round((time + 0.82) * 60)
          fs.writeFileSync(path.join(dir, name + '-' + label + '.jpg'), await stage.frame(i))
        }
        fs.writeFileSync(
          path.join(dir, name + '.jpg'),
          await stage.frame(Math.round(config.poster * 60)),
        )
        console.log(name, config.frames, 'frames OK')
      }
    })
  } finally {
    server.close()
    server.closeAllConnections()
  }
}
if (require.main === module)
  run().catch((err) => {
    console.error(err)
    process.exitCode = 1
  })
