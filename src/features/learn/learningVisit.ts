import type { LearningEvent, LearningSignal, PracticeFailure } from './learningStats'

export function startLearningVisit(lesson: string) {
  const privacy = navigator as Navigator & { globalPrivacyControl?: boolean }
  if (privacy.globalPrivacyControl || privacy.doNotTrack === '1' || !globalThis.crypto?.randomUUID) return

  const visit = crypto.randomUUID()
  const sent = new Set<LearningEvent>()
  let pending = Promise.resolve(true)

  async function transmit(signal: LearningSignal) {
    // Reuse the same event ID inputs on retry so a lost response cannot double-count.
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        const response = await fetch('/api/learning-analytics', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(signal),
          credentials: 'omit',
          referrerPolicy: 'no-referrer',
          keepalive: true,
        })
        if (response.ok) return true
        if (response.status < 500) return false
      } catch {
        // Analytics must never interrupt the lesson.
      }
    }
    return false
  }

  function enqueue(signal: LearningSignal) {
    if (sent.has(signal.event)) return
    sent.add(signal.event)
    pending = pending.then(async opened => {
      if (signal.event === 'opened') return transmit(signal)
      if (opened) await transmit(signal)
      return opened
    })
  }

  enqueue({ lesson, visit, event: 'opened' })
  return {
    completeQuiz: () => enqueue({ lesson, visit, event: 'quiz_completed' }),
    startPractice: () => enqueue({ lesson, visit, event: 'practice_started' }),
    failPractice: (reason: PracticeFailure) => enqueue({ lesson, visit, event: 'practice_failed', reason }),
  }
}
