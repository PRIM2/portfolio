import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'

export async function checkTimeline(page) {
  await page.goto('./')
  await page.waitForSelector('#order')
  const ids = () =>
    page
      .locator('#rows > details:visible')
      .evaluateAll((rows) => rows.map((row) => row.id))
  const degree = page.locator('#udc')
  const projects = ['monte-carlo', 'citic', 'hypertoolkit']
  const projectIds = () => degree.locator('li:visible').evaluateAll(items => items.map(item => item.id))
  assert.deepEqual(await projectIds(), [])
  assert.equal(await page.locator('#rows > details').count(), 12)
  await degree.locator('summary').press('Enter')
  assert.deepEqual(await projectIds(), [...projects, 'cica'])
  assert.equal(await degree.locator('.track span').count(), 1)
  await degree.locator('summary').press('Enter')
  assert(
    await page
      .locator('#band .track span')
      .evaluate((el) => el.hasAttribute('data-continued'))
  )
  assert.match(await page.locator('#ucm time').textContent(), /present/)
  await page.click('#teaching summary')
  assert.match(
    await page.locator('#teaching .detail').innerText(),
    /2023 – 2026/
  )
  await page.selectOption('#year', '2024')
  assert.deepEqual(await ids(), [
    'uoc',
    'teaching',
    'ballet',
    'udc',
  ])
  await page.click('[data-cat="1"]')
  assert.deepEqual(await ids(), ['teaching', 'udc'])
  assert.deepEqual(await projectIds(), ['cica'])
  await page.click('[data-cat="2"]')
  assert.deepEqual(await ids(), ['udc'])
  assert.deepEqual(await projectIds(), ['hypertoolkit'])
  await page.selectOption('#year', '2025')
  assert.deepEqual(await ids(), ['udc'])
  assert.deepEqual(await projectIds(), projects)
  await page.click('[data-cat="1"]')
  assert.deepEqual(await projectIds(), ['citic'])
  await page.click('[data-cat="2"]')
  await page.click('#order')
  const reversed = [...projects].reverse()
  assert.deepEqual(await projectIds(), reversed)
  await page.goBack()
  await page.waitForSelector('#order[aria-pressed=false]')
  assert.deepEqual(await projectIds(), projects)
  await page.goForward()
  await page.reload()
  await page.waitForSelector('#order[aria-pressed=true]')
  assert.deepEqual(await projectIds(), reversed)
  await page.click('#range')
  await page.click('[data-cat="-1"]')
  assert.equal((await ids()).length, 12)
  await page.selectOption('#year', '2011')
  assert.deepEqual(await ids(), ['band', 'scouts'])
}

export async function checkContent(page, root) {
  const cv = await readFile('public/CV-2026-v2.pdf')
  for (const { prefix, language, otherPrefix, switchLabel, toolsLabel } of [
    { prefix: '', language: 'en', otherPrefix: 'es/', switchLabel: 'Español', toolsLabel: 'Languages' },
    { prefix: 'es/', language: 'es', otherPrefix: '', switchLabel: 'English', toolsLabel: 'Idiomas' },
  ]) {
    await page.goto(root + prefix)
    const other = root + otherPrefix
    assert.equal(await page.locator('html').getAttribute('lang'), language)
    assert.equal(await page.locator('.lang').innerText(), switchLabel)
    assert.equal(await page.locator('#rows > details').count(), 12)
    await page.locator('#udc summary').press('Enter')
    assert.equal(await page.locator('#udc #cica:visible').count(), 1)
    const degreeLinks = page.locator('#udc li:visible a')
    assert.deepEqual(
      await degreeLinks.evaluateAll(links => links.map(link => link.href)),
      ['monte-carlo', 'citic', 'hypertoolkit'].map(slug => root + prefix + slug + '/')
    )
    assert.equal(
      await page.locator('.lang').getAttribute('href'),
      new URL(other).pathname
    )
    const sections = await page.locator('main section[id]').evaluateAll(nodes => nodes.map(node => node.id))
    assert.deepEqual(sections, ['timeline', 'projects', 'tools', 'about'])
    assert.equal(await page.locator('#tools dt').last().innerText(), toolsLabel)
    assert.equal(await page.locator('nav a[href$="#tools"]').count(), 1)
    const links = page.locator('a[download]')
    assert.equal(await links.count(), 2)
    for (const link of await links.all()) {
      const [file] = await Promise.all([
        page.waitForEvent('download'),
        link.click(),
      ])
      assert.equal(file.suggestedFilename(), 'CV-2026-v2.pdf')
      assert.deepEqual(await readFile(await file.path()), cv)
    }
    const projects = await page
      .locator('.project h3 a')
      .evaluateAll((nodes) => nodes.map((n) => n.href))
    assert.equal(projects.length, 3)
    for (const href of projects) {
      assert(href.startsWith(root + prefix))
      assert.equal((await page.goto(href)).status(), 200)
      assert.equal(await page.locator('article h1').count(), 1)
      assert.equal(
        await page.locator('.lang').getAttribute('href'),
        new URL(other + href.slice((root + prefix).length)).pathname
      )
      if (href.endsWith('/citic/'))
        assert.equal(await page.locator('.measure').count(), 7)
      else
        assert.match(
          await page.locator('article a:last-child').getAttribute('href'),
          /github.com\/PRIM2/
        )
      for (const img of await page.locator('article img').all()) {
        assert.equal(
          (await page.request.get(await img.evaluate((el) => el.src))).status(),
          200
        )
      }
    }
  }
}

export async function checkMotion(page) {
  await page.goto('./')
  const icon = await page.locator('link[rel="icon"]').getAttribute('href')
  assert.equal((await page.request.get(icon)).status(), 200)
  await checkSurface(page)
  await page.reload()
  await checkSurface(page)
  await page.goto('citic/')
  const control = page.locator('.wave button')
  await control.scrollIntoViewIfNeeded()
  const points = () => page.locator('#approx').getAttribute('points')
  const waitForChange = async () =>
    page.waitForFunction(
      (last) =>
        document.querySelector('#approx').getAttribute('points') !== last,
      await points()
    )
  await waitForChange()
  await control.click()
  const paused = await points()
  await page.waitForTimeout(200)
  assert.equal(await points(), paused)
  await control.click()
  await waitForChange()
  await page.goBack()
  await checkSurface(page)
}

async function checkSurface(page) {
  const mesh = page.locator('.hero svg path')
  await mesh.waitFor({ state: 'visible' })
  const initial = await mesh.getAttribute('d')
  assert(initial)
  await page.waitForFunction(
    (previous) => {
      const current = document.querySelector('.hero svg path')?.getAttribute('d')
      return current && current !== previous
    },
    initial
  )
}
