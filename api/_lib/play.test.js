// Run with: node --test api/_lib/play.test.js
import test from 'node:test'
import assert from 'node:assert/strict'
import { livePlayUrl, PLAY_URL } from './play.js'

test('offers the listing only when Google Play serves it', async () => {
  assert.equal(await livePlayUrl(async () => ({ status: 200 })), PLAY_URL)
  assert.equal(await livePlayUrl(async () => ({ status: 404 })), null)
})

test('an unreachable Google Play hides the button instead of failing', async () => {
  assert.equal(await livePlayUrl(async () => { throw new Error('offline') }), null)
})
