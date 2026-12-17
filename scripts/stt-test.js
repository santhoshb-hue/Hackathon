// First Sarvam call: Tamil speech to text. Run: node --env-file=.env scripts/stt-test.js [audio-file]
import fs from 'node:fs'
import { SarvamAIClient } from 'sarvamai'

const client = new SarvamAIClient({ apiSubscriptionKey: process.env.SARVAM_API_KEY })
const file = process.argv[2] ?? 'samples/sample-ta.wav'

const res = await client.speechToText.transcribe({
  file: fs.createReadStream(file),
  model: 'saaras:v3',
  language_code: 'ta-IN',
})
console.log(res)
