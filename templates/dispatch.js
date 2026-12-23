export function create({ img, copy }) {
  const cv = document.createElement('canvas'),
    g = cv.getContext('2d')
  cv.width = 1920
  cv.height = 1080
  const O = '#ff6016',
    N = '#09192f',
    W = '#fffaf4',
    A = '#a6bed6',
    q = (x) => Math.max(0, Math.min(1, x)),
    s = (x) => q(x) ** 2 * (3 - 2 * q(x)),
    e = (x) => 1 - (1 - q(x)) ** 4
  function group(x, y, z, r, f, a = 1) {
    g.save()
    g.globalAlpha *= q(a)
    g.translate(x, y)
    g.scale(z, z)
    g.rotate(r)
    f()
    g.restore()
  }
  function box(x, y, w, h, r, c) {
    g.fillStyle = c
    g.beginPath()
    g.roundRect(x, y, w, h, r)
    g.fill()
  }
  function line(x, y, a, b, c, w = 2) {
    g.strokeStyle = c
    g.lineWidth = w
    g.beginPath()
    g.moveTo(x, y)
    g.lineTo(a, b)
    g.stroke()
  }
  function txt(t, x, y, h, c = W, w = 700, al = 'center') {
    g.fillStyle = c
    g.font = w + ' ' + h + 'px "Helvetica Neue",Arial'
    g.letterSpacing = -h * 0.046 + 'px'
    g.textAlign = al
    g.textBaseline = 'middle'
    g.fillText(t, x, y)
  }
  function rise(t, x, y, h, u, c = W) {
    g.save()
    g.beginPath()
    g.rect(x - 680, y - h * 0.63, 1360, h * 1.27)
    g.clip()
    txt(t, x, y + h * 1.23 * (1 - e(u * 2.5)), h, c)
    g.restore()
  }
  function logo(x, y, w) {
    g.drawImage(img[0], x - w / 2, y - w * 0.0855, w, w * 0.171)
  }
  function lift(x, y, z, u) {
    group(x, y, z, 0, () => {
      let h = 35 + 62 * s(u),
        w = Math.sqrt(158 ** 2 - h * h)
      for (let j = 0; j < 3; j++) {
        let y = -60 - j * h
        for (let k of [-1, 1]) line((k * w) / 2, y, (-k * w) / 2, y - h, k > 0 ? O : '#bf4011', 13)
        box(-5, y - h / 2 - 5, 10, 10, 5, N)
      }
      let v = -60 - 3 * h
      box(-105, v - 13, 210, 16, 3, O)
      for (let j of [-1, 0, 1]) box(j * 97 - 3, v - 81, 6, 78, 2, O)
      for (let j of [43, 81]) box(-100, v - j, 200, 6, 3, O)
      box(-105, -62, 210, 49, 7, O)
      for (let j of [-1, 1]) {
        box(j * 71 - 22, -44, 44, 44, 22, N)
        box(j * 71 - 12, -34, 24, 24, 12, W)
      }
      for (let j = 0; j < 5; j++) box(-26 + j * 10, -50, 5, 17, 2, N)
    })
  }
  function sky(t) {
    box(-660, -380, 1320, 760, 0, N)
    let a = g.createRadialGradient(100 * Math.sin(t * 0.5), 490, 5, 0, 410, 790)
    ;[O, '#875343', '#293f60', N].forEach((c, i) => a.addColorStop([0, 0.27, 0.55, 1][i], c))
    box(-660, -380, 1320, 760, 0, a)
    for (let i = 0; i < 95; i++)
      box(((i * 367 + t * 13) % 1300) - 650, 340 - ((i * 159 + t * 9) % 680), 2, 2, 1, '#ffffff33')
  }
  function card(x, y, w, h, c) {
    g.shadowColor = '#03152e44'
    g.shadowBlur = 40
    g.shadowOffsetY = 15
    box(x, y, w, h, 18, c)
    g.shadowColor = 'transparent'
  }
  function frame(t) {
    let b = t / 1.342
    g.setTransform(1.5, 0, 0, 1.5, 960, 540)
    sky(t)
    let cuts = [0, 2, 3, 5, 7, 10, 12, 14, 16, 19],
      i = cuts.findLastIndex((v) => v <= b),
      u = b - cuts[i],
      l = cuts[i + 1] - b
    let k = s((0.24 - l) / 0.24)
    group(0, 0, 1 + 0.03 * u + 0.16 * k, 0.012 * k, () => {
      if (i === 0) {
        rise(copy[0], -235, -65, 119, u + 0.18)
        rise(copy[1], -241, 59, 119, u - 0.45, O)
        line(95, 214, 515, 214, W, 2)
        lift(311, 213, 1.07, u * 0.9)
        for (let j = 0; j < 2; j++)
          group(-353 + 239 * j, 192, e((u - 0.15 - j * 0.31) * 3), 0, () => {
            box(-109, -29, 218, 58, 12, W)
            txt(['Oak St  /  8 AM', 'Miller  /  8 AM'][j], 0, 0, 23, N)
          })
      }
      if (i === 1) {
        box(-750, -420, 1500, 840, 0, O)
        rise(copy[2], 0, 0, 128, u + 0.08, N)
      }
      if (i === 2) {
        rise('Meet', 0, -132, 58, u)
        group(0, 0, 0.75 + 0.25 * e(u * 2), 0, () => logo(0, 0, 760))
        rise('Your AI operations manager', 0, 140, 48, u - 0.35)
      }
      if (i === 3 || i === 5) {
        let yes = i === 5
        let z = 1.06 + (yes ? 1.11 : 0.68) * s(u * 1.24),
          x = yes ? 390 : 545,
          y = yes ? 302 : 174
        group(0, 0, z, 0, () => {
          let X = -470 + (470 - x) * s(u),
            Y = -249 + (249 - y) * s(u)
          card(X, Y, 940, 500, W)
          g.clip()
          g.drawImage(img[yes ? 2 : 1], X, Y, 940, 500)
          if (!yes) box(X + 216, Y + 174, 111 * e((u - 0.45) * 2), 19, 4, '#ff681b40')
          else box(X + 205, Y + 329, 385 * e((u - 0.56) * 2), 17, 3, '#ff681b38')
        })
      }
      if (i === 3 || i === 5)
        group(0, i === 5 ? 232 : -254, e(u * 3), 0, () => {
          box(-255, -37, 510, 74, 37, N)
          txt(i === 3 ? 'Stuart finds a new slot.' : 'You approve. Stuart rebooks.', 0, 0, 32, W)
        })
      if (i === 4) {
        box(-770, -480, 1540, 960, 0, W)
        rise('One lift. Both jobs.', 0, -210, 76, u + 0.12, N)
        for (let j = 0; j < 6; j++) {
          let x = -335 + 151 * j
          line(x, -105, x, 170, '#d4dce1')
          txt(['8 AM', '9', '10', '11', '12', '1 PM'][j], x, -127, 21, N)
        }
        let move = s((u - 0.63) / 0.73)
        for (let j = 0; j < 2; j++) {
          let y = -50 + 126 * j
          txt(['Oak St', 'Miller'][j], -371, y, 32, N, 700, 'right')
          group(-333 + j * move * 755, y, e((u + 0.2 - j * 0.2) * 3), 0, () => {
            box(0, -34, j ? 134 : 354, 68, 14, j ? O : N)
            txt(j ? (move > 0.5 ? '1 PM' : '8 AM') : '8 AM', 67, 0, 28, j ? N : W)
          })
        }
        for (let j = 0; j < 25 * move; j++) box(23 + j * 15, -52 + 126 * s(j / 25), 7, 7, 4, O)
        lift(91 + 213 * move, 181, 0.43, 1 - move)
        rise('Within Miller’s noon–4 PM window', 0, 237, 30, u - 1.24, N)
      }
      if (i === 6) {
        rise('Backup rental canceled.', 0, -178, 50, u)
        txt('$185', 0, 4, 249)
        group(0, 2, 1, -0.17, () => box(-315, 0, 630 * e((u - 0.48) * 2), 17, 8, O))
        rise('Both appointments kept.', 0, 181, 46, u - 0.8)
      }
      if (i === 7) {
        let words = ['Schedules.', 'Calls.', 'Follow-ups.']
        for (let j = 0; j < 3; j++)
          rise(
            words[j],
            0,
            -129 + j * 126,
            117,
            u - j * 0.45,
            u >= j * 0.45 && u < (j + 1) * 0.45 + 0.18 ? O : W,
          )
      }
      if (i === 8) {
        group(0, -65, 0.84 + 0.16 * e(u * 2), 0, () => logo(0, 0, 760))
        rise('Hire Stuart for your home service business.', 0, 71, 36, u - 0.22)
        group(0, 169, e((u - 0.48) * 2.7), 0, () => {
          box(-156, -36, 312, 72, 36, W)
          txt('trystuart.com   ↗', 0, 0, 31, N)
        })
      }
    })
    for (let cut of [2, 5, 10, 14]) {
      let a = (b - cut + 0.115) / 0.23
      if (a > 0 && a < 1)
        group(-1100 + 2200 * s(a), 0, 1, 0.22, () => {
          box(-305, -580, 610, 1160, 0, O)
          box(-321, -580, 19, 1160, 0, W)
        })
    }
    return cv
  }

  return frame
}
