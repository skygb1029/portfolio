import { readFile, readdir } from 'node:fs/promises'
import { basename, dirname, join, resolve } from 'node:path'
import { build, type Plugin as EsbuildPlugin } from 'esbuild'
import { strFromU8, strToU8, zipSync } from 'fflate'
import { compile } from 'sass'
import ts from 'typescript'
import type { Plugin } from 'vite'
import { compileScript, parse } from 'vue/compiler-sfc'
import { demoPath, learnTopics, lessons, starterPath, type Lesson } from '../src/features/learn/catalog'

const examplesDir = resolve('src/features/learn/examples')

const frameworkSetups = {
  vue: {
    component: 'Lesson.vue', entryFile: 'main.js', helpers: ['SearchBox.vue'],
    entry: (component: string) => "import { createApp } from 'vue'\nimport Lesson from '" + component
      + "'\ncreateApp(Lesson).mount('#demo-root')\n",
  },
  react: {
    component: 'Lesson.jsx', entryFile: 'main.jsx', helpers: ['SearchBox.jsx'],
    entry: (component: string) => "import { createRoot } from 'react-dom/client'\nimport Lesson from '" + component
      + "'\ncreateRoot(document.getElementById('demo-root')).render(<Lesson />)\n",
  },
}

const vueSfc: EsbuildPlugin = {
  name: 'academy-vue-sfc',
  setup(builder) {
    builder.onLoad({ filter: /\.vue$/ }, async ({ path }) => {
      const source = await readFile(path, 'utf8')
      const parsed = parse(source, { filename: path })
      if (parsed.errors.length) throw new Error(parsed.errors.join('\n'))
      const script = compileScript(parsed.descriptor, { id: basename(path), inlineTemplate: true, isProd: true })
      return { contents: script.content, loader: 'js', resolveDir: dirname(path) }
    })
  },
}

const htmlEscape = (text: string) => text.replace(/[&<>]/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[char]!)

function renderDocument(title: string, head: string, body: string) {
  return '<!doctype html>\n<html lang="zh-Hant">\n<head>\n<meta charset="utf-8">\n'
    + '<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>' + htmlEscape(title)
    + '</title>\n' + head + '\n</head>\n<body>\n' + body.trim() + '\n</body>\n</html>\n'
}

function sourcePanels(source: string, output: string, label: string) {
  const panel = (heading: string, code: string) =>
    '<details><summary>' + heading + '</summary><pre><code>' + htmlEscape(code.trim()) + '</code></pre></details>'
  return panel('查看來源', source) + panel('查看編譯後的 ' + label, output)
}

function inlineScript(contents: string) {
  return '<script>' + contents.replace(/<\/script/gi, '<\\/script') + '</script>'
}

function inlineStyle(contents: string) {
  return '<style>' + contents.replace(/<\/style/gi, '<\\/style') + '</style>'
}

async function frameworkExample(lesson: Lesson, folder: string, styles: string, starterFiles: Record<string, Uint8Array>) {
  if (lesson.topic !== 'vue' && lesson.topic !== 'react') throw new Error('Invalid framework lesson ' + lesson.id)
  const setup = frameworkSetups[lesson.topic]
  const extension = setup.component.split('.').pop()!
  const sharedProjects = join(examplesDir, 'projects.js')
  const files = await readdir(folder)
  starterFiles[setup.component] = await readFile(join(folder, 'starter.' + extension))
  starterFiles['projects.js'] = await readFile(sharedProjects)
  for (const helper of setup.helpers) {
    if (files.includes(helper)) starterFiles[helper] = await readFile(join(folder, helper))
  }
  starterFiles[setup.entryFile] = strToU8(setup.entry('./' + setup.component))
  const root = '<main id="demo-root"></main>'
  const scriptTag = '<script type="module" src="./' + setup.entryFile + '"></script>'
  starterFiles['index.html'] = strToU8(renderDocument(lesson.title, '<link rel="stylesheet" href="./styles.css">', root + '\n' + scriptTag))
  const bundle = await build({
    stdin: { contents: setup.entry('./demo.' + extension), loader: lesson.topic === 'vue' ? 'js' : 'jsx', resolveDir: folder },
    bundle: true, write: false, minify: true, target: 'es2020', format: 'iife', jsx: 'automatic',
    legalComments: 'inline',
    define: {
      'process.env.NODE_ENV': '"production"',
      __VUE_OPTIONS_API__: 'false',
      __VUE_PROD_DEVTOOLS__: 'false',
      __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: 'false',
    },
    plugins: [
      {
        name: 'academy-shared-sample-data',
        setup(builder) {
          builder.onResolve({ filter: /^\.\/projects\.js$/ }, () => ({ path: sharedProjects }))
        },
      },
      ...(lesson.topic === 'vue' ? [vueSfc] : []),
    ],
  })
  const javascript = bundle.outputFiles[0]?.text
  if (!javascript) throw new Error('Missing bundle for ' + lesson.id)
  return renderDocument(lesson.title, inlineStyle(styles), root + '\n' + inlineScript(javascript))
}

