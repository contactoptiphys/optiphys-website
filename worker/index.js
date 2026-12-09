import { importPKCS8, SignJWT } from 'jose'
import { validateContact } from '../src/config/contact.js'

const MAX_BODY_BYTES = 4096
const TOKEN_URL = 'https://oauth2.googleapis.com/token'

function json(data, status, headers = {}) {
  return Response.json(data, { status, headers: { 'Cache-Control': 'no-store', ...headers } })
}

async function readContact(request) {
  const reader = request.body?.getReader()
  if (!reader) return null

  const decoder = new TextDecoder('utf-8', { fatal: true })
  let bytes = 0
  let body = ''
  try {
    while (true) {
      const { value, done } = await reader.read()
      if (done) break
      bytes += value.byteLength
      if (bytes > MAX_BODY_BYTES) {
        await reader.cancel()
        return null
      }
      body += decoder.decode(value, { stream: true })
    }
    return JSON.parse(body + decoder.decode())
  } finally {
    reader.releaseLock()
  }
}

async function getGoogleToken(env) {
  const key = await importPKCS8(env.GOOGLE_PRIVATE_KEY.replaceAll('\\n', '\n'), 'RS256')
  const assertion = await new SignJWT({ scope: 'https://www.googleapis.com/auth/spreadsheets' })
    .setProtectedHeader({ alg: 'RS256', typ: 'JWT' })
    .setIssuer(env.GOOGLE_SERVICE_ACCOUNT_EMAIL)
    .setAudience(TOKEN_URL)
    .setIssuedAt()
    .setExpirationTime('5 minutes')
    .sign(key)

  const response = await fetch(TOKEN_URL, {
    method: 'POST',
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion,
    }),
    signal: AbortSignal.timeout(5000),
  })
  if (!response.ok) throw new Error('Google authorization failed')
  const { access_token: token } = await response.json()
  if (typeof token !== 'string' || !token) throw new Error('Missing Google access token')
  return token
}

async function appendContact(env, data) {
  const token = await getGoogleToken(env)
  const sheet = encodeURIComponent(env.GOOGLE_SHEET_ID)
  const range = encodeURIComponent(env.GOOGLE_SHEET_RANGE || 'Leads!A:F')
  const url = `https://sheets.googleapis.com/v4/spreadsheets/${sheet}/values/${range}:append?valueInputOption=RAW&insertDataOption=INSERT_ROWS`
  const result = await fetch(url, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      values: [[new Date().toISOString(), data.name, data.email, data.phone, data.company, data.service]],
    }),
    signal: AbortSignal.timeout(8000),
  })
  if (!result.ok || (await result.json()).updates?.updatedRows !== 1) {
    throw new Error('Google Sheets did not confirm the write')
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url)
    if (url.pathname !== '/api/contact') {
      return url.pathname.startsWith('/api/')
        ? json({ error: 'Not found.' }, 404)
        : env.ASSETS.fetch(request)
    }
    if (request.method !== 'POST') {
      return json({ error: 'Method not allowed.' }, 405, { Allow: 'POST' })
    }
    if (request.headers.get('Origin') !== url.origin) {
      return json({ error: 'Submit the form from the OptiPhys website.' }, 403)
    }
    if (request.headers.get('Content-Type')?.split(';')[0].trim().toLowerCase() !== 'application/json') {
      return json({ error: 'Expected a JSON request.' }, 415)
    }

    try {
      const key = request.headers.get('CF-Connecting-IP') || 'local'
      const { success } = await env.CONTACT_RATE_LIMIT.limit({ key })
      if (!success) {
        return json({ error: 'Too many requests. Please wait a minute and try again.' }, 429, {
          'Retry-After': '60',
        })
      }
      const input = await readContact(request).catch(() => null)
      if (!input || typeof input !== 'object' || Array.isArray(input)) {
        return json({ error: 'Invalid contact request.' }, 400)
      }
      const { data, errors } = validateContact(input)
      if (Object.keys(errors).length) {
        return json({ error: 'Check the highlighted fields.', errors }, 400)
      }
      if (!env.GOOGLE_SERVICE_ACCOUNT_EMAIL || !env.GOOGLE_PRIVATE_KEY || !env.GOOGLE_SHEET_ID) {
        return json({ error: 'The contact form is temporarily unavailable.' }, 503)
      }
      await appendContact(env, data)
      return json({ ok: true }, 201)
    } catch {
      console.error('Contact request could not be confirmed')
      return json({ error: 'We could not confirm receipt of your request.' }, 502)
    }
  },
}
