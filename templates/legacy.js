import { glyph } from './glyph.js'
export function create({ app, photo, hyp, blank, boardArt, raw, vertical, subject, copy }) {
  const C = document.createElement('canvas'),
    c = C.getContext('2d', { alpha: false })
  C.width = 1920
  C.height = 1080
  const { PI, sin, cos, exp, min, max, abs, pow } = Math,
    clip = (x) => min(1, max(0, x)),
    s = (x) => clip(x) ** 2 * (3 - 2 * clip(x)),
    out = (x) => 1 - (1 - clip(x)) ** 4,
    pop = (x) => 1 - exp(-7 * clip(x)) * cos(9 * clip(x)),
    mix = (a, b, k) => a + (b - a) * k
  const white = '#f6fcff',
    blue = '#5ab3ed',
    navy = '#112d4a',
    dim = '#70aade'
  function group(x, y, z, r, f, alpha = 1) {
    if (z <= 0 || alpha <= 0) return
    c.save()
    c.translate(x, y)
    c.scale(z, z)
    c.rotate(r)
    c.globalAlpha *= clip(alpha)
    f()
    c.restore()
  }
  function rect(x, y, w, h, r, fill, edge, weight = 1) {
    c.beginPath()
    c.roundRect(x, y, w, h, r)
    if (fill) {
      c.fillStyle = fill
      c.fill()
    }
    if (edge) {
      c.strokeStyle = edge
      c.lineWidth = weight
      c.stroke()
    }
  }
  function line(x, y, X, Y, col, w = 3) {
    c.beginPath()
    c.moveTo(x, y)
    c.lineTo(X, Y)
    c.lineWidth = w
    c.strokeStyle = col
    c.stroke()
  }
  function txt(
    t,
    x,
    y,
    h,
    col = white,
    w = 600,
    align = 'center',
    face = 'Helvetica Neue',
    ls = -0.055,
  ) {
    c.font = w + ' ' + h + 'px "' + face + '",Arial'
    c.letterSpacing = ls * h + 'px'
    c.textAlign = align
    c.textBaseline = 'middle'
    c.fillStyle = col
    c.fillText(t, x, y, copy.includes(t) ? (h === 31 ? 245 : h === 50 ? 390 : W * 0.86) : 2400)
  }
  function grad(x, y, X, Y, colors) {
    let g = c.createLinearGradient(x, y, X, Y)
    colors.forEach((a, i) => g.addColorStop(i / (colors.length - 1), a))
    return g
  }
  function glow(x, y, w, h, col) {
    group(x, y, 1, 0, () => {
      c.scale(w, h)
      let g = c.createRadialGradient(0, 0, 0, 0, 0, 1)
      g.addColorStop(0, col)
      g.addColorStop(1, 'transparent')
      c.fillStyle = g
      c.fillRect(-1, -1, 2, 2)
    })
  }
  function logo(x, y, size, u = 5) {
    let k = pop(u / 0.64)
    group(x, y, (k * size) / 64, (1 - k) * 0.42, () => {
      c.drawImage(app, -32, -32, 64, 64)
      let a = out((u - 0.3) / 0.84)
      if (a > 0 && a < 1) {
        rect(-30, -30, 60, 60, 18, null)
        c.clip()
        group(100 * a - 50, 0, 1, 0.27, () =>
          rect(-12, -45, 24, 90, 0, grad(-12, 0, 12, 0, ['#ffffff00', '#ffffffa1', '#ffffff00'])),
        )
      }
    })
  }
  function cursor(x, y, k = 1) {
    group(x, y, k, -0.16, () => {
      c.shadowColor = '#0006'
      c.shadowBlur = 10
      const path = new Path2D('M0 0 L8 48 L18 35 L29 53 L38 48 L27 30 L44 28 Z')
      c.lineJoin = 'round'
      c.strokeStyle = '#112d4a'
      c.lineWidth = 5
      c.stroke(path)
      c.fillStyle = 'white'
      c.fill(path)
    })
  }
  function click(x, y, u) {
    group(
      x,
      y,
      1,
      0,
      () => rect(-20 - u * 44, -20 - u * 44, 40 + 88 * u, 40 + 88 * u, 64, null, 'white', 3),
      u >= 0 ? 1 - u : 0,
    )
  }
  const V = vertical,
    W = V ? 720 : 1280,
    H = V ? 1280 : 720,
    ink = '#163754',
    azure = '#1367aa',
    purple = '#175988',
    teal = '#175988'
  C.width = W * 1.5
  C.height = H * 1.5
  const bio = new DOMParser().parseFromString(
    '<svg xmlns="http://www.w3.org/2000/svg">' + raw + '</svg>',
    'image/svg+xml',
  ).documentElement.firstElementChild.children[1]
  function parse(el) {
    const m = el.transform.baseVal.consolidate()?.matrix,
      kids = Array.from(el.children, parse),
      p = new Path2D(el.getAttribute('d') || '')
    if (el.tagName === 'circle')
      p.arc(+el.getAttribute('cx'), +el.getAttribute('cy'), +el.getAttribute('r'), 0, 2 * PI)
    const f = el.getAttribute('fill'),
      b = el.getAttribute('stroke'),
      w = +el.getAttribute('stroke-width')
    const len = el.tagName === 'path' ? el.getTotalLength() : 0
    return (k) => {
      if (k <= 0) return
      c.save()
      if (m) c.transform(m.a, m.b, m.c, m.d, m.e, m.f)
      if (k < 1 && len) c.setLineDash([k * len, len + 2])
      if (f && f !== 'none') {
        c.save()
        c.globalAlpha *= len ? s((k - 0.45) / 0.55) : s(k)
        c.fillStyle = f
        c.fill(p)
        c.restore()
      }
      if (b) {
        c.lineWidth = w
        c.strokeStyle = b
        c.stroke(p)
      }
      for (const child of kids) child(k)
      c.restore()
    }
  }
  const membrane = bio.children[0],
    memlen = membrane.getTotalLength()
  const parts = Array.from(bio.children, parse)
  function cell(x, y, z, t = 10) {
    group(x, y, z, 0, () => {
      c.translate(-500, -505)
      parts.forEach((paint, i) => {
        let d =
          i < 2
            ? i * 0.08
            : i === parts.length - 1
              ? 1.05
              : i < 5
                ? 0.46 + (i - 2) * 0.13
                : i < 21
                  ? 0.76 + i * 0.013
                  : 0.82 + 0.006 * i
        const k = clip((t - d) / (i < 2 ? 0.58 : i === parts.length - 1 ? 0.46 : 0.29))
        paint(k)
      })
    })
  }
  function shadow(f, blur = 40, offset = 16, color = '#15365d4d') {
    c.save()
    c.shadowColor = color
    c.shadowBlur = blur
    c.shadowOffsetY = offset
    f()
    c.restore()
  }
  function pane(x, y, w, h, r, solid = false) {
    shadow(() =>
      rect(
        x,
        y,
        w,
        h,
        r,
        grad(
          x,
          y,
          x + w * 0.5,
          y + h,
          solid ? ['#ffffff', '#eff9ff'] : ['#ffffffeb', '#e2f3fed9', '#f6fcffff'],
        ),
        '#ffffffed',
        2,
      ),
    )
    rect(x + 2, y + 2, w - 4, h - 4, r - 2, null, '#ffffff66', 2)
  }
  function strokePath(d, col, w, k = 1) {
    if (k <= 0) return
    c.save()
    if (k < 1) {
      const p = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      p.setAttribute('d', d)
      const l = p.getTotalLength()
      c.setLineDash([k * l, l + 5])
    }
    c.lineWidth = w
    c.strokeStyle = col
    c.stroke(new Path2D(d))
    c.restore()
  }
  function write(label, x, y, size, col, k = 1) {
    if (k <= 0) return
    const adv = (a) =>
      'il.,:'.includes(a) ? 5 : 'MWwm'.includes(a) ? 15 : a === ' ' ? 6 : /[A-Z]/.test(a) ? 13 : 11
    let length = [...label].reduce((n, v) => n + adv(v), 0)
    group(x - (length * size) / 2, y, size, 0, () => {
      let dx = 0
      ;[...label].forEach((a, i) => {
        const q = clip(label.length * k - i)
        if (q && glyph[a])
          group(dx, 0.3 * sin(i * 3.7), 1, -0.04, () => {
            strokePath(glyph[a], col, 1.85, q)
          })
        dx += adv(a)
      })
    })
  }
  function paper(x, y, angle, k, kind) {
    group(x, y, k, angle, () => {
      pane(-135, -161, 270, 322, 20, true)
      if (kind === 1) {
        c.save()
        rect(-123, -150, 246, 254, 12, '#b7e4ff')
        c.clip()
        c.drawImage(
          photo,
          0,
          photo.height * 0.47,
          photo.width,
          photo.height * 0.53,
          -123,
          -153,
          246,
          270,
        )
        c.restore()
        txt('Class photo', 0, 132, 20, ink, 600)
        return
      }
      if (kind === 2) {
        rect(-108, -130, 77, 39, 9, azure)
        txt('PDF', -70, -110, 22, white, 700)
        txt('Study guide', -108, -58, 29, ink, 600, 'left')
        for (let i = 0; i < 7; i++) rect(-108, -21 + i * 21, 210 - (i % 3) * 22, 7, 3, '#cbdcea')
        return
      }
      for (let j = 0; j < 9; j++) line(-132, -67 + j * 24, 132, -67 + j * 24, '#cedfed', 1.2)
      line(-105, -160, -105, 159, '#b7e4ff', 1)
      for (let j of [-115, 0, 115]) rect(-129, j - 6, 12, 12, 6, '#b1c8de')
      write('Biology', 5, -127, 2.22, ink)
      strokePath('M-63 -86Q-25 -92 77 -89', '#b7e4ff', 6)
      cell(10, 22, 0.32)
      write('Animal cell', 7, 117, 1.48, teal)
    })
  }
  function pointer(x, y, t, at, dx = 183, dy = 130) {
    const a = out((t - at + 0.55) / 0.54),
      b = s((t - at - 0.09) / 0.34)
    if (!a || b >= 1) return
    group(
      x + dx * (1 - a) + 67 * b,
      y + dy * (1 - a) + 67 * b,
      1,
      0,
      () => {
        if (V) {
          rect(-24, -24, 48, 48, 24, '#ffffff66', '#fff', 3)
        } else cursor(0, 0, 0.86 - 0.21 * exp(-(((t - at) * 19) ** 2)))
      },
      clip(a * 2) * (1 - b),
    )
    click(x, y, (t - at) / 0.29)
  }
  function wordmark(x, y, k = 1) {
    group(x, y, k, 0, () => {
      rect(-25, -25, 50, 50, 14, '#fffffffc')
      logo(0, 0, 43)
      txt('Theto', 36, 2, 39, white, 650, 'left')
    })
  }
  function vista(t) {
    let k = s((t - 12.78) / 1.38),
      z = mix(V ? 1.58 : 1.13, V ? 1.07 : 1.028, k) + 0.015 * sin(t * 1.16)
    let sc = max(W / photo.width, H / photo.height) * z,
      w = photo.width * sc,
      h = photo.height * sc
    let y = (H - h) * mix(V ? 0.09 : 0.128, 0.994, k)
    c.drawImage(photo, (W - w) * (0.5 + 0.15 * sin(t * 0.51)), y, w, h)
    c.fillStyle = grad(
      0,
      0,
      V ? 0 : W * 0.68,
      V ? H : H * 0.1,
      V ? ['#0b3c7550', '#15568c33', '#00356700'] : ['#00356798', '#134e8245', '#258fd300'],
    )
    c.fillRect(0, 0, W, H)
  }
  const X = W / 2,
    Y = H / 2,
    gold = '#a3d8fa',
    ease = (a) => clip(a) ** 3
  function spark(x, y, size, a, col = white) {
    group(x, y, size, a, () => {
      c.fillStyle = col
      c.fill(new Path2D('M0 -1 Q.1 -.1 1 0 Q.1 .1 0 1 Q-.1 .1 -1 0 Q-.1 -.1 0 -1'))
    })
  }
  function kinetic(str, x, y, size, u, col = white) {
    c.font = 'bold ' + size + 'px "Helvetica Neue",Arial'
    c.letterSpacing = -0.055 * size + 'px'
    let w = c.measureText(str).width
    for (let i = 0; i < str.length; i++) {
      let k = (u - i * 0.018) / 0.51,
        b = pop(k),
        d = c.measureText(str.slice(0, i)).width
      group(
        x + d - w / 2,
        y + size * (1 - b),
        0.68 + 0.32 * b,
        0.14 * (1 - b),
        () => txt(str[i], 0, 0, size, col, 700, 'left'),
        s(k * 3),
      )
    }
  }
  function halo(x, y, t, n = 24) {
    for (let i = 0; i < n; i++) {
      let a = i * 2.4,
        r = out(t * 0.85) * (145 + 110 * sin(i * 32) ** 2)
      group(
        x + cos(a) * r,
        y + sin(a) * r + t * t * 100,
        1,
        a + t * 5,
        () => rect(-5, -10, 10, 20, 4, [gold, blue, '#b7e4ff', '#5ab3ed'][i % 4]),
        s(t * 12) * (1 - s(t)),
      )
    }
  }
  function sheet(i) {
    if (i < 3) return paper(0, 0, 0, 1, i)
    pane(-135, -161, 270, 322, 20, true)
    write('Algebra', 0, -129, 2, ink)
    line(-110, 61, 110, 61, dim)
    line(0, 103, 0, -84, dim)
    strokePath('M-92 -67 Q0 237 92 -67', azure, 6)
    txt('y = x² − 1', 0, 131, 26, azure)
  }
  function left(str, x, y, size, t, col = white) {
    let k = out(t * 2.15)
    group(
      x - 66 * (1 - k),
      y + 36 * (1 - k),
      0.93 + 0.07 * k,
      0,
      () => txt(str, 0, 0, size, col, 700, 'left'),
      k,
    )
  }
  const ice = '#dceffc',
    deep = '#082951'
  function stamp(x, y, k = 1) {
    group(x, y, k, 0, () => {
      logo(-56, 0, 57)
      txt('Theto', 35, 1, 45, white, 700)
    })
  }
  function snap(word, x, y, size, u, col = white) {
    let k = out(u * 3.55)
    group(
      x,
      y + 76 * (1 - k),
      1 + 0.43 * (1 - k),
      -0.06 * (1 - k),
      () => txt(word, 0, 0, size, col, 750),
      k,
    )
  }
  function tab(x, y, label, col = white) {
    rect(x - 109, y - 23, 218, 46, 23, '#ffffff21', '#ffffff66', 1.6)
    txt(label, x, y + 1, 20, col, 650, 'center', 'Helvetica Neue', 0.09)
  }
  function boardPaper(x, y, w, h, a, fn) {
    group(x, y, 1, a, () => {
      pane(-w / 2, -h / 2, w, h, 34, true)
      for (let i = -w / 2 + 24; i < w / 2 - 10; i += 24)
        for (let j = -h / 2 + 24; j < h / 2 - 10; j += 24) rect(i, j, 2, 2, 1, '#bed5eb')
      fn()
    })
  }
  function start(b) {
    let k = s((b - 3.43) / 0.63)
    for (let j = 0; j < 34; j++) {
      let a = j * 2.4 + b * 0.06,
        r = 302 + ((j * 73 + b * 92) % 488)
      group(
        X + 1.72 * r * cos(a),
        Y + r * sin(a),
        r * 0.0011,
        a + 0.5,
        () => txt(['π', 'x²', '+', '÷', '√', 'Σ', '≠'][j % 7], 0, 0, 79, ice),
        0.54,
      )
    }
    group(
      X,
      Y,
      1 + 0.04 * b + 1.4 * k,
      0,
      () => {
        stamp(0, -191, 0.97)
        snap(copy[0], 0, -68, 138, b + 0.38)
        snap(copy[1], 0, 66, 141, b - 0.91, gold)
        strokePath('M-326 163 Q-86 119 323 145', white, 9, out((b - 1.97) / 0.88))
      },
      1 - k,
    )
  }
  function upload(b) {
    const k = s((b - 4.8) / 1.3)
    group(
      0,
      0,
      1,
      0,
      () => {
        stamp(180, 139)
        left('Upload', 83, 289, 115, b * 0.55)
        left('your notes.', 81, 402, 108, b * 0.55 - 0.26, gold)
        strokePath('M91 488 Q313 466 562 485', white, 6, out((b - 2.03) / 0.9))
      },
      1 - k,
    )
    for (let j of [-1, 1, 0]) {
      let enter = out((b - [0.07, 1.52, 0.88][j + 1]) / 1.45)
      group(
        mix(917 + j * 94, X, k) + 640 * (1 - enter),
        Y + 25 * Math.abs(j),
        enter * (1.18 + 1.84 * k),
        j * 0.22 * (1 - k) - 0.48 * (1 - enter),
        () => sheet(j === 0 ? 3 : j < 0 ? 2 : 0),
        1 - k,
      )
    }
    pointer(944, 416, b * 0.353, 1.54)
  }
  function pen(x, y, u) {
    group(x, y, pop(u * 4), 0.63, () => {
      shadow(() => rect(-10, -155, 20, 143, 10, ink))
      strokePath('M-6 -16 L0 0 L6 -16', azure, 6)
      line(-6, -122, 6, -122, blue, 4)
    })
  }
  function draw(b) {
    let k = out(b / 0.89),
      p = s((b - 7.56) / 0.87)
    let x = mix(870, 405, p)
    let v = out((b - 2.06) / 1.42),
      w = out((b - 4) / 1.6)
    group(-633 * p, 0, 1, 0, () => {
      stamp(184, 145)
      left('Your AI', 89, 288, 97, b * 0.5)
      left('tutor.', 85, 410, 140, b * 0.5 - 0.23, gold)
    })
    group(
      0,
      0,
      1,
      0,
      () => {
        glow(970, 366, 396, 248, '#082951ef')
        left('Step', 754, 285, 119, (b - 7.95) * 0.55)
        left('by step.', 750, 413, 116, (b - 8.64) * 0.58, gold)
      },
      p,
    )
    boardPaper(x, Y + 748 * (1 - k), 622, 563, 0.035 - 0.072 * p, () => {
      txt('Solve for x', 0, -208, 40, ink, 700)
      line(-239, -158, 239, -158, '#bed5eb', 2)
      txt('3x + 6 = 27', 0, -92, 74, ink, 650)
      if (v > 0) {
        group(0, -7, pop((b - 2.04) / 1.34), 0, () => {
          txt('−6', -25, 0, 47, azure)
          txt('−6', 141, 0, 47, azure)
        })
        line(-187, 38, -187 + 374 * v, 38, azure, 4)
        if (v < 1) pen(-187 + 374 * v, 38, b - 2.05)
      }
      if (w > 0) {
        group(0, 102, 1, 0, () => txt('3x = 21', 0, 0, 64, ink, 650), w)
        if (b > 5.5 && b < 8.38)
          group(0, 193, pop((b - 5.5) / 1.2), 0, () => {
            rect(-200, -39, 400, 78, 27, ice)
            txt('Divide both sides by 3', 0, 1, 32, azure, 650)
          })
      }
      if (b > 8.38)
        group(0, 193, pop((b - 8.38) / 1.11), 0, () => {
          rect(-213, -51, 426, 102, 24, azure)
          txt('x = 7', 0, 1, 66, white, 700)
        })
    })
    if (b > 8.4) halo(x, 547, (b - 8.4) * 0.32, 23)
  }
  function quiz(b) {
    let hit = b >= 5.08
    snap('Your turn.', X, 112, 107, b)
    group(X, 400 + 570 * (1 - out(b / 1.06)), 1 + 0.004 * b, 0, () => {
      pane(-460, -193, 920, 386, 45, true)
      txt('4x + 5 = 29', 0, -88, 77, ink, 700)
      ;[5, 6, 8].forEach((n, i) => {
        let won = hit && i === 1
        group((i - 1) * 270, 65, pop((b - 0.89 - 0.63 * i) / 1.29), 0, () => {
          rect(-122, -63, 244, 126, 25, won ? azure : ice)
          txt(won ? '6  ✓' : String(n), 0, 2, 68, won ? white : ink, 700)
        })
      })
      pointer(37, 78, b * 0.353, 1.79)
      halo(0, 59, (b - 5.06) * 0.34, 62)
    })
  }
  function end(b) {
    let a = s((b - 0.23) / 1.78)
    for (let i = 0; i < 88; i++) {
      let angle = i * 2.4 + 1.5 * a,
        dist = (1 - a) * (100 + i * 10)
      spark(X + cos(angle) * dist, Y + sin(angle) * dist, 9 * (1 - a), angle, gold)
    }
    group(X, Y - 69, 0.89 + 0.11 * pop(b / 1.75), 0, () => {
      glow(0, 0, 591, 292, '#082951e6')
      logo(-229 * a, 0, 204, b * 0.72)
      group(104, 3, 1, 0, () => kinetic('Theto', 0, 0, 169, (b - 1.35) * 0.42), a)
    })
    group(X, 466, pop((b - 2.89) / 1.4), 0, () => {
      pane(-216, -48, 432, 96, 48, true)
      txt(copy[2], 0, 0, 50, ink, 700)
      spark(174, -43, 30 * sin(PI * clip((b - 4.95) / 1.87)), b, white)
    })
  }
  function render(t) {
    c.setTransform(1.5, 0, 0, 1.5, 0, 0)
    c.lineJoin = c.lineCap = 'round'
    let b = ((t - 0.013) * 170) / 60
    vista(b < 30 ? 3 + b * 0.22 : 9.6 + (b - 30) * 0.91)
    let a = 1 - s((b - 3.3) / 0.95) + s((b - 23.6) / 0.62) * (1 - s((b - 31.66) / 0.68))
    group(
      0,
      0,
      1,
      0,
      () => {
        rect(0, 0, W, H, 0, deep)
        glow(260 + 200 * cos(t * 3), 662, 855, 743, '#1367aa')
        glow(1052, 64, 732, 358, '#258fd381')
      },
      a,
    )
    for (let j = 0; j < 60; j++)
      spark(
        (j * 713 + t * 54) % W,
        (j * 297 + 1400 - t * 33) % H,
        (1 + (j % 5)) * (1 + 0.32 * cos(b * PI)),
        t * 0.28,
        '#ffffff99',
      )
    const beats = [0, 4, 10, 24, 32, 41]
    ;[start, upload, draw, quiz, end].forEach((fn, i) => {
      let u = b - beats[i],
        v = b - beats[i + 1]
      if (u < -0.16 || v > 0.17) return
      let k = s((v + 0.43) / 0.59)
      group(
        X,
        Y,
        1 + 0.009 * exp(-8 * (b % 1)) + 0.21 * k,
        0.026 * k,
        () => {
          c.translate(-X, -Y)
          fn(u)
        },
        (1 - k) * (i ? s((u + 0.16) / 0.29) : 1),
      )
    })
    for (let j of [4, 10, 24, 32]) {
      let u = (b - j + 0.39) / 0.82
      if (u > 0 && u < 1)
        for (let l = 0; l < 3; l++)
          group(
            2210 * u - 262 - l * 126,
            Y,
            1,
            0.21,
            () => rect(-70, -550, 131, 1100, 50, [white, blue, ice][l]),
            0.78 - 0.16 * l,
          )
    }
    return C
  }
  return render
}
