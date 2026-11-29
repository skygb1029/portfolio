import { expect, test } from '@playwright/test'

test('失敗後重試仍使用已送出的關鍵字', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: '下次查詢失敗' }).click()
  const query = page.getByLabel('搜尋商品')
  await query.fill('燈')
  await query.press('Enter')
  await expect(page.getByRole('status')).toHaveText('載入失敗，可重試')
  await query.fill('杯')
  await page.getByRole('button', { name: '重試' }).click()
  await expect(page.getByRole('list')).toContainText('工作桌燈')
  await query.fill('不存在')
  await query.press('Enter')
  await expect(page.getByRole('status')).toHaveText('沒有符合的商品')
})

test('慢回應不可覆蓋較新的搜尋', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: '測試請求競態' }).click()
  await expect(page.getByRole('list')).toContainText('工作桌燈')
  await page.waitForTimeout(850)
  await expect(page.getByRole('list')).toContainText('工作桌燈')
});
