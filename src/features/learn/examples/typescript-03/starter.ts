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
  // TODO 依 kind 處理四種分支，最後加入 never 檢查。
  return state.kind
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
