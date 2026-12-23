import { projects, fields, options } from './catalog.mjs'
import { player, cuts } from './player.mjs'
const $ = (id) => document.getElementById(id)
const audio = new Audio()
const drafts = new Map()
let movie,
  frame = 0,
  current,
  generation = 0,
  epoch = 0,
  playing = false,
  raf,
  loading = false,
  poster = false
const fmt = (n) => (n / 60).toFixed(2) + 's'
const nice = (name) => name.replaceAll('-', ' ')
const label = (name) => (name === 'Draws-With-You-Vertical' ? 'Draws · Vertical' : nice(name))
function stop() {
  playing = false
  audio.pause()
  cancelAnimationFrame(raf)
  $('play').textContent = '▶'
  $('play').ariaLabel = 'Play'
}
function paint(n) {
  if (!movie || loading) return
  frame = Math.min(movie.config.frames - 1, Math.max(0, n))
  const canvas = movie.draw(frame)
  if (canvas !== $('screen').firstChild) $('screen').replaceChildren(canvas)
  $('clock').value = fmt(frame)
  $('seek').value = frame
  const active = movie.config.scenes.findLastIndex(([t]) => t <= frame / 60)
  Array.from($('strip').children).forEach((b, i) => b.classList.toggle('active', i === active))
}
function loop() {
  if (!playing) return
  const n = Math.floor((performance.now() - epoch) * 0.06)
  if (n >= movie.config.frames) {
    stop()
    paint(movie.config.frames - 1)
    return
  }
  if (n !== frame) paint(n)
  raf = requestAnimationFrame(loop)
}
async function play() {
  if (!movie || loading) return
  if (playing) {
    stop()
    return
  }
  if (poster || frame === movie.config.frames - 1) paint(0)
  poster = false
  playing = true
  $('play').textContent = 'Ⅱ'
  $('play').ariaLabel = 'Pause'
  if (frame / 60 < audio.duration || !Number.isFinite(audio.duration)) {
    audio.currentTime = frame / 60
    try {
      await audio.play()
    } catch (err) {
      if (err.name !== 'AbortError')
        $('status').textContent = 'Audio unavailable. Playing picture only.'
    }
  }
  if (!playing) return
  epoch = performance.now() - frame / 0.06
  loop()
}
function jump(n) {
  poster = false
  stop()
  paint(n)
}
function scenes() {
  const { config } = movie
  $('strip').replaceChildren(
    ...config.scenes.map(([t, name], i) => {
      const b = document.createElement('button'),
        image = new Image(),
        thumb = document.createElement('canvas')
      thumb.width = 256
      thumb.height = 144
      const end = config.scenes[i + 1]?.[0] ?? config.frames / 60
      const target = Math.round((t + (end - t) * 0.67) * 60)
      thumb.getContext('2d').drawImage(movie.draw(target), 0, 0, 256, 144)
      if (config.width < config.height) {
        const context = thumb.getContext('2d')
        context.clearRect(0, 0, 256, 144)
        context.drawImage(movie.draw(target), 88, 0, 81, 144)
      }
      image.src = thumb.toDataURL('image/jpeg', 0.84)
      image.alt = ''
      b.append(image, name)
      b.onclick = () => jump(target)
      return b
    }),
  )
}
function music() {
  stop()
  const { name, sound } = current
  const silent = sound === 'silent',
    delta = silent ? 0 : cuts[sound][0] - movie.config.frames / 60
  audio.src = '/' + (silent ? 'audio/' + name : 'mixes/' + sound) + '.mp3'
  $('soundNote').textContent = silent
    ? 'Silent timing guide.'
    : (Math.abs(delta) < 0.05
        ? 'Matches the cut.'
        : delta > 0
          ? 'Ends with the picture.'
          : 'Ends ' + (-delta).toFixed(1) + 's before the picture.') +
      ' Mixes can include voice and effects.'
}
async function open(name, keep = false) {
  stop()
  const id = ++generation
  loading = true
  $('play').disabled = true
  $('export').disabled = true
  const draft = drafts.get(name) ?? {
    name,
    sound: name,
    jr: true,
    copy: fields(name).map(([, v]) => v),
  }
  drafts.set(name, draft)
  const next = await player(draft)
  if (id !== generation) return
  movie = next
  current = draft
  const { config } = movie
  for (const b of $('library').children) b.classList.toggle('active', b.dataset.name === name)
  $('title').textContent = nice(name)
  $('meta').textContent = config.width + ' × ' + config.height + ' · 60 fps'
  $('screen').classList.toggle('portrait', config.width < config.height)
  $('duration').value = fmt(config.frames)
  $('seek').max = config.frames - 1
  $('sound').value = draft.sound
  music()
  $('jr').checked = draft.jr
  $('brand').hidden = name !== 'After-Hours'
  $('fields').replaceChildren(
    ...fields(name).map(([key, base, time], i) => {
      const l = document.createElement('label'),
        input = document.createElement('input')
      input.type = 'text'
      input.value = draft.copy[i]
      input.maxLength = base.length + 3
      input.onfocus = () => jump(Math.round(time * 60))
      input.oninput = () => {
        draft.copy[i] = config.copy[i] = input.value
        jump(Math.round(time * 60))
      }
      input.onchange = () => {
        if (movie === next) {
          scenes()
          paint(frame)
        }
      }
      l.append(key, input)
      return l
    }),
  )
  scenes()
  loading = false
  poster = !keep
  paint(keep ? frame : Math.round(config.poster * 60))
  $('play').disabled = false
  $('export').disabled = exporting
}
let exporting = false
$('export').onclick = async () => {
  if (loading || exporting) return
  stop()
  exporting = true
  $('export').disabled = true
  $('result').hidden = true
  const title = nice(current.name)
  $('status').textContent = 'Rendering ' + title + ' at 60 fps…'
  try {
    const res = await fetch('/export', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(current),
    })
    const data = await res.text()
    if (!res.ok) throw Error(data)
    $('result').href = data
    $('result').hidden = false
    $('result').textContent = 'Download MP4'
    $('status').textContent = 'Saved in output/' + data.split('/').pop()
  } catch (err) {
    $('status').textContent = err.message
  } finally {
    exporting = false
    $('export').disabled = loading
  }
}
$('jr').onchange = () => {
  current.jr = $('jr').checked
  open(current.name, true)
}
$('reset').onclick = () => {
  drafts.delete(current.name)
  open(current.name)
}
$('play').onclick = play
$('mute').onclick = () => {
  audio.muted = !audio.muted
  $('mute').textContent = audio.muted ? 'Unmute' : 'Mute'
}
$('seek').oninput = () => jump(Number($('seek').value))
$('still').onclick = () => {
  if (!movie || loading) return
  stop()
  const a = document.createElement('a')
  a.download = current.name + '-' + frame + '.png'
  a.href = movie.draw(frame).toDataURL()
  a.click()
}
$('sound').onchange = () => {
  current.sound = $('sound').value
  music()
}
window.addEventListener('keydown', (e) => {
  if (e.target.matches('select,input,textarea') || e.metaKey || e.ctrlKey || e.altKey) return
  if (e.code === 'Space' && !e.target.matches('button')) {
    e.preventDefault()
    play()
  }
  if (e.code === 'ArrowRight' || e.code === 'ArrowLeft') {
    e.preventDefault()
    jump(frame + (e.code === 'ArrowRight' ? 1 : -1))
  }
})
$('sound').add(new Option('Silent guide', 'silent'))
for (const key of Object.keys(cuts).sort())
  $('sound').add(new Option(nice(key) + ' · ' + cuts[key][0].toFixed(1) + 's', key))
