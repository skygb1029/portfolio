import { useState } from 'react'
import { projects } from './projects.js'
import SearchBox from './SearchBox.jsx'

function ProjectItem({ project }) {
  return <li><strong>{project.title}</strong> · {project.category}</li>
}

function ProjectList({ projects }) {
  if (projects.length === 0) return <p>沒有符合的作品</p>
  return (
    <ul aria-label="作品">
      {projects.map(project => <ProjectItem key={project.id} project={project} />)}
    </ul>
  )
}

export default function Lesson() {
  const [query, setQuery] = useState('')
  // TODO 用 query 篩選原始資料。
  const visibleProjects = projects

  return (
    <section>
      <h1>React 受控搜尋欄位</h1>
      {/* TODO 把可更新 query 的回呼傳給搜尋欄位。 */}
      <SearchBox value={query} onChange={() => {}} />
      <p role="status">{visibleProjects.length} 項作品</p>
      <ProjectList projects={visibleProjects} />
    </section>
  )
}
