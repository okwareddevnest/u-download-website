import { livePlayUrl } from './_lib/play.js'

// Whether the Android app is public on Google Play yet. Checked here because
// a browser may not read play.google.com from another site.
const CACHE = 's-maxage=1800, stale-while-revalidate=86400'

export default async function handler(req, res) {
  res.statusCode = 200
  res.setHeader('Content-Type', 'application/json')
  res.setHeader('Cache-Control', CACHE)
  res.end(JSON.stringify({ playUrl: await livePlayUrl() }))
}
