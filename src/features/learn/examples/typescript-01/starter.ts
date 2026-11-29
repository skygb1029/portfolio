type Project = {
  id: string
  title: string
  // TODO 所有作品都有分類，將 category 改成必填。
  category?: string
}

function findTitles(_records: readonly Project[], _keyword: string): string[] {
  // TODO 根據 keyword 篩選並回傳標題。
  return []
}

const projects: Project[] = [
  { id: 'weather', title: 'Weather Card', category: '資料呈現' },
  { id: 'grid', title: 'Grid Collection', category: '響應式版面' },
  { id: 'signup', title: 'Sign-up Form', category: '表單' },
]

const input = document.querySelector<HTMLInputElement>('#term')
const list = document.querySelector<HTMLUListElement>('#results')
const statusLine = document.querySelector('#result')

if (input && list && statusLine) {
  const render = () => {
    const titles = findTitles(projects, input.value)
    list.replaceChildren(...titles.map(title => {
      const item = document.createElement('li')
      item.textContent = title
      return item
    }))
    statusLine.textContent = titles.length ? titles.length + ' 項作品' : '沒有符合的作品'
  }

  input.addEventListener('input', render)
  render()
}
