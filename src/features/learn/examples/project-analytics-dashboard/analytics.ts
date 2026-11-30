export const dataVersion = 'academy-reports-v1'
export const pageSize = 25
export const regions = ['北區', '中區', '南區'] as const
export const channels = ['網站', 'App', '門市'] as const
export const sortOptions = ['id', 'revenue', 'orders'] as const
export type Region = typeof regions[number]
export type Sort = typeof sortOptions[number]
export type Mode = 'before' | 'after'
export type Row = { id: number; region: Region; channel: typeof channels[number]; orders: number; visits: number; revenue: number }
export type Filters = { region: Region | ''; search: string; sort: Sort }
export type Metrics = { visits: number; orders: number; revenue: number }
export type Report = { rows: Row[]; metrics: Metrics }

export const defaultFilters: Filters = { region: '', search: '', sort: 'id' }

export function makeFixture(count = 3600): Row[] {
  return Array.from({ length: count }, (_, index) => {
    const hours = (index * 53) % 111
    const orders = 2 + (index * 17) % 61
    return {
      id: index + 1,
      region: regions[index % regions.length]!,
      channel: channels[Math.floor(index / 3) % channels.length]!,
      orders,
      visits: 80 + hours * 9 + orders,
      revenue: orders * (160 + (index * 29) % 490),
    }
  })
}

function predicate(filters: Filters) {
  const term = filters.search.trim().toLocaleLowerCase()
  return (row: Row) => (!filters.region || row.region === filters.region) &&
    (!term || (row.id + ' ' + row.region + ' ' + row.channel).toLocaleLowerCase().includes(term))
}

function compare(sort: Sort) {
  return (left: Row, right: Row) => sort === 'id' ? left.id - right.id : right[sort] - left[sort] || left.id - right.id
}

export function buildBefore(rows: readonly Row[], filters: Filters): Report {
  const result = rows.filter(predicate(filters)).sort(compare(filters.sort))
  return {
    rows: result,
    metrics: {
      visits: result.reduce((sum, row) => sum + row.visits, 0),
      orders: result.reduce((sum, row) => sum + row.orders, 0),
      revenue: result.reduce((sum, row) => sum + row.revenue, 0),
    },
  }
}

export function buildAfter(rows: readonly Row[], filters: Filters): Report {
  const matching = predicate(filters)
  const result: Row[] = []
  const metrics = { visits: 0, orders: 0, revenue: 0 }
  for (const row of rows) {
    if (!matching(row)) continue
    result.push(row)
    metrics.visits += row.visits
    metrics.orders += row.orders
    metrics.revenue += row.revenue
  }
  result.sort(compare(filters.sort))
  return { rows: result, metrics }
}

export function getPage(rows: readonly Row[], requested: number) {
  const totalPages = Math.max(1, Math.ceil(rows.length / pageSize))
  const page = Math.min(totalPages, Math.max(1, requested))
  const first = (page - 1) * pageSize
  return { page, totalPages, first, end: first + pageSize }
}

export function conversion(metrics: Metrics): string {
  return metrics.visits ? (metrics.orders / metrics.visits * 100).toFixed(2) + '%' : '0.00%'
}
