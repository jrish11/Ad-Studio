import { renderJR } from './signature.js'
export function create({ img, copy, jr }) {
  const cv = document.createElement('canvas')
  cv.width = 1920
  cv.height = 1080
  let c = cv.getContext('2d', { alpha: false })
  const O = '#55b8ff',
    D = '#091525',
    W = '#fffefa',
    A = '#a4b5c8',
    G = '#09765e',
    B = '#4562cd',
    pi = Math.PI,
    T = pi * 2,
    { sin, cos, abs, max, min, exp, pow } = Math
  const q = (x) => min(1, max(x, 0)),
    s = (x) => q(x) ** 2 * (3 - 2 * q(x)),
    e = (x) => 1 - (1 - q(x)) ** 4,
    back = (x) => 1 + 2.4 * (q(x) - 1) ** 3 + 1.4 * (q(x) - 1) ** 2,
    mix = (a, b, k) => a + (b - a) * k,
    rand = (i) => (((sin(i * 91.391 + 7.32) * 34236) % 1) + 1) % 1
  function at(x, y, z, r, f, a = 1) {
    if (z <= 0 || a <= 0) return
    c.save()
    c.translate(x, y)
    c.scale(z, z)
    c.rotate(r)
    c.globalAlpha *= q(a)
    f()
    c.restore()
  }
  function rect(x, y, w, h, r, col) {
    c.beginPath()
    c.roundRect(x, y, w, h, r)
    c.fillStyle = col
    c.fill()
  }
  function border(x, y, w, h, r, col, l = 1) {
    c.beginPath()
    c.roundRect(x, y, w, h, r)
    c.strokeStyle = col
    c.lineWidth = l
    c.stroke()
  }
  function dot(x, y, r, col) {
    c.beginPath()
    c.arc(x, y, r, 0, T)
    c.fillStyle = col
    c.fill()
  }
  function line(x, y, X, Y, col, w = 2) {
    c.beginPath()
    c.moveTo(x, y)
    c.lineTo(X, Y)
    c.lineWidth = w
    c.strokeStyle = col
    c.stroke()
  }
  function poly(a, col) {
    c.beginPath()
    for (let i = 0; i < a.length; i += 2) c.lineTo(a[i], a[i + 1])
    c.closePath()
    c.fillStyle = col
    c.fill()
  }
  function grad(x, y, X, Y, ...l) {
    let g = c.createLinearGradient(x, y, X, Y)
    l.forEach((v, i) => g.addColorStop(i / (l.length - 1), v))
    return g
  }
  function halo(x, y, r, col) {
    let g = c.createRadialGradient(x, y, 0, x, y, r)
    g.addColorStop(0, col)
    g.addColorStop(1, col.slice(0, 7) + '00')
    rect(x - r, y - r, 2 * r, 2 * r, 0, g)
  }
  function type(a, x, y, h, col = W, w = 700, al = 'center', ls = -0.047) {
    c.font = w + ' ' + h + 'px Grotesk,Arial'
    c.letterSpacing = h * ls + 'px'
    c.fillStyle = col
    c.textAlign = al
    c.textBaseline = 'middle'
    c.fillText(a, x, y, copy.includes(a) ? 575 : 2400)
    return c.measureText(a).width
  }
  function roll(a, x, y, h, u, col = W, al = 'center') {
    c.save()
    c.beginPath()
    c.rect(-1800, y - h * 0.63, 3600, h * 1.3)
    c.clip()
    type(a, x, y + h * 1.34 * (1 - e(u / 0.44)), h, col, 700, al)
    c.restore()
  }
  function pill(a, x, y, w, h, bg, col, sz = h * 0.44) {
    rect(x - w / 2, y - h / 2, w, h, h / 2, bg)
    type(a, x, y, sz, col)
  }
  function card(x, y, w, h, r, col = W) {
    c.save()
    c.shadowColor = '#06193035'
    c.shadowBlur = 44
    c.shadowOffsetY = 19
    rect(x, y, w, h, r, col)
    c.restore()
  }
  function tick(x, y, k = 1, col = W) {
    line(x - 9 * k, y, x - 3 * k, y + 6 * k, col, 3 * k)
    line(x - 3 * k, y + 6 * k, x + 10 * k, y - 8 * k, col, 3 * k)
  }
  function mouse(x, y, k, t) {
    at(x, y, k * (1 - 0.2 * exp(-abs(t) * 31)), -0.22, () => {
      let path = new Path2D('M0 0L3 44L14 34L23 54L31 50L22 31L38 30Z')
      c.strokeStyle = W
      c.lineWidth = 5
      c.stroke(path)
      c.fillStyle = D
      c.fill(path)
    })
    if (t >= 0 && t < 0.35)
      at(x, y, e(t / 0.35), 0, () => border(-34, -34, 68, 68, 36, O, 3), 1 - t / 0.35)
  }
  function wave(t, x, y, w, h, col) {
    let n = 53
    for (let i = 0; i < n; i++) {
      let f = i / n,
        v =
          h *
          (0.08 +
            0.92 *
              sin(pi * f) ** 2 *
              (0.42 + 0.28 * sin(f * 11 - t * 14) + 0.3 * cos(t * 8 - f * 22)) *
              (0.22 + 0.78 * abs(sin(i * 313 + t * 9))))
      rect(x + w * (f - 0.5), y - v / 2, w * 0.011, v, 8, col)
    }
  }
  const ink = '#112f54',
    ice = '#c6ebff',
    blue = '#1476bf',
    dark = '#06132e',
    light = '#eaf6ff'
  function icon(x, y, w) {
    c.drawImage(img[0], x - w / 2, y - w / 2, w, w)
  }
  function title(x, y, z, col) {
    at(x, y, z, 0, () => {
      icon(-164, -1, 125)
      c.font = 'bold 125px Georgia'
      c.textBaseline = 'middle'
      c.letterSpacing = '-9px'
      c.textAlign = 'left'
      c.fillStyle = col
      c.fillText('Theto', -90, 5)
    })
  }
  function stars(t) {
    rect(
      -1800,
      -900,
      3600,
      1800,
      0,
      grad(0, -370, 0, 363, '#020924', '#0a2452', '#1c5ca3', '#81cfff'),
    )
    halo(320, 120, 578, '#70bfff68')
    for (let i = 0; i < 265; i++) {
      let x = rand(i) * 1880 - 900 - 6 * t,
        y = rand(i + 370) * 601 - 372
      at(
        x,
        y,
        0.32 + rand(i + 123),
        0,
        () => {
          dot(0, 0, 1.1, W)
          if (i % 20 === 0) {
            line(-4, 0, 4, 0, W, 1)
            line(0, -4, 0, 4, W, 1)
          }
        },
        0.66 + 0.32 * sin(4 * t + 7 * i),
      )
    }
    for (let i = 0; i < 3; i++) {
      let p = (t * 0.46 + i * 0.34) % 1,
        x = 642 - 1488 * p,
        y = -416 + 419 * p
      line(x, y, x + 152, y - 42, grad(x, y, x + 152, y - 42, '#dcf8ff', '#7dd6ff00'), 1.7)
    }
  }
  function sky(t) {
    let w = 1530 + 26 * sin(t * 0.6)
    c.drawImage(img[1], -w * 0.5 + 65 * sin(t * 0.62), -w * 0.43 + 54 + 33 * sin(0.6 * t), w, w)
    rect(-740, -390, 1480, 780, 0, grad(0, -360, 0, 360, '#243d5d36', '#c2e6ff0f'))
  }
  function park(t, day) {
    if (!day) {
      stars(t)
      halo(483, -195, 171, '#baecff82')
      dot(483, -195, 48, grad(477, -253, 506, -145, W, '#8bc4ff'))
    } else sky(t)
    for (let j = 0; j < 3; j++) {
      let col = day ? ['#659cca', '#4480b6', '#1a5793'][j] : ['#254886', '#13366c', '#0a214e'][j]
      c.beginPath()
      c.moveTo(-940, 520)
      for (let i = -46; i < 47; i++) {
        let x = i * 20,
          y = 120 + j * 60 + 52 * sin(i * 0.16 + j * 4 + t * 0.1) + 30 * rand(19 * j + i)
        c.lineTo(x, y)
      }
      c.lineTo(940, 520)
      c.fillStyle = col
      c.fill()
    }
    at(
      -354 - 10 * t,
      150,
      1,
      0,
      () => {
        let main = day ? '#234f79' : '#0e2049'
        for (let j of [-1, 1]) line(0, 0, j * 69, 221, main, 14)
        for (let r of [138, 145]) border(-r, -r, 2 * r, 2 * r, 168, main, 5)
        for (let j = 0; j < 18; j++) {
          let a = t * 0.18 + (j * T) / 18,
            x = 142 * sin(a),
            y = 142 * cos(a)
          line(0, 0, x, y, main, 3)
          line(x, y, x, y + 12, main)
          rect(x - 10, y + 10, 20, 16, 5, main)
          rect(x - 7, y + 12, 14, 7, 3, ice)
          if (!day) halo(x, y + 17, 16, '#72dfff8a')
          dot(x, y, 2, ice)
        }
        dot(0, 0, 17, main)
        dot(0, 0, 10, ice)
      },
      0.8,
    )
    for (let j = 0; j < 56; j++) {
      let x = j * 32 - 912,
        y = 320 - 97 * rand(j + 2)
      rect(x, y, 37, 195, 0, day ? '#143e69' : '#051534')
      for (let i = 0; i < 6; i++)
        if (rand(j * 13 + i) > 0.4)
          rect(x + 4 + (i % 3) * 10, y + 9 + 14 * Math.floor(i / 3), 5, 6, 1, ice)
    }
  }
  const path = [],
    R = 180,
    X = 163,
    Y = 60
  function pts(x, y) {
    let last = path.at(-1),
      d = last ? Math.hypot(x - last.x, y - last.y) : 0,
      ang = last ? Math.atan2(y - last.y, x - last.x) : 0.23
    path.push({
      x,
      y,
      ang,
      t: last ? last.t + d / Math.sqrt(max(0.001, (y + last.y) / 2 + 210)) : 0,
    })
  }
  for (let j = 0; j <= 420; j++) {
    let f = j / 420,
      b = 1 - f
    pts(
      -502 * b ** 3 - 3 * 353 * f * b * b - 3 * 355 * f * f * b + X * f ** 3,
      -210 * b ** 3 - 3 * 182 * f * b * b + 720 * f * f * b + 240 * f ** 3,
    )
  }
  for (let i = 1; i <= 640; i++) {
    let a = (i * T) / 640
    pts(X + R * sin(a), Y + R * cos(a))
  }
  for (let i = 1; i <= 250; i++) pts(X + 4 * i, 240)
  const peak = path[740].t,
    exit = path[1060].t
  function index(f) {
    let lo = 0,
      hi = path.length - 1
    while (lo + 1 < hi) {
      let k = (lo + hi) >> 1
      if (path[k].t < f) lo = k
      else hi = k
    }
    return hi
  }
  function track(a, b, offset, col, w) {
    c.beginPath()
    for (let i = a; i <= b; i++) {
      let p = path[i]
      c.lineTo(p.x - sin(p.ang) * offset, p.y + cos(p.ang) * offset)
    }
    c.strokeStyle = col
    c.lineWidth = w
    c.stroke()
  }
  function wagon(p, z, day) {
    at(p.x, p.y, z, p.ang, () => {
      for (let j of [-1, 1]) {
        dot(21 * j, -8, 9, '#021430')
        dot(21 * j, -8, 4, W)
      }
      rect(-33, -42, 18, 28, 9, ink)
      rect(-4, -36, 15, 26, 6, ink)
      rect(-39, -32, 78, 21, 9, grad(0, -32, 0, -10, W, '#8ee0ff', '#2588ec'))
      rect(-34, -26, 57, 4, 2, ink)
      rect(29, -27, 10, 9, 4, W)
      if (!day) halo(36, -22, 37, '#a6f5ffbd')
    })
  }
  function ride(f, t, day) {
    let i = index(f),
      col = day ? '#153765' : '#040c24'
    for (let j = 0; j < 410; j += 42) {
      let p = path[j],
        n = path[j + 42]
      line(p.x, p.y, p.x, 530, col, 9)
      line(p.x, p.y + 85, n.x, n.y + 14, col, 6)
    }
    for (let j of [-1, 1]) {
      line(X + 124 * j, Y + 125, X + 244 * j, 480, col, 12)
      line(X + 124 * j, Y + 125, X - 150 * j, 437, col, 6)
    }
    for (let j = 165; j < 1060; j += 10) {
      let p = path[j]
      at(p.x, p.y, 1, p.ang, () => {
        line(0, 2, 0, 21, col, 4)
      })
    }
    for (let off of [18, 1]) {
      track(0, 1310, off, col, off ? 10 : 6)
      track(0, 1310, off - 4, off > 2 ? '#2b66ab' : ice, off > 2 ? 3 : 4)
    }
    if (!day) {
      track(0, 1310, 0, '#66d5ff4d', 16)
      track(0, 1310, -3, '#a4f3ff', 3)
    }
    for (let j = 0; j < 9; j++)
      track(
        index(f - (9 - j) * 1.75),
        index(f - (8 - j) * 1.75),
        -9,
        'rgba(89,201,255,' + (0.06 + j * 0.074) + ')',
        9,
      )
    wagon(path[i], 1, day)
  }
  function start(t) {
    let u = 1.49 * (1 - (1 - q(t / 1.49)) ** 1.36),
      f = peak * (0.31 + (0.69 * u) / 1.49),
      pt = path[index(f)],
      k = s((t - 0.47) / 1.13),
      end = s((t - 2.74) / 0.52)
    park(t, false)
    let z = 1.44 + 0.23 * e(t / 0.55) - 0.65 * k + 1.43 * end
    at(
      mix(-pt.x * z, 91, k) - 343 * end,
      mix(-pt.y * z, 20, k) + 240 * end,
      z,
      -0.073 * (1 - k),
      () => ride(f, t, false),
    )
    at(
      -298 - 420 * end,
      -127,
      1,
      0,
      () => {
        halo(0, -42, 392, '#06142ce6')
        c.shadowColor = '#02112f'
        c.shadowBlur = 14
        at(0, -124, back((t - 1.04) / 0.34), 0, () => {
          rect(-192, -24, 384, 48, 24, '#cef0ff')
          type('11:48 PM     /     AP PHYSICS', 0, 0, 19, ink, 700, 'center', 0.05)
        })
        roll(copy[0], 0, -37, 80, t - 1.23)
        roll(copy[1], 0, 51, 80, t - 1.53, ice)
      },
      (1 - end) * e((t - 0.8) / 0.6),
    )
    if (t > 1.4) {
      let a = e((t - 1.4) / 0.46)
      at(
        252,
        -68,
        1,
        0,
        () => {
          let r = 65 + 15 * sin(t * 4)
          border(-r, -r, 2 * r, 2 * r, r, ice, 2)
          type('?', 0, 113, 63, W)
        },
        a * (1 - end),
      )
    }
  }
  function formula(a, x, y, h, col) {
    c.fillStyle = col
    c.font = 'italic ' + h + 'px Georgia'
    c.textBaseline = 'middle'
    c.textAlign = 'center'
    c.letterSpacing = '0px'
    c.fillText(a, x, y)
  }
  function sketch(f, done = false) {
    let i = Math.round(mix(0, 740, e(f)))
    track(0, Math.min(1060, Math.floor(1060 * e(f * 1.65))), 0, ink, 8)
    if (f > 0.17) {
      line(-502, -208, -502, 240, O, 5)
      line(-520, -208, -483, -208, O, 5)
      line(-520, 240, -483, 240, O, 5)
      formula('h', -541, 21, 56, ink)
    }
    if (f > 0.4) {
      dot(X, Y, 7, ink)
      line(X, Y, X + R, Y, blue, 5)
      formula('R', X + R / 2, Y - 38, 49, blue)
    }
    if (done) {
      let k = e((f - 1) / 0.25)
      at(X, -79, k, 0, () => {
        line(0, 3, 0, 96, blue, 7)
        poly([-15, 84, 0, 111, 15, 84], blue)
        formula('mg', -60, 53, 43, blue)
      })
    }
    wagon(path[i], 1.16, true)
  }
  function question(t) {
    let u = t - 3.13,
      p = s((u - 0.96) / 0.47),
      v = s((u - 1.92) / 0.61)
    stars(t * 0.45)
    at(-285 * p, 0, (1 - 0.34 * p) * (1 - v), -0.06 * (1 - p), () => {
      for (let i = 2; i >= 0; i--)
        at(0, 0, 1, i * 0.048 * (1 - p), () => {
          card(-417, -267, 834, 534, 29, i ? '#c4dffc' : W)
        })
      type('AP PHYSICS     /     ENERGY', 0, -205, 19, blue, 700, 'center', 0.14)
      type('How high must the cart start?', 0, -143, 47, ink)
      at(19, 18, 0.54, 0, () => sketch(1))
      type('From rest   ·   No friction   ·   Circular loop', 0, 212, 23, ink, 500)
    })
    at(308, 0, p * (1 - v), 0, () => {
      icon(0, -132, 146)
      roll('Ask Theto.', 0, 10, 75, u - 0.99)
      wave(t, 0, 131, 494, 115, ice)
    })
    at(
      0,
      582 * (1 - v),
      1,
      0,
      () => {
        card(-529, -239, 1058, 478, 45, '#f1f9ff')
        icon(-393, -133, 87)
        type('Theto', -326, -131, 46, ink, 700, 'left')
        pill('AI tutor', 332, -130, 181, 54, '#d2ecff', blue, 26)
        roll('“Why isn’t 2R enough?”', 0, 0, 83, u - 2.27, ink)
        wave(t, 0, 130, 739, 119, blue)
      },
      v,
    )
  }
  function write(a, x, y, h, u, col = ink, math = false) {
    if (u < 0) return
    c.save()
    c.beginPath()
    let w = h * a.length * 0.67
    c.rect(x - w / 2 - 40, y - h, (w + 80) * e(u / 0.92), h * 2)
    c.clip()
    if (math) formula(a, x, y, h, col)
    else type(a, x, y, h, col)
    c.restore()
  }
  function whiteboard(t) {
    let u = t - 7.42,
      p = s((u - 1.03) / 0.65),
      jump = s((u - 4.81) / 0.52),
      z = 1 + 0.455 * p + 0.018 * jump
    sky(t)
    at(
      276 * p,
      -9 * p - 4 * jump,
      z * (0.77 + 0.23 * e(u / 0.5)),
      -0.04 * (1 - e(u / 0.54)),
      () => {
        c.drawImage(img[5], -640, -360, 1280, 720)
        at(-191, 29, 1, 0, () => {
          if (jump < 0.5) roll('At the top, you still need speed.', 0, -210, 37, u - 0.17, ink)
          else roll('2R for height. Another ½R for speed.', 0, -210, 36, u - 5.04, ink)
          let f = q((u - 0.48) / 2.02) * 1.38
          at(85 - 215 * jump, -56 + 45 * jump, 0.48 - 0.105 * jump, 0, () => sketch(f, true))
          if (!jump) {
            at(0, 0, 1, 0, () => {
              write('At the limit, gravity does it alone.', 0, 104, 29, u - 2.26, blue)
              write('mg = mv² / R', -123, 165, 36, u - 2.89, ink, true)
              at(152, 165, back((u - 3.53) / 0.4), 0, () => {
                rect(-115, -34, 230, 68, 19, '#ccecff')
                formula('v² = gR', 0, 0, 38, ink)
              })
            })
          }
          if (jump > 0) {
            at(
              177,
              0,
              1,
              0,
              () => {
                roll('Conserve energy', 0, -123, 29, u - 4.92, blue)
                write('mgh = mg(2R) + ½mv²', 0, -47, 29, u - 5.23, ink, true)
                write('h = 2R + ½R', 0, 22, 36, u - 5.89, ink, true)
                at(0, 110, back((u - 6.49) / 0.35), 0, () => {
                  rect(-155, -43, 310, 86, 23, '#c7eaff')
                  formula('h = 2.5R', 0, 0, 49, ink)
                })
              },
              jump,
            )
            at(-182, 151, 1, 0, () => {
              write('Minimum height', 0, -15, 24, u - 6.75, blue)
              write('to stay on the track', 0, 17, 22, u - 6.95, ink)
            })
          }
        })
      },
    )
  }
  function reveal(t) {
    let u = t - 16.37,
      f = (exit * (u - 0.07)) / 1.99
    park(u, true)
    at(0, 0, 1, 0, () => ride(f, t, true))
    at(-372, -274, back((u + 0.11) / 0.45), 0, () => {
      card(-161, -47, 322, 94, 31)
      type('h = 2.5R', 0, 0, 57, ink)
    })
    let k = e((u - 1.73) / 0.55)
    at(102, -274, k, 0, () => {
      card(-196, -51, 392, 102, 51, ink)
      tick(-136, 1, 2.1, ice)
      type('Loop cleared.', 36, 0, 45, W)
    })
  }
  function brand(t) {
    let u = t - 19.1
    sky(t)
    rect(-670, -380, 1340, 760, 0, grad(0, -360, 0, 360, '#102c5966', '#13356318', '#90c5ff17'))
    at(0, -66, 0.75 + 0.25 * back(u / 0.52), 0, () => {
      c.shadowColor = '#06224660'
      c.shadowBlur = 28
      c.shadowOffsetY = 7
      title(0, 0, 1.51, W)
    })
    at(0, 108, back((u - 0.24) / 0.44), 0, () => {
      pill(copy[2], 0, 0, 624, 90, '#0b2b53eb', W, 45)
    })
  }
  function frame(t) {
    c.setTransform(1.5, 0, 0, 1.5, 960, 540)
    c.lineJoin = c.lineCap = 'round'
    if (t < 3.13) start(t)
    else if (t < 7.42) question(t)
    else if (t < 16.37) whiteboard(t)
    else if (t < 19.1) reveal(t)
    else brand(t)
    for (let cut of [3.13, 7.42, 12.52, 16.37, 19.1]) {
      let u = (t - cut + 0.172) / 0.344
      if (u > 0 && u < 1) {
        let x = mix(-1810, 1810, s(u))
        at(x, 0, 1, 0.22, () => {
          rect(-903, -680, 53, 1360, 18, blue)
          rect(-850, -680, 1700, 1360, 2, grad(-850, 0, 850, 0, ice, W, '#a2daff'))
          rect(850, -680, 82, 1360, 24, O)
        })
      }
    }
    c.globalAlpha = 0.028
    c.fillStyle = c.createPattern(img[2], 'repeat')
    c.fillRect(-650, -365, 1300, 730)
    c.globalAlpha = 1
    return cv
  }

  return (t) => {
    if (jr && t >= 21.8) return renderJR(t - 21.8, false)
    const result = frame(t)
    if (jr)
      for (const [start, x] of [
        [1.22, 36],
        [5.45, 1724],
      ]) {
        if (t >= start && t < start + 1.8) {
          c.resetTransform()
          c.drawImage(renderJR(t - start, true), x, 950)
        }
      }
    return result
  }
}
