import { expect, test } from '@playwright/test'

test('共用控制可鍵盤操作且阻止重複啟動', async ({ page }) => {
  await page.goto('/')
  const update = page.getByRole('button', { name: '更新摘要' })
  const exportReport = page.getByRole('button', { name: '匯出報表' })
  await update.focus()
  await page.keyboard.press('Enter')
  await expect(update).toBeDisabled()
  await expect(exportReport).toBeDisabled()
  await expect(page.getByRole('status')).toHaveText('更新摘要完成')
  await exportReport.focus()
  await page.keyboard.press('Space')
  await expect(page.getByRole('status')).toHaveText('匯出報表完成')
})
