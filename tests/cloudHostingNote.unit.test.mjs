import assert from 'node:assert/strict'
import { test } from 'node:test'
import { cloudHostingNote, cloudSqlSample, cutoverTarget, extraSchedulerCost, fx, jobSeconds, neonPaidSample, referenceBill, referenceMemory, toTwd } from '../src/data/cloudHostingNote.ts'

test('currency, proportions, and schedule examples use the documented units', () => {
  assert.equal(fx, 33.04)
  assert.equal(toTwd(5).toFixed(2), '165.20')
  assert.equal(toTwd(referenceBill).toFixed(2), '503.86')
  assert.equal(toTwd(cutoverTarget).toFixed(2), '156.94')
  assert.equal((100 * referenceMemory / referenceBill).toFixed(1), '98.6')
  assert.equal((100 * (referenceBill - 5) / referenceBill).toFixed(1), '67.2')
  assert.equal(jobSeconds, 46500)
  assert.equal(extraSchedulerCost(5, 3).toFixed(2), '0.20')
  assert.equal(extraSchedulerCost(5, 0).toFixed(2), '0.50')
  assert.equal(extraSchedulerCost(1, 3), 0)
  assert.equal(cloudSqlSample.toFixed(2), '7.67')
  assert.equal(neonPaidSample.toFixed(2), '5.65')
})
test('cost charts have accessible labels and values within scope', () => {
  const charts = cloudHostingNote.sections.flatMap(s => s.chart ? [s.chart] : [])
  assert.equal(charts.length, 2)
  for (const chart of charts) {
    assert.ok(chart.caption && chart.max > 0)
    for (const bar of chart.bars) assert.ok(bar.label && bar.value >= 0 && bar.value <= chart.max)
  }
  assert.equal(charts[0].bars.reduce((sum, bar) => sum + bar.value, 0).toFixed(2), referenceBill.toFixed(2))
  assert.equal(charts[1].bars[0].kind, 'observed')
  assert.equal(charts[1].bars[1].kind, 'plan')
})
test('the article explains all providers and preserves complete, sourced tables', () => {
  assert.equal(cloudHostingNote.id, 'cloud-hosting-postgres-cost')
  assert.equal(new Set(cloudHostingNote.sections.map(s => s.heading)).size, cloudHostingNote.sections.length)
  assert.equal(cloudHostingNote.sections.filter(s => s.diagram).length, 8)
  for (const { table } of cloudHostingNote.sections) if (table) {
    assert.ok(table.caption && table.rows.length)
    for (const row of table.rows) assert.equal(row.length, table.columns.length)
  }
  assert.ok(cloudHostingNote.sources.length >= 12)
  assert.ok(cloudHostingNote.sources.every(source => new URL(source.url).protocol === 'https:'))
})
