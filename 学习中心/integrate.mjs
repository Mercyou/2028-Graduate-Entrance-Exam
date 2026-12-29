// Run with node from the private combined Academy checkout. No network access.
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { resolve } from 'node:path'
import assert from 'node:assert/strict'

export function mount(page) {
  if (page.includes('data-intro-course="v1"')) return page
  function once(pattern, render) {
    const hits = Array.from(page.matchAll(pattern))
    assert.equal(hits.length, 1, 'Unexpected Academy layout: ' + String(pattern))
    page = page.replace(pattern, render)
  }
  once(/export default function Academy\s*\(\s*\)\s*\{/g,
    s => s + '\n const [showIntro,setShowIntro]=useState(true)\n')
  once(/const next\s*=\s*locationView\(\)\s*;?/g,
    s => s + ';\n setShowIntro(!location.hash || location.hash==="#learn");\n')
  once(/<nav aria-label="切换科目">/g,
    s => s + '<a href="#learn" aria-current={view==="home" && showIntro ? "page" : undefined}>入门课</a>')
  once(/aria-current=\{view\s*===\s*k\s*\?\s*['"]page['"]\s*:\s*undefined\}/g,
    () => 'aria-current={view===k && (k!=="home" || !showIntro) ? "page" : undefined}')
  once(/\{view\s*===\s*['"]home['"]\s*&&\s*<Overview\s*\/>\}/g,
    () => '{view==="home" && (showIntro ? <iframe data-intro-course="v1" src="/academy-intro.html" title="从零开始" style={{display:"block",width:"100%",border:0,height:"calc(100dvh - 76px)",minHeight:420}}/> : <Overview/>)}')
  return page
}

export function embedded(html) {
  assert.ok(html.includes('<div class="bar">') && html.includes('<main class="wrap">'))
  return html.replace(/<div class="bar">[\s\S]*?<\/header><\/div>/,'')
    .replaceAll('https://mercyou-academy.mercyou.chatgpt.site/#','/#')
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const file = 'app/page.tsx'
  assert.ok(existsSync('.openai/hosting.json') && existsSync(file), 'Run in combined Academy checkout')
  const old = readFileSync(file,'utf8')
  const next = mount(old)
  const lesson = embedded(readFileSync(new URL('./index.html',import.meta.url),'utf8'))
  const dest = 'public/academy-intro.html'
  if (existsSync(dest)) assert.ok(readFileSync(dest,'utf8').includes('academy.begin.v1'), 'Unknown existing course file')
  mkdirSync('public',{recursive:true})
  writeFileSync(dest,lesson)
  if (next !== old) writeFileSync(file,next)
}
