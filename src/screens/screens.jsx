import { useEffect, useRef, useState } from 'react'
import { SAMPLE_DETAILS } from '../api'
import { Button, Option, Choice, Way, Note, InlineNote, Heading, Card, DetailRow, ListenBack, Said, HeightChip, Chip, Or, Recording, Transcript, Viewfinder, Paper, Spinner, CamButton, Shutter, Icon, LiveTranscript, Tag } from '../components'
import { extractFromBiodata, extractFromSpeech } from '../api'

const Footer = ({ children }) => <div className="screen__footer">{children}</div>
const FIELDS = ['name', 'age', 'star', 'education', 'job', 'native']

export function Who({ t, go }) {
  return (
    <div className="screen screen--tight">
      <Heading title={t.whoTitle} sub={t.whoSub} />
      <div className="choices">
        <Choice label={t.daughter} onClick={() => go('method')} />
        <Choice label={t.son} onClick={() => go('method')} />
        <Choice label={t.relative} onClick={() => go('method')} />
        <Choice label={t.self} onClick={() => go('method')} />
      </div>
      <Footer>
        <InlineNote>{t.free}</InlineNote>
        <Button variant="link" size="md" icon={<Icon name="mic" size={20} color="var(--icon-primary)" />} onClick={() => go('login')}>{t.login}</Button>
      </Footer>
    </div>
  )
}

// 02 How to add details
export function Method({ t, go, setData }) {
  return (
    <div className="screen">
      <Heading size="l" title={t.methodTitle} sub={t.methodSub} />
      <div className="stack">
        <Way icon="camera" title={t.photoTitle} body={t.photoBody} onClick={() => go('photo')} />
        <Way icon="mic" title={t.speakTitle} body={t.speakBody} onClick={() => go('speak')} />
        <Way icon="keyboard" title={t.typeIt} body={t.typeBody} onClick={() => { setData({}); go('review') }} />
        <Button variant="secondary" onClick={() => { setData({ ...SAMPLE_DETAILS }); go('review') }}>{t.skipApi}</Button>
      </div>
      <Footer><Note>{t.safe}</Note></Footer>
    </div>
  )
}

// 03 Biodata photo
export function Photo({ t, setFile, go }) {
  const cam = useRef(), gal = useRef()
  const pick = (e) => { const f = e.target.files?.[0]; if (f) { setFile(f); go('checkphoto') } }
  return (
    <div className="screen">
      <p className="t-subheader-s t-center">{t.cameraGuide}</p>
      <Viewfinder><Paper /></Viewfinder>
      <p className="t-body-xs t-muted t-center">{t.cameraCaption}</p>
      <input ref={cam} type="file" accept="image/*" capture="environment" hidden onChange={pick} />
      <input ref={gal} type="file" accept="image/*,application/pdf" hidden onChange={pick} />
      <div className="camera" style={{ marginTop: 'auto' }}>
        <CamButton icon="image" label={t.gallery} onClick={() => gal.current.click()} />
        <Shutter label={t.takePhoto} onClick={() => cam.current.click()} />
        <CamButton icon="chat" label={t.whatsapp} onClick={() => gal.current.click()} />
      </div>
    </div>
  )
}

// 03A Check your photo
export function CheckPhoto({ t, file, onResult, go }) {
  const [busy, setBusy] = useState(false)
  const [stage, setStage] = useState('read')
  const isPdf = file?.type === 'application/pdf'
  const use = async () => { setBusy(true); onResult(await extractFromBiodata(file, setStage)); go('review') }
  return (
    <div className="screen">
      <Heading size="l" title={t.checkPhotoTitle} sub={t.checkPhotoHelp} />
      <Viewfinder>
        {file && !isPdf ? <img src={URL.createObjectURL(file)} alt="" /> : <Paper />}
        {busy && <div className="row"><Spinner /><span className="t-body-s">{stage === 'fill' ? t.filling : t.reading}</span></div>}
      </Viewfinder>
      <Footer>
        <Button disabled={busy} onClick={use}>{t.usePhoto}</Button>
        <Button variant="secondary" disabled={busy} onClick={() => go('photo')}>{t.retake}</Button>
      </Footer>
    </div>
  )
}

