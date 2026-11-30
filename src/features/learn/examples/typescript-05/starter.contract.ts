export type Report = { revenue: number; orders: number; region: string }
export type FormatterMap<T> = { [K in keyof T]: (value: T[K]) => string }
export type NumericKeys<T> = { [K in keyof T]-?: T[K] extends number ? K : never }[keyof T]

export const numericFields: readonly NumericKeys<Report>[] = ['revenue', 'orders']
export const report: Report = { revenue: 1280, orders: 8, region: '北區' }

const formatters: FormatterMap<Report> = {
  revenue: value => String(value), // TODO 加入貨幣格式。
  orders: value => String(value), // TODO 加入筆數格式。
  region: value => value,
}

export function formatField<K extends keyof Report>(key: K): string {
  return formatters[key](report[key])
}

export function isField(key: string): key is keyof Report {
  return Object.hasOwn(report, key)
}
