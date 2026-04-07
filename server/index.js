import cors from 'cors'
import express from 'express'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const app = express()
const PORT = Number(process.env.PORT) || 3001
const LEADS_FILE = path.join(__dirname, 'data', 'leads.jsonl')

const allowedOrigin = process.env.CORS_ORIGIN || true

app.use(
  cors({
    origin: allowedOrigin === true ? true : allowedOrigin,
  }),
)
app.use(express.json({ limit: '32kb' }))

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

app.post('/api/leads', (req, res) => {
  const email = typeof req.body?.email === 'string' ? req.body.email.trim() : ''
  const name = typeof req.body?.name === 'string' ? req.body.name.trim().slice(0, 200) : ''

  if (!email || !emailRegex.test(email)) {
    return res.status(400).json({ error: 'A valid email address is required.' })
  }

  const record = {
    email,
    name: name || undefined,
    ts: new Date().toISOString(),
  }

  try {
    fs.mkdirSync(path.dirname(LEADS_FILE), { recursive: true })
    fs.appendFileSync(LEADS_FILE, `${JSON.stringify(record)}\n`, 'utf8')
  } catch (err) {
    console.error('Failed to persist lead:', err)
    return res.status(500).json({ error: 'Could not save your request. Please try again later.' })
  }

  return res.status(201).json({ ok: true })
})

app.get('/api/health', (_req, res) => {
  res.json({ ok: true })
})

const distPath = path.join(__dirname, '..', 'client', 'dist')
if (fs.existsSync(distPath)) {
  app.use(express.static(distPath))
  app.use((req, res, next) => {
    if (req.method !== 'GET' || req.path.startsWith('/api')) return next()
    res.sendFile(path.join(distPath, 'index.html'), (err) => {
      if (err) next(err)
    })
  })
}

app.listen(PORT, () => {
  const mode = fs.existsSync(distPath) ? 'API + static' : 'API only (run Vite dev or build client)'
  console.log(`Quorum server on http://localhost:${PORT} — ${mode}`)
})
