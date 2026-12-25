// The Android app is on Google Play only. Until its listing is public, people
// join the closed test, which opens only for addresses added in Play Console.

export const ANDROID_MIN_VERSION = '7.0'
export const PLAY_TEST_URL = 'https://play.google.com/apps/testing/com.udownload.files'

const CONTACT = 'info@okwaretech.com'
const INVITE_SUBJECT = 'Join the U-Download Android test'
const INVITE_BODY =
  'Hi, I would like to test U-Download on my Android phone.\n\nThe Gmail address I use on Google Play: '

export const INVITE_URL =
  `mailto:${CONTACT}?subject=${encodeURIComponent(INVITE_SUBJECT)}&body=${encodeURIComponent(INVITE_BODY)}`

/** The Google Play address, or null while the listing is not public. */
export async function loadPlayUrl(): Promise<string | null> {
  const r = await fetch('/api/android')
  if (!r.ok || !(r.headers.get('content-type') || '').includes('application/json')) return null
  const { playUrl } = (await r.json()) as { playUrl?: string | null }
  return playUrl || null
}

export function isAndroidDevice(): boolean {
  return typeof navigator !== 'undefined' && /Android/i.test(navigator.userAgent || '')
}
