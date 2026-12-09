import assert from 'node:assert/strict'
import { test } from 'node:test'
import { questions, topics, resolveTopic, groupQuestions } from '../src/data/interviewBank.ts'

const labels = new Map(topics.map(topic => [topic.id, topic.label]))
const flattened = groups => groups.flatMap(group => group.questions)

test('all 41 questions have one valid topic and unique prompts', () => {
  const all = flattened(groupQuestions('all', false))
  assert.equal(all.length, 41)
  assert.equal(labels.size, 8)
  assert.equal(new Set(all.map(q => q.prompt)).size, all.length)
  for (const q of questions) {
    assert.ok(labels.has(q.topic))
    assert.ok(q.guide.trim())
  }
  assert.deepEqual(new Set(all), new Set(questions))
})

for (const [topic, phrase] of [
  ['typescript', 'interface 和 type'],
  ['realtime', '每一筆都重要、不能丟'],
  ['frameworks', '開發體驗、生態與維護'],
]) {
  test('new debrief appears only under ' + topic, () => {
    const matching = questions.filter(q => q.prompt.includes(phrase))
    assert.equal(matching.length, 1)
    assert.equal(matching[0].topic, topic)
    assert.ok(flattened(groupQuestions(topic, false)).includes(matching[0]))
    for (const other of topics.filter(o => o.id !== topic)) {
      assert.ok(!flattened(groupQuestions(other.id, false)).includes(matching[0]))
    }
  })
}

test('reported-only excludes practice questions and preserves seven report links', () => {
  const reported = flattened(groupQuestions('all', true))
  assert.equal(reported.length, 7)
  assert.ok(reported.every(q => q.source.startsWith('https://interview.tw/')))
  assert.deepEqual(groupQuestions('typescript', true), [])
  assert.equal(flattened(groupQuestions('frameworks', true)).length, 2)
})

test('invalid and repeated topic parameters fall back to all', () => {
  assert.equal(resolveTopic('realtime'), 'realtime')
  for (const q of [undefined, null, ['realtime', 'typescript'], 'koti', 'invalid']) {
    assert.equal(resolveTopic(q), 'all')
    assert.equal(flattened(groupQuestions(q, false)).length, 41)
  }
})

test('lossless data answer covers backfill, backlog and rendering separately', () => {
  const q = questions.find(q => q.prompt.includes('每一筆都重要'))
  for (const term of ['去重', '序號', '補抓', '批次更新', '只渲染可見列', '佇列積壓']) {
    assert.ok(q.guide.includes(term), term)
  }
})
