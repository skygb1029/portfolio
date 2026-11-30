import { readFile, readdir } from 'node:fs/promises'
import { basename, dirname, join, resolve } from 'node:path'
import { build, type Plugin as EsbuildPlugin } from 'esbuild'
import { strFromU8, strToU8, zipSync } from 'fflate'
import { compile } from 'sass'
import ts from 'typescript'
import type { Plugin } from 'vite'
import { compileScript, parse } from 'vue/compiler-sfc'
import { demoPath, learnProjects, lessons, starterPath, type Lesson } from '../src/features/learn/catalog'
import { demoStatusType } from '../src/features/learn/learningStats'

const examplesDir = resolve('src/features/learn/examples')
const demoPolicy = "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data:; connect-src 'none'; form-action 'none'; base-uri 'none'; object-src 'none'"
const zipProjects = learnProjects.filter(project => project.starterFormat === 'zip')
const staticDemos = [...lessons, ...learnProjects].filter(item => item.starterFormat !== 'zip')
const projectsWithReference = new Set(zipProjects.map(project => project.demo))
const units = [
  ...lessons.filter(lesson => lesson.starterFormat === 'zip'),
  ...zipProjects.map(project => ({ ...project, id: project.demo, topic: 'vue' as const })),
]
type AssetUnit = Pick<Lesson, 'id' | 'title' | 'topic' | 'demo' | 'starter' | 'starterFormat' | 'level'>

