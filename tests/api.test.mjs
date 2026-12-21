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
test('filters out maintenance releases and keeps original + up to two milestones', async () => {
  const r = await run(ok([
    rel('v3.3.9', '2026-12-15T21:08:31Z'),
    rel('v3.3.8', '2026-12-15T20:14:07Z'),
    rel('v3.3.6', '2026-12-11T14:29:43Z'),
    rel('v3.3.1', '2026-12-02T10:18:48Z'),
    rel('v3.3.0', '2026-11-22T14:21:54Z'),
    rel('v3.2.1', '2026-11-19T14:46:33Z'),
    rel('v3.2.0', '2026-11-19T14:14:57Z'),
    rel('v3.0.0', '2026-11-15T20:07:06Z'),
    rel('v2.2.1', '2026-11-13T05:53:37Z'),
    rel('v2.0.0', '2026-11-10T23:34:58Z'),
  ]))
  assert.equal(r.body.version, '3.3.9')
  assert.deepEqual(r.body.history.map((h) => h.version), ['3.3.0', '3.0.0', '2.0.0'])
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
