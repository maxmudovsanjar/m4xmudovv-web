export const REPO = process.env.GITHUB_REPO || 'mahmudovsanjar001-lang/m4xmudovv'
export const ASSET_NAME = 'm4xmudovv-Setup.exe'
const strip = (t) => String(t).replace(/^v/i, '')

// The website shows a short version history, not every release: the original release, the first release of
// each new major version (milestones) and the latest one. Nothing is deleted on GitHub; this only filters what is displayed.
// Optional override: list exact tags here to show only those (plus the latest). Leave empty for the automatic rule.
export const PINNED_TAGS = []

const parts = (tag) => {
  const m = strip(tag).match(/^(\d+)(?:\.(\d+))?/)
  return m ? [Number(m[1]), Number(m[2] || 0)] : null
}

// `older` = all releases except the latest, newest first. Returns the visible history, newest first.
export function pickHistory(older, complete = true) {
  if (!older.length) return []
  const oldest = older[older.length - 1]
  const shape = (r, label) => ({ version: strip(r.tag_name), publishedAt: r.published_at, url: r.html_url, ...(label ? { label } : {}) })
  const first = shape(oldest, complete ? 'Original release' : undefined)

  if (PINNED_TAGS.length) {
    const pinned = older.filter((r) => PINNED_TAGS.includes(r.tag_name) && r !== oldest).map((r) => shape(r, 'Milestone'))
    return [...pinned, first]
  }

  const chrono = older.slice(0, -1).reverse() // oldest first, without the original release
  const seenMajor = new Set([parts(oldest.tag_name)?.[0]])
  let mids = []
  for (const r of chrono) {
    const p = parts(r.tag_name)
    if (p && !seenMajor.has(p[0])) { seenMajor.add(p[0]); mids.push(r) }
  }
  if (!mids.length) {
    // Only one major version exists: fall back to the first release of each new minor, at most two, evenly spaced.
    const seen = new Set([parts(oldest.tag_name)?.join('.')])
    const minors = []
    for (const r of chrono) {
      const key = parts(r.tag_name)?.join('.')
      if (key && !seen.has(key)) { seen.add(key); minors.push(r) }
    }
    mids = minors.length <= 2 ? minors : [minors[Math.floor(minors.length / 3)], minors[Math.floor((2 * minors.length) / 3)]]
  }
  return [...mids.reverse().map((r) => shape(r, 'Major release')), first]
}

// Turns GitHub's releases list into the small payload the website needs.
export function normalize(releases, now = new Date(), complete = true) {
  const list = (Array.isArray(releases) ? releases : [])
    .filter((r) => r && !r.draft && !r.prerelease && r.published_at)
    .sort((a, b) => new Date(b.published_at) - new Date(a.published_at))
  if (!list.length) return null
  const [latest, ...older] = list
  const asset = (latest.assets || []).find((a) => a.name === ASSET_NAME && a.state !== 'uploading')
  return {
    ok: true,
    version: strip(latest.tag_name),
    tag: latest.tag_name,
    name: latest.name || latest.tag_name,
    publishedAt: latest.published_at,
    url: latest.html_url,
    download: asset ? { name: asset.name, url: asset.browser_download_url, size: asset.size } : null,
    history: pickHistory(older, complete),
    historyComplete: complete,
    fetchedAt: now.toISOString(),
  }
}
