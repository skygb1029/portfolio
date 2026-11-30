import { buildAfter, buildBefore, dataVersion, defaultFilters, pageSize, type Mode, type Row } from './analytics.ts'
import { renderRows, visibleIds } from './render.ts'

interface Sample { durationMs: number; domRows: number }
const pairs = 7
const warmups = 2
const surfaceWidth = 760
const frame = () => new Promise<void>(done => requestAnimationFrame(() => done()))

function median(values: readonly number[]): number {
  return [...values].sort((a, b) => a - b)[Math.floor(values.length / 2)]!
}

export async function benchmark(rows: readonly Row[], signal: AbortSignal, optimizedMode: Mode) {
  const host = document.createElement('div')
  host.className = 'benchmark-surface'
  host.style.width = surfaceWidth + 'px'
  host.setAttribute('aria-hidden', 'true')
  const table = document.createElement('table')
  const body = table.createTBody()
  host.append(table)
  document.body.append(host)
  const filters = { ...defaultFilters, sort: 'revenue' as const }
  const samples: Record<Mode, Sample[]> = { before: [], after: [] }
  const signatures: Record<Mode, string> = { before: '', after: '' }

  function measure(mode: Mode): Sample {
    body.replaceChildren()
    const start = performance.now()
    const implementation = mode === 'before' ? 'before' : optimizedMode
    const build = implementation === 'before' ? buildBefore : buildAfter
    const report = build(rows, filters)
    const domRows = renderRows(body, report.rows, 1, implementation)
    table.getBoundingClientRect()
    const durationMs = performance.now() - start
    signatures[mode] = JSON.stringify({ metrics: report.metrics, ids: visibleIds(body) })
    return { durationMs, domRows }
  }

  try {
    for (let index = -warmups; index < pairs; index++) {
      const order: Mode[] = index % 2 === 0 ? ['before', 'after'] : ['after', 'before']
      for (const mode of order) {
        await frame()
        signal.throwIfAborted()
        const sample = measure(mode)
        if (index >= 0) samples[mode].push(sample)
      }
    }
    if (signatures.before !== signatures.after) throw Error('前後版本的結果不同，請先修正再比較。')
    return {
      dataVersion, rows: rows.length, pageSize, warmupsPerVersion: warmups, pairs, surfaceWidth, filters,
      reportSignature: JSON.parse(signatures.before),
      browser: navigator.userAgent,
      metric: '資料準備、建立列、DOM 寫入及強制布局的耗時（ms）',
      before: { medianMs: median(samples.before.map(sample => sample.durationMs)), domRows: samples.before[0]!.domRows, samples: samples.before },
      after: { medianMs: median(samples.after.map(sample => sample.durationMs)), domRows: samples.after[0]!.domRows, samples: samples.after },
    }
  } finally {
    host.remove()
  }
}
export type BenchmarkResult = Awaited<ReturnType<typeof benchmark>>
