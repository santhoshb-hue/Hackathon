// Calls the local server. If the server or API key is missing, falls back to mock data so the demo flow still runs.
export const SAMPLE_DETAILS = {
  name: 'பிரியா S', age: '26', star: 'ரோகிணி', education: 'B.Com', job: 'வங்கி, சென்னை', native: 'மதுரை', height: '', marital: 'never', religion: 'hindu',
  unsure: ['star'],
}
const SAMPLE_EN = { name: 'Priya S', job: 'Bank, Chennai', native: 'Madurai' }
// Sample values in the screen language, so the English screen shows no Tamil text
export const sampleDetails = (lang) => (lang === 'en' ? { ...SAMPLE_DETAILS, ...SAMPLE_EN } : { ...SAMPLE_DETAILS })

async function post(url, body) {
  const res = await fetch(url, { method: 'POST', body })
  if (!res.ok) throw new Error(`${url} ${res.status}`)
  return res.json()
}

// Phone photos are 3 to 8 MB. Shrink to 1600px JPEG first: smaller upload, faster reading. Falls back to the original file.
async function shrink(file) {
  if (!file || !file.type?.startsWith('image/') || file.size < 400000) return file
  try {
    const bmp = await createImageBitmap(file)
    const k = Math.min(1, 1600 / Math.max(bmp.width, bmp.height))
    const c = document.createElement('canvas'); c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k)
    c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height)
    const blob = await new Promise((r) => c.toBlob(r, 'image/jpeg', 0.85))
    return blob && blob.size < file.size ? new File([blob], 'biodata.jpg', { type: 'image/jpeg' }) : file
  } catch { return file }
}

// Two steps, so the screen can say which one is running: 'read' (photo to text), then 'fill' (text to fields).
export async function extractFromBiodata(file, onStage) {
  try {
    const fd = new FormData(); fd.append('image', await shrink(file), file?.name || 'biodata.jpg')
    onStage?.('read')
    const { text } = await post('/api/read-biodata', fd)
    onStage?.('fill')
    const f2 = new FormData(); f2.append('text', text)
    return { ...(await post('/api/extract-text', f2)), transcript: text }
  } catch { await new Promise((r) => setTimeout(r, 1200)); return SAMPLE_DETAILS }
}

export async function extractFromSpeech(blob, fallbackText) {
  try {
    const fd = new FormData(); fd.append('audio', blob, 'speech.webm')
    return await post('/api/extract-speech', fd)
  } catch {
    const fd = new FormData(); fd.append('text', fallbackText)
    try { return await post('/api/extract-text', fd) } catch { await new Promise((r) => setTimeout(r, 1000)); return SAMPLE_DETAILS }
  }
}
