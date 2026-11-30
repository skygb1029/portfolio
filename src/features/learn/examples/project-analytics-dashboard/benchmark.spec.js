import { expect, test } from '@playwright/test'

test('同資料 7 組效能比較可重現', async ({ page }, testInfo) => {
  test.setTimeout(90000)
  await page.setViewportSize({ width: 1280, height: 900 })
  const session = await page.context().newCDPSession(page)
  const cpuThrottlingRate = 4
  await session.send('Emulation.setCPUThrottlingRate', { rate: cpuThrottlingRate })
  await page.goto(process.env.ACADEMY_REFERENCE === '1' ? '/?reference=1' : '/')
  await page.getByRole('button', { name: '量測前後版本' }).click()
  await expect(page.getByText('前後版本資料一致，量測完成', { exact: true })).toBeVisible({ timeout: 65000 })
  await page.getByText('查看可複製的原始結果', { exact: true }).click()
  const result = JSON.parse(await page.getByLabel('原始樣本與測試條件').inputValue())
  expect(result.rows).toBe(3600)
  expect(result.before.samples).toHaveLength(7)
  expect(result.after.samples).toHaveLength(7)
  expect(result.before.domRows).toBe(3600)
  expect(result.after.domRows).toBe(25)
  expect(result.reportSignature.ids).toHaveLength(25)
  for (const mode of ['before', 'after']) {
    expect(result[mode].samples.every(sample => Number.isFinite(sample.durationMs) && sample.durationMs >= 0)).toBe(true)
  }
  const record = { ...result, viewport: { width: 1280, height: 900 }, cpuThrottlingRate }
  await testInfo.attach('benchmark.json', { body: JSON.stringify(record, null, 2), contentType: 'application/json' })
  console.log('BENCHMARK ' + JSON.stringify(record))
})
