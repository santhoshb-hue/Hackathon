import { useEffect, useRef, useState } from 'react'
import { NEAR, CITY_IDS, homeCity } from '../data/places'
import { makeHoroscope, starName, CITIES } from '../data/horoscope'
import { SAMPLE_DETAILS, sampleDetails } from '../api'
import { Button, Option, Choice, Way, Note, InlineNote, Heading, Card, DetailRow, ListenBack, Said, HeightChip, Chip, PickSheet, Or, Recording, Transcript, Viewfinder, Paper, Spinner, CamButton, Shutter, Icon, LiveTranscript, Tag } from '../components'
import { extractFromBiodata, extractFromSpeech } from '../api'
import { PICK, PICK_KEYS } from '../data/fields'

const Footer = ({ children, bar }) => <div className={`screen__footer${bar ? ' screen__footer--bar' : ''}`}>{children}</div>
const FIELDS = ['name', 'age', 'star', 'education', 'job', 'native']

export function Who({ t, go, setWho }) {
  const pick = (k) => { setWho(k); go('method') }
  return (
    <div className="screen screen--tight">
      <Heading title={t.whoTitle} sub={t.whoSub} />
      <div className="choices">
        <Choice label={t.daughter} onClick={() => pick('daughter')} />
        <Choice label={t.son} onClick={() => pick('son')} />
        <Choice label={t.relative} onClick={() => pick('relative')} />
        <Choice label={t.self} onClick={() => pick('self')} />
      </div>
      <Footer>
        <InlineNote>{t.free}</InlineNote>
        <Button variant="link" size="md" onClick={() => go('login')}>{t.login}</Button>
      </Footer>
    </div>
  )
}

// 02 How to add details
const DEMO = typeof location !== 'undefined' && new URLSearchParams(location.search).has('demo')

