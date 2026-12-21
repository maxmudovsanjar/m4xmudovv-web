import test from 'node:test'
import assert from 'node:assert/strict'
import handler from '../api/release.js'

const rel = (tag, date, assets = ['m4xmudovv-Setup.exe'], x = {}) => ({
  tag_name: tag, name: tag, html_url: `https://github.com/o/r/releases/tag/${tag}`, published_at: date, draft: false, prerelease: false,
  assets: assets.map((n) => ({ name: n, state: 'uploaded', size: 1, browser_download_url: `https://github.com/o/r/releases/download/${tag}/${n}` })), ...x,
})
const mkRes = () => ({ code: 0, headers: {}, body: null, setHeader(k, v) { this.headers[k] = v }, status(c) { this.code = c; return this }, json(b) { this.body = b; return this } })
const run = async (fetchImpl) => { global.fetch = fetchImpl; const res = mkRes(); await handler({}, res); return res }
const ok = (data) => async () => ({ ok: true, status: 200, json: async () => data })
const down = async () => { throw new Error('network') }

test('GitHub down and nothing cached -> 502 error', async () => {
  const r = await run(down); assert.equal(r.code, 502); assert.equal(r.body.ok, false)
})
test('current release v3.1.0: correct version and installer URL', async () => {
  const r = await run(ok([rel('v3.1.0', '2026-11-10T10:00:00Z'), rel('v2.2.0', '2026-10-01T10:00:00Z')]))
  assert.equal(r.code, 200); assert.equal(r.body.version, '3.1.0')
  assert.equal(r.body.download.url, 'https://github.com/o/r/releases/download/v3.1.0/m4xmudovv-Setup.exe')
  assert.match(r.headers['Cache-Control'], /s-maxage=300/); assert.equal(r.body.history[0].version, '2.2.0')
})
test('new release published -> version and link update automatically', async () => {
  const r = await run(ok([rel('v3.2.0', '2026-11-20T10:00:00Z'), rel('v3.1.0', '2026-11-10T10:00:00Z')]))
  assert.equal(r.body.version, '3.2.0'); assert.match(r.body.download.url, /v3\.2\.0\/m4xmudovv-Setup\.exe$/); assert.equal(r.body.history[0].version, '3.1.0')
})
test('drafts and prereleases are ignored', async () => {
  const r = await run(ok([rel('v9.9.9', '2026-12-01T00:00:00Z', undefined, { draft: true }), rel('v4.0.0-beta', '2026-11-25T00:00:00Z', undefined, { prerelease: true }), rel('v3.2.0', '2026-11-20T10:00:00Z')]))
  assert.equal(r.body.version, '3.2.0')
})
test('latest release without installer -> download is null', async () => {
  const r = await run(ok([rel('v3.3.0', '2026-12-02T00:00:00Z', ['notes.txt'])]))
  assert.equal(r.code, 200); assert.equal(r.body.version, '3.3.0'); assert.equal(r.body.download, null)
})
test('GitHub unavailable after a good response -> last known data, flagged stale', async () => {
  const r = await run(down); assert.equal(r.code, 200); assert.equal(r.body.stale, true); assert.equal(r.body.version, '3.3.0')
})
test('GitHub rate limit (403) -> stale data, not an error page', async () => {
  const r = await run(async () => ({ ok: false, status: 403, json: async () => ({}) })); assert.equal(r.code, 200); assert.equal(r.body.stale, true)
})

const at = (base, mins) => new Date(Date.parse(base) + mins * 60000).toISOString() // unique timestamps
const paged = (list) => async (url) => {
  const page = Number(new URL(url).searchParams.get('page') || 1)
  return { ok: true, status: 200, json: async () => list.slice((page - 1) * 100, page * 100) }
}

test('version history: only original, major milestones and latest are shown', async () => {
  const list = [rel('v1.0.0', '2026-01-01T10:00:00Z'), rel('v2.0.0', '2026-05-01T10:00:00Z'), rel('v3.0.0', '2026-09-01T10:00:00Z')]
  for (let i = 1; i <= 40; i++) list.push(rel(`v1.0.${i}`, at('2026-01-02T00:00:00Z', i * 60)))
  for (let i = 1; i <= 30; i++) list.push(rel(`v2.${i % 5}.${i}`, at('2026-05-02T00:00:00Z', i * 60)))
  for (let i = 1; i <= 60; i++) list.push(rel(`v3.${Math.floor(i / 10)}.${i % 10}`, at('2026-09-02T00:00:00Z', i * 60)))
  list.push(rel('v3.9.9', '2026-12-20T10:00:00Z'))
  const r = await run(paged(list.sort(() => 0.5 - Math.random())))
  assert.equal(r.body.version, '3.9.9')
  assert.deepEqual(r.body.history.map((h) => h.version), ['3.0.0', '2.0.0', '1.0.0'])
  assert.equal(r.body.history.at(-1).label, 'Original release')
  assert.ok(r.body.download.url.includes('v3.9.9')) // latest detection and download are unaffected
})
test('version history: a future major release shows up automatically', async () => {
  const r = await run(ok([rel('v4.0.1', '2027-03-02T10:00:00Z'), rel('v4.0.0', '2027-03-01T10:00:00Z'), rel('v3.9.9', '2026-12-20T10:00:00Z'), rel('v3.0.0', '2026-09-01T10:00:00Z'), rel('v2.0.0', '2026-05-01T10:00:00Z'), rel('v1.0.0', '2026-01-01T10:00:00Z')]))
  assert.deepEqual(r.body.history.map((h) => h.version), ['4.0.0', '3.0.0', '2.0.0', '1.0.0'])
})
test('version history: single major line falls back to at most two minor milestones', async () => {
  const list = [rel('v3.0.0', '2025-12-01T00:00:00Z')]
  for (let m = 1; m <= 6; m++) for (let p = 0; p < 5; p++) list.push(rel(`v3.${m}.${p}`, at(`2026-0${m}-01T00:00:00Z`, p * 60)))
  const r = await run(ok(list))
  assert.equal(r.body.version, '3.6.4'); assert.equal(r.body.history.length, 3); assert.equal(r.body.history.at(-1).version, '3.0.0')
})
test('more than 100 releases are paginated to find the original release', async () => {
  const newer = Array.from({ length: 100 }, (_, i) => rel(`v3.0.${i}`, at('2026-03-01T00:00:00Z', i)))
  const older = Array.from({ length: 40 }, (_, i) => rel(`v1.0.${i}`, at('2026-01-01T00:00:00Z', i)))
  const r = await run(paged([...newer, ...older]))
  assert.equal(r.body.history.at(-1).version, '1.0.0'); assert.equal(r.body.historyComplete, true)
})
