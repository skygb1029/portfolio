export type V1Row = { version: 1; reportId: string; cents: string }
export type V2Row = { version: 2; reportId: string; cents: number }
export type ReportRow = { id: string; cents: number }

export function normalize(input: V1Row | V2Row): ReportRow {
  const cents = input.version === 1 ? Number(input.cents) : input.cents
  if (!input.reportId.trim() || !Number.isSafeInteger(cents) || cents < 0) throw Error('資料格式錯誤')
  return { id: input.reportId, cents }
}

export function parseReport(raw: unknown): ReportRow {
  if (!raw || typeof raw !== 'object' || !('reportId' in raw) || typeof raw.reportId !== 'string'
    || !('version' in raw) || !('cents' in raw)) throw Error('資料格式錯誤')
  if (raw.version === 1 && typeof raw.cents === 'string' && /^\d+$/.test(raw.cents)) {
    return normalize({ version: 1, reportId: raw.reportId, cents: raw.cents })
  }
  if (raw.version === 2 && typeof raw.cents === 'number') {
    return normalize({ version: 2, reportId: raw.reportId, cents: raw.cents })
  }
  throw Error('資料格式錯誤')
}