// 04 Speak. Live words come from the browser's own speech recognition (Chrome, Android);
// Sarvam still does the accurate read after Stop. The chip ticks are a guide from simple word matching.
const STARS = 'அஸ்வினி|பரணி|கார்த்திகை|ரோகிணி|மிருகசீரிஷம்|திருவாதிரை|புனர்பூசம்|பூசம்|ஆயில்யம்|மகம்|பூரம்|உத்திரம்|ஹஸ்தம்|அஸ்தம்|சித்திரை|சுவாதி|விசாகம்|அனுஷம்|கேட்டை|மூலம்|பூராடம்|உத்திராடம்|திருவோணம்|அவிட்டம்|சதயம்|பூரட்டாதி|உத்திரட்டாதி|ரேவதி|ashwini|bharani|karthigai|rohini|mrigashirsha|thiruvathirai|punarpoosam|poosam|ayilyam|magam|pooram|uthiram|hastham|chithirai|swathi|visakam|anusham|kettai|moolam|pooradam|uthiradam|thiruvonam|avittam|sadhayam|revathi'
const HEARD = {
  name: /பெயர்|\bname\b/i,
  age: /வயது|years?\s*old|\bage\b|\b(1[89]|[2-4]\d)\b/i,
  star: new RegExp(`நட்சத்திர|\\bstar\\b|${STARS}`, 'i'),
  education: /படிப்பு|படித்|டிகிரி|பி\.?\s?காம்|பி\.?\s?இ|\b[BM]\.?\s?(com|sc|e|tech|a|ba)\b|\bmba\b|\bmbbs\b|degree|studied|graduat/i,
  job: /வேலை|பணி|வங்கி|பொறியாளர்|ஆசிரிய|மருத்துவ|\bjob\b|\bworks?\b|working|engineer|doctor|teacher|\bbank\b/i,
  native: /சொந்த ஊர்|ஊர்|native|hometown/i,
}
const heardFields = (text) => Object.fromEntries(FIELDS.map((k) => [k, HEARD[k].test(text)]))
const SR = typeof window !== 'undefined' ? (window.SpeechRecognition || window.webkitSpeechRecognition) : null

export function Speak({ t, lang, onResult, go, variant }) {
  const [blocked, setBlocked] = useState(variant === 'nomic')
  const [live, setLive] = useState(false)
  const [busy, setBusy] = useState(false)
  const [heard, setHeard] = useState(null)
  const [finalText, setFinalText] = useState('')
  const [interim, setInterim] = useState('')
  const [secs, setSecs] = useState(0)
  const [quiet, setQuiet] = useState(0)
  const rec = useRef(), chunks = useRef([]), sr = useRef(null), liveRef = useRef(false), finalRef = useRef('')
  const allText = `${finalText} ${interim}`
  const got = heardFields(heard ?? allText)
  const missing = FIELDS.filter((k) => !got[k])

  useEffect(() => {
    if (!live) return
    const id = setInterval(() => { setSecs((s) => s + 1); setQuiet((q) => q + 1) }, 1000)
    return () => clearInterval(id)
  }, [live])

  const startLive = () => {
    if (!SR) return
    const r = new SR()
    r.lang = lang === 'ta' ? 'ta-IN' : 'en-IN'; r.continuous = true; r.interimResults = true
    r.onresult = (e) => {
      let fin = '', mid = ''
      for (let i = e.resultIndex; i < e.results.length; i++) { const x = e.results[i]; if (x.isFinal) fin += `${x[0].transcript} `; else mid += x[0].transcript }
      if (fin) { finalRef.current += fin; setFinalText(finalRef.current) }
      setInterim(mid); setQuiet(0)
    }
    r.onend = () => { if (liveRef.current) { try { r.start() } catch { /* already started */ } } } // Chrome stops after a pause
    r.onerror = () => {}
    sr.current = r
    try { r.start() } catch { /* not allowed */ }
  }
  const finish = async (blob) => {
    setBusy(true)
    const typed = finalRef.current.trim() || t.heardSample || ''
    const res = await extractFromSpeech(blob, typed)
    onResult(res); setHeard(res.transcript ?? (finalRef.current.trim() || '(no transcript: sample data used)')); setBusy(false)
  }
  const start = async () => {
    setFinalText(''); setInterim(''); finalRef.current = ''; setSecs(0); setQuiet(0); setHeard(null)
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') { setBlocked(true); return }
    try {
      const s = await navigator.mediaDevices.getUserMedia({ audio: true })
      rec.current = new MediaRecorder(s); chunks.current = []
      rec.current.ondataavailable = (e) => chunks.current.push(e.data)
      rec.current.onstop = () => { s.getTracks().forEach((x) => x.stop()); finish(new Blob(chunks.current, { type: 'audio/webm' })) }
      rec.current.start()
    } catch { setBlocked(true); return } // mic blocked or missing: show the other ways
    liveRef.current = true; setLive(true); startLive()
  }
  const stop = () => {
    liveRef.current = false; setLive(false); setInterim('')
    try { sr.current?.stop() } catch { /* ignore */ }
    rec.current?.state === 'recording' ? rec.current.stop() : finish(new Blob())
  }
  const time = `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}`
  const list = missing.map((k) => (lang === 'en' ? t[k].toLowerCase() : t[k])).join(', ')
  if (blocked) {
    return (
      <div className="screen">
        <Heading size="l" title={t.noMicT} sub={t.noMicSub} />
        <Note icon="alert" tone="info" title={t.noMicNoteT}>{t.noMicNoteB}</Note>
        <Button icon={<Icon name="camera" size={22} color="var(--icon-white)" />} onClick={() => go('photo')}>{t.takeBiodata}</Button>
        <Button variant="secondary" onClick={() => go('review')}>{t.typeIt}</Button>
        <Button variant="link" size="md" style={{ width: 'auto', alignSelf: 'center' }} onClick={() => setBlocked(false)}>{t.micAgain}</Button>
      </div>
    )
  }
  return (
    <div className="screen">
      <Heading size="l" title={t.speakScreenTitle} sub={t.speakScreenSub} />
      {live
        ? <Recording listening={t.listening} tapLabel={t.tapStop} onStop={stop} time={time} />
        : <Button icon={<Icon name="mic" size={22} color="var(--icon-white)" />} disabled={busy} onClick={start}>{busy ? t.reading : t.tapStart}</Button>}
      {live && (SR
        ? <LiveTranscript label={t.liveLabel} liveLabel={t.live} finalText={finalText} interim={interim} placeholder={t.startSpeaking} />
        : <Note icon="info" tone="info">{t.noLive}</Note>)}
      {heard !== null && (
        <>
          <div className="stack"><span className="t-subheading-xs t-muted">{t.heard}</span><Transcript>{heard}</Transcript></div>
          <Button onClick={() => go('review')}>{t.next}</Button>
        </>
      )}
      <div className="stack">
        <span className="t-subheading-xs t-muted">{t.sayThese}</span>
        <div className="wrap">{FIELDS.map((k) => <Said key={k} done={(live || heard !== null) && got[k]}>{t[k]}</Said>)}</div>
      </div>
      {live && SR && quiet >= 3 && missing.length > 0 && allText.trim() && <Note icon="info" tone="info" title={t.stillToSay}>{fmtList(t.stillBody, list)}</Note>}
    </div>
  )
}
const fmt = (s, o = {}) => Object.entries(o).reduce((a, [k, v]) => a.replaceAll(`{${k}}`, v), s)
const fmtList = (s, list) => s.replace('{list}', list)

