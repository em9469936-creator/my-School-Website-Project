import { createServer } from 'node:http'
import { randomBytes, createHash, scryptSync, timingSafeEqual, createCipheriv, createDecipheriv } from 'node:crypto'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createPool } from 'mysql2/promise'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
try { process.loadEnvFile(resolve(root, '.env')) } catch (error) { if (error.code !== 'ENOENT') throw error }

const pool = createPool({
  host: process.env.DB_HOST || '127.0.0.1',
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'login-register',
  waitForConnections: true,
  connectionLimit: 10,
  charset: 'utf8mb4',
})

const dataDir = resolve(root, 'data')
mkdirSync(dataDir, { recursive: true })
const keyPath = resolve(dataDir, '.school-data-key')
let encryptionKey
if (process.env.SCHOOL_DATA_KEY) {
  encryptionKey = Buffer.from(process.env.SCHOOL_DATA_KEY, 'base64')
  if (encryptionKey.length !== 32) throw new Error('SCHOOL_DATA_KEY must be a base64 encoded 32-byte key')
} else if (process.env.NODE_ENV === 'production') {
  throw new Error('Set SCHOOL_DATA_KEY to a base64 encoded 32-byte key before starting in production')
} else {
  try { encryptionKey = readFileSync(keyPath) }
  catch {
    encryptionKey = randomBytes(32)
    writeFileSync(keyPath, encryptionKey, { mode: 0o600, flag: 'wx' })
  }
}

const hash = (value) => createHash('sha256').update(value).digest('hex')
const passwordHash = (password, salt) => scryptSync(password, salt, 64).toString('hex')
const tokenCookie = (token, maxAge) => `school_session=${token}; HttpOnly; SameSite=Strict; Path=/; Max-Age=${maxAge}${process.env.NODE_ENV === 'production' ? '; Secure' : ''}`
const safeUser = (row) => ({ id: row.id, name: row.name, email: row.email })

function send(res, status, payload, headers = {}) {
  const body = JSON.stringify(payload)
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Content-Length': Buffer.byteLength(body), 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff', ...headers })
  res.end(body)
}

async function readBody(req) {
  let body = ''
  for await (const chunk of req) {
    body += chunk
    if (body.length > 100_000) throw Object.assign(new Error('Request too large'), { status: 413 })
  }
  try { return JSON.parse(body || '{}') }
  catch { throw Object.assign(new Error('Invalid JSON'), { status: 400 }) }
}

async function getSession(req) {
  const cookie = req.headers.cookie?.split(';').map((part) => part.trim()).find((part) => part.startsWith('school_session='))
  const token = cookie?.slice('school_session='.length)
  if (!token || !/^[a-f0-9]{64}$/.test(token)) return null
  const [rows] = await pool.execute('SELECT u.id, u.name, u.email, s.token_hash FROM portal_sessions s JOIN portal_users u ON u.id = s.user_id WHERE s.token_hash = ? AND s.expires_at > ?', [hash(token), Date.now()])
  return rows[0] || null
}

async function createSession(userId) {
  const token = randomBytes(32).toString('hex')
  const ttl = 7 * 24 * 60 * 60
  await pool.execute('INSERT INTO portal_sessions(token_hash, user_id, expires_at) VALUES (?, ?, ?)', [hash(token), userId, Date.now() + ttl * 1000])
  return tokenCookie(token, ttl)
}

function encrypt(payload) {
  const iv = randomBytes(12)
  const cipher = createCipheriv('aes-256-gcm', encryptionKey, iv)
  const ciphertext = Buffer.concat([cipher.update(JSON.stringify(payload), 'utf8'), cipher.final()])
  return Buffer.concat([iv, cipher.getAuthTag(), ciphertext]).toString('base64')
}

function decrypt(value) {
  const packed = Buffer.from(value, 'base64')
  const decipher = createDecipheriv('aes-256-gcm', encryptionKey, packed.subarray(0, 12))
  decipher.setAuthTag(packed.subarray(12, 28))
  return JSON.parse(Buffer.concat([decipher.update(packed.subarray(28)), decipher.final()]).toString('utf8'))
}