for (const name of Object.keys(projects)) {
  const b = document.createElement('button'),
    img = new Image(),
    span = document.createElement('span'),
    small = document.createElement('small')
  b.dataset.name = name
  img.src = '/previews/' + name + '.jpg'
  img.alt = ''
  small.textContent =
    cuts[name][0].toFixed(1) + 's · ' + (cuts[name][1] > cuts[name][2] ? '16:9' : '9:16')
  span.append(label(name), small)
  b.append(img, span)
  b.onclick = () => open(name)
  $('library').append(b)
}
$('save').onclick = () => {
  if (!current || loading) return
  const a = document.createElement('a')
  a.href =
    'data:application/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(current, null, 2))
  a.download = current.name + '.json'
  a.click()
}
$('load').onclick = () => $('file').click()
$('file').onchange = async () => {
  const f = $('file').files[0]
  if (!f) return
  try {
    if (f.size > 4096) throw Error('Project too large')
    const { name, sound, jr, copy } = options(cuts, JSON.parse(await f.text()))
    drafts.set(name, { name, sound, jr, copy })
    await open(name)
    $('status').textContent = 'Opened ' + f.name
  } catch (e) {
    $('status').textContent = 'Cannot open project. ' + e.message
  } finally {
    $('file').value = ''
  }
}
await open('After-Hours')
