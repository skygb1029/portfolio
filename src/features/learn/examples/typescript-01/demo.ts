type Project = {
  id: string
  title: string
  category: string
}

function findTitles(records: readonly Project[], keyword: string): string[] {
  const term = keyword.trim().toLowerCase()
  return records.filter(project => project.title.toLowerCase().includes(term)).map(project => project.title)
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
