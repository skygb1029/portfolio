import { normalize, type ReportRow, type V2Row } from './adapter.ts'

const row: ReportRow = normalize({ version: 2, reportId: 'r-1', cents: 300 })
// @ts-expect-error v2 的 cents 必須是數字。
const invalid: V2Row = { version: 2, reportId: 'r-1', cents: '300' }
void [row, invalid]
