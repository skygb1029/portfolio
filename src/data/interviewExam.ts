import { questions, topics } from './interviewBank.ts'
import { practiceTopics } from './interviewPractice.ts'
import { debriefLessons } from './interviewDebriefLessons.ts'
import { learnTopics, lessons } from '../features/learn/catalog.ts'

export interface ExamQuestion {
  id: string
  topic: string
  prompt: string
  short: string
  lesson: string
  practice?: string
  example?: string
  followUp?: { title: string; body: string }
}
export interface ExamPaper {
  id: string
  name: string
  created: number
  ids: string[]
  answers: Record<string, string>
  submitted: boolean
}
export const EXAM_STORAGE = 'jrjim.interview.papers.v1'
export const presets = [
  { id:'vue', label:'Vue／金融系統（凱基型）', topics:['vue','api','realtime','js-ts','quality','experience','typescript','delivery'] },
  { id:'react', label:'React／TypeScript（科替型）', topics:['frameworks','typescript','build','api','realtime','ui','delivery','js-ts'] },
  { id:'nuxt', label:'Vue／Nuxt／SSR', topics:['nuxt','ssr-oral','vue','build','realtime','quality'] },
]
export const examTopics = [...practiceTopics.map(t => ({id:t.id,label:t.title})), ...topics, ...Object.entries(learnTopics).map(([id,t])=>({id:'learn-'+id,label:'教學檢核 · '+t.label}))]
export const questionLimit = 20
export const paperLimit = 12
export const answerLimit = 5000

function normalize(prompt:string) {
  return prompt.normalize('NFKC').replace(/\s+/g,'').toLowerCase()
}

function hash(input:string) {
  let key=2166136261
  for (let i=0;i<input.length;i++) key=Math.imul(key^input.charCodeAt(i),16777619)
  return (key>>>0).toString(36)
}
const seen=new Set<string>()
const bank:ExamQuestion[]=[]
function add(q:Omit<ExamQuestion,'id'>) {
  const prompt=normalize(q.prompt)
  if(seen.has(prompt)) return
  seen.add(prompt)
  bank.push({...q,id:q.topic+'-'+hash(prompt)})
}

for(const t of practiceTopics) for(const q of t.questions) add({
  topic:t.id,prompt:q.prompt,short:q.answer,lesson:q.lesson.explanation,
  practice:q.lesson.practice,example:q.example,followUp:q.followUp,
})
for(const q of questions) add({
  topic:q.topic,prompt:q.prompt,short:q.guide,lesson:debriefLessons.get(q.prompt) ?? q.guide,
})
for(const lesson of lessons) {
  const quiz=lesson.exercise.quiz
  add({
    topic:'learn-'+lesson.topic,prompt:quiz.question+' 請寫出答案並說明理由。',
    short:quiz.options[quiz.correct]??'',lesson:quiz.feedback,practice:lesson.exercise.task,
    example:lesson.exercise.solution,
  })
}
export const examQuestions = bank
export const questionById = new Map(bank.map(q=>[q.id,q]))
export const labelByTopic = new Map(examTopics.map(t=>[t.id,t.label]))
export const defaultTopics = presets[0]!.topics

type Random = () => number
function shuffled<T>(source: readonly T[], random:Random) {
  const list=[...source]
  for(let i=list.length-1;i>0;i--) {
    const j=Math.floor(random()*(i+1))
    ;[list[i],list[j]]=[list[j]!,list[i]!]
  }
  return list
}
function matches(q:ExamQuestion,terms:string[]) {
  const haystack=(q.prompt+' '+labelByTopic.get(q.topic)).toLowerCase()
  return terms.reduce((n,term)=>n+(haystack.includes(term)?1:0),0)
}
export function drawExam(topicIds:string[], count:number, keywords='', random:Random=Math.random) {
  const selected=[...new Set(topicIds)]
  const configured=selected.length ? selected : examTopics.map(t=>t.id)
  const terms=[...new Set(keywords.trim().toLowerCase().split(/[\s,，、]+/).filter(Boolean))].slice(0,12)
  const pools=configured.map(topic=>shuffled(bank.filter(q=>q.topic===topic),random)
    .sort((a,b)=>matches(b,terms)-matches(a,terms))).filter(pool=>pool.length)
  const result:ExamQuestion[]=[]
  const wanted=Math.max(1,Math.min(questionLimit,Math.trunc(count)||1))
  if(terms.length) pools.sort((a,b)=>matches(b[0]!,terms)-matches(a[0]!,terms))
  while(result.length<wanted && pools.some(pool=>pool.length)) {
    for(const pool of pools) {
      const q=pool.shift()
      if(q) result.push(q)
      if(result.length===wanted) break
    }
  }
  return result
}

function objectOf(value:unknown): value is Record<string,unknown> {
  return value!==null && typeof value==='object' && !Array.isArray(value)
}
export function readPapers(raw:string|null):ExamPaper[] {
  if(!raw) return []
  try {
    const parsed:unknown=JSON.parse(raw)
    if(!Array.isArray(parsed)) return []
    const used=new Set<string>()
    const result:ExamPaper[]=[]
    for(const value of parsed.slice(0,paperLimit)) {
      if(!objectOf(value) || typeof value.id!=='string' || used.has(value.id) ||
        typeof value.name!=='string' || typeof value.created!=='number' ||
        !Number.isFinite(value.created) || Math.abs(value.created)>8e15 || !Array.isArray(value.ids)) continue
      const ids=[...new Set(value.ids.filter((id):id is string=>typeof id==='string' && questionById.has(id)))].slice(0,questionLimit)
      if(!ids.length) continue
      const saved=objectOf(value.answers)?value.answers:{}
      const answers=Object.fromEntries(ids.flatMap(id=>typeof saved[id]==='string'?[[id,saved[id].slice(0,answerLimit)]]:[]))
      used.add(value.id)
      result.push({id:value.id,name:value.name.slice(0,90),created:value.created,ids,answers,submitted:value.submitted===true})
    }
    return result
  } catch { return [] }
}
export function answerCount(paper:ExamPaper) {
  return paper.ids.filter(id=>!!paper.answers[id]?.trim()).length
}