// 05 Check details
export function Review({ t, data, setData, go }) {
  const [editing, setEditing] = useState(null)
  const unsure = data.unsure ?? []
  const set = (k) => (v) => setData({ ...data, [k]: v, unsure: unsure.filter((x) => x !== k) })
  const speak = () => { const u = new SpeechSynthesisUtterance(FIELDS.map((k) => `${t[k]}: ${data[k] ?? ''}`).join('. ')); u.lang = 'ta-IN'; speechSynthesis.speak(u) }
  const row = (k) => <DetailRow key={k} label={t[k]} value={String(data[k] ?? '')} unsure={unsure.includes(k)} hint={t.unclear} editLabel={t.edit} editing={editing === k} onEdit={(on) => setEditing(on ? k : null)} onChange={set(k)} />
  const all = [...FIELDS, 'height']
  return (
    <div className="screen">
      <Heading size="l" title={t.reviewTitle} sub={t.reviewHelp} />
      {unsure.map((k) => row(k))}
      <ListenBack title={t.readAloud} sub={t.readAloudHelp} onClick={speak} />
      <div className="stack">
        <span className="t-subheader-s">{t.detailsFound}</span>
        <Card>{all.filter((k) => !unsure.includes(k)).map(row)}</Card>
      </div>
      <Footer>
        <Button onClick={() => go(data.height ? 'jathagam' : 'height')}>{t.confirm}</Button>
        <Button variant="secondary" icon={<Icon name="mic" size={22} />}>{t.correct}</Button>
      </Footer>
    </div>
  )
}

