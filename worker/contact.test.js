import assert from 'node:assert/strict'
import { test } from 'node:test'
import { exportPKCS8, generateKeyPair, jwtVerify } from 'jose'
import worker from './index.js'

const origin = 'https://optiphys.example'
const contact = {
  name: ' Jane Example ',
  email: 'jane@example.com',
  phone: '+91 98765 43210',
  company: '=EXAMPLE()',
  service: 'ai-chatbots',
}
const allow = { CONTACT_RATE_LIMIT: { limit: async () => ({ success: true }) } }

function submit(body, env = allow, headers = { Origin: origin, 'Content-Type': 'application/json' }) {
  return worker.fetch(new Request(`${origin}/api/contact`, { method: 'POST', headers, body }), env)
}

test('rejects cross-origin, rate-limited, oversized, and invalid requests before writing', async (t) => {
  const fetch = t.mock.method(globalThis, 'fetch')
  const denied = { CONTACT_RATE_LIMIT: { limit: async () => ({ success: false }) } }

  assert.equal((await submit(JSON.stringify(contact), allow, { Origin: 'https://other.example' })).status, 403)
  assert.equal((await submit(JSON.stringify(contact), denied)).status, 429)
  assert.equal((await submit('x'.repeat(4097))).status, 400)
  assert.equal((await submit('{')).status, 400)
  assert.equal((await submit(JSON.stringify(contact), allow, { Origin: origin })).status, 415)
  assert.equal((await worker.fetch(new Request(`${origin}/api/contact`), allow)).status, 405)
  const invalid = await submit(JSON.stringify({ ...contact, phone: '---', service: 'other' }))
  assert.equal(invalid.status, 400)
  assert.deepEqual(await invalid.json(), {
    error: 'Check the highlighted fields.',
    errors: { phone: 'Enter a valid phone number', service: 'Please select a service' },
  })
  assert.equal((await submit(JSON.stringify(contact))).status, 503)
  assert.equal(fetch.mock.callCount(), 0)
})

test('requires an acknowledged Sheets append and stores cell values as plain text', async (t) => {
  const { privateKey, publicKey } = await generateKeyPair('RS256', { extractable: true })
  const env = {
    ...allow,
    GOOGLE_SERVICE_ACCOUNT_EMAIL: 'leads@example.iam.gserviceaccount.com',
    GOOGLE_PRIVATE_KEY: await exportPKCS8(privateKey),
    GOOGLE_SHEET_ID: 'test-sheet',
  }
  let sheetsResult = { updates: { updatedRows: 1 } }
  const fetch = t.mock.method(globalThis, 'fetch', async (url, options) => {
    if (url === 'https://oauth2.googleapis.com/token') {
      await jwtVerify(options.body.get('assertion'), publicKey, {
        audience: url,
        issuer: env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
      })
      return Response.json({ access_token: 'test-token' })
    }
    const parsed = new URL(url)
    assert.equal(parsed.origin, 'https://sheets.googleapis.com')
    assert.equal(decodeURIComponent(parsed.pathname), '/v4/spreadsheets/test-sheet/values/Leads!A:F:append')
    assert.equal(parsed.searchParams.get('valueInputOption'), 'RAW')
    assert.equal(options.headers.Authorization, 'Bearer test-token')
    const { values: [[timestamp, ...fields]] } = JSON.parse(options.body)
    assert.ok(Number.isFinite(Date.parse(timestamp)))
    assert.deepEqual(fields, ['Jane Example', contact.email, contact.phone, contact.company, contact.service])
    return Response.json(sheetsResult)
  })
  const response = await submit(JSON.stringify(contact), env)
  assert.equal(response.status, 201)
  assert.deepEqual(await response.json(), { ok: true })

  sheetsResult = { updates: { updatedRows: 0 } }
  t.mock.method(console, 'error', () => {})
  const refused = await submit(JSON.stringify(contact), env)
  assert.equal(refused.status, 502)
  assert.equal((await refused.json()).ok, undefined)
  assert.equal(fetch.mock.callCount(), 4)
})