const frameworkSetups = {
  vue: {
    component: 'Lesson.vue', entryFile: 'main.js',
    entry: (component: string) => "import { createApp } from 'vue'\nimport Lesson from '" + component
      + "'\ncreateApp(Lesson).mount('#demo-root')\n",
  },
  react: {
    component: 'Lesson.jsx', entryFile: 'main.jsx',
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
      return { contents: script.content, loader: parsed.descriptor.scriptSetup?.lang === 'ts' ? 'ts' : 'js', resolveDir: dirname(path) }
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

const startupBridge = inlineScript(`(() => {
  if (window.parent === window) return;
  const marker = ${JSON.stringify(demoStatusType)};
  let observer;
  let done = false;
  const report = status => {
    if (done) return;
    done = true;
    observer?.disconnect();
    window.removeEventListener('error', fail);
    window.removeEventListener('unhandledrejection', fail);
    window.parent.postMessage(marker + ':' + status, '*');
  };
  const fail = () => report('failed');
  window.addEventListener('error', fail);
  window.addEventListener('unhandledrejection', fail);
  window.addEventListener('load', () => {
    if (done) return;
    const root = document.getElementById('demo-root');
    if (!root || root.firstChild) return report('ready');
    observer = new MutationObserver(() => {
      if (root.firstChild) report('ready');
    });
    observer.observe(root, { childList: true });
  }, { once: true });
})();`)

function instrumentDemo(html: string) {
  return html.replace('</head>', () => startupBridge + '\n</head>')
}

function inlineStyle(contents: string) {
  return '<style>' + contents.replace(/<\/style/gi, '<\\/style') + '</style>'
}

async function frameworkExample(lesson: AssetUnit, folder: string, styles: string, starterFiles: Record<string, Uint8Array>) {
  if (lesson.topic !== 'vue' && lesson.topic !== 'react') throw new Error('Invalid framework lesson ' + lesson.id)
  const setup = frameworkSetups[lesson.topic]
  const extension = setup.component.split('.').pop()!
  const sharedProjects = join(examplesDir, 'projects.js')
  starterFiles[setup.component] = await readFile(join(folder, 'starter.' + extension))
  starterFiles['projects.js'] = await readFile(sharedProjects)
  const entry = starterFiles['mount.js'] ? strFromU8(starterFiles['mount.js']) : setup.entry('./' + setup.component)
  if (projectsWithReference.has(lesson.id)) {
    starterFiles['Reference.vue'] = await readFile(join(folder, 'demo.vue'))
    starterFiles[setup.entryFile] = strToU8("import Reference from './Reference.vue'\n"
      + entry.replace('createApp(Lesson)', "createApp(new URLSearchParams(location.search).has('reference') ? Reference : Lesson)"))
  } else {
    starterFiles[setup.entryFile] = strToU8(entry)
  }
  const root = '<main id="demo-root"></main>'
  const scriptTag = '<script type="module" src="./' + setup.entryFile + '"></script>'
  let stylesheet = '<link rel="stylesheet" href="./styles.css">'
  if (starterFiles['style.css']) {
    stylesheet += '\n<link rel="stylesheet" href="./style.css">'
    styles += '\n' + strFromU8(starterFiles['style.css'])
  }
  starterFiles['index.html'] = strToU8(renderDocument(lesson.title, stylesheet, root + '\n' + scriptTag))
  const bundle = await build({
    stdin: {
      contents: entry.replace('./' + setup.component, './demo.' + extension),
      loader: lesson.topic === 'vue' ? 'js' : 'jsx', resolveDir: folder,
    },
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

async function compilerExample(lesson: AssetUnit, folder: string, styles: string, starterFiles: Record<string, Uint8Array>) {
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
    let legacyCss = ''
    let links = stylesheet + '\n<link rel="stylesheet" href="./dist/' + unit + '.css">'
    if (starterFiles['legacy.scss']) {
      legacyCss = compile(join(folder, 'legacy.scss'), { style: 'expanded' }).css
      manifest.scripts.build += ' && sass --no-source-map --no-error-css legacy.scss dist/legacy.css'
      links += '\n<link rel="stylesheet" href="./dist/legacy.css">'
    }
    starterFiles['package.json'] = strToU8(JSON.stringify(manifest, null, 2) + '\n')
    starterFiles['index.html'] = strToU8(renderDocument(lesson.title, links, body.replace(/@@sass-(before|after)@@/g, '見 compare.mjs')))
    const demoBody = body.replace('@@sass-before@@', String(Buffer.byteLength(legacyCss)))
      .replace('@@sass-after@@', String(Buffer.byteLength(output)))
    return renderDocument(lesson.title, inlineStyle(styles + '\n' + legacyCss + '\n' + output), demoBody + sourcePanels(source, output, 'CSS'))
  }
  const advanced = lesson.level === 'advanced'
  const output = advanced
    ? (await build({ entryPoints: [sourceFile], bundle: true, write: false, target: 'es2020', format: 'iife' })).outputFiles[0]!.text
    : ts.transpileModule(source, {
    compilerOptions: {
      target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext, moduleDetection: ts.ModuleDetectionKind.Legacy, strict: true,
    },
    }).outputText
  const script = advanced ? '<script type="module" src="./' + unit + '.ts"></script>' : '<script defer src="./dist/' + unit + '.js"></script>'
  starterFiles['index.html'] = strToU8(renderDocument(lesson.title, stylesheet, body + '\n' + script))
  return renderDocument(lesson.title, inlineStyle(styles), body + sourcePanels(source, output, 'JavaScript') + inlineScript(output))
}

async function webExample(lesson: AssetUnit, folder: string, styles: string, starterFiles: Record<string, Uint8Array>) {
  const files = await readdir(folder)
  const css = files.includes('style.css') ? await readFile(join(folder, 'style.css'), 'utf8') : ''
  const body = await readFile(join(folder, 'body.html'), 'utf8')
  const learnerBody = files.includes('starter.html') ? await readFile(join(folder, 'starter.html'), 'utf8') : body
  if (css) starterFiles['style.css'] = files.includes('starter.css')
    ? await readFile(join(folder, 'starter.css')) : strToU8(css)
  let script = ''
  if (files.includes('demo.js')) {
    const result = await build({ entryPoints: [join(folder, 'demo.js')], bundle: true, write: false, format: 'iife', target: 'es2020' })
    script = inlineScript(result.outputFiles[0]!.text)
    starterFiles['app.js'] = await readFile(join(folder, files.includes('starter.js') ? 'starter.js' : 'demo.js'))
  }
  const stylesheet = '<link rel="stylesheet" href="./styles.css">'
    + (css ? '\n<link rel="stylesheet" href="./style.css">' : '')
  const starterScript = script ? '\n<script type="module" src="./app.js"></script>' : ''
  starterFiles['index.html'] = strToU8(renderDocument(lesson.title, stylesheet, learnerBody.replace(/@@([\w.-]+)@@/g, './$1') + starterScript))
  const inlineBody = body.replace(/@@([\w.-]+\.jpg)@@/g, (_, file: string) => {
    const bytes = starterFiles[file]
    if (!bytes) throw new Error('Missing image ' + file)
    return 'data:image/jpeg;base64,' + Buffer.from(bytes).toString('base64')
  })
  return renderDocument(lesson.title, inlineStyle(styles + '\n' + css), inlineBody + script)
}

export async function createLearnAssets() {
  const styles = await readFile(join(examplesDir, 'styles.css'), 'utf8')
  const generated = new Map<string, Uint8Array>()
  await Promise.all(units.map(async lesson => {
    const folder = join(examplesDir, lesson.id)
    const framework = lesson.topic === 'vue' || lesson.topic === 'react'
    const compiler = lesson.topic === 'sass' || lesson.topic === 'typescript'
    let profile: string = compiler || framework ? lesson.topic : 'web'
    if (projectsWithReference.has(lesson.id)) profile = 'vue-catalog'
    else if (framework && lesson.level !== 'beginner') profile += '-intermediate'
    else if (lesson.topic === 'typescript' && lesson.level === 'advanced') profile = 'typescript-advanced'
    const toolchain = join(examplesDir, 'toolchains', profile)
    const projectFiles = (await readdir(toolchain, { withFileTypes: true })).filter(file => file.isFile()).map(file => file.name)
    const starterFiles: Record<string, Uint8Array> = Object.fromEntries(
      await Promise.all(projectFiles.map(async name => [name, await readFile(join(toolchain, name))] as const)),
    )
    const files = await readdir(folder, { withFileTypes: true })
    for (const file of files) {
      if (!file.isFile() || /^(demo\.|starter\.|body\.html$|_demo-)/.test(file.name)) continue
      starterFiles[file.name] = await readFile(join(folder, file.name))
    }
    for (const file of files) {
      const override = /^starter\.(.+\.[\w]+)$/.exec(file.name)?.[1]
      if (file.isFile() && override) starterFiles[override] = await readFile(join(folder, file.name))
    }
    starterFiles['styles.css'] = strToU8(styles)
    const render = framework ? frameworkExample : compiler ? compilerExample : webExample
    const demo = await render(lesson, folder, styles, starterFiles)
    const demoUrl = demoPath(lesson.demo)
    const downloadUrl = starterPath(lesson.starter, lesson.starterFormat)
    if (generated.has(demoUrl) || generated.has(downloadUrl)) throw new Error('Duplicate asset for ' + lesson.id)
    const restrictedDemo = demo.replace('<title>', '<meta http-equiv="Content-Security-Policy" content="' + demoPolicy + '">\n<title>')
    generated.set(demoUrl, strToU8(instrumentDemo(restrictedDemo)))
    generated.set(downloadUrl, zipSync(starterFiles))
  }))
  await Promise.all(staticDemos.map(async item => {
    const path = demoPath(item.demo)
    generated.set(path, strToU8(instrumentDemo(await readFile(resolve('public', path.slice(1)), 'utf8'))))
  }))
  return generated
}

export function learnPreviewAssets(): Plugin {
  return {
    name: 'academy-dev-assets',
    apply: 'serve',
    configureServer(server) {
      const paths = new Set(units.flatMap(lesson => [demoPath(lesson.demo), starterPath(lesson.starter, lesson.starterFormat)]))
      for (const item of staticDemos) paths.add(demoPath(item.demo))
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
