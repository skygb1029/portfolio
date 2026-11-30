import { numericFields, type NumericKeys, type Report } from './contract.ts'

const valid: NumericKeys<Report> = 'revenue'
// @ts-expect-error 區域是文字欄位。
const invalid: NumericKeys<Report> = 'region'
void [valid, invalid, numericFields]