const server = createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost')
  try {
    if (req.method === 'GET' && url.pathname === '/api/health') {
      await pool.query('SELECT 1')
      return send(res, 200, { ok: true, database: 'connected' })
    }

    if (req.method === 'POST' && url.pathname === '/api/auth/register') {
      const body = await readBody(req)
      const name = typeof body.name === 'string' ? body.name.trim().slice(0, 120) : ''
      const email = typeof body.email === 'string' ? body.email.trim().toLowerCase().slice(0, 254) : ''
      const password = typeof body.password === 'string' ? body.password : ''
      if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || password.length < 8 || password.length > 128) return send(res, 400, { error: 'Enter a name, valid email address and password between 8 and 128 characters.' })
      const salt = randomBytes(16).toString('hex')
      try {
        const [result] = await pool.execute('INSERT INTO portal_users(name, email, password_hash, password_salt) VALUES (?, ?, ?, ?)', [name, email, passwordHash(password, salt), salt])
        const user = { id: result.insertId, name, email }
        return send(res, 201, { user: safeUser(user) }, { 'Set-Cookie': await createSession(user.id) })
      } catch (error) {
        if (error.code === 'ER_DUP_ENTRY') return send(res, 409, { error: 'An account with this email already exists.' })
        throw error
      }
    }

    if (req.method === 'POST' && url.pathname === '/api/auth/login') {
      const body = await readBody(req)
      const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : ''
      const password = typeof body.password === 'string' ? body.password : ''
      const [rows] = await pool.execute('SELECT id, name, email, password_hash, password_salt FROM portal_users WHERE email = ?', [email])
      const user = rows[0]
      const candidate = user ? Buffer.from(passwordHash(password, user.password_salt), 'hex') : Buffer.alloc(64)
      const stored = user ? Buffer.from(user.password_hash, 'hex') : Buffer.alloc(64)
      if (!user || candidate.length !== stored.length || !timingSafeEqual(candidate, stored)) return send(res, 401, { error: 'Email or password is incorrect.' })
      await pool.execute('DELETE FROM portal_sessions WHERE expires_at <= ?', [Date.now()])
      return send(res, 200, { user: safeUser(user) }, { 'Set-Cookie': await createSession(user.id) })
    }

    if (req.method === 'POST' && url.pathname === '/api/auth/logout') {
      const session = await getSession(req)
      if (session) await pool.execute('DELETE FROM portal_sessions WHERE token_hash = ?', [session.token_hash])
      return send(res, 200, { ok: true }, { 'Set-Cookie': tokenCookie('', 0) })
    }

    if (req.method === 'GET' && url.pathname === '/api/auth/me') {
      const session = await getSession(req)
      return session ? send(res, 200, { user: safeUser(session) }) : send(res, 401, { error: 'Please sign in.' })
    }

    if (url.pathname === '/api/nemis') {
      const session = await getSession(req)
      if (!session) return send(res, 401, { error: 'Please sign in to save or view a NEMIS record.' })
      if (req.method === 'GET') {
        const [rows] = await pool.execute('SELECT encrypted_payload, updated_at FROM nemis_records WHERE user_id = ?', [session.id])
        const record = rows[0]
        return send(res, 200, { record: record ? decrypt(record.encrypted_payload) : null, updatedAt: record?.updated_at || null })
      }
      if (req.method === 'POST') {
        const body = await readBody(req)
        const payload = body.record
        if (!payload || typeof payload !== 'object' || Array.isArray(payload)) return send(res, 400, { error: 'NEMIS record data is required.' })
        const allowed = ['firstName', 'secondName', 'surname', 'dateOfBirth', 'gender', 'birthCertificateNo', 'entryNo', 'county', 'subCounty', 'division', 'location', 'subLocation', 'motherName', 'fatherName', 'motherPhone', 'fatherPhone', 'motherEmail', 'fatherEmail', 'medicalNeeds', 'hasDisability', 'guardianName', 'declarationSignature', 'declarationDate']
        const record = Object.fromEntries(allowed.filter((field) => field in payload).map((field) => [field, payload[field]]))
        for (const value of Object.values(record)) {
          if (typeof value === 'string' && value.length > 500) return send(res, 400, { error: 'One or more fields are too long.' })
          if (Array.isArray(value) && (value.length > 12 || value.some((item) => typeof item !== 'string' || item.length > 80))) return send(res, 400, { error: 'Invalid list value.' })
        }
        const required = ['firstName', 'surname', 'dateOfBirth', 'gender', 'birthCertificateNo', 'entryNo', 'county', 'subCounty', 'motherName', 'fatherName', 'guardianName', 'declarationSignature', 'declarationDate']
        if (required.some((field) => typeof record[field] !== 'string' || !record[field].trim())) return send(res, 400, { error: 'Please complete all required fields.' })
        await pool.execute('INSERT INTO nemis_records(user_id, encrypted_payload) VALUES (?, ?) ON DUPLICATE KEY UPDATE encrypted_payload = VALUES(encrypted_payload)', [session.id, encrypt(record)])
        return send(res, 200, { ok: true })
      }
    }

    return send(res, 404, { error: 'Not found.' })
  } catch (error) {
    console.error('API request failed:', error)
    return send(res, error.status || 500, { error: error.status ? error.message : 'The request could not be completed.' })
  }
})

const port = Number(process.env.API_PORT || 3001)
pool.query('SELECT 1').then(() => {
  server.listen(port, '127.0.0.1', () => console.log(`School API connected to MySQL database "${process.env.DB_NAME || 'login-register'}" and listening on http://127.0.0.1:${port}`))
}).catch((error) => {
  console.error('Could not connect to MySQL. Check .env and import database/login-register.sql in phpMyAdmin.', error.message)
  process.exitCode = 1
  pool.end()
})
