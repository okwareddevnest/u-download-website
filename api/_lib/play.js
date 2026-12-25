// Whether the Google Play edition is live. Google Play answers 404 for an app
// that is not published, so the site offers the Play button from the moment
// the listing goes public and never before.

export const PLAY_URL = 'https://play.google.com/store/apps/details?id=com.udownload.files'
const TIMEOUT_MS = 4000

/** The listing's address when it is public, otherwise null. */
export async function livePlayUrl(fetchImpl = fetch) {
  try {
    const r = await fetchImpl(`${PLAY_URL}&hl=en`, { method: 'HEAD', signal: AbortSignal.timeout(TIMEOUT_MS) })
    return r.status === 200 ? PLAY_URL : null
  } catch (e) {
    console.error('Google Play lookup failed', e)
    return null
  }
}
