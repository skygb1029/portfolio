import { useEventListener } from '@vueuse/core'
import { ref } from 'vue'
import { learnProjects, type LearnProject } from './catalog'
import { projectChecks } from './projectAssessment'

const prefix = 'jrjim-learn-project-v1:'
const entries = ref<Partial<Record<string, readonly string[]>>>({})
const storageUnavailable = ref(false)
let initialized = false

function read(project: LearnProject) {
  const raw = localStorage.getItem(prefix + project.slug)
  if (!raw) return undefined
  let data: unknown
  try { data = JSON.parse(raw) } catch { return undefined }
  if (!Array.isArray(data)) return undefined
  return projectChecks(project).filter(check => data.includes(check.id)).map(check => check.id)
}

function refresh() {
  try {
    entries.value = Object.fromEntries(learnProjects.map(project => [project.slug, read(project)]))
  } catch {
    storageUnavailable.value = true
  }
}

function setProjectCheck(project: LearnProject, id: string, checked: boolean) {
  if (!projectChecks(project).some(check => check.id === id)) return
  let current = entries.value[project.slug]
  if (!storageUnavailable.value) {
    try { current = read(project) } catch { storageUnavailable.value = true }
  }
  const next = new Set(current)
  if (checked) next.add(id)
  else next.delete(id)
  const checkedIds = [...next]
  entries.value = { ...entries.value, [project.slug]: checkedIds }
  try {
    localStorage.setItem(prefix + project.slug, JSON.stringify(checkedIds))
    storageUnavailable.value = false
  } catch {
    storageUnavailable.value = true
  }
}

export function useProjectProgress() {
  if (!initialized) {
    initialized = true
    refresh()
  }
  useEventListener(window, 'storage', event => {
    if (event.key === null || event.key.startsWith(prefix)) refresh()
  })
  return { projectProgress: entries, projectStorageUnavailable: storageUnavailable, setProjectCheck }
}
