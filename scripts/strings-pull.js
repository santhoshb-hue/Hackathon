// Pulls the app text from the Google Sheet "Snap & Speak: app text (English and Tamil)"
// and writes src/strings.sheet.json. The app lays the sheet's text over the code's text,
// so the sheet wins; an empty cell keeps the text from the code.
//
//   npm run strings:pull                      reads the sheet by its link (needs link sharing on)
//   npm run strings:pull -- ~/Downloads/x.csv reads a CSV you downloaded (File > Download > CSV)
import fs from 'node:fs'
import { strings } from '../src/strings.js'

const SHEET = '1t-JiA4bygPs6yd7R5sUE2rk9-G4MWJesPimh481ZNHo'
const TAB = '1088008270' // the "Strings" tab
const OUT = new URL('../src/strings.sheet.json', import.meta.url)

function parseCsv(text) {
  const rows = []; let row = [], cell = '', q = false
  for (let i = 0; i < text.length; i++) {
    const c = text[i]
    if (q) { if (c === '"' && text[i + 1] === '"') { cell += '"'; i++ } else if (c === '"') q = false; else cell += c }
    else if (c === '"') q = true
    else if (c === ',') { row.push(cell); cell = '' }
    else if (c === '\n' || c === '\r') { if (c === '\r' && text[i + 1] === '\n') i++; row.push(cell); rows.push(row); row = []; cell = '' }
    else cell += c
  }
  if (cell || row.length) { row.push(cell); rows.push(row) }
  return rows.filter((r) => r.some((x) => x.trim()))
}

async function load(arg) {
  if (arg) return fs.readFileSync(arg.replace(/^~/, process.env.HOME), 'utf8')
  const res = await fetch(`https://docs.google.com/spreadsheets/d/${SHEET}/export?format=csv&gid=${TAB}`)
  const text = await res.text()
  if (!res.ok || /^\s*<(!doctype|html)/i.test(text)) {
    console.error('Could not read the sheet by its link: it is private.\nEither turn on link sharing (anyone with the link can view), or download it\n(File > Download > Comma-separated values) and run:\n  npm run strings:pull -- ~/Downloads/<file>.csv')
    process.exit(1)
  }
  return text
}

const rows = parseCsv((await load(process.argv[2])).replace(/^﻿/, ''))
const head = rows.shift().map((h) => h.trim().toLowerCase())
const col = (name) => head.indexOf(name)
const [K, EN, TA] = [col('key'), col('english'), col('tamil')]
if (K < 0 || EN < 0 || TA < 0) { console.error('The sheet needs the columns Key, English and Tamil.'); process.exit(1) }

const out = { en: {}, ta: {} }, warn = [], changed = { en: 0, ta: 0 }
// Tamil may use {cityIn} ("in Chennai" form) where English uses {city}.
const slots = (s) => (s.match(/\{\w+\}/g) || []).map((x) => (x === '{cityIn}' ? '{city}' : x)).sort().join(' ')
for (const r of rows) {
  const key = (r[K] || '').trim(); if (!key) continue
  if (!(key in strings.en) && !(key in strings.ta)) warn.push(`${key}: not used in the app (new key? a developer must add it to a screen)`)
  for (const [lang, i] of [['en', EN], ['ta', TA]]) {
    const v = (r[i] || '').trim(); if (!v) continue
    out[lang][key] = v
    if (v !== strings[lang][key]) changed[lang]++
  }
  const e = out.en[key] ?? strings.en[key] ?? '', t = out.ta[key] ?? strings.ta[key] ?? ''
  if (slots(e) !== slots(t)) warn.push(`${key}: the {…} slots differ between English (${slots(e) || 'none'}) and Tamil (${slots(t) || 'none'})`)
}
fs.writeFileSync(OUT, JSON.stringify(out, null, 2) + '\n')
console.log(`Wrote src/strings.sheet.json: ${Object.keys(out.en).length} English, ${Object.keys(out.ta).length} Tamil.`)
console.log(`Different from the code: ${changed.en} English, ${changed.ta} Tamil.`)
if (warn.length) console.log('\nCheck these:\n- ' + warn.join('\n- '))
