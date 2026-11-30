import { expect, test } from '@playwright/test'

test('資料錯誤與局部渲染錯誤皆可恢復', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: '載入破損資料' }).click()
  await expect(page.getByRole('alert')).toHaveText('報表資料格式不正確')
  await page.getByRole('button', { name: '測試渲染錯誤' }).click()
  await expect(page.getByRole('alert')).toHaveText('報表渲染失敗')
  await expect(page.getByRole('button', { name: '載入正常資料' })).toBeEnabled()
  await page.getByRole('button', { name: '恢復報表' }).click()
  await expect(page.getByRole('heading', { name: '每週營收' })).toBeVisible()
})
