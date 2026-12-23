const http = require('node:http'),
  fs = require('node:fs'),
  path = require('node:path')
const root = path.resolve(__dirname, '..')
const types = {
  html: 'text/html',
  js: 'text/javascript',
  mjs: 'text/javascript',
  css: 'text/css',
  json: 'application/json',
  webp:'image/webp',
  png: 'image/png',
  jpg: 'image/jpeg',
  svg: 'image/svg+xml',
  ttf: 'font/ttf',
  mp3: 'audio/mpeg',
  mp4: 'video/mp4',
}
function serve(res, file) {
  if (
    !fs.existsSync(file) ||
    !fs.statSync(file).isFile() ||
    !fs.realpathSync(file).startsWith(fs.realpathSync(root) + path.sep)
  )
    return res.writeHead(404).end()
  const type = types[file.split('.').pop()]
  if (!type) return res.writeHead(404).end()
  res.writeHead(200, { 'Content-Type': type, 'Content-Length': fs.statSync(file).size })
  fs.createReadStream(file)
    .on('error', () => res.destroy())
    .pipe(res)
}
function start(port = 0, interactive = false) {
  return new Promise((resolve, reject) => {
    let busy = false,
      origin
    const files = new Map()
    const server = http.createServer(async (req, res) => {
      try {
        if (req.headers.host !== origin.slice(7)) return res.writeHead(403).end()
        res.setHeader('Cross-Origin-Resource-Policy', 'same-origin')
        res.setHeader('X-Frame-Options', 'DENY')
        const url = new URL(req.url, origin).pathname
        if (interactive && req.method === 'POST' && url === '/export') {
          if (req.headers.origin !== origin || req.headers['content-type'] !== 'application/json')
            return res.writeHead(403).end()
          if (busy) return res.writeHead(409).end('Another movie is rendering.')
          let body = '';req.setEncoding('utf8')
          for await (const chunk of req) {
            body += chunk
            if (body.length > 4096) return res.writeHead(413).end()
          }
          if (busy) return res.writeHead(409).end('Another movie is rendering.')
          busy = true
          try {
            const file = await require('../render.cjs').exportMovie(origin, JSON.parse(body))
            const id = '/download/' + path.basename(file)
            files.set(id, file)
            res.end(id)
          } finally {
            busy = false
          }
          return
        }
        if (req.method !== 'GET') return res.writeHead(405).end()
        if (files.has(url)) {
          res.setHeader('Content-Disposition', 'attachment')
          return serve(res, files.get(url))
        }
        if (url === '/') return serve(res, path.join(root, 'studio/index.html'))
        if (url === '/stage')
          return res
            .writeHead(200, { 'Content-Type': 'text/html' })
            .end('<!doctype html><title>Render</title>')
        if (
          url !== '/cuts.json' &&
          !/^\/(assets|studio|templates|mixes|audio|previews)\/[a-zA-Z0-9_./-]+$/.test(url)
        )
          return res.writeHead(404).end()
        serve(res, path.join(root, url))
      } catch (err) {
        res.writeHead(400).end(err.message)
      }
    })
    server.once('error', reject)
    server.listen(port, '127.0.0.1', () => {
      origin = 'http://127.0.0.1:' + server.address().port
      resolve({ origin, server })
    })
  })
}
module.exports = { start }
if (require.main === module)
  start(Number(process.env.PORT || 4173), true).then(({ origin }) =>
    console.log('Ad Studio  ' + origin),
  )