export function Method({ t, go, setData, setFile, lang }) {
  const cam = useRef(), gal = useRef()
  const [sheet, setSheet] = useState(false)
  const pick = (e) => { const f = e.target.files?.[0]; if (f) { setSheet(false); setFile(f); go('checkphoto') } }
  return (
    <div className="screen">
      <Heading size="l" title={t.methodTitle} sub={t.methodSub} />
      <input ref={cam} type="file" accept="image/*" capture="environment" hidden onChange={pick} />
      <input ref={gal} type="file" accept="image/*,application/pdf" hidden onChange={pick} />
      <div className="stack">
        <Way icon="camera" title={t.photoTitle} body={t.photoBody} onClick={() => setSheet(true)} />
        <Way icon="mic" title={t.speakTitle} body={t.speakBody} onClick={() => go('speak')} />
        <Way icon="pencil" title={t.typeIt} body={t.typeBody} onClick={() => { setData({}); go('review') }} />
        {DEMO && <Button variant="link" size="md" onClick={() => { setData(sampleDetails(lang)); go('review') }}>{t.skipApi}</Button>}
      </div>
      <Footer><Note>{t.safe}</Note></Footer>
      {sheet && (
        <>
          <div className="scrim" onClick={() => setSheet(false)} />
          <div className="sheet sheet--pick" role="dialog" aria-label={t.photoTitle}>
            <span className="sheet__grab" />
            <h2 className="t-heading-l">{t.photoTitle}</h2>
            <Way icon="camera" title={t.takeBtn} body={t.camBody} onClick={() => cam.current.click()} />
            <Way icon="image" title={t.galTitle} body={t.galBody} onClick={() => gal.current.click()} />
          </div>
        </>
      )}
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
  caste: /ஜாதி|சாதி|முதலியார்|பிள்ளை|செட்டியார்|நாயக்கர்|நாடார்|தேவர்|ஐயர்|ஐயங்கார்|caste|mudaliar|pillai|chettiar|naicker|nadar|thevar|iyer|iyengar/i,
  subcaste: /உட்பிரிவு|சப்\s?காஸ்ட்|sub[\s-]?caste/i,
  income: /வருமானம்|சம்பளம்|லட்சம்|income|salary|lakh|lpa/i,
  marital: /திருமண நிலை|திருமணம் ஆகவில்லை|விவாகரத்து|unmarried|never married|divorced|widow|single/i,
  religion: /மதம்|இந்து|இஸ்லாம்|முஸ்லிம்|கிறிஸ்தவ|religion|hindu|muslim|christian/i,
}
const SAY = [...FIELDS, ...PICK_KEYS]
const fieldLabel = (t, k) => (PICK_KEYS.includes(k) ? t['f' + k[0].toUpperCase() + k.slice(1)] : t[k])
const heardFields = (text) => Object.fromEntries(SAY.map((k) => [k, HEARD[k].test(text)]))
const SR = typeof window !== 'undefined' ? (window.SpeechRecognition || window.webkitSpeechRecognition) : null

export function Speak({ t, lang, onResult, go, variant }) {
  const [exOpen, setExOpen] = useState(false)
  const [blocked, setBlocked] = useState(variant === 'nomic')
  const [live, setLive] = useState(false)
  const [busy, setBusy] = useState(false)
  const [heard, setHeard] = useState(null)
  const [finalText, setFinalText] = useState('')
  const [interim, setInterim] = useState('')
  const [secs, setSecs] = useState(0)
  const [quiet, setQuiet] = useState(0)
  const [paused, setPaused] = useState(false)
  const pausedRef = useRef(false), dropRef = useRef(false)
  const rec = useRef(), chunks = useRef([]), sr = useRef(null), liveRef = useRef(false), finalRef = useRef('')
  const allText = `${finalText} ${interim}`
  const got = heardFields(heard ?? allText)
  const missing = SAY.filter((k) => !got[k])

  useEffect(() => {
    if (!live || paused) return
    const id = setInterval(() => { setSecs((s) => s + 1); setQuiet((q) => q + 1) }, 1000)
    return () => clearInterval(id)
  }, [live, paused])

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
    r.onend = () => { if (liveRef.current && !pausedRef.current) { try { r.start() } catch { /* already started */ } } } // Chrome stops after a pause
    r.onerror = () => {}
    sr.current = r
    try { r.start() } catch { /* not allowed */ }
  }
  const finish = async (blob) => {
    setBusy(true)
    const typed = finalRef.current.trim() || t.heardSample || ''
    const res = await extractFromSpeech(blob, typed)
    onResult(res); setHeard(res.transcript ?? (finalRef.current.trim() || '(no transcript: sample data used)')); setBusy(false); go('review') // straight to the details: no transcript screen
  }
  const start = async () => {
    setFinalText(''); setInterim(''); finalRef.current = ''; setSecs(0); setQuiet(0); setHeard(null); setPaused(false); pausedRef.current = false
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') { setBlocked(true); return }
    try {
      const s = await navigator.mediaDevices.getUserMedia({ audio: true })
      rec.current = new MediaRecorder(s); chunks.current = []
      rec.current.ondataavailable = (e) => chunks.current.push(e.data)
      rec.current.onstop = () => { s.getTracks().forEach((x) => x.stop()); if (dropRef.current) { dropRef.current = false; return } finish(new Blob(chunks.current, { type: 'audio/webm' })) }
      rec.current.start()
    } catch { setBlocked(true); return } // mic blocked or missing: show the other ways
    liveRef.current = true; setLive(true); startLive()
  }
  const stop = () => {
    liveRef.current = false; pausedRef.current = false; setPaused(false); setLive(false); setInterim('')
    try { sr.current?.stop() } catch { /* ignore */ }
    rec.current && rec.current.state !== 'inactive' ? rec.current.stop() : finish(new Blob())
  }
  const pause = () => {
    if (paused) { pausedRef.current = false; setPaused(false); try { rec.current?.resume() } catch { /* ignore */ } startLive(); return }
    pausedRef.current = true; setPaused(true); try { rec.current?.pause() } catch { /* ignore */ }
    try { sr.current?.stop() } catch { /* ignore */ }
  }
  const drop = () => { // bin: throw this recording away and go back to the start
    dropRef.current = true; liveRef.current = false; pausedRef.current = false
    try { sr.current?.stop() } catch { /* ignore */ }
    if (rec.current && rec.current.state !== 'inactive') rec.current.stop(); else dropRef.current = false
    setPaused(false); setLive(false); setFinalText(''); setInterim(''); finalRef.current = ''; setSecs(0); setQuiet(0); setHeard(null)
  }
  // Auto stop (only where live words are available): everything said + 1s quiet, or 15s quiet.
  useEffect(() => {
    if (!live || paused || !SR || !allText.trim()) return
    if ((missing.length === 0 && quiet >= 1) || quiet >= 15) stop()
  }, [quiet, live, paused]) // eslint-disable-line react-hooks/exhaustive-deps
  const time = `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}`
  const list = missing.map((k) => (lang === 'en' ? fieldLabel(t, k).toLowerCase() : fieldLabel(t, k))).join(', ')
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
      <Note icon="sparkles" tone="brand" title={t.sayExampleT}><span className={exOpen ? '' : 'clamp2'}>{t.sayExample}</span><button className="link-inline t-header-xs" onClick={() => setExOpen(!exOpen)}>{exOpen ? t.lessLbl : t.moreLbl}</button></Note>
      <div className="stack">
        <span className="t-subheading-xs t-muted">{`${t.sayThese} · ${fmt(t.saidCount, { n: SAY.filter((k) => got[k]).length, total: SAY.length })}`}</span>
        <div className="wrap">{SAY.map((k) => <Said key={k} done={(live || heard !== null) && got[k]}>{fieldLabel(t, k)}</Said>)}</div>
      </div>
      {live
        ? <Recording listening={paused ? t.pausedLbl : t.listening} time={time} paused={paused} onPause={pause} onDelete={drop} pauseLabel={paused ? t.resumeLbl : t.pauseLbl} deleteLabel={t.deleteLbl} hint={t.startsAgain} />
        : <Button icon={<Icon name="mic" size={22} color="var(--icon-white)" />} disabled={busy} onClick={start}>{busy ? t.reading : t.tapStart}</Button>}
      {live && !SR && <Note icon="info" tone="info">{t.noLive}</Note>}
      {live && SR && quiet >= 3 && missing.length > 0 && allText.trim() && <Note icon="info" tone="info" title={t.stillToSay}>{`${fmtList(t.stillBody, list)} ${t.stillAsk}`}</Note>}
      {live && <Button onClick={stop}>{t.doneBtn}</Button>}
      {!live && heard === null && !busy && <Button variant="link" size="md" onClick={() => { onResult({}); go('review') }}>{t.skipSpeak}</Button>}
    </div>
  )
}
const fmt = (s, o = {}) => Object.entries(o).reduce((a, [k, v]) => a.replaceAll(`{${k}}`, v), s)
const fmtList = (s, list) => s.replace('{list}', list)

