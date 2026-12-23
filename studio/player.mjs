import { options } from './catalog.mjs'
export const cuts = await fetch('/cuts.json').then((r) => r.json())
async function image(name) {
  const img = new Image()
  img.src = '/assets/' + name
  await img.decode()
  return img
}
async function font(name, file, weight) {
  const f = new FontFace(name, 'url(/assets/fonts/' + file + '.ttf)', { weight })
  document.fonts.add(await f.load())
}
const ready = Promise.all([
  font('Grotesk', 'medium', '500'),
  font('Grotesk', 'bold', '700'),
  font('Studio', 'bold', '400'),
])
export async function player(input) {
  const config = options(cuts, input)
  const vertical = config.width < config.height
  const { create } = await import('/templates/' + config.script + '.js')
  const files = { app: 'theto-mark.svg', photo: 'panorama.jpg' }
  if (config.script === 'stuart')
    Object.assign(files, {
      app: 'stuart/logo.svg',
      photo: 'stuart/jobber.webp',
      grain: 'grain.png',
    })
  if (config.script === 'dispatch')
    Object.assign(files, {
      app: 'stuart/logo.svg',
      photo: 'stuart/slack0.jpg',
      grain: 'stuart/slack3.jpg',
    })
  if (config.script === 'midnight') Object.assign(files, { grain: 'grain.png', hyp: '0.png' })
  if (config.script === 'ap') files.hyp = config.subject + '.png'
  if (config.script === 'bc') files.hyp = 'bc.png'
  if (config.script === 'bounce') files.hyp = 'hyp.png'
  if (vertical) Object.assign(files, { blank: 'blankboard.png', boardArt: 'realboard.png' })
  const data = { ...config, vertical }
  if (config.script === 'legacy') data.raw = await fetch('/assets/cell.svg').then((r) => r.text())
  await Promise.all([
    ready,
    ...Object.entries(files).map(async ([key, f]) => (data[key] = await image(f))),
  ])
  data.img = [data.app, data.photo, data.grain, null, null, data.hyp]
  const draw = create(data)
  return { config, draw: (i) => draw(Math.max(0, Math.min(i, config.frames - 1)) / 60) }
}
