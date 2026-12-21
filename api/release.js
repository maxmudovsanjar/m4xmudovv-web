import { REPO, normalize } from './_lib.js'

let lastGood = null // survives warm invocations; used if GitHub is briefly unavailable

export default async function handler(req, res) {
  try {
    // Read the whole release list (100 per page) so the original release can be found; only the display is filtered.
    const headers = {
      Accept: 'application/vnd.github+json', 'User-Agent': 'm4xmudovv-web', 'X-GitHub-Api-Version': '2022-11-28',
      ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}),
    }
    const all = []
    let complete = true
    for (let page = 1; page <= 5; page++) {
      let list
      try {
        const r = await fetch(`https://api.github.com/repos/${REPO}/releases?per_page=100&page=${page}`, { headers, signal: AbortSignal.timeout(6000) })
        if (!r.ok) throw new Error(`GitHub responded ${r.status}`)
        list = await r.json()
        if (!Array.isArray(list)) throw new Error('unexpected response')
      } catch (e) {
        if (page === 1) throw e // no data at all: handled below (stale copy or error)
        complete = false
        break
      }
      all.push(...list)
      if (list.length < 100) break
      if (page === 5) complete = false
    }
    const data = normalize(all, new Date(), complete)
    // A partial list can't tell which release was the original: keep the last complete history if we have one.
    if (data && !complete && lastGood?.historyComplete) data.history = lastGood.history
    if (!data) { res.setHeader('Cache-Control', 'public, s-maxage=60'); return res.status(404).json({ ok: false, error: 'no_release' }) }
    lastGood = data
    // Edge-cached 5 min, then served stale while refreshing in the background: new releases appear within minutes.
    res.setHeader('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=3600')
    return res.status(200).json(data)
  } catch {
    if (lastGood) { res.setHeader('Cache-Control', 'public, s-maxage=30'); return res.status(200).json({ ...lastGood, stale: true }) }
    res.setHeader('Cache-Control', 'public, s-maxage=10')
    return res.status(502).json({ ok: false, error: 'github_unavailable' })
  }
}
