import { renderJR } from './signature.js'
export function create({ img, copy, name, jr, credit }) {
  const cv = document.createElement('canvas')
  cv.width = 1920
  cv.height = 1080
  let c = cv.getContext('2d', { alpha: false })
  const O = '#ff6016',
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
    c.fillText(a, x, y)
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
  function logo(x, y, w) {
    c.drawImage(img[0], x - w / 2, y - w * 0.0855, w, w * 0.171)
  }
  function mark(x, y, w) {
    at(x, y, w / 64, 0, () => {
      rect(-32, -32, 64, 64, 14, grad(-25, -32, 20, 32, '#ff8d3d', O, '#f54906'))
      c.save()
      c.scale(0.139, 0.139)
      c.translate(-290, -325)
      c.fillStyle = W
      c.fill(
        new Path2D(
          'M405.1 276.5C393.1 278.9 377.9 277 365.5 277.1C335.8 277.4 306.2 277.1 276.5 277.1C266.5 277.1 256.5 277.1 246.5 277.1C242.7 277.1 237.9 276.7 237.1 281.5C236.5 284.9 236.3 300.9 238.4 303.1C241.6 306.2 249.4 304.6 253.5 304.6C268.1 304.7 282.8 304.3 297.5 304.2C312.5 304 327.5 304.1 342.5 303.8C351.6 303.6 362.2 302.1 371.1 304.5C378.7 306.5 385.6 312.9 391.8 317.7C396.5 321.4 404.3 325 406.8 330.7C408.8 335.2 408.1 340.7 408.1 345.5C408.1 354.5 408 363.5 407.9 372.5C407.8 382.4 408.5 397.8 404.4 406.8C401.9 412.1 396.8 415.4 392.4 418.9C387.1 423 381.2 429.1 374.8 431.4C365.6 434.5 344.1 432.4 333.6 432.5C302.9 432.7 272.2 432.4 241.5 432.6C231.5 432.6 221.5 432.5 211.5 432.5C206 432.5 200.1 433.2 194.7 431.6C188.5 429.8 180.4 421.5 175.4 417.1C173.2 415.3 170.7 413.7 169.6 410.9C168.1 407.2 168.7 402.4 168.6 398.5C168.6 390.4 167.6 381.1 169.5 373.3C189.8 373.3 210.2 373.3 230.5 373.3C231.5 375.1 232.5 377 233.5 378.8C241.4 380 249.6 379.4 257.5 379.4C273.8 379.4 290.2 379.3 306.5 379.3C312.8 379.4 319.2 379.3 325.5 379.3C328.4 379.3 332.3 379.9 335 378.4C339.1 376.2 338.1 359.4 336.5 355.4C330.6 351.6 310.2 353.6 302.5 353.6C274.2 353.6 245.8 353.7 217.5 353.7C209.7 353.7 200.3 355 192.8 352.7C187.1 350.9 182.2 345.5 177.9 341.6C174.9 338.9 171.3 336.4 169.9 332.5C168.1 328 168.9 322.3 168.9 317.5C168.8 307.8 168.8 298.2 168.8 288.5C168.8 279.8 168.9 271.2 168.8 262.5C168.8 258 168 252.7 169.9 248.5C173.2 241.3 187 233.8 193.4 228.9C197.9 225.4 202.2 221.3 207.6 219.1C217.6 215.1 239 217.2 250.5 217.1C278.2 217 305.8 217 333.5 217.1C344.2 217.2 354.8 217.1 365.5 217.1C372.5 217.1 380.4 216.8 387 219.5C392.4 221.7 403.7 230.5 405.4 236.1C407.4 242.5 406.1 250.8 406.1 257.5C406.2 263.4 407.3 271.1 405.1 276.5Z',
        ),
      )
      c.restore()
    })
  }
  function slack(x, y, w) {
    at(x, y, w / 48, 0, () => {
      for (let j = 0; j < 4; j++)
        at(0, 0, 1, (j * pi) / 2, () => {
          let col = ['#36c5f0', '#2eb67d', '#ecb22e', '#e01e5a'][j]
          rect(-23, -11, 22, 10, 6, col)
          dot(-6, -18, 5, col)
          rect(-6, -18, 5, 5, 0, col)
        })
    })
  }
  function tick(x, y, k = 1, col = W) {
    line(x - 9 * k, y, x - 3 * k, y + 6 * k, col, 3 * k)
    line(x - 3 * k, y + 6 * k, x + 10 * k, y - 8 * k, col, 3 * k)
  }
  function phone(x, y, w, col = W) {
    at(x, y, w / 24, 0, () => {
      c.fillStyle = col
      c.fill(
        new Path2D(
          'M3 1Q1 1 1 4C1 13 11 23 20 23Q23 23 23 20L23 17Q23 16 21 15L16 13Q15 13 13 16Q9 14 8 11Q11 9 11 8L9 3Q8 1 7 1Z',
        ),
      )
    })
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
  function bg(t) {
    rect(-900, -550, 1800, 1100, 0, grad(0, -380, 0, 440, '#040e20', '#192d4a', '#914832'))
    halo(300 * sin(t), 430, 610, '#ff682add')
    for (let i = 0; i < 60; i++)
      dot(
        rand(i) * 1450 - 720,
        ((rand(90 + i) * 1000 + 10 * t) % 1000) - 500,
        1.3 * rand(i + 35),
        '#fff9',
      )
  }
  function city(t, day = 0) {
    rect(
      -1300,
      -900,
      2600,
      1800,
      0,
      grad(0, -360, 0, 294, '#020b1d', '#0e2346', '#344d73', '#ed7145'),
    )
    at(
      0,
      0,
      1,
      0,
      () =>
        rect(
          -1300,
          -900,
          2600,
          1800,
          0,
          grad(0, -390, 0, 245, '#255084', '#8eb7da', '#ffcc95', '#ff812b'),
        ),
      day,
    )
    for (let j = 0; j < 175; j++)
      at(
        rand(j) * 1700 - 850 - t * 1.8,
        rand(j + 450) * 544 - 369,
        1,
        0,
        () => dot(0, 0, 0.4 + rand(j + 40), W),
        (0.55 + 0.4 * sin(t + j)) * (1 - day),
      )
    let sun = 207 - day * 175
    halo(343, sun, 350, '#ffb559a8')
    dot(343, sun, 83, '#ffdfac')
    for (let j = 0; j < 3; j++) {
      let y = 180 + j * 44
      for (let i = -1; i < 65; i++) {
        let x = i * 32 - 963 - ((t * (12 + j * 14)) % 128),
          h = 22 + rand((i % 4) + j * 50 + 4 * Math.floor(i / 4)) * 78 + 20 * sin(4 * i)
        let col = ['#374461', '#1b2944', '#0d1a2e'][j]
        rect(x, y - h, 35, h + 198, 0, col)
        for (let k = 0; k < 6; k++)
          if (rand(k + i * 13 + j * 391) > 0.58)
            rect(x + 4 + 7 * (k % 3), y - h + 9 + 9 * Math.floor(k / 3), 3, 5, 0, '#ffc585af')
      }
    }
    halo(323, 215, 351, '#f872374d')
    for (let i = -1; i < 13; i++)
      at(i * 201 - 1050 - t * 68, 320 + 24 * sin(i), 1, 0, () => {
        const f = '#081529'
        rect(-72, -102, 152, 182, 0, f)
        rect(36, -141, 18, 61, 0, f)
        poly([-93, -98, -4, -165, 101, -98], f)
        line(-93, -98, -4, -165, '#f29c7044', 3)
        for (let j = 0; j < 3; j++) {
          let x = -52 + j * 45,
            v = rand(i * 17 + j) > 0.5
          rect(x, -82, 19, 27, 1, v ? '#ffb777' : '#13233a')
          if (v) halo(x + 9, -69, 42, '#ff9b4430')
          line(x + 9, -82, x + 9, -55, f)
          line(x, -70, x + 18, -70, f)
        }
        for (let j = 0; j < 4; j++)
          poly([76 - j * 8, -121 + j * 32, 100, -188 + j * 31, 124 + j * 8, -121 + j * 32], f)
      })
    for (let i = -1; i < 5; i++) {
      let x = 761 * i - 508 - ((t * 180) % 761)
      rect(x, 1, 11, 380, 0, '#050e20')
      rect(x - 37, 28, 82, 6, 1, '#050e20')
      for (let j = 0; j < 2; j++) {
        c.beginPath()
        c.moveTo(x, 22 + 17 * j)
        c.quadraticCurveTo(x + 390, 113 + 47 * j, x + 761, 22 + 17 * j)
        c.strokeStyle = '#050e20'
        c.lineWidth = 2
        c.stroke()
      }
    }
    rect(-860, 296, 1720, 167, 0, '#050e20')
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
  function dial(u) {
    rect(-192, -392, 384, 784, 60, grad(-130, -370, 102, 382, '#495573', '#212d49', '#08182c'))
    c.clip()
    halo(80, -40, 290, '#fc70344a')
    rect(-58, -372, 116, 34, 18, '#030708')
    dot(39, -355, 6, '#172334')
    type('9:42', -121, -354, 17)
    rect(112, -361, 23, 12, 4, W)
    for (let j = 0; j < 4; j++) rect(82 + j * 6, -352 - j * 3, 4, 4 + j * 3, 1, W)
    type('INCOMING CALL', 0, -268, 14, '#e8eef9', 700, 'center', 0.12)
    type('Karen Wells', 0, -210, 45)
    type('Company line', 0, -161, 22, '#d8e0ee', 500)
    for (let i = 0; i < 3; i++) {
      let k = (u * 1.25 + i / 3) % 1
      at(
        0,
        6,
        1,
        0,
        () => border(-80 - k * 102, -80 - k * 102, 160 + k * 204, 160 + k * 204, 200, '#ffac79', 2),
        0.64 * (1 - k),
      )
    }
    dot(0, 6, 80, grad(0, -80, 0, 80, '#ffad78', O))
    type('KW', 0, 6, 56)
    for (let j of [-1, 1]) {
      dot(j * 94, 233, 41, j < 0 ? '#fb5144' : '#28c874')
      at(j * 94, 233, 1, j < 0 ? pi * 0.75 : 0, () => phone(-17, -17, 34))
      type(j < 0 ? 'Decline' : 'Accept', j * 94, 299, 18, W, 500)
    }
    rect(-62, 368, 124, 5, 3, W)
  }
  function device(x, y, z, r, turn, fn) {
    at(x, y, z, r, () => {
      c.transform(cos(turn), -0.15 * sin(turn), 0, 1, 0, 0)
      let a = 24 * Math.tan(turn)
      for (let j = 10; j >= 0; j--) {
        let X = -201 + (j * a) / 10
        rect(
          X,
          -401,
          402,
          802,
          68,
          grad(
            X,
            -400,
            X + 85,
            399,
            '#292f38',
            '#f3f7ff',
            '#515869',
            '#10151b',
            '#8796ad',
            '#fff',
            '#393c41',
          ),
        )
      }
      rect(-198, -398, 396, 796, 66, '#030405')
      fn()
    })
  }
  function bubble(x, y, w, h, a, col, bg, u, side = 1) {
    at(
      x,
      y + 55 * (1 - e(u / 0.3)),
      back(u / 0.34),
      0,
      () => {
        card(-w / 2, -h / 2, w, h, h * 0.41, bg)
        poly(
          [
            side * (w / 2 - 39),
            h / 2 - 6,
            side * (w / 2 + 4),
            h / 2 + 4,
            side * (w / 2 - 5),
            h / 2 - 32,
          ],
          bg,
        )
        type(a, 0, 0, h * 0.4, col)
      },
      e(u / 0.2),
    )
  }
  function closing(t, u) {
    bg(t)
    let k = e(u / 0.47)
    for (let i = 0; i < 6; i++)
      at(
        0,
        -65 + 550 * (1 - k) + i * 22 * (1 - k),
        0.9 + 0.1 * k,
        0,
        () => logo(0, 0, 726),
        i ? 0.45 * (1 - k) : 1,
      )
    roll(copy[2], 0, 68, 43, u - 0.2)
    at(0, 174, back((u - 0.42) / 0.42), 0, () => {
      pill('trystuart.com      ', 0, 0, 298, 68, W, D, 31)
      line(93, 7, 110, -10, D, 3)
      line(96, -10, 110, -10, D, 3)
      line(110, -10, 110, 4, D, 3)
    })
  }
  function callFilm(t) {
    if (t < 4.44) {
      let enter = s((t - 1.08) / 0.62),
        push = s((t - 2.78) / 0.69),
        end = s((t - 4.01) / 0.44)
      at(0, 0, 1 + 0.04 * t, 0, () => city(t))
      at(
        -750 * enter,
        -89,
        1 - 0.32 * enter,
        0,
        () => {
          for (let j = 0; j < 4; j++) {
            let x = [-327, -174, 46, 198][j]
            at(x, 0, 1, 0, () => {
              rect(-72, -109, 144, 218, 18, '#020813af')
              border(-72, -109, 144, 218, 18, '#b3d4fa4a')
              c.save()
              c.clip()
              let p = j === 3 ? s((t - 0.13) / 0.28) : 1
              type('0942'[j], 0, -218 * (1 - p), 183, W)
              if (j === 3 && p < 1) type('1', 0, 218 * p, 183, W)
              c.restore()
              line(-72, 0, 72, 0, '#081529', 2.4)
            })
          }
          for (let y of [-31, 31]) dot(-65, y, 12, O)
          type('PM', 345, 70, 55)
          type('NORTHSTAR   /   HOME SERVICES', 0, -166, 17, A, 700, 'center', 0.18)
        },
        1 - enter,
      )
      at(-249 - 740 * push, -94, 1, 0, () => {
        roll(copy[0], 0, -65, 108, t - 1.28)
        roll(copy[1], 0, 40, 108, t - 1.51)
        roll('Your phone isn’t.', 0, 119, 54, t - 2.09, '#ff9a5f')
      })
      let x = mix(1030, 344, enter) - 344 * push,
        scale = 0.74 + 0.26 * push + 0.79 * s((t - 3.42) / 0.53) + 9 * end
      device(
        x + sin(t * 54) * 2,
        10 - 189 * push - 228 * (scale - 1),
        scale,
        -0.52 * (1 - enter) + 0.11 * (1 - push) + 0.02 * sin(20 * t),
        1.13 * (1 - enter) + 0.41 * (1 - push),
        () => dial(t),
      )
      if (t > 3.82) {
        let k = s((t - 3.82) / 0.62)
        dot(163 * (1 - k), 200 * (1 - k), 925 * k, O)
        mark(163 * (1 - k), 200 * (1 - k), 145 * k)
      }
    } else if (t < 6.46) {
      bg(t)
      let u = t - 4.44
      let w = s((u - 0.74) / 0.42)
      at(
        0,
        0,
        1,
        0,
        () => {
          for (let j = 0; j < 3; j++) {
            let k = (u * 0.8 + j / 3) % 1
            at(
              0,
              0,
              1,
              0,
              () =>
                border(
                  -114 - k * 474,
                  -114 - k * 474,
                  228 + k * 948,
                  228 + k * 948,
                  680,
                  '#ff834c',
                  1.8,
                ),
              1 - k,
            )
          }
        },
        1 - w,
      )
      wave(t, 0, -41, 1170, 257 * (1 - w) + 68, O)
      at(
        -346 * w,
        -41 - 175 * w,
        1 - w * 0.34,
        0,
        () => {
          mark(0, 0, 156)
          roll('Stuart picks up.', 0, 151 * (1 - w) - 10 * w, 66, u + 0.08)
        },
        1 - w,
      )
      bubble(-52, -149, 815, 104, '“Our water heater’s leaking.”', D, W, u - 0.77, -1)
      bubble(110, 106, 667, 104, '“Can we come at 8 AM?”', D, '#ff975a', u - 1.35, 1)
    } else if (t < 8.99) {
      let u = t - 6.46,
        p = s((u - 0.06) / 0.29)
      bg(t)
      wave(t, 0, -41 - 116 * p, 1165, 68, O)
      bubble(-52, -149 - 156 * p, 815, 104, '“Our water heater’s leaking.”', D, W, 1, -1)
      bubble(110, 106 - 138 * p, 667, 104, '“Can we come at 8 AM?”', D, '#ff975a', 1)
      bubble(-192, 161, 352, 104, '“Yes, please.”', D, W, u - 0.32, -1)
      let k = e((u - 0.89) / 0.43)
      at(
        0,
        825 * (1 - k),
        1,
        -0.065 * (1 - k),
        () => {
          rect(-750, -408, 1500, 840, 0, W)
          roll('Tomorrow', 0, -190, 60, u - 0.88, D)
          let slide = s((u - 1.04) / 0.94)
          for (let j = -6; j < 11; j++) {
            let x = 179 * (j + 4 * (1 - slide)),
              a = 1 - q(abs(x) / 331)
            at(x, 0, 0.76 + 0.24 * a, 0, () => {
              rect(-84, -88, 168, 176, 26, j === 0 ? O : '#e8ebef')
              type(String(j + 8).padStart(2, '0'), 0, -18, 80, D)
              type(j >= 4 ? 'PM' : 'AM', 0, 49, 22, D)
            })
          }
          for (let i = -23; i <= 23; i++)
            line(i * 26, 129, i * 26, i % 6 === 0 ? 159 : 142, i === 0 ? O : A, i === 0 ? 5 : 2)
          poly([-9, 179, 9, 179, 0, 165], O)
          roll('Water heater repair', 0, 231, 34, u - 1.66, D)
        },
        1,
      )
    } else if (t < 12.52) {
      let u = t - 8.99,
        k = e(u / 0.54),
        p = s((u - 1.05) / 0.66)
      bg(t)
      for (let i = 0; i < 5; i++) {
        let r = 65 + ((u * 0.48 + i / 5) % 1) * 754
        border(-r, -r, 2 * r, 2 * r, 90, '#ffffff1a', 2)
      }
      at(-261 * p, 0, (0.29 + 0.71 * k) * (1 - 0.22 * p), -0.09 * (1 - k), () => {
        card(-366, -233, 732, 466, 31)
        c.drawImage(img[1], -315, -189, 47, 47)
        type('Jobber', -252, -166, 34, D, 700, 'left')
        pill('Scheduled', 237, -166, 158, 44, '#d7f3e4', G, 23)
        line(-315, -105, 315, -105, '#d7dfe5')
        roll('8:00 AM', -319, -17, 99, u - 0.09, D, 'left')
        type('Water heater repair', -313, 75, 43, D, 700, 'left')
        type('Karen Wells   /   Tomorrow', -312, 151, 30, '#536379', 500, 'left')
        at(243, -9, back((u - 0.41) / 0.32), 0, () => {
          dot(0, 0, 50, G)
          tick(0, 0, 2.5)
        })
      })
      at(
        344,
        474 * (1 - p),
        0.75 + 0.25 * p,
        0,
        () => {
          card(-188, -260, 376, 520, 52, '#0b111b')
          border(-188, -260, 376, 520, 52, '#8f9cac', 3)
          rect(-54, -241, 108, 27, 18, '#02050c')
          dot(0, -155, 33, '#7789a7')
          type('KW', 0, -155, 23)
          type('Karen Wells', 0, -99, 21)
          line(-180, -67, 180, -67, '#2a3544')
          type('Today  9:43 PM', 0, -35, 16, A)
          at(10, 62, back((u - 1.63) / 0.41), 0, () => {
            rect(-144, -58, 288, 116, 25, '#19854d')
            type('Hi Karen! We’ll be', -121, -21, 26, W, 500, 'left')
            type('there at 8 AM.', -121, 20, 26, W, 500, 'left')
          })
          at(70, 147, 1, 0, () => type('Delivered', 28, 0, 18, A), s((u - 2.07) / 0.2))
          rect(-59, 232, 118, 4, 4, W)
        },
        p,
      )
      roll('Booked.', -267, 252, 57, u - 1.34)
      roll('Confirmed.', 331, 316, 42, u - 2.19)
    } else if (t < 16.39) {
      let u = t - 12.52,
        k = s((u - 0.49) / 0.55)
      rect(-710, -430, 1420, 860, 0, grad(-540, -370, 620, 398, '#1a1231', '#592857', '#250f3c'))
      at(-465 * k, -230 * k, 2.95 - 2.45 * k, -0.51 * (1 - k), () => {
        rect(-70, -70, 140, 140, 31, W)
        slack(0, 0, 98)
      })
      at(
        62,
        -230,
        1,
        0,
        () => type('Northstar Home Services    /    # dispatch', -455, 0, 31, W, 700, 'left'),
        k,
      )
      at(
        0,
        410 * (1 - k),
        1,
        0,
        () => {
          card(-525, -160, 1050, 391, 24)
          mark(-436, -75, 81)
          type('Stuart', -376, -97, 36, D, 700, 'left')
          pill('APP', -232, -96, 65, 27, '#eceef2', '#465468', 17)
          type('9:43 PM', -180, -96, 23, '#637286', 500, 'left')
          roll('New job booked for 8 AM.', -376, -36, 49, u - 0.86, D, 'left')
          line(-372, 33, -372, 165, O, 6)
          ;[
            'Karen Wells   ·   Water heater leak',
            'Visit added to Jobber',
            'Confirmation sent by text',
          ].forEach((a, j) =>
            at(-338, 50 + j * 49, e((u - 1.25 - 0.24 * j) / 0.32), 0, () => {
              dot(0, 0, 13, G)
              tick(0, 0, 0.71)
              type(a, 30, 0, 28, D, 500, 'left')
            }),
          )
        },
        k,
      )
      at(381, 183, back((u - 2.48) / 0.37), 0, () => {
        pill('  Got it', 0, 0, 155, 53, '#eaf1fc', '#174d93', 24)
        tick(-43, 0, 1, '#174d93')
      })
      mouse(
        384 + 235 * (1 - e((u - 1.97) / 0.55)),
        192 + 342 * (1 - e((u - 1.97) / 0.55)),
        0.84,
        u - 2.5,
      )
    } else if (t < 19.12) {
      let u = t - 16.39
      city(u, e(u / 1.84))
      rect(-640, -360, 1280, 720, 0, grad(0, -344, 0, 192, '#040d22bb', '#0d162a00'))
      roll('You wake up', 0, -171, 106, u + 0.04)
      roll('to a booked job.', 0, -60, 105, u - 0.27)
      at(-1030 + u * 793, 305, 1.1, 0, () => {
        halo(170, -21, 118, '#ffbc6459')
        poly([-147, -102, 61, -102, 111, -44, 148, -36, 148, -4, -147, -4], W)
        poly([63, -92, 99, -45, 52, -45, 52, -92], D)
        rect(-147, -44, 14, 22, 4, O)
        rect(130, -34, 18, 12, 2, '#ffb967')
        for (let j of [-100, 99]) {
          dot(j, -5, 27, '#020814')
          dot(j, -5, 13, A)
          at(j, -5, 1, u * 29, () => line(-10, 0, 10, 0, D, 3))
        }
        logo(-43, -61, 153)
        line(-114, -112, 32, -112, '#142433', 9)
        line(-79, -109, -79, -101, D, 5)
      })
    } else closing(t, t - 19.12)
  }
  function finish(t, cuts) {
    for (let j of cuts) {
      let u = (t - j) / 0.27 + 0.5
      if (u <= 0 || u >= 1) continue
      let x = mix(-1370, 1370, s(u))
      at(x, 0, 1, 0.19, () => {
        rect(-590, -660, 1190, 1320, 10, O)
        rect(-622, -660, 21, 1320, 0, W)
        rect(600, -660, 150, 1320, 0, D)
      })
    }
    c.globalAlpha = 0.037
    c.fillStyle = c.createPattern(img[2], 'repeat')
    c.fillRect(-650, -365, 1300, 730)
    c.globalAlpha = 1
    return cv
  }
  function frame(t) {
    c.setTransform(1.5, 0, 0, 1.5, 960, 540)
    c.lineCap = c.lineJoin = 'round'
    callFilm(t)
    return finish(t, [8.99, 16.39, 19.12])
  }

  function appIcon(n, x, y, w) {
    at(x, y, w / 60, 0, () => {
      rect(-30, -30, 60, 60, 15, [W, '#19ba67', W, '#2d9b39', W, '#477ded'][n])
      if (n === 0) slack(0, 0, 43)
      if (n === 1) phone(-16, -16, 32)
      if (n === 2) {
        c.drawImage(img[1], -29, -29, 58, 58)
      }
      if (n === 3) type('qb', 0, -1, 38, W, 500)
      if (n === 4) {
        line(-20, -13, -20, 14, '#488cf4', 9)
        line(20, -13, 20, 14, '#32a852', 9)
        line(-20, -13, 0, 2, '#ea4335', 9)
        line(0, 2, 20, -13, '#ed4033', 9)
      }
      if (n === 5) {
        rect(-21, -20, 42, 40, 6, W)
        type('12', 0, 4, 27, B)
      }
    })
  }
  const items = [
    [1, 'Phone', '4 missed calls', 'Two new voicemails'],
    [0, 'Slack   /   #dispatch', 'Rosa’s running late.', 'Can someone move the Patel visit?'],
    [3, 'QuickBooks', 'Invoice #2341 overdue', 'Harbor Dental   ·   18 days late'],
    [2, 'Jobber', 'Two crews. One lift.', 'Thursday   ·   Schedule conflict'],
    [4, 'Gmail', 'Any update on my quote?', 'Tom Henderson   ·   Kitchen remodel'],
    [5, 'Calendar', 'Crew check-in in 5 min', 'Northstar Home Services'],
    [0, 'Slack   /   #sales', 'They want 10% off.', 'Can you approve the discount?'],
    [1, 'Phone', 'Karen Wells', 'Incoming call'],
    [0, 'Slack   /   #service', 'Do we have the parts?', 'Luis Romero   ·   3 new messages'],
    [2, 'Jobber', 'Visit needs a new time', 'Garcia inspection'],
    [4, 'Gmail', 'Missing PO number', 'Harbor Dental   ·   Accounts payable'],
    [3, 'QuickBooks', 'Payment reminder', 'Invoice #2341'],
    [1, 'Phone', 'Another missed call', 'New voicemail'],
  ]
  function alert(i, x, y, z, r, k) {
    let [n, label, title, msg] = items[i % items.length]
    at(x, y, z, r, () => {
      card(-283, -81, 566, 162, 27, '#fffffff7')
      border(-282, -80, 564, 160, 26, W, 2)
      appIcon(n, -218, 0, 76)
      type(label, -153, -45, 21, '#566273', 700, 'left')
      type('now', 238, -45, 19, '#6b7582', 500, 'right')
      type(title, -153, -3, 32, D, 700, 'left')
      type(msg, -153, 39, 21, '#344256', 500, 'left')
      if (k) {
        dot(-250, -35, 16, '#ed3f39')
        type(String(k), -250, -35, 18)
      }
    })
  }
  function desktop(t) {
    bg(t)
    for (let i = 0; i < 11; i++) {
      let y = 183 + 13 * i
      c.beginPath()
      c.moveTo(-705, y)
      c.bezierCurveTo(-250, 120 - i * 28, 136, 477 - i * 38, 760, -150 + i * 15)
      c.strokeStyle = '#ffffff16'
      c.lineWidth = 1.4
      c.stroke()
    }
    rect(-700, -360, 1400, 34, 0, '#0309138c')
    type('Northstar     File     Edit     View     Window', -601, -343, 15, W, 500, 'left', 0.002)
    type('Thu  9:01 AM', 595, -343, 15, W, 500, 'right', 0.01)
    rect(-259, 241, 518, 98, 27, '#fcfcff40')
    border(-259, 241, 518, 98, 27, '#fff6')
    for (let j = 0; j < 6; j++) {
      let a = max(0, t - 1.66 - j * 0.28)
      appIcon(j, (j - 2.5) * 83, 289 - 31 * abs(sin(10 * a)) * exp(-3 * a), 65)
      dot((j - 2.5) * 83, 331, 2, W)
    }
  }
  function grid(t) {
    rect(-820, -510, 1640, 1020, 0, '#f7f6f3')
    for (let j = -14; j <= 14; j++) {
      line(j * 64 + 9 * t, -460, j * 64 + 9 * t, 460, '#0a20310c', 1)
      line(-720, j * 64, 720, j * 64, '#0a20310c', 1)
    }
  }
  function problem(t) {
    let k = s((t - 1.28) / 0.53),
      out = s((t - 5.25) / 0.38)
    desktop(t)
    at(
      0,
      -33,
      1 - 0.43 * k,
      -0.035 * k,
      () => {
        roll(copy[0], 0, -55, 103, t + 0.14)
        roll(copy[1], 0, 62, 102, t - 0.66, '#ff9954')
      },
      1 - k * 0.84,
    )
    mouse(
      314 - 295 * s((t - 0.49) / 0.58) + 423 * s((t - 1.15) / 0.64),
      167 + 21 * sin(t * 4),
      1.34,
      t - 0.83,
    )
    let times = [
      1.65, 2.29, 2.84, 3.38, 3.89, 4.12, 4.29, 4.44, 4.59, 4.74, 4.84, 4.92, 5.03, 5.08, 5.14,
      5.21, 5.26,
    ]
    for (let i = 0; i < times.length; i++) {
      let a = t - times[i]
      if (a < 0) continue
      let f = e(a / (i < 4 ? 0.35 : 0.21)),
        prev = s((t - (times[i + 1] || 7)) / 0.31),
        pos = [
          [320, -219],
          [-311, 37],
          [296, 162],
          [-304, -178],
          [259, -35],
          [-245, 216],
        ][i % 6],
        x = mix(0, pos[0], prev),
        y = mix(-16, pos[1], prev)
      let z = mix(i < 4 ? 1.57 : 1.28, 0.93, prev) * (1 - 0.75 * (1 - f))
      if (i > 5) {
        x += 130 * sin(i * 54)
        y += 100 * cos(i * 31)
      }
      alert(
        i,
        x * (1 - out) + (1 - f) * 840 * (i % 2 ? 1 : -1),
        y * (1 - out) - 45 * (1 - f),
        z * (1 - out),
        0.22 * (1 - f) + prev * (rand(i) * 0.28 - 0.14) + out * 1.4,
        i === 0 ? 4 : i % 3 === 0 ? i + 1 : 0,
      )
    }
  }
  function driver(u) {
    grid(u)
    let p = s((u - 0.84) / 0.54)
    at(-300, -13, 1, 0, () => {
      roll('Crew', 0, -52, 102, u + 0.09, D)
      roll('delayed?', 0, 48, 101, u - 0.1, D)
    })
    at(259, 510 * (1 - e(u / 0.49)), 1, 0.12 * (1 - e(u / 0.62)), () => {
      card(-263, -245, 534, 490, 26)
      appIcon(2, -202, -188, 51)
      type('Today', -161, -188, 30, D, 700, 'left')
      pill('Jobber', 179, -188, 114, 39, '#e6f3da', '#346618', 20)
      for (let j = 0; j < 4; j++) {
        let y = -111 + 84 * j
        type(['1 PM', '1:30', '2 PM', '2:30'][j], -226, y + 36, 22, '#596577', 500, 'left')
        line(-146, y, 231, y, '#e2e7eb')
      }
      rect(-142, -106, 370, 74 + 83 * p, 12, '#fee7da')
      type('Rosa   /   Running late', -124, -71, 27, '#993914', 700, 'left')
      at(0, 168 * p, 1, -sin(p * pi) * 0.07, () => {
        card(-142, -21, 370, 71, 13, p > 0.7 ? G : D)
        type('Patel visit', -120, 15, 28, W, 700, 'left')
        if (p > 0.8) tick(193, 15, 1.32)
      })
    })
    at(-301, 171, back((u - 1.26) / 0.29), 0, () =>
      pill('New slot   ·   2:30 PM', 0, 0, 323, 57, D, W, 26),
    )
    mouse(
      433 + 386 * (1 - e((u - 0.23) / 0.61)) - 104 * p,
      11 + 166 * p + 371 * (1 - e((u - 0.23) / 0.61)),
      1.23,
      u - 0.84,
    )
  }
  function call(u) {
    bg(u)
    let p = s((u - 0.66) / 0.41)
    for (let i = 0; i < 4; i++) {
      let f = (i * 0.25 + u * 0.67) % 1
      at(
        -318,
        0,
        1,
        0,
        () => border(-75 - f * 355, -75 - f * 355, 150 + f * 710, 150 + f * 710, 522, O, 2),
        1 - f,
      )
    }
    at(-318, 0, 1.06 - 0.33 * p, 0.22 * (1 - p), () => {
      dot(0, 0, 106, '#1fba69')
      phone(-42, -43, 86)
    })
    at(-318, 0, back((u - 0.69) / 0.46), -0.14 * (1 - p), () => mark(0, 0, 181))
    roll('Phone', 226, -96, 105, u + 0.05)
    roll('ringing?', 225, 3, 105, u - 0.11)
    wave(u, 226, 130, 429, 133, O)
    at(-318, 166, back((u - 0.94) / 0.34), 0, () =>
      pill('Stuart answered', 0, 0, 307, 54, W, D, 26),
    )
  }
  function invoice(u) {
    grid(u)
    const k = e(u / 0.44),
      f = s((u - 0.81) / 0.5)
    at(-278, -9, 1, 0, () => {
      roll('Invoice', 0, -57, 94, u + 0.02, D)
      roll('overdue?', 0, 42, 94, u - 0.11, D)
      at(0, 159, back((u - 1.32) / 0.36), 0, () =>
        pill('Missing PO found', 0, 0, 310, 60, G, W, 27),
      )
    })
    at(280, 580 * (1 - k), 1, 0.18 * (1 - k) + 0.046 - 0.046 * f, () => {
      for (let j of [2, 1]) at(0, 0, 1, 0.082 * j, () => card(-223, -259, 446, 519, 13, '#e2e6ed'))
      card(-223, -259, 446, 519, 13, W)
      appIcon(3, -155, -190, 58)
      type('QuickBooks', -113, -190, 27, D, 700, 'left')
      type('INV  #2341', -184, -101, 44, D, 700, 'left')
      type('Harbor Dental', -183, -48, 29, D, 500, 'left')
      line(-183, -1, 183, -1, '#d6dce4')
      type('18 days overdue', -182, 45, 28, '#af361b', 700, 'left')
      for (let j = 0; j < 2; j++) rect(-181, 91 + j * 26, 327 - 89 * j, 10, 4, '#dae0ea')
      border(-186, 158, 364, 66, 9, '#ccd1db')
      type('PO number', -169, 190, 22, D, 500, 'left')
      if (f > 0.02) at(94, 191, back(f), 0, () => pill('PO-4812', 0, 0, 147, 41, '#e2f6ec', G, 23))
    })
    at(
      515 - 146 * f,
      246 - 56 * f,
      back((u - 0.57) / 0.38),
      -0.22,
      () => {
        halo(0, 0, 132, '#ff650039')
        border(-75, -75, 150, 150, 76, O, 11)
        line(55, 55, 135, 135, O, 17)
      },
      1 - s((u - 1.29) / 0.28),
    )
  }
  function approval(u) {
    bg(u)
    let k = e(u / 0.38),
      p = s((u - 0.86) / 0.24)
    at(0, 464 * (1 - k), 1, 0, () => {
      card(-486, -247, 972, 494, 24)
      rect(-486, -247, 972, 85, 24, '#231832')
      rect(-486, -197, 972, 35, 0, '#231832')
      slack(-429, -205, 42)
      type('# billing', -381, -205, 32, W, 700, 'left')
      mark(-413, -72, 74)
      type('Stuart', -350, -91, 34, D, 700, 'left')
      pill('APP', -219, -90, 60, 27, '#eef0f4', D, 17)
      roll('I found the PO on the work order.', -349, -25, 40, u - 0.07, D, 'left')
      roll('Add it and resend invoice #2341?', -349, 30, 40, u - 0.17, D, 'left')
      at(
        0,
        0,
        1,
        0,
        () => {
          rect(-351, 107, 280, 72, 13, G)
          type('Yes, resend it', -211, 143, 30)
          border(-51, 107, 255, 72, 13, '#aab2bf', 2)
          type('I’ll call them', 76, 143, 30, D)
        },
        1 - s(p * 2),
      )
      at(-200, 142, back((p - 0.5) * 2), 0, () => {
        dot(-129, 0, 22, G)
        tick(-129, 0)
        type('Invoice resent', -85, 0, 34, G, 700, 'left')
      })
    })
    mouse(
      295 - 465 * e((u - 0.12) / 0.77) + 627 * s((u - 1.04) / 0.49),
      453 - 297 * e((u - 0.12) / 0.77) + 350 * s((u - 1.04) / 0.49),
      1.38,
      u - 0.85,
    )
  }
  const overload = (t) => {
    c.setTransform(1.5, 0, 0, 1.5, 960, 540)
    c.lineCap = c.lineJoin = 'round'
    let cuts = [0, 5.57, 6.76, 8.83, 10.96, 13.08, 15.15, 17.45],
      j = cuts.findLastIndex((v) => v <= t),
      u = t - cuts[j],
      end = cuts[j + 1] - t
    let jump = 1 + 0.14 * s((0.2 - end) / 0.2) + 0.014 * sin(pi * q(u / 0.35))
    at(0, 0, j === 0 || j === 6 ? 1 : jump, 0, () => {
      if (!j) problem(t)
      if (j === 1) {
        rect(-980, -590, 1960, 1180, 0, O)
        at(0, 0, 0.42 + 0.58 * back(u / 0.44), 0, () => {
          type('Try', -352, -3, 121, D)
          c.filter = 'brightness(0)'
          logo(103, 0, 617)
        })
      }
      if (j === 2) driver(u)
      if (j === 3) call(u)
      if (j === 4) invoice(u)
      if (j === 5) approval(u)
      if (j === 6) closing(t, u)
    })
    return finish(t, [6.76, 13.08, 15.15])
  }

  const busy = name === 'Stuart-Overload'
  return (t) => {
    if (jr && t >= credit) return renderJR(t - credit, false, true)
    const result = busy ? overload(t) : frame(t)
    if (jr)
      for (const [start, x] of [
        [busy ? 0 : 1.5, 36],
        [busy ? 9 : 13.3, 1724],
      ]) {
        if (t >= start && t < start + 1.8) {
          c.resetTransform()
          c.drawImage(renderJR(t - start, true, true), x, 950)
        }
      }
    return result
  }
}
