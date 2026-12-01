import type { PracticeQuestion } from '@/data/interviewPractice'

export const labPath = '/interview-practice/labs'
export const interviewLabId = (question: PracticeQuestion) =>
  question.writtenExam ? 'q' + question.writtenExam : question.labId
