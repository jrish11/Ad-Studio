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
      g.addColorStop(1, col.slice(0, 7) + '00')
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
  const ice = '#a5dcff',
    X = W / 2,
    Y = H / 2
  function glass(x, y, w, h, r) {
    shadow(
      () =>
        rect(
          x,
          y,
          w,
          h,
          r,
          grad(x, y, x + w * 0.25, y + h, ['#fffffffa', '#eff9fff5', '#cfebfff5']),
          '#ffffff',
          2,
        ),
      38,
      12,
      '#17578c40',
    )
  }
  function show(str, x, y, size, u, col = white, w = 500) {
    const k = out(u / 0.47)
    group(
      x,
      y + 22 * (1 - k),
      0.94 + 0.06 * k,
      0,
      () => {
        c.filter = k < 0.98 ? 'blur(' + 12 * (1 - k) + 'px)' : 'none'
        txt(str, 0, 0, size, col, w)
      },
      k,
    )
  }
  const bg = '#f5fbff',
    ocean = '#1574b9',
    deep = '#143657',
    pale = '#c0e5ff',
    frost = '#e1f3ff'
  function type(a, x, y, h = 78, col = deep, w = 500) {
    txt(a, x, y, h, col, w, 'center', 'Helvetica Neue', -0.06)
  }
  function soft(x, y, z, r, fn, a = 1) {
    group(x, y, z, r, () => shadow(fn, 26, 9, '#124d8429'), a)
  }
  function mark(x, y, z, r = 0) {
    group(x, y, z / 64, r, () => c.drawImage(app, -32, -32, 64, 64))
  }
  function stars(x, y, t, dist = 182) {
    if (t < 0 || t > 0.72) return
    for (let j = 0; j < 11; j++) {
      let a = (PI * 2 * j) / 11,
        d = dist * (0.51 + 0.63 * out(t / 0.71)) * (0.83 + 0.22 * sin(5 * j))
      group(x + d * cos(a), y + d * sin(a), sin((PI * t) / 0.72), a, () =>
        rect(-16, -4, 32, 8, 5, j % 2 ? blue : ocean),
      )
    }
  }
  function tri(t = 1) {
    group(-61, 49, 1, 0, () => {
      let d = 'M0 -99V0H132Z'
      c.fillStyle = frost
      c.fill(new Path2D(d))
      strokePath(d, ocean, 4, out(t * 2))
      strokePath('M0 -14H14V0', ocean, 3)
      type('3', -19, -49, 24)
      type('4', 66, 21, 24)
      type('?', 82, -68, 34, ocean, 700)
    })
  }
  function reel(t) {
    let u = t - 2.52
    let w = 1460 + 80 * cos(u)
    c.drawImage(photo, -80 + 52 * sin(u), -30 - u * 30, w, w)
    rect(0, 0, W, H, 0, grad(0, 0, 0, H, ['#1263ae77', '#126bb388', '#1374b7bf']))
    let a = s((u - 0.65) / 0.4) + s((u - 1.56) / 0.41)
    for (let [i, str] of ['limits', 'integrals', 'series'].entries()) {
      let d = i - a,
        k = abs(d)
      group(
        X,
        Y + d * 238 + 130 * (1 - out(u / 0.58)),
        1.025 - 0.19 * k,
        0,
        () => {
          if (k > 0.06) c.filter = 'blur(' + k * 9 + 'px)'
          type(str, 0, -3, 159, white, 500)
        },
        (1 - 0.67 * k) * out(u / 0.47),
      )
    }
  }
  function grid(u) {
    let m = out(u / 0.54),
      grab = s((u - 1.29) / 0.57),
      j = s((u - 2.46) / 0.43),
      w = 386 + 198 * grab + 325 * j
    let gx = 1022 - 24 * u,
      gy = 340 + 16 * cos(u * 3)
    let labels = [
      'x²',
      'Notes',
      '∑',
      'π',
      'Aa',
      'PDF',
      'Quiz',
      '3 : 4',
      '÷',
      '∫',
      'Δ',
      'Docs',
      'Bio',
      '√x',
      'θ',
      'Lab',
    ]
    for (let i = 0; i < 16; i++) {
      let col = i % 4,
        row = i >> 2
      let x = 139 + 336 * col + sin(u * 1.7 + row) * 30,
        y = 44 + 211 * row + cos(u * 2 + col) * 15
      let k = out((u - (i % 5) * 0.04) / 0.57)
      group(
        x,
        y,
        k * (1 + 0.14 * j),
        0,
        () => {
          rect(-157, -98, 314, 196, 35, i % 3 === 1 ? '#cfeaff' : '#deeffb')
          type(labels[i], 0, 0, 64, '#93bedd', 600)
        },
        0.94 - 0.48 * grab,
      )
    }
    let settle = out((u - 1.25) / 0.67),
      x = mix(gx, X - 9, settle),
      y = mix(gy, Y, settle) - 125 * sin(settle * PI)
    soft(X, Y, 0.75 + 0.25 * m, 0, () => rect(-w / 2, -65, w, 130, 68, '#ffffff', '#c1e1f8', 2))
    mark(X - w / 2 + 73, Y, 85, 0.31 * (1 - grab))
    if (grab > 0)
      group(X - w / 2 + 290, Y, grab, 0, () => {
        rect(-146, -40, 292, 80, 40, frost)
        type('Calc BC.pdf', 14, 0, 34, azure, 600)
        rect(-122, -19, 28, 38, 5, ocean)
        line(-116, -6, -100, -6, white, 2)
        line(-116, 1, -103, 1, white, 2)
      })
    if (j > 0) group(X + 168, Y, j, 0, () => type('Which endpoints?', 0, 0, 33), j)
    let press = sin(PI * s((u - 3.45) / 0.25))
    group(X + w / 2 - 69, Y, 1 - 0.15 * press, 0, () => {
      rect(-43, -43, 86, 86, 43, ocean)
      strokePath('M0 16V-16M-15 -2L0 -17L15 -2', white, 5)
    })
    soft(
      x,
      y,
      0.69 * (1 - grab) * m,
      0.08 * sin(u * 4) - 0.25 * sin(PI * grab),
      () => sheet(2),
      1 - grab,
    )
    let enter = out((u - 0.28) / 0.88),
      go = out((u - 2.61) / 0.91)
    let mx = mix(x + 24 + 440 * (1 - enter), X + w / 2 - 65, go),
      my = mix(y + 12 + 315 * (1 - enter), Y + 3, go) + 130 * sin(PI * go)
    cursor(mx, my, 1.36 - 0.28 * press)
    click(mx, my, (u - 3.54) * 3)
    stars(X, Y, u - 1.83, 142)
  }
  function math(a, x, y, z, col = navy) {
    txt(a, x, y, z, col, 500, 'center', 'Georgia', 0)
  }
  function sum(x, y, z) {
    group(x, y, z, 0, () => {
      math('Σ', -87, 1, 65)
      math('∞', -87, -46, 25)
      math('n = 1', -87, 44, 17)
      math('(x − 2)ⁿ', 34, -22, 35)
      line(-42, 0, 110, 0, navy, 2)
      math('n · 3ⁿ', 34, 24, 34)
    })
  }
  function sheet(u) {
    rect(-116, -143, 232, 286, 16, 'white', '#c1def4', 1.5)
    rect(-93, -118, 10, 10, 5, blue)
    txt('AP Calculus BC', -75, -111, 19, navy, 600, 'left')
    line(-92, -88, 92, -88, pale, 2)
    sum(0, -19, 0.85)
    type('Find the interval', 0, 70, 23)
    type('of convergence.', 0, 98, 23)
  }
  function solve(t) {
    let u = t - 11.27,
      a = out(u / 0.65),
      b = s((u - 0.48) / 0.82),
      d = s((u - 3) / 0.61),
      f = s((u - 5.48) / 0.53)
    let z = 0.83 + 0.11 * a + 0.46 * b + 0.01 * d - 0.025 * f,
      x = 680 - 204 * b,
      y = 382 + 22 * b + 13 * d
    group(X, Y + 420 * (1 - a), z, 0, () => {
      c.translate(-x, -y)
      rect(0, 0, 1360, 765, 26, bg)
      c.clip()
      c.drawImage(hyp, 0, 0, 1360, 765)
      group(478, 389, 1, 0, () => {
        let phase = s((u - 5.22) / 0.53)
        function anim(start, fn) {
          let k = out((u - start) / 0.47)
          group(0, 21 * (1 - k), 1, 0, fn, k)
        }
        function label(str, x, y, sz = 22, col = ocean) {
          txt(str, x, y, sz, col, 700, 'center', 'Helvetica Neue', -0.028)
        }
        function axis(y, start) {
          let k = out((u - start) / 0.56)
          line(-314, y, -314 + 628 * k, y, '#a4bed8', 2)
          if (k > 0.77) {
            for (let i = -1; i <= 5; i++) {
              let m = 81 * (i - 2)
              line(m, y - 6, m, y + 6, navy, 1.7)
              label(String(i).replace('-', '−'), m, y + 24, 17, navy)
            }
          }
          let w = out((u - start - 0.29) / 0.61)
          if (w > 0) {
            line(-243 * w, y, 243 * w, y, ocean, 6)
            for (let j of [-1, 1])
              rect(
                j * 243 * w - 8,
                y - 8,
                16,
                16,
                8,
                j < 0 && u > 9.49 ? ocean : '#f7fbff',
                ocean,
                3,
              )
          }
        }
        group(
          -780 * phase,
          0,
          1,
          0,
          () => {
            label('AP CALCULUS BC     /     POWER SERIES', 0, -181, 17)
            type('Find the interval of convergence.', 0, -136, 39, navy, 600)
            sum(-195, -19, 0.96)
            anim(1.21, () => {
              line(-43, -76, -43, 39, pale, 2)
              label('Ratio test', 150, -78)
              math('(|x − 2| / 3) · n/(n + 1)', 150, -39, 27)
              anim(1.83, () => math('→   |x − 2| / 3   <   1', 150, -2, 26))
            })
            anim(2.56, () => {
              math('|x − 2| < 3', 150, 39, 29)
              strokePath('M65 58 Q150 63 235 58', blue, 3, out((u - 2.58) * 3))
            })
            anim(3.1, () => math('−1 < x < 5', 0, 97, 35, navy))
            axis(153, 3.13)
            anim(4.02, () => {
              rect(-170, 204, 340, 39, 20, pale)
              label('Check both endpoints.', 0, 223, 22, navy)
            })
          },
          1 - phase,
        )
        group(
          780 * (1 - phase),
          0,
          1,
          0,
          () => {
            label('AP CALCULUS BC     /     ENDPOINTS', 0, -185, 17)
            type('Only one endpoint belongs.', 0, -138, 38, navy, 600)
            for (let i = 0; i < 2; i++)
              anim(5.55 + i * 1.41, () => {
                let x = i ? 174 : -174
                rect(x - 157, -94, 314, 160, 19, '#eff8ff', '#c5e3f6', 1.6)
                label(i ? 'x = 5' : 'x = −1', x, -66, 23, navy)
                math(i ? 'Σ  1 / n' : 'Σ  (−1)ⁿ / n', x, -19, 34)
                label(i ? 'Harmonic series' : 'Alternating harmonic series', x, 30, 18, navy)
                anim(6.15 + i * 1.42, () => {
                  label(i ? 'Diverges' : 'Converges', x, 91, 25, ocean)
                  strokePath(
                    'M' + (x - 62) + ' 110 q62 4 124 0',
                    blue,
                    3,
                    out((u - 6.34 - i * 1.42) * 3),
                  )
                })
              })
            axis(145, 8.03)
            anim(9.16, () => {
              rect(-179, 193, 358, 65, 33, ocean)
              type('Interval', -78, 225, 26, white, 500)
              math('[−1, 5)', 65, 225, 41, white)
              if (u > 9.42) stars(186, 220, u - 9.42, 78)
            })
          },
          phase,
        )
      })
    })
  }
  function render(t) {
    c.setTransform(1.5, 0, 0, 1.5, 0, 0)
    c.lineJoin = c.lineCap = 'round'
    rect(0, 0, W, H, 0, bg)
    if (t < 2.62) {
      let a = out((t - 0.72) / 0.52),
        b = pop((t - 0.91) / 0.56),
        d = out((t - 1.83) / 0.48),
        k = s((t - 2.21) / 0.39)
      group(
        X - 42 * k,
        Y,
        1 + 0.18 * (1 - a) + 7 * k * k,
        0,
        () => {
          let x = -225 * a - 154 * d
          group(x, 0, pop(t / 0.46), 0, () => type('A tutor', 0, 0, 79))
          group(x + 207, 0, a, 0, () => type('for', 0, 0, 79), a)
          group(x + 461, 0, b, 0, () => {
            rect(-160, -62, 320, 124, 64, ocean)
            mark(-95, 0, 79)
            type('Calc BC', 43, 0, 56, white)
          })
          group(x + 800, 0, d, 0, () => type('and more.', 0, 0, 67), d)
        },
        1 - s((t - 2.44) / 0.16),
      )
    }
    if (t > 2.43 && t < 5.37) group(0, 0, 1, 0, () => reel(t), s((t - 2.43) / 0.15))
    if (t >= 4.87 && t < 5.65) {
      let k = s((t - 4.87) / 0.76)
      mark(X, 1550 - 3050 * k, 1900, -0.21 + 0.42 * k)
    }
    if (t >= 5.47 && t < 7.9) {
      let a = out((t - 5.47) / 0.46),
        p = pop((t - 6.15) / 0.63),
        d = s((t - 6.75) / 0.34),
        g = s((t - 7.62) / 0.28)
      group(
        X,
        Y,
        1 + g * 0.45,
        0,
        () => {
          group(-98 - 176 * p, 0, a, 0, () => type('Stuck on', 0, 0, 82), 1 - d)
          group(157 + 146 * p, 0, out((t - 5.71) / 0.37), 0, () => type('this?', 0, 0, 82), 1 - d)
          soft(35 * (1 - d) + 505 * d, -220 * d, p * (1 - 0.56 * d), -0.13 + 0.28 * d, () =>
            sheet(t - 6.15),
          )
          stars(30, 0, t - 6.2, 207)
          group(
            0,
            0,
            d,
            0,
            () => {
              type(copy[0], 0, 0, 74)
              for (let i = 0; i < 7; i++) {
                let h = (i * PI * 2) / 7 + t * 0.61
                if (cos(h) > 0.48 && sin(h) < 0) continue
                soft(471 * cos(h), 227 * sin(h), 1, h * 0.15, () => {
                  rect(-45, -45, 90, 90, 22, i % 2 ? ocean : pale)
                  type(['∑', 'π', 'x²', 'A', 'Δ', '+', '%'][i], 0, 0, 48, i % 2 ? white : navy, 600)
                })
              }
            },
            d,
          )
        },
        1 - g,
      )
    }
    if (t >= 7.67 && t < 11.9) {
      let a = out((t - 7.67) / 0.46),
        k = s((t - 11.15) / 0.57)
      group(
        X,
        Y,
        0.58 + 0.42 * a + 0.38 * k,
        0,
        () => {
          c.translate(-X, -Y)
          grid(t - 7.5)
        },
        a * (1 - k),
      )
    }
    if (t >= 11.27 && t < 23.062) {
      let k = s((t - 22.472) / 0.59)
      group(
        X,
        Y,
        1 - k * 0.94,
        0.11 * k,
        () => {
          c.translate(-X, -Y)
          solve(t)
        },
        1 - k,
      )
    }
    if (t >= 22.722) {
      let u = t - 22.722,
        k = out((u - 0.39) / 0.52)
      rect(0, 0, W, H, 0, 'rgba(230,245,255,' + k + ')')
      group(X, Y - 42, 1, 0, () => {
        mark(-142 * k, 0, 158 * pop(u / 0.6) - 35 * k, -0.31 * (1 - k))
        group(69, 0, k, 0, () => txt('Theto', 0, 0, 112, navy, 800, 'center', 'Georgia', -0.081), k)
        group(0, 128, pop((u - 0.88) / 0.55), 0, () => {
          rect(-137, -34, 274, 68, 35, ocean)
          type(copy[1], 0, 0, 31, white, 600)
        })
      })
      stars(X, Y - 42, u - 0.05, 159)
    }
    return C
  }
  return render
}