// 05 Check details
export function Review({ t, lang, data, setData, go }) {
  const [editing, setEditing] = useState(null)
  const [sheet, setSheet] = useState(null)
  const [thenGo, setThenGo] = useState(false)
  const unsure = data.unsure ?? []
  const set = (k) => (v) => setData({ ...data, [k]: v, unsure: unsure.filter((x) => x !== k) })
  const speak = () => { const u = new SpeechSynthesisUtterance(FIELDS.map((k) => `${t[k]}: ${data[k] ?? ''}`).join('. ')); u.lang = 'ta-IN'; speechSynthesis.speak(u) }
  const PK = [...PICK_KEYS, 'height'] // choice fields; height is asked here, not as its own step
  const label = (k) => (k === 'height' ? t.height : PICK_KEYS.includes(k) ? t['f' + k[0].toUpperCase() + k.slice(1)] : t[k])
  const shown = (k) => (PK.includes(k) ? PICK[k].find((x) => x.id === data[k])?.[lang] ?? '' : String(data[k] ?? ''))
  const missing = PK.filter((k) => !data[k]) // nothing found for these: ask with Add
  const check = unsure.filter((k) => k !== 'star' && !missing.includes(k)) // found, but not clear: please check (star is on the horoscope step)
  const row = (k) => {
    const miss = missing.includes(k), doubt = check.includes(k)
    if (PK.includes(k)) return <DetailRow key={k} label={label(k)} value={miss ? t.notAdded : shown(k)} add={miss} unsure={miss || doubt} hint={doubt ? t.unclear : k === 'caste' ? t.required : t.addLater} editLabel={miss ? t.addBtn : t.edit} editing={false} onEdit={(on) => on && setSheet(k)} onChange={() => {}} />
    return <DetailRow key={k} label={label(k)} value={shown(k)} unsure={doubt} hint={t.unclear} editLabel={t.edit} editing={editing === k} onEdit={(on) => setEditing(on ? k : null)} onChange={set(k)} />
  }
  const all = [...FIELDS.filter((k) => k !== 'star'), ...PK].filter((k) => !missing.includes(k) && !check.includes(k))
  const next = () => go('jathagam')
  const proceed = () => { if (!data.caste) { setThenGo(true); setSheet('caste') } else next() } // caste is the one required field
  return (
    <div className="screen">
      <Heading size="l" title={t.reviewTitle} sub={t.reviewHelp} />
      {check.length > 0 && <div className="stack"><span className="t-subheader-s">{t.detailsCheck}</span>{check.map(row)}</div>}
      {missing.length > 0 && <div className="stack"><span className="t-subheader-s">{t.detailsMissing}</span>{missing.map(row)}</div>}
      <div className="stack">
        <span className="t-subheader-s">{t.detailsFound}</span>
        <Card>{all.map(row)}</Card>
      </div>
      <Footer bar>
        <Button onClick={proceed}>{t.confirm}</Button>
        <Button variant="secondary" onClick={proceed}>{t.skip}</Button>
      </Footer>
      {sheet && <PickSheet title={label(sheet)} sub={t.pickSub} options={PICK[sheet]} lang={lang} value={data[sheet]} saveLabel={t.savePick} onClose={() => { setSheet(null); setThenGo(false) }} onSave={(v) => { if (v) setData({ ...data, [sheet]: v, unsure: unsure.filter((x) => x !== sheet) }); setSheet(null); if (thenGo && v) { setThenGo(false); next() } else setThenGo(false) }} />}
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

// 07 Jathagam: from a biodata we check what was read; otherwise we ask date, time and place of birth
export function Jathagam({ t, lang, go, data, setData, file }) {
  const [mode, setMode] = useState(file || data?.rasi || data?.lagnam ? 'check' : 'ask')
  const [edit, setEdit] = useState(null)
  const [sample, setSample] = useState(false)
  const [b, setB] = useState({ dob: '', tob: '', place: '', noTime: false })
  const today = new Date().toISOString().slice(0, 10)
  const keys = ['star', 'rasi', 'lagnam', 'dosham']
  const set = (k, x) => setData({ ...data, [k]: x, unsure: (data?.unsure ?? []).filter((y) => y !== k) })
  const generate = () => {
    const h = makeHoroscope(b.dob, b.noTime ? '' : b.tob, data?.star, lang)
    setData({ ...data, star: h.star, rasi: h.rasi, lagnam: h.lagnam, dosham: h.chevvai ? t.doshamYes : t.doshamVal, birth: b, unsure: (data?.unsure ?? []).filter((y) => y !== 'star') })
    setSample(true); setMode('check')
  }
  if (mode === 'ask') {
    return (
      <div className="screen screen--tight">
        <Heading title={t.birthTitle} sub={t.birthSub} />
        <label className="field"><span className="t-subheading-xs t-muted">{t.dobLbl}</span>
          <span className="field__input"><input className="field__number t-body-l" type="date" max={today} value={b.dob} onChange={(e) => setB({ ...b, dob: e.target.value })} /></span></label>
        <label className="field"><span className="t-subheading-xs t-muted">{t.tobLbl}</span>
          <span className="field__input"><input className="field__number t-body-l" type="time" disabled={b.noTime} value={b.noTime ? '' : b.tob} onChange={(e) => setB({ ...b, tob: e.target.value })} /></span>
          <span><Chip pressed={b.noTime} onClick={() => setB({ ...b, noTime: !b.noTime })}>{t.noTime}</Chip></span></label>
        <label className="field"><span className="t-subheading-xs t-muted">{t.pobLbl}</span>
          <span className="field__input"><select className="field__number t-body-l" value={b.place} onChange={(e) => setB({ ...b, place: e.target.value })}>
            <option value="">{t.pickCity}</option>{CITIES.map((c) => <option key={c} value={c}>{t['pob_' + c]}</option>)}</select></span></label>
        <Footer bar>
          <Button disabled={!b.dob || (!b.noTime && !b.tob) || !b.place} onClick={generate}>{t.genBtn}</Button>
          <Button variant="link" onClick={() => go('prefs')}>{t.chartLater}</Button>
        </Footer>
      </div>
    )
  }
  return (
    <div className="screen screen--tight">
      <Heading title={t.chartTitle} sub={t.chartHelp} />
      {file && !sample && (
        <div className="chart-src">
          <span className="t-body-xs t-muted">{t.chartFromPhoto}</span>
          <button className="t-header-xs" onClick={() => go('method')}>{t.chartRetake}</button>
        </div>
      )}
      <Card>{keys.map((k) => {
        const v = k === 'star' ? starName(data?.star ?? '', lang) : data?.[k] ?? ''
        const doubt = k === 'star' && v && (data?.unsure ?? []).includes('star')
        return <DetailRow key={k} label={t[k]} value={v} unsure={k === 'star' && (!v || doubt)} hint={doubt ? t.unclear : t.addLater} editLabel={v ? t.edit : t.addBtn} editing={edit === k} onEdit={(on) => setEdit(on ? k : null)} onChange={(x) => set(k, x)} />
      })}</Card>
      {sample && <Note icon="info" tone="info">{t.horoSample}</Note>}
      <Note icon="info" tone="info">{t.chartNote}</Note>
      <Footer bar>
        <Button onClick={() => go('prefs')}>{t.confirm}</Button>
        <Button variant="link" onClick={() => go('prefs')}>{t.chartLater}</Button>
      </Footer>
    </div>
  )
}

// 08 One preference. Location: the family's city and four nearby towns (the city keys feed the matching).
export function Prefs({ t, lang, go, data, prefs, setPrefs }) {
  const L = lang === 'ta' ? 2 : 1
  const [city, setCity] = useState(() => homeCity(data?.native))
  const withCities = (next) => { const out = { ...next }; for (const c of CITY_IDS) out[c] = NEAR[c].some((x) => next['town_' + x[0]]); setPrefs(out) }
  const pickCity = (c, base = prefs) => {
    const next = { ...base }
    for (const k of Object.keys(next)) if (k.startsWith('town_')) next[k] = false
    next['town_' + NEAR[c][0][0]] = true
    setCity(c); withCities(next)
  }
  useEffect(() => { if (city && !Object.keys(prefs).some((k) => k.startsWith('town_') && prefs[k])) pickCity(city) }, []) // eslint-disable-line
  const [open, setOpen] = useState(null)
  const tog = (k) => setPrefs({ ...prefs, [k]: !prefs[k] })
  const togTown = (k) => withCities({ ...prefs, [k]: !prefs[k] })
  const OWN = ['religion', 'caste', 'subcaste']
  const lbl = { religion: t.fReligion, caste: t.fCaste, subcaste: t.fSubcaste }
  // [key, label] options for a field sheet
  const opts = (id) => OWN.includes(id)
    ? PICK[id].map((x) => [`${id}_${x.id}`, x[lang]])
    : ({ age: ['age20', 'age26', 'age31', 'age36'], hgt: ['hgt_a', 'hgt_b', 'hgt_c', 'hgt_d'], edu: ['edu_deg', 'edu_eng', 'edu_pg', 'edu_prof'], job: ['job_it', 'job_gov', 'job_bank', 'job_med', 'job_edu'], inc: ['inc_low', 'inc_mid', 'inc_high'], mar: ['mar_never', 'mar_divorced', 'mar_widowed'] })[id].map((k) => [k, t[k]])
  const TITLES = { loc: t.prefLocation, age: t.prefAge, hgt: t.height, edu: t.education, job: t.job, inc: t.prefIncome, mar: t.prefMarital, ...lbl }
  const ORDER = ['loc', 'age', 'hgt', 'edu', 'job', 'inc', 'mar', 'religion', 'caste', 'subcaste']
  const anyTicked = (id) => (id === 'loc' ? !!city && NEAR[city].some((x) => prefs['town_' + x[0]]) : opts(id).some(([k]) => prefs[k]))
  const clearAny = (id) => {
    const next = { ...prefs }
    if (id === 'loc') { for (const k of Object.keys(next)) if (k.startsWith('town_')) next[k] = false; for (const c of CITY_IDS) next[c] = false; setCity(null); setPrefs(next) }
    else { for (const [k] of opts(id)) next[k] = false; setPrefs(next) }
  }
  const summary = (id) => {
    const names = id === 'loc'
      ? (city ? NEAR[city].filter((x) => prefs['town_' + x[0]]).map((x) => x[L]) : [])
      : opts(id).filter(([k]) => prefs[k]).map(([, l]) => l)
    return names.join(', ') || t.anyLbl
  }
  const field = (id) => (
    <button key={id} className="prefrow" onClick={() => setOpen(id)}>
      <span className="drow__text"><span className="t-body-xs t-muted">{TITLES[id]}</span><span className="t-subheader-s">{summary(id)}</span></span>
      <Icon name="chev" size={20} color="var(--icon-primary)" />
    </button>
  )
  return (
    <div className="screen">
      <Heading title={t.prefTitle} sub={t.prefHelp} />
      <Card>{ORDER.map(field)}</Card>
      <Footer bar>
        <Button onClick={() => go('addphoto')}>{t.next}</Button>
        <Button variant="link" onClick={() => go('addphoto')}>{t.skip}</Button>
      </Footer>
      {open && (
        <>
          <div className="scrim" onClick={() => setOpen(null)} />
          <div className="sheet sheet--pick" role="dialog" aria-label={TITLES[open]}>
            <span className="sheet__grab" />
            <div className="stack" style={{ gap: 'var(--spacing-4)', width: '100%' }}><h2 className="t-heading-l">{TITLES[open]}</h2><p className="t-body-s t-muted">{t.prefSheetSub}</p></div>
            <div className="wrap"><Chip pressed={!anyTicked(open)} onClick={() => clearAny(open)}>{t.anyLbl}</Chip>{open !== 'loc' && opts(open).map(([k, l]) => <Chip key={k} pressed={!!prefs[k]} onClick={() => tog(k)}>{l}</Chip>)}{open === 'loc' && CITY_IDS.map((c) => <Chip key={c} pressed={city === c} onClick={() => pickCity(c)}>{NEAR[c][0][L]}</Chip>)}</div>
            {open === 'loc' && city && (
              <div className="stack" style={{ gap: 'var(--spacing-8)' }}>
                <span className="t-subheader-s">{t.prefNear}</span>
                <div className="wrap">{NEAR[city].map((x) => <Chip key={x[0]} pressed={!!prefs['town_' + x[0]]} onClick={() => togTown('town_' + x[0])}>{x[L]}</Chip>)}</div>
              </div>
            )}
            <Button onClick={() => setOpen(null)}>{t.doneBtn}</Button>
          </div>
        </>
      )}
    </div>
  )
}

// 09 Add a photo (step 5)
export function AddPhoto({ t, go, setUser }) {
  const cam = useRef(), gal = useRef()
  const [pic, setPic] = useState(null)
  const pick = (e) => { const f = e.target.files?.[0]; if (f) { setPic(URL.createObjectURL(f)); setUser((u) => ({ ...u, hasPhoto: true })) } }
  return (
    <div className="screen">
      <Heading size="l" title={t.photoStepTitle} sub={t.photoStepSub} />
      <input ref={cam} type="file" accept="image/*" capture="user" hidden onChange={pick} />
      <input ref={gal} type="file" accept="image/*" hidden onChange={pick} />
      <div className="photo-drop">
        {pic ? <img src={pic} alt="" /> : <><Icon name="user" size={48} /><span className="t-body-s">{t.photoTip}</span></>}
      </div>
      {pic
        ? <Button onClick={() => go('matches')}>{t.next}</Button>
        : <><Button icon={<Icon name="camera" size={22} color="var(--icon-white)" />} onClick={() => cam.current.click()}>{t.takeBtn}</Button>
          <Button variant="secondary" onClick={() => gal.current.click()}>{t.galBtn}</Button></>}
      <Button variant="link" size="md" onClick={() => go('matches')}>{t.skip}</Button>
      <Note>{t.photoPrivacy}</Note>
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