async function compilerExample(lesson: Lesson, folder: string, styles: string, starterFiles: Record<string, Uint8Array>) {
  const sass = lesson.topic === 'sass'
  const extension = sass ? 'scss' : 'ts'
  const sourceFile = join(folder, 'demo.' + extension)
  const unit = 'lesson-' + Number(lesson.id.split('-').pop())
  const [source, body, starter] = await Promise.all([
    readFile(sourceFile, 'utf8'),
    readFile(join(folder, 'body.html'), 'utf8'),
    readFile(join(folder, 'starter.' + extension)),
  ])
  starterFiles[unit + '.' + extension] = starter
  const stylesheet = '<link rel="stylesheet" href="./styles.css">'
  if (sass) {
    const output = compile(sourceFile, { style: 'expanded' }).css
    const manifest = JSON.parse(strFromU8(starterFiles['package.json']!))
    manifest.scripts.build += ' ' + unit + '.scss dist/' + unit + '.css'
    starterFiles['package.json'] = strToU8(JSON.stringify(manifest, null, 2) + '\n')
    starterFiles['index.html'] = strToU8(renderDocument(lesson.title, stylesheet + '\n<link rel="stylesheet" href="./dist/' + unit + '.css">', body))
    return renderDocument(lesson.title, inlineStyle(styles + '\n' + output), body + sourcePanels(source, output, 'CSS'))
  }
  const output = ts.transpileModule(source, {
    compilerOptions: {
      target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext, moduleDetection: ts.ModuleDetectionKind.Legacy, strict: true,
    },
  }).outputText
  starterFiles['index.html'] = strToU8(renderDocument(lesson.title, stylesheet, body + '\n<script defer src="./dist/' + unit + '.js"></script>'))
  return renderDocument(lesson.title, inlineStyle(styles), body + sourcePanels(source, output, 'JavaScript') + inlineScript(output))
}

export async function createLearnAssets() {
  const styles = await readFile(join(examplesDir, 'styles.css'), 'utf8')
  const generated = new Map<string, Uint8Array>()
  await Promise.all(lessons.filter(lesson => lesson.starterFormat === 'zip').map(async lesson => {
    if (!Object.hasOwn(learnTopics, lesson.topic)) throw new Error('Unknown lesson topic: ' + lesson.topic)
    const folder = join(examplesDir, lesson.id)
    const toolchain = join(examplesDir, 'toolchains', lesson.topic)
    const projectFiles = ['package.json', 'pnpm-lock.yaml', 'README.md']
    if (lesson.topic === 'typescript') projectFiles.push('tsconfig.json')
    if (lesson.topic === 'vue' || lesson.topic === 'react') projectFiles.push('vite.config.mjs')
    const starterFiles: Record<string, Uint8Array> = Object.fromEntries(
      await Promise.all(projectFiles.map(async name => [name, await readFile(join(toolchain, name))] as const)),
    )
    starterFiles['styles.css'] = strToU8(styles)
    const render = lesson.topic === 'vue' || lesson.topic === 'react' ? frameworkExample : compilerExample
    const demo = await render(lesson, folder, styles, starterFiles)
    const demoUrl = demoPath(lesson.demo)
    const downloadUrl = starterPath(lesson.starter, lesson.starterFormat)
    if (generated.has(demoUrl) || generated.has(downloadUrl)) throw new Error('Duplicate asset for ' + lesson.id)
    generated.set(demoUrl, strToU8(demo))
    generated.set(downloadUrl, zipSync(starterFiles))
  }))
  return generated
}

export function learnPreviewAssets(): Plugin {
  return {
    name: 'academy-dev-assets',
    apply: 'serve',
    configureServer(server) {
      const units = lessons.filter(lesson => lesson.starterFormat === 'zip')
      const paths = new Set(units.flatMap(lesson => [demoPath(lesson.demo), starterPath(lesson.starter, lesson.starterFormat)]))
      let assets: ReturnType<typeof createLearnAssets> | undefined
      server.watcher.on('all', (_event, path) => {
        if (resolve(path).startsWith(examplesDir)) assets = undefined
      })
      server.middlewares.use((request, response, next) => {
        const path = request.url?.split('?')[0] || ''
        if (!paths.has(path)) return next()
        assets ??= createLearnAssets()
        void assets.then(generated => {
          const contents = generated.get(path)
          if (!contents) return next()
          response.setHeader('Content-Type', path.endsWith('.zip') ? 'application/zip' : 'text/html; charset=utf-8')
          response.end(contents)
        }).catch(next)
      })
    },
  }
}
