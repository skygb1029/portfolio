import { useState } from 'react'
import { projects } from './projects.js'

function ProjectList({ projects }) {
  // TODO 組合 ProjectItem，並用 id 當 key。空清單顯示一段訊息。
  return <p>待完成清單，目前資料有 {projects.length} 筆。</p>
}

export default function Lesson() {
  const [mode, setMode] = useState('all')
  const visibleProjects = mode === 'empty' ? [] :
    mode === 'featured' ? projects.filter(project => project.featured) : projects

  return (
    <section>
      <h1>React 作品清單</h1>
      <div className="controls">
        <label htmlFor="mode">顯示範圍</label>
        <select id="mode" value={mode} onChange={event => setMode(event.currentTarget.value)}>
          <option value="all">全部</option>
          <option value="featured">只看精選</option>
          <option value="empty">顯示空清單</option>
        </select>
      </div>
      <p role="status">{visibleProjects.length} 項作品</p>
      <ProjectList projects={visibleProjects} />
    </section>
  )
}
