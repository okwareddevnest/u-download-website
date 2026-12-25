import React from 'react'
import { siAndroid, siGoogleplay } from 'simple-icons'
import { ANDROID_MIN_VERSION, INVITE_URL, PLAY_TEST_URL, isAndroidDevice, loadPlayUrl } from '../lib/android'

export function AndroidIcon({ className = 'h-6 w-6' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden>
      <path fill={`#${siAndroid.hex}`} d={siAndroid.path} />
    </svg>
  )
}

const TEST_STEPS = [
  'Ask to join with the Gmail address you use on Google Play.',
  'We reply once you are added. Open the test on your phone and accept.',
  'Install U-Download from Google Play and keep it for at least 14 days.',
]

/** Google's own badge. Its rules allow it only as a link to a public listing. */
function PlayBadge({ url }: { url: string }) {
  return (
    <>
      <a
        href={url}
        className="-ml-3 inline-block rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
      >
        <img src="/images/google-play-badge.png" alt="Get it on Google Play" width={222} height={86} />
      </a>
      <p className="mt-2 text-xs text-slate-400">Google Play and the Google Play logo are trademarks of Google LLC.</p>
    </>
  )
}

function JoinTest() {
  return (
    <>
      <p className="mb-4 flex items-center gap-2 font-medium text-slate-100">
        <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" aria-hidden>
          <path fill="currentColor" d={siGoogleplay.path} />
        </svg>
        Now in testing on Google Play
      </p>
      <div className="mb-6 flex flex-wrap items-center gap-3">
        <a href={INVITE_URL} className="btn-primary min-h-11">
          Ask to join the test
        </a>
        <a
          href={PLAY_TEST_URL}
          className="inline-flex min-h-11 items-center rounded-lg border border-slate-700 px-4 py-2 text-slate-300 hover:bg-slate-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
        >
          I’ve been added
        </a>
      </div>
      <ol className="list-decimal space-y-1 pl-5 text-sm text-slate-300">
        {TEST_STEPS.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
    </>
  )
}

/** The Android app: Google Play's badge once the listing is public, an invitation to the test before. */
export function AndroidDownload() {
  // undefined while the check runs; a failed check falls back to the test.
  const [playUrl, setPlayUrl] = React.useState<string | null | undefined>(undefined)
  const onPhone = React.useMemo(isAndroidDevice, [])

  React.useEffect(() => {
    let cancelled = false
    loadPlayUrl()
      .catch(() => null)
      .then((url) => {
        if (!cancelled) setPlayUrl(url)
      })
    return () => {
      cancelled = true
    }
  }, [])

  return (
    <section
      aria-labelledby="android-heading"
      className="rounded-xl border border-slate-800 bg-slate-900/50 p-6 shadow-sm"
    >
      <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
        <div className="min-w-0 flex-1">
          <div className="mb-2 flex items-center gap-2 text-sm uppercase tracking-wide text-slate-400">
            <AndroidIcon className="h-5 w-5" /> Android {ANDROID_MIN_VERSION} and newer
          </div>
          <h2 id="android-heading" className="mb-2 text-xl font-semibold text-slate-100">
            U-Download for Android
          </h2>
          <p className="mb-6 max-w-prose text-slate-300">
            Save the videos, music and files that websites offer. Share a page to U-Download, pick what you want, and it
            downloads in the background. It does not download from YouTube or other streaming sites.
          </p>
          <div className={playUrl === undefined ? 'min-h-44' : undefined} aria-busy={playUrl === undefined}>
            {playUrl === undefined && <p className="text-slate-400">Checking Google Play…</p>}
            {playUrl && <PlayBadge url={playUrl} />}
            {playUrl === null && <JoinTest />}
          </div>
        </div>

        {!onPhone && playUrl && (
          <figure className="flex shrink-0 flex-col items-center gap-2">
            <img
              src="/images/play-qr.svg"
              alt="QR code that opens U-Download on Google Play"
              width={168}
              height={168}
              className="rounded-lg bg-white p-2"
            />
            <figcaption className="text-xs text-slate-400">Scan with your phone</figcaption>
          </figure>
        )}
      </div>
    </section>
  )
}
