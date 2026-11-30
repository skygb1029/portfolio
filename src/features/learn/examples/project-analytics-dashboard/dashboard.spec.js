import { expect, test } from '@playwright/test'
const entry = process.env.ACADEMY_REFERENCE === '1' ? '/?reference=1' : '/'

async function snapshot(page) {
  return {
    metrics: await page.locator('[data-metric]').allTextContents(),
    ids: await page.locator('tbody tr:not([hidden])').evaluateAll(rows => rows.map(row => row.dataset.id)),
  }
}

test('切換版本保留可見列與 KPI，且只掛載最佳化範圍', async ({ page }) => {
  await page.goto(entry)
  const view = page.getByLabel('展示版本')
  await expect(page.locator('tbody tr')).toHaveCount(25)
  const initial = await snapshot(page)
  await view.selectOption('before')
  await expect(page.locator('tbody tr')).toHaveCount(3600)
  expect(await snapshot(page)).toEqual(initial)
  await page.getByRole('button', { name: '下一頁' }).click()
  const second = await snapshot(page)
  expect(second.ids[0]).toBe('26')
  await view.selectOption('after')
  await expect(page.locator('tbody tr')).toHaveCount(25)
  expect(await snapshot(page)).toEqual(second)
})

test('窄畫面、鍵盤提交、排序、空結果與重設', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 760 })
  await page.goto(entry)
  const field = page.getByLabel('搜尋報表')
  await field.fill('app')
  await page.getByLabel('區域').selectOption('北區')
  await page.getByLabel('排序').selectOption('營收')
  await field.press('Enter')
  await expect(page.locator('tbody tr').first()).toContainText('北區')
  const optimized = await snapshot(page)
  await page.getByLabel('展示版本').selectOption('before')
  await expect.poll(() => snapshot(page)).toEqual(optimized)
  const hasOverflow = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)
  expect(hasOverflow).toBe(false)
  await expect(page.getByRole('columnheader')).toHaveCount(5)
  await field.fill('不存在')
  await field.press('Enter')
  await expect(page.locator('#table-status')).toHaveText('沒有符合的報表')
  await expect(page.locator('[data-metric=conversion]')).toHaveText('0.00%')
  await page.getByRole('button', { name: '清除' }).click()
  await expect(page.locator('#table-status')).toContainText('3,600')
})
