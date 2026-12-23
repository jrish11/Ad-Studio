const cv = document.createElement('canvas'),
  c = cv.getContext('2d'),
  cl = (x) => Math.max(0, Math.min(1, x)),
  ez = (x) => 1 - (1 - cl(x)) ** 4,
  sm = (x) => cl(x) ** 2 * (3 - 2 * cl(x)),
  blue = '#64beff',
  white = '#fffaf6'
function iconLayer(c, x, y, scale, u, warm) {
  const orange = warm ? '#ff631e' : blue
  c.save()
  c.translate(x, y)
  c.scale(scale, scale)
  c.transform(1, 0, -0.18, 1, 0, 0)
  c.translate(-101, -56)
  const h = c.createLinearGradient(0, 0, 191, 90)
  h.addColorStop(0, warm ? '#ffa566' : '#e4f6ff')
  h.addColorStop(0.56, orange)
  h.addColorStop(1, warm ? '#ff4406' : '#3388d8')
  const bar = (pts, k, color, len) => {
    c.strokeStyle = color
    c.lineWidth = 23
    c.lineJoin = 'round'
    c.lineCap = 'butt'
    c.setLineDash([len, len])
    c.lineDashOffset = len * (1 - ez(k))
    c.stroke(new Path2D(pts))
  }
  bar('M24 13 H81 V70 Q81 100 51 100 H40 Q12 100 12 72', u / 0.51, white, 259)
  bar('M65 13 H153 Q182 13 182 37 Q182 60 153 60 H115 V111', (u - 0.09) / 0.47, h, 316)
  bar('M147 59 L195 108', (u - 0.27) / 0.29, h, 79)
  c.setLineDash([])
  c.globalCompositeOperation = 'source-atop'
  const m = 430 * cl((u - 0.53) / 0.56) - 70,
    g = c.createLinearGradient(m - 44, 0, m + 39, 0)
  g.addColorStop(0, '#ffffff00')
  g.addColorStop(0.5, '#ffffff94')
  g.addColorStop(1, '#ffffff00')
  c.fillStyle = g
  c.fillRect(m - 44, -3, 83, 120)
  c.restore()
}
export function renderJR(t, bug, warm = false) {
  const orange = warm ? '#ff631e' : blue
  cv.width = bug ? 160 : 1920
  cv.height = bug ? 100 : 1080
  if (bug) {
    c.globalAlpha = 0.83 * sm(t / 0.14) * (1 - sm((t - 1.51) / 0.27))
    c.shadowColor = '#07132499'
    c.shadowBlur = 5
    iconLayer(c, 80, 50 + 8 * (1 - ez(t / 0.3)), 0.49, t * 1.42, warm)
  } else {
    c.fillStyle = '#060e1b'
    c.fillRect(0, 0, 1920, 1080)
    const halo = (x, y, r, col) => {
      let g = c.createRadialGradient(x, y, 0, x, y, r)
      g.addColorStop(0, col)
      g.addColorStop(1, col.slice(0, 7) + '00')
      c.fillStyle = g
      c.fillRect(0, 0, 1920, 1080)
    }
    halo(570 + 90 * t, 253, 914, '#1e395987')
    halo(1490 - 130 * t, 1280, 775, warm ? '#ff541459' : '#338eff59')
    c.save()
    c.translate(960, 540)
    let z = 1 + 0.029 * t
    c.scale(z, z)
    let k = sm((t - 0.28) / 0.44)
    c.save()
    c.beginPath()
    c.rect(-145, -180, 636 * k, 360)
    c.clip()
    c.fillStyle = '#64beff'
    c.globalAlpha = k
    c.fillRect(-132, -88, 3, 176)
    c.fillStyle = white
    c.textBaseline = 'middle'
    c.font = '86px Studio'
    c.letterSpacing = '-4px'
    c.fillText('Joel Rishty', -83 + 88 * (1 - k), 28)
    c.fillStyle = warm ? '#f88a54' : '#95d9ff'
    c.font = '26px Studio'
    c.letterSpacing = '6px'
    c.fillText('MADE BY', -80 + 48 * (1 - k), -49)
    c.restore()
    c.restore()
    // draw the monogram on an isolated transparent layer for its glint
    const a = document.createElement('canvas')
    a.width = 460
    a.height = 292
    const main = c,
      ctx = a.getContext('2d')
    iconLayer(ctx, 230, 146, 1.39 + 0.12 * (1 - k), t, warm)
    c.drawImage(a, 960 - 326 * k * z - 230, 394)
    c.fillStyle = orange
    let v = sm(t / 0.29)
    c.fillRect(-1920 * v, 0, 1920, 1080)
  }
  return cv
}
