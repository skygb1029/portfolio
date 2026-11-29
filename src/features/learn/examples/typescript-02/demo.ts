type TitleResult =
  | { kind: 'ready'; value: string }
  | { kind: 'missing' }
  | { kind: 'invalid' }

function parseTitle(input: unknown): TitleResult {
  if (input === null) return { kind: 'missing' }
  if (typeof input !== 'string') return { kind: 'invalid' }

  const value = input.trim()
  return value ? { kind: 'ready', value } : { kind: 'missing' }
}

const samples: Record<string, unknown> = {
  valid: ' Grid Collection ',
  empty: '',
  spaces: '   ',
  null: null,
  number: 42,
}

const picker = document.querySelector<HTMLSelectElement>('#value-case')
const resultLine = document.querySelector('#result')

if (picker && resultLine) {
  const render = () => {
    const result = parseTitle(samples[picker.value])
    switch (result.kind) {
      case 'ready': resultLine.textContent = '有效標題：' + result.value; break
      case 'missing': resultLine.textContent = '請輸入作品標題'; break
      case 'invalid': resultLine.textContent = '標題格式不正確'; break
    }
  }
  picker.addEventListener('change', render)
  render()
}
