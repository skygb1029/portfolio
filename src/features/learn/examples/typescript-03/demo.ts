type LoadState<T> =
  | { kind: 'loading' }
  | { kind: 'success'; data: T }
  | { kind: 'empty' }
  | { kind: 'error'; message: string }

const examples: Record<string, LoadState<string[]>> = {
  loading: { kind: 'loading' },
  success: { kind: 'success', data: ['工作桌燈', '陶瓷咖啡杯'] },
  empty: { kind: 'empty' },
  error: { kind: 'error', message: '服務暫時無法使用' },
}

function message(state: LoadState<string[]>): string {
  switch (state.kind) {
    case 'loading': return '載入中'
    case 'success': return state.data.join('、')
    case 'empty': return '沒有符合的商品'
    case 'error': return state.message
    default: {
      const exhaustive: never = state
      return exhaustive
    }
  }
}

const output = document.querySelector('#result')
if (output) {
  output.textContent = message({ kind: 'loading' })
  document.querySelectorAll<HTMLButtonElement>('[data-value]').forEach(button => {
    button.addEventListener('click', () => {
      const example = examples[button.dataset.value ?? '']
      if (example) output.textContent = message(example)
    })
  })
}
