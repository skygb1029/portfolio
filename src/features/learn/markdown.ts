import MarkdownIt from 'markdown-it'

const parser = new MarkdownIt({ html: false, linkify: false })
const defaultFence = parser.renderer.rules.fence!

parser.renderer.rules.fence = (tokens, index, options, env, renderer) => {
  const code = defaultFence(tokens, index, options, env, renderer)
  return env?.copyButtons
    ? '<div class="learn-code-example"><button type="button" data-copy-code>複製程式碼</button>' + code + '</div>'
    : code
}

export function renderLessonMarkdown(source: string, copyButtons = false) {
  const env = { copyButtons }
  const tokens = parser.parse(source, env)
  const headings: { id: string; title: string }[] = []
  tokens.forEach((token, index) => {
    if (token.type !== 'heading_open' || token.tag !== 'h2') return
    const id = `lesson-part-${headings.length + 1}`
    token.attrSet('id', id)
    headings.push({ id, title: tokens[index + 1]?.content || '' })
  })
  return { html: parser.renderer.render(tokens, parser.options, env), headings }
}
