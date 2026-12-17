import './calendar.mjs'
import assert from 'node:assert/strict'
import { preview } from 'astro'
import { chromium } from 'playwright'
import { checkContent, checkTimeline, checkMotion } from './behavior.mjs'
import { comparePages } from './visual.mjs'

const errors = []
const server = await preview({
  server: { host: '127.0.0.1', port: 4593 },
  vite: { cacheDir: 'node_modules/.vite-test', preview: { strictPort: true } },
})
try {
  const browser = await chromium.launch()
  try {
    const base = (process.env.PAGES_BASE || '/').replace(/\/?$/, '/')
    const root = 'http://127.0.0.1:' + server.port + base
    async function open(options = {}) {
      const page = await browser.newPage({
        baseURL: root,
        reducedMotion: 'reduce',
        ...options,
      })
      page.on('pageerror', (error) =>
        errors.push(page.url() + ' ' + error.message)
      )
      page.setDefaultTimeout(6000)
      return page
    }
    await comparePages(await open(), process.argv.includes('--update'))
    await checkTimeline(await open())
    await checkContent(await open({ javaScriptEnabled: false }), root)
    await checkMotion(await open({ reducedMotion: 'no-preference' }))
    assert.deepEqual(errors, [], 'Browser errors: ' + errors.join('\n'))
    console.log('Passed at ' + root)
  } finally {
    await browser.close()
  }
} finally {
  await server.stop()
}
