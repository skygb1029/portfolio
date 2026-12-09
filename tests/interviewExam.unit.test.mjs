import assert from 'node:assert/strict'
import { test } from 'node:test'
import { questions, topics } from '../src/data/interviewBank.ts'
import { debriefLessons } from '../src/data/interviewDebriefLessons.ts'
import { practiceTopics } from '../src/data/interviewPractice.ts'
import { lessons } from '../src/features/learn/catalog.ts'
import { answerCount, drawExam, examQuestions, presets, questionLimit, readPapers } from '../src/data/interviewExam.ts'

test('all sources have complete answer layers and unique exam IDs',()=>{
 assert.equal(questions.length,41)
 assert.equal(topics.length,8)
 assert.equal(debriefLessons.size,questions.length)
 assert.ok(questions.every(q=>(debriefLessons.get(q.prompt)?.length??0)>30 && q.guide))
 assert.ok(practiceTopics.every(t=>t.questions.every(q=>examQuestions.some(e=>e.prompt===q.prompt))))
 assert.ok(questions.every(q=>examQuestions.some(e=>e.prompt===q.prompt)))
 assert.ok(lessons.every(l=>examQuestions.some(q=>q.prompt===l.exercise.quiz.question+' 請寫出答案並說明理由。')))
 assert.equal(examQuestions.length,new Set(examQuestions.map(q=>q.id)).size)
 assert.ok(examQuestions.every(q=>q.short&&q.lesson))
})
test('matching keywords rank higher while selected topics, mix, and limits are respected',()=>{
 const subset=drawExam(['frameworks','typescript','frameworks'],8,'React',()=>0.4)
 assert.equal(subset.length,8)
 assert.equal(new Set(subset.map(q=>q.id)).size,8)
 assert.equal(new Set(subset.map(q=>q.topic)).size,2)
 assert.equal(subset[0].topic,'frameworks')
 assert.ok(subset[0].prompt.includes('React'))
 assert.equal(drawExam([],999).length,questionLimit)
 assert.deepEqual(drawExam(['bogus'],6),[])
 assert.equal(drawExam(['learn-sass'],20).length,examQuestions.filter(q=>q.topic==='learn-sass').length)
 assert.ok(presets.every(p=>drawExam(p.topics,8).length===8))
})
test('papers retain order and isolate answers; invalid or unrelated data is discarded',()=>{
 const ids=drawExam(['vue'],2,'',()=>0.1).map(q=>q.id)
 const sample={id:'one',name:'mock',created:1,ids:[...ids,ids[0],'unknown'],answers:{[ids[0]]:' first ',"unknown":'bad'},submitted:false}
 const [a,b]=readPapers(JSON.stringify([sample,{...sample,id:'two',answers:{},submitted:true}]))
 assert.deepEqual(a.ids,ids)
 assert.equal(answerCount(a),1)
 assert.equal(answerCount(b),0)
 assert.equal(b.submitted,true)
 assert.equal(a.answers.unknown,undefined)
 assert.deepEqual(readPapers('{'),[])
 assert.deepEqual(readPapers('{"invalid":true}'),[])
 assert.equal(readPapers(JSON.stringify([sample,sample])).length,1)
})
