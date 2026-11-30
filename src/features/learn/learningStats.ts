export const learningEventPrefix = 'learning:v1:'
export const learningEvents = ['opened', 'quiz_completed', 'practice_started', 'practice_failed'] as const
export const practiceFailures = ['timeout', 'load_error', 'runtime_error'] as const
export const learningPeriods = [7, 28, 90] as const
export const demoStatusType = 'jr-learning-demo:v1'

export type LearningEvent = typeof learningEvents[number]
export type PracticeFailure = typeof practiceFailures[number]
export type LearningPeriod = typeof learningPeriods[number]
export type LearningSignal =
  | { lesson: string; visit: string; event: Exclude<LearningEvent, 'practice_failed'> }
  | { lesson: string; visit: string; event: 'practice_failed'; reason: PracticeFailure }

export type LearningCounts = {
  opened: number
  quiz_completed: number
  practice_started: number
  practice_failed: number
  reasons: Record<PracticeFailure, number>
}

export type LearningReport = {
  days: LearningPeriod
  from: string
  through: string
  lessons: Record<string, LearningCounts>
}

export function emptyLearningCounts(): LearningCounts {
  return {
    opened: 0,
    quiz_completed: 0,
    practice_started: 0,
    practice_failed: 0,
    reasons: { timeout: 0, load_error: 0, runtime_error: 0 },
  }
}

export function addLearningCounts(target: LearningCounts, source: LearningCounts) {
  for (const event of learningEvents) target[event] += source[event]
  for (const reason of practiceFailures) target.reasons[reason] += source.reasons[reason]
}