// 06 One question: height
export function Height({ t, data, setData, go }) {
  const opts = [['4\' 11"', '150 cm'], ['5\' 1"', '155 cm'], ['5\' 3"', '160 cm'], ['5\' 5"', '165 cm'], ['5\' 7"', '170 cm']]
  const [other, setOther] = useState(false)
  const picked = opts.find(([v]) => v === data.height)
  const shown = picked ? `${picked[0]} (${picked[1]})` : data.height ? `${data.height} cm` : ''
  return (
    <div className="screen">
      <Heading title={t.heightQ} sub={t.heightMissing} subSize="xs" tag={<div><Tag tone="soft" icon="sparkles">{t.justOne}</Tag></div>} />
      <Button variant="secondary" icon={<Icon name="mic" size={22} />}>{t.sayHeight}</Button>
      <Or strong>{t.orTap}</Or>
      <div className="hchips">{opts.map(([v, u]) => <HeightChip key={v} value={v} unit={u} pressed={data.height === v} onClick={() => { setOther(false); setData({ ...data, height: v }) }} />)}</div>
      {shown && <div className="inline-note t-body-xs"><Icon name="check" size={16} color="var(--text-secondary-dark)" />{fmt(t.heightPicked, { v: shown })}</div>}
      <button className="hchip" aria-pressed={other} onClick={() => { setOther(true); setData({ ...data, height: '' }) }}><span className="t-header-s">{t.otherHeight}</span></button>
      {other && <div className="field__input"><input className="t-body-s" style={{ flex: 1, border: 0, outline: 0, background: 'none' }} inputMode="numeric" placeholder={t.otherHeightHint} value={data.height ?? ''} onChange={e => setData({ ...data, height: e.target.value.replace(/\D/g, '').slice(0, 3) })} /></div>}
      <Footer><Button disabled={!data.height} onClick={() => go('jathagam')}>{t.next}</Button></Footer>
    </div>
  )
}

// 07 Jathagam (demo values)
export function Jathagam({ t, go }) {
  const rows = [['star', 'ரோகிணி'], ['rasi', t.rasiVal], ['lagnam', t.lagnamVal], ['dosham', t.doshamVal]]
  return (
    <div className="screen screen--tight">
      <Heading title={t.chartTitle} sub={t.chartHelp} />
      <Card>
        <div className="drow">
          <div className="drow__text"><span className="t-subheader-s">{t.chartTitle}</span><span className="t-body-xs t-muted">{t.chartFromPhoto}</span></div>
          <Button variant="link" style={{ width: 'auto' }}>{t.chartRetake}</Button>
        </div>
      </Card>
      <Card>{rows.map(([k, v]) => <DetailRow key={k} label={t[k]} value={v} editLabel={t.edit} editing={false} onEdit={() => {}} onChange={() => {}} />)}</Card>
      <Note icon="info" tone="info">{t.chartNote}</Note>
      <Footer>
        <Button onClick={() => go('prefs')}>{t.confirm}</Button>
        <Button variant="link" onClick={() => go('prefs')}>{t.chartLater}</Button>
      </Footer>
    </div>
  )
}

// 08 One preference
export function Prefs({ t, go, prefs, setPrefs }) {
  const sel = prefs
  const tog = (k) => setPrefs({ ...prefs, [k]: !prefs[k] })
  const group = (title, keys) => (
    <div className="stack" style={{ gap: 'var(--spacing-8)' }}>
      <span className="t-subheader-s">{title}</span>
      <div className="wrap">{keys.map((k) => <Chip key={k} pressed={sel[k]} onClick={() => tog(k)}>{t[k]}</Chip>)}</div>
    </div>
  )
  return (
    <div className="screen">
      <Heading title={t.prefTitle} sub={t.prefHelp} />
      {group(t.prefLocation, ['chennai', 'madurai', 'vellore'])}
      {group(t.prefAge, ['under32'])}
      {group(t.prefOther, ['caste', 'porutham'])}
      <Button variant="secondary" icon={<Icon name="mic" size={22} />}>{t.saySpeak}</Button>
      <Footer>
        <Button onClick={() => go('matches')}>{t.seeMatches}</Button>
        <Button variant="link" onClick={() => go('matches')}>{t.skip}</Button>
      </Footer>
    </div>
  )
}

export function Done({ t, data, restart }) {
  return (
    <div className="screen">
      <Heading size="l" title={t.doneTitle} sub={t.doneSub} />
      <Card>{[...FIELDS, 'height'].map((k) => <DetailRow key={k} label={t[k]} value={String(data[k] ?? '')} editLabel={t.edit} editing={false} onEdit={() => {}} onChange={() => {}} />)}</Card>
      <Footer><Button variant="secondary" onClick={restart}>{t.startOver}</Button></Footer>
    </div>
  )
}
