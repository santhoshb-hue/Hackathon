// Tiny API server. The Sarvam key stays here (from .env), never in the browser.
// Routes return 503 when the key is missing, and the client falls back to mock data.
import { createServer } from 'node:http'
import { randomUUID } from 'node:crypto'
import { execFileSync } from 'node:child_process'
import { mkdtempSync, writeFileSync, readFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { SarvamAIClient } from 'sarvamai'
import { PICK, PICK_KEYS } from '../src/data/fields.js'

const { SARVAM_API_KEY } = process.env
const FIELDS = 'name, age, star (nakshatra), education, job, native (native place), height, caste, subcaste (sub-caste), income (annual income), marital (marital status), religion, unsure (array of field names you are not confident about)'
const CODED = PICK_KEYS.map((k) => `${k}: ${PICK[k].map((x) => x.id).join(' | ')}`).join('; ')
const PROMPT = `Extract matrimony profile fields from this text. It may be Tamil, English or mixed. Reply with ONLY a JSON object with keys: ${FIELDS}. Use Tamil script for values when the source is Tamil. Use "" for missing fields, and never guess: list doubtful fields in "unsure". For these five keys reply with ONE of the ids only, never words (a caste, sub-caste or income that is not in the list is "other" for caste and sub-caste, and "" for income): ${CODED}.`

function sarvam() {
  if (!SARVAM_API_KEY) throw Object.assign(new Error('no SARVAM_API_KEY'), { status: 503 })
  return new SarvamAIClient({ apiSubscriptionKey: SARVAM_API_KEY })
}
const fail = (e) => Object.assign(new Error(e.message ?? String(e)), { status: 502 })
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

// Text -> profile fields, using Sarvam chat.
async function extractFields(text) {
  const res = await sarvam().chat.completionsV2({
    'x-session-affinity': randomUUID(),
    model: 'glm5.3',
    max_tokens: 3000, // reasoning model: needs room to think before the JSON answer
    reasoning_effort: 'low', // less thinking = faster; this is just copying fields out of text
    messages: [{ role: 'user', content: `${PROMPT}\n\nText:\n${text}` }],
  }).catch((e) => { throw fail(e) })
  const msg = res.choices?.[0]?.message
  const out = msg?.content || msg?.reasoning_content || '{}' // reasoning_content only if the answer was cut off
  const json = out.slice(out.lastIndexOf('{'), out.lastIndexOf('}') + 1)
  let data
  try { data = JSON.parse(json) } catch { throw fail(new Error('could not read fields from the model answer')) }
  for (const k of PICK_KEYS) if (!PICK[k].some((x) => x.id === data[k])) data[k] = '' // keep only ids the app knows
  return data
}

// Speech -> text, using Sarvam speech-to-text.
async function transcribe(audio) {
  const file = new File([await audio.arrayBuffer()], 'speech.webm', { type: audio.type || 'audio/webm' })
  return (await sarvam().speechToText.transcribe({ file, model: 'saaras:v3', language_code: 'unknown' }).catch((e) => { throw fail(e) })).transcript
}

// Sarvam accepts only PDF, JPG, JPEG, PNG or ZIP. Convert anything else (HEIC, WEBP...) to JPG with macOS `sips`.
async function normalise(file) {
  const bytes = Buffer.from(await file.arrayBuffer())
  const t = file.type
  if (t === 'application/pdf') return { name: 'biodata.pdf', type: t, body: bytes }
  if (t === 'image/png') return { name: 'biodata.png', type: t, body: bytes }
  if (t === 'image/jpeg') return { name: 'biodata.jpg', type: t, body: bytes }
  const dir = mkdtempSync(join(tmpdir(), 'img-'))
  writeFileSync(join(dir, 'in'), bytes)
  execFileSync('sips', ['-s', 'format', 'jpeg', join(dir, 'in'), '--out', join(dir, 'out.jpg')])
  return { name: 'biodata.jpg', type: 'image/jpeg', body: readFileSync(join(dir, 'out.jpg')) }
}

// Biodata photo/PDF -> text, using Sarvam Document Intelligence (job: upload, start, poll, download).
async function readDocument(img) {
  const c = sarvam()
  try {
    const { job_id } = await c.documentIntelligence.initialise({ job_parameters: { language: 'ta-IN', output_format: 'md' } })
    const { name, type, body } = await normalise(img)
    const up = await c.documentIntelligence.getUploadLinks({ job_id, files: [name] })
    const put = await fetch(Object.values(up.upload_urls)[0].file_url, { method: 'PUT', headers: { 'x-ms-blob-type': 'BlockBlob', 'content-type': type }, body })
    if (!put.ok) throw new Error(`upload failed ${put.status}`)
    await c.documentIntelligence.start(job_id)
    for (let i = 0; i < 80; i++) {
      await sleep(1000)
      const s = await c.documentIntelligence.getStatus(job_id)
      if (s.job_state === 'Failed') throw new Error(s.error_message ?? 'document job failed')
      if (s.job_state === 'Completed' || s.job_state === 'PartiallyCompleted') break
      if (i === 79) throw new Error('document job timed out')
    }
    const dl = await c.documentIntelligence.getDownloadLinks(job_id)
    const bytes = Buffer.from(await (await fetch(Object.values(dl.download_urls)[0].file_url)).arrayBuffer())
    if (bytes.subarray(0, 2).toString() !== 'PK') return bytes.toString('utf8')
    const zip = join(mkdtempSync(join(tmpdir(), 'doc-')), 'out.zip') // output is a zip: read its text files
    writeFileSync(zip, bytes)
    return execFileSync('unzip', ['-p', zip, '*.md', '*.json'], { encoding: 'utf8', maxBuffer: 20e6 })
  } catch (e) { throw fail(e) }
}

const routes = {
  '/api/extract-biodata': async (form) => {
    const text = await readDocument(form.get('image'))
    return { ...(await extractFields(text)), transcript: text }
  },
  '/api/read-biodata': async (form) => ({ text: await readDocument(form.get('image')) }),
  '/api/extract-text': async (form) => extractFields(form.get('text')),
  '/api/extract-speech': async (form) => {
    const text = await transcribe(form.get('audio'))
    try { return { ...(await extractFields(text)), transcript: text } }
    catch { return { transcript: text, unsure: [] } } // extraction failed: still return what Sarvam heard
  },
}

createServer(async (req, res) => {
  const route = routes[req.url]
  if (req.method !== 'POST' || !route) { res.writeHead(404).end(); return }
  try {
    const form = await new Request('http://x' + req.url, { method: 'POST', headers: req.headers, body: req, duplex: 'half' }).formData()
    const out = await route(form)
    res.writeHead(200, { 'content-type': 'application/json' }).end(JSON.stringify(out))
  } catch (e) {
    console.error(e.message)
    res.writeHead(e.status ?? 500).end(JSON.stringify({ error: e.message }))
  }
}).listen(8787, () => console.log('API on :8787', SARVAM_API_KEY ? '' : '(no Sarvam key: mock mode)'))
