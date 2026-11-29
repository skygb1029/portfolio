import { useState } from 'react'
import { projects } from './projects.js'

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
