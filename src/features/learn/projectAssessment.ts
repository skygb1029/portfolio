import type { LearnProject, ProjectCheck } from './catalog'

export const projectPassingScore = 80

export function projectChecks(project: LearnProject) {
  return project.rubric.flatMap(group => group.checks)
}

export function sumCheckPoints(checks: readonly ProjectCheck[]) {
  return checks.reduce((sum, check) => sum + check.points, 0)
}

export function assessProject(project: LearnProject, checkedIds?: readonly string[]) {
  const checks = projectChecks(project)
  const checked = new Set(checkedIds)
  const awarded = checks.filter(check => checked.has(check.id))
  const missingRequired = checks.filter(check => check.required && !checked.has(check.id))
  const score = sumCheckPoints(awarded)
  const passed = score >= projectPassingScore && missingRequired.length === 0
  return {
    score,
    total: sumCheckPoints(checks),
    checkedCount: awarded.length,
    checkCount: checks.length,
    missingRequired,
    passed,
    label: passed ? '自評通過' : checkedIds ? '自評進行中' : '尚未自評',
  }
}
