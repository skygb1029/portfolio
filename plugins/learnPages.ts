import { access, readFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { ssrOralLink, ssrOralTitle } from '../src/data/ssrInterview'
import {
  demoPath, findLesson, learnLevelGuides, learnLevels, learnProjects, learnTopicKeys, learnTopics, lessonBodyFile,
  lessonNeighbors, lessonPath, lessons, lessonsAtLevel, projectPath, starterPath,
} from '../src/features/learn/catalog'
import { renderLessonMarkdown } from '../src/features/learn/markdown'
import { findLessonInterview, lessonInterviewIds } from '../src/features/learn/lessonInterview'
import { resolveRoadmap, roadmapProjects, roadmapQuestions, roadmapReferences, roadmapUrl } from '../src/features/learn/roadmap'
import { projectChecks, projectPassingScore, sumCheckPoints } from '../src/features/learn/projectAssessment'

function verifyPrerequisites(id: string, lineage: readonly string[] = []) {
  const lesson = findLesson(id)
  if (!lesson || lineage.includes(id)) throw new Error('Invalid lesson prerequisite: ' + [...lineage, id].join(' → '))
  for (const prerequisite of lesson.prerequisites) verifyPrerequisites(prerequisite, [...lineage, id])
}

export async function learnPageBodies(escape: (text: string) => string, generated: ReadonlyMap<string, Uint8Array>) {
  const pages = new Map<string, string>()
  const link = (path: string, label: string) => '<a href="' + escape(path) + '">' + escape(label) + '</a>'
  const list = (items: readonly string[]) => '<ul>' + items.map(item => '<li>' + item + '</li>').join('') + '</ul>'
  const heading = (title: string, summary: string) => '<header class="learn-subhead"><h1>' + escape(title) + '</h1><p>' + escape(summary) + '</p></header>'
  const wrap = (body: string) => '<main id="main-content" class="learn-wrap learn-static">' + body + '</main>'
  const catalog = (items: typeof lessons) => list(items.map(item => link(lessonPath(item), item.title) + ' · ' + escape(learnLevels[item.level] + ' · ' + item.summary)))
  const back = '<p>' + link('/learn', '← 前端教學') + '</p>'
  const routes = [roadmapUrl, ...learnProjects.map(projectPath), ...learnTopicKeys.map(topic => '/learn/' + topic), ...lessons.map(lessonPath)]

  if (new Set(lessons.map(item => item.id)).size !== lessons.length || new Set(routes).size !== routes.length) {
    throw new Error('Duplicate lesson IDs or learning routes')
  }
  if (lessonInterviewIds.length !== lessons.length || lessonInterviewIds.some(id => !findLesson(id))) {
    throw new Error('Every published lesson must have exactly one interview question')
  }
  const details = (label: string, body: string) => '<details class="learn-details"><summary>' + escape(label) + '</summary><p>' + escape(body) + '</p></details>'

  for (const item of [...lessons, ...learnProjects]) {
    for (const key of [item.demo, item.starter]) {
      if (!/^[a-z0-9-]+$/.test(key)) throw new Error('Invalid learning asset: ' + key)
    }
    for (const path of [demoPath(item.demo), starterPath(item.starter, item.starterFormat)]) {
      if (!generated.has(path)) await access(resolve('public', '.' + path))
    }
  }

  const levelGuides = learnLevelGuides.map(guide => {
    const firstLesson = lessonsAtLevel(guide.level)[0]
    if (!firstLesson) throw new Error('Learning guide has no lessons: ' + guide.level)
    return '<strong>' + escape(learnLevels[guide.level]) + '</strong> · ' + escape(guide.readiness + ' ' + guide.outcome)
      + ' ' + link(lessonPath(firstLesson), '從這裡開始')
  })
  pages.set('/learn', wrap(heading('前端教學', '從網頁結構、版面到互動，練習七個前端主題，做出第一個響應式作品。')
    + '<p>' + link(roadmapUrl, '看完整學習路線') + ' · ' + link('/', '用咖啡點餐認識前端') + '</p>'
    + '<h2 id="learn-paths">找到適合的學習起點</h2>' + list(levelGuides)
    + '<h2>七個學習主題</h2>' + list(learnTopicKeys.map(topic => link('/learn/' + topic, learnTopics[topic].label)))
    + '<h2 id="learn-directory">課程目錄</h2>' + catalog(lessons) + '<h2 id="learn-projects">實作專題</h2>'
    + list(learnProjects.map(project => link(projectPath(project), learnLevels[project.level] + ' · ' + project.title)))))
  const orderedStages = resolveRoadmap('vue')
  const reactStages = resolveRoadmap('react')
  pages.set(roadmapUrl, wrap(back + heading('前端學習路線', '從網頁基礎到實戰專題，逐段練習並確認可以交付的成果。')
    + '<h2>開始前準備</h2><p>準備編輯器和瀏覽器，練習使用 DevTools，並依照下載練習附的 README 啟動工具鏈。</p>'
    + '<h2>我的學習進度</h2><p>開啟 JavaScript 即可切換框架支線及查看這個瀏覽器的進度。</p>'
    + '<h2>每堂課怎麼練</h2><p>先操作範例，再從起始檔獨立練習。核對清單、完成檢核，最後口頭作答課後面試題。</p>'
    + orderedStages.map((stage, index) => {
      const alternate = reactStages[index]!.lessons.filter(lesson => lesson.topic === 'react')
      return '<section id="roadmap-' + escape(stage.id) + '" class="learn-panel"><h2>' + escape(stage.title) + '</h2><p>'
        + escape(stage.description) + '</p><p><strong>階段驗收</strong> ' + escape(stage.check) + '</p>'
        + list(stage.lessons.map(lesson => link(lessonPath(lesson), lesson.title)))
        + (alternate.length ? '<h3>React 支線</h3>' + list(alternate.map(lesson => link(lessonPath(lesson), lesson.title))) : '')
        + '</section>'
    }).join('')
    + '<section id="roadmap-projects"><h2>實戰專題</h2>'
    + list(roadmapProjects.map(item => {
      const project = learnProjects.find(candidate => candidate.level === item.level)!
      return link(projectPath(project), project.title) + ' · ' + escape(item.steps + ' ' + item.evidence)
    }))
    + '</section><section id="roadmap-questions"><h2>學習常見問題</h2>'
    + roadmapQuestions.map(entry => details(entry.question, entry.answer)).join('')
    + list([link('/interview-practice', '開啟完整面試題庫'), link(ssrOralLink, ssrOralTitle)])
    + '</section>' + list(roadmapReferences.map(entry => link(entry.url, entry.label)))))
  for (const topic of learnTopicKeys) {
    pages.set('/learn/' + topic, wrap(back + heading(learnTopics[topic].label + ' 教學', learnTopics[topic].description)
      + '<h2>課程目錄</h2>' + catalog(lessons.filter(item => item.topic === topic))))
  }

  for (const lesson of lessons) {
    verifyPrerequisites(lesson.id)
    const { quiz, checks } = lesson.exercise
    const interview = findLessonInterview(lesson.id)
    if (!interview) throw new Error('Missing interview question for ' + lesson.id)
    if (!quiz.options[quiz.correct] || !checks.length || !/^[a-z0-9-]+$/.test(lesson.id)) throw new Error('Invalid exercise for ' + lesson.id)
    const source = await readFile(resolve('src/features/learn/content', lessonBodyFile(lesson)), 'utf8')
    const { html, headings } = renderLessonMarkdown(source)
    if (headings.length < 3 || !html.includes('<pre>')) throw new Error('Incomplete lesson content: ' + lesson.id)
    const { previous, next } = lessonNeighbors(lesson)
    const project = learnProjects.find(item => item.level === lesson.level)
    const navigation = [
      previous ? link(lessonPath(previous), '上一堂 · ' + previous.title) : link('/learn?level=' + lesson.level + '#learn-directory', '同程度課程'),
      next ? link(lessonPath(next), '下一堂 · ' + next.title) : project ? link(projectPath(project), '前往實作專題') : '',
    ].filter(Boolean)
    pages.set(lessonPath(lesson), wrap(back + heading(lesson.title, lesson.summary)
      + '<div class="learn-prose"><h2>學習目標</h2>' + list(lesson.goals.map(escape))
      + html + '<h2>動手練習</h2><p>' + escape(lesson.exercise.task) + '</p>'
      + '<p><a href="' + escape(starterPath(lesson.starter, lesson.starterFormat)) + '" download>'
      + (lesson.starterFormat === 'zip' ? '下載練習專案 ZIP' : '下載起始檔') + '</a> · '
      + link(demoPath(lesson.demo), '開啟範例') + '</p>' + list(checks.map(escape))
      + '<h2>觀念檢核</h2><p>' + escape(quiz.question) + '</p>' + list(quiz.options.map(escape))
      + '<p>開啟 JavaScript 即可檢查答案與保存進度。</p></div>'
      + '<section id="lesson-interview" class="learn-panel"><h2>課後面試練習</h2><p>' + escape(interview[0]) + '</p>'
      + details('查看參考答法', interview[1]) + '<p>' + link('/interview-practice', '前往完整面試題庫與 MP3') + '</p>'
      + (lesson.topic === 'vue' ? '<p>' + link(ssrOralLink, ssrOralTitle) + '</p>' : '') + '</section>'
      + '<nav aria-label="課程導航">' + list(navigation) + '</nav>'))
  }

  for (const project of learnProjects) {
    for (const prerequisite of project.prerequisites) verifyPrerequisites(prerequisite)
    const checks = projectChecks(project)
    if (sumCheckPoints(checks) !== 100 || new Set(checks.map(check => check.id)).size !== checks.length
      || !checks.some(check => check.required) || checks.some(check => !Number.isInteger(check.points) || check.points <= 0)) {
      throw new Error('Invalid project assessment for ' + project.slug)
    }
    pages.set(projectPath(project), wrap(back + heading(project.title, project.description)
      + '<h2>製作步驟</h2><ol>' + project.steps.map(step => '<li>' + escape(step) + '</li>').join('') + '</ol>'
      + '<h2>交付與自評</h2><p>' + escape(project.submission) + '</p>'
      + '<p>累計達 ' + projectPassingScore + ' 分且完成所有必做項目，即通過自評。開啟 JavaScript 可勾選並保存進度。</p>'
      + project.rubric.map(group => '<h3>' + escape(group.label) + '</h3>' + list(group.checks.map(check =>
        escape(check.label + ' ' + check.points + ' 分' + (check.required ? ' · 必做' : ''))))).join('')
      + '<p><a href="' + escape(starterPath(project.starter, project.starterFormat)) + '" download>下載專題起始檔</a> · '
      + link(demoPath(project.demo), '開啟範例') + '</p>'))
  }
  return pages
}
