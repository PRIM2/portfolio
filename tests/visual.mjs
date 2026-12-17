import { createHash } from 'node:crypto'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import assert from 'node:assert/strict'

export async function comparePages(page, update) {
  const reference = 'tests/reference.json'
  const actual = 'checks/screens/actual'
  const expected = update ? {} : JSON.parse(await readFile(reference, 'utf8'))
  const hashes = {}
  const differences = []

  async function snapshot(name, data) {
    hashes[name] = createHash('sha256').update(data).digest('hex')
    if (!update && hashes[name] !== expected[name]) {
      differences.push(name)
      await mkdir(actual, { recursive: true })
      await writeFile(actual + '/' + name, data)
    }
  }

  for (const language of ['es', 'en']) {
    for (const slug of ['', 'monte-carlo', 'citic', 'hypertoolkit']) {
      const name = language + '-' + (slug || 'home')
      await page.goto(
        (language === 'es' ? './' : 'en/') + (slug ? slug + '/' : '')
      )
      if (!slug) await page.waitForSelector('#order')
      await page.evaluate(async () => {
        for (const img of document.images) img.loading = 'eager'
        await Promise.all([...document.images].map((img) => img.decode()))
        await document.fonts.ready
      })
      // Preserve text, headings, captions and link targets independently of the deployment prefix.
      const content = await page.evaluate(() => ({
        language: document.documentElement.lang,
        title: document.title,
        text: document.body.innerText,
        links: Array.from(document.links, (a) =>
          a.href.startsWith(location.origin) ? a.pathname + a.hash : a.href
        ),
      }))
      const base = new URL(process.env.PAGES_BASE || '/', page.url()).pathname
      content.links = content.links.map((link) =>
        link.startsWith(base) ? '/' + link.slice(base.length) : link
      )
      await snapshot(
        name + '.json',
        Buffer.from(JSON.stringify(content, null, 2))
      )
      for (const width of slug ? [375, 1280] : [375, 768, 1280, 1920]) {
        await page.setViewportSize({ width, height: 900 })
        assert(
          await page.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth
          )
        )
        await snapshot(
          name + '-' + width + '.png',
          await page.screenshot({ fullPage: true, animations: 'disabled' })
        )
      }
      if (!slug) {
        await page.click('#range')
        await page.click('#teaching summary')
        await page.mouse.move(0, 0)
        await snapshot(
          name + '-expanded.png',
          await page.locator('#timeline').screenshot()
        )
      }
    }
  }
  if (update) {
    const sorted = Object.fromEntries(Object.keys(hashes).sort().map(key => [key, hashes[key]]))
    await writeFile(reference, JSON.stringify(sorted, null, 2) + '\n')
    return
  }
  assert.deepEqual(Object.keys(hashes).sort(), Object.keys(expected).sort())
  assert.deepEqual(
    differences,
    [],
    'Changed snapshots in ' + actual + ': ' + differences.join(', ')
  )
}
