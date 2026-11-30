import { compile } from 'sass'

for (const path of ['legacy.scss', 'lesson-6.scss']) {
  const css = compile(path, { style: 'expanded' }).css
  console.log(path, Buffer.byteLength(css), 'bytes')
}
