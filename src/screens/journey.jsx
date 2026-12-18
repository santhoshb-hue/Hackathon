// Journey screens (Figma page "Journey screens"): matches, profile detail, photo nudge, login,
// verify, my profile, plans, payment. Built only from ../components. Demo data comes from ../data/profiles.js.
import { useEffect, useRef, useState } from 'react'
import { Button, Chip, Heading, Card, DetailRow, ListenBack, Note, Option, Tag, TimeTile, MatchCard, BottomNav, SuggestionCard, StateBlock, LoadingCard, PhoneField, CodeBoxes, PlanCard, CompareTable, CountPicker, PoruthamCard, VerifyBanner, IdentityCard, Sheet, Photo, Icon } from '../components'
import { getProfiles, getProfile } from '../data/profiles'
import { rankMatches, DEFAULT_PREFS } from '../data/match'
import { PICK } from '../data/fields'

const fmt = (s, o = {}) => Object.entries(o).reduce((a, [k, v]) => a.replaceAll(`{${k}}`, v), s)
const Footer = ({ children, bar }) => <div className={`screen__footer${bar ? ' screen__footer--bar' : ''}`}>{children}</div>
const NAV = (t) => [{ icon: 'users', label: t.navMatches }, { icon: 'heart', label: t.navInterests }, { icon: 'phone', label: t.navCalls }, { icon: 'user', label: t.navProfile }]
const whyFor = (t, p, lang, why = p.why) => fmt(t[`why${why[0].toUpperCase()}${why.slice(1)}`], { city: p[lang].cityName, cityIn: p.ta.cityIn })

// 01 Curated matches (+ Empty, Loading, Error, and the verify banner state)
export function Matches({ t, lang, data, go, variant, user, openProfile, send, prefs, setPrefs, acts, setActs }) {
  const [v, setV] = useState(variant)
  useEffect(() => setV(variant), [variant])
  const [suggest, setSuggest] = useState(true)
  const [later, setLater] = useState(false)
  const name = String(data.name ?? '').split(' ')[0] || (lang === 'ta' ? 'பிரியா' : 'Priya')
  const ranked = rankMatches(getProfiles('male'), prefs, acts)
  const blurred = v === 'blurred'
  const showBanner = v === 'banner' || (user.hasPhoto && !user.verified && !user.pending)
  const chips = (
    <div className="places">
      <span className="t-subheading-xs t-muted">{t.place}</span>
      <div className="wrap">{['chennai', 'madurai', 'vellore'].map((k) => <Chip key={k} pressed={prefs[k]} onClick={() => setPrefs({ ...prefs, [k]: !prefs[k] })}>{t[k]}</Chip>)}</div>
    </div>
  )
  const body = v === 'loading' ? (
    <><span className="t-body-m t-muted">{t.loadingMatches}</span><LoadingCard /><LoadingCard /></>
  ) : v === 'empty' || ranked.length === 0 ? (
    <StateBlock icon="users" title={t.emptyTitle} body={t.emptyBody}><Button onClick={() => { setPrefs({ ...DEFAULT_PREFS, chennai: true, madurai: true, vellore: true }); setActs((a) => ({ ...a, skipped: [] })); setV(undefined) }}>{t.showAllPlaces}</Button></StateBlock>
  ) : v === 'error' ? (
    <StateBlock icon="alert" tone="warning" title={t.errMatches} body={t.errNet}><Button onClick={() => setV(undefined)}>{t.tryAgain}</Button></StateBlock>
  ) : (
    <>
      <div className="stack" style={{ gap: 'var(--spacing-4)' }}>
        <h2 className="t-heading-l">{t.today5}</h2>
        <p className="t-body-xs t-muted">{blurred ? t.blurSub : t.openProfile}</p>
        <Button variant="link" size="md" style={{ width: 'auto', alignSelf: 'flex-start', padding: 0 }} onClick={() => go('prefs')}>{t.changePrefs}</Button>
      </div>
      {blurred && <><Note icon="info" tone="info" title={t.blurNoteT}>{t.blurNoteB}</Note><Button onClick={() => go('verify:code')}>{t.verifyNow}</Button></>}
      {(blurred ? ranked.slice(0, 2) : ranked).map(({ p, why }, i) => {
        const x = p[lang]
        const shown = blurred ? x.name.split(' ').map((w) => w[0] + '•••').join(' ') : x.name
        return (
          <div key={p.id} className="stack">
            <MatchCard blur={blurred} photo={p.photo} initial={x.name[0]} name={`${shown}, ${p.age}`} verified={p.verified} verifiedLabel={t.verified}
              lines={[`${x.job} · ${x.cityName} · ${pickOf(p, lang, 'income')}`, `${p.height} · ${x.starName}`, `${pickOf(p, lang, 'caste')} · ${pickOf(p, lang, 'subcaste')}`]}
              whyTitle={t.whyTitle} why={[fmt(t.poruthamTag, { n: p.porutham }), whyFor(t, p, lang, why)].join(' · ')}
              paid={user.paid} sendLabel={t.sendInterest} skipLabel={t.skipCard} whatsappLabel={t.waLbl} callLabel={t.callNowLbl}
              onWhatsapp={() => (user.paid ? openProfile(p.id) : go('plans'))} onCall={() => openProfile(p.id)}
              onOpen={() => openProfile(p.id)} onSend={() => send(p.id)} onSkip={() => setActs((a) => ({ ...a, skipped: [...a.skipped, p.id] }))} />
            {i === 2 && suggest && !blurred && <SuggestionCard question={fmt(t.suggestQ, { city: x.cityName })} reason={fmt(t.suggestWhy, { city: x.cityName })} yesLabel={t.suggestYes} noLabel={t.suggestNo} footnote={t.suggestNote} onYes={() => setSuggest(false)} onNo={() => setSuggest(false)} />}
          </div>
        )
      })}
      {!blurred && !later && (
        <div className="unlock">
          <div className="stack" style={{ gap: 'var(--spacing-4)' }}>
            <h2 className="t-heading-l">{t.unlockHead}</h2>
            <p className="t-body-xs t-muted">{t.unlockSub}</p>
          </div>
          {ranked.slice(-2).map(({ p }) => {
            const x = p[lang]
            return <MatchCard key={p.id} locked photo={p.photo} initial={x.name[0]} name={`${x.name.split(' ').map((w) => w[0] + '•••').join(' ')}, ${p.age}`} verified={p.verified} verifiedLabel={t.verified} meta={`${x.job} · ${x.cityName}`} extra={`${p.height} · ${x.starName}`} tags={[{ tone: 'soft', icon: 'star', text: fmt(t.poruthamTag, { n: p.porutham }) }]} />
          })}
          <div className="unlock__box">
            <h3 className="t-header-s">{t.unlockBenefitsT}</h3>
            {['ub1', 'ub2', 'ub3', 'ub4'].map((k) => <div key={k} className="unlock__row"><Icon name="check" size={18} color="var(--text-secondary-dark)" /><span className="t-body-s">{t[k]}</span></div>)}
          </div>
          <Button onClick={() => go('plans')}>{t.unlockCta}</Button>
          <Button variant="link" onClick={() => setLater(true)}>{t.unlockLater}</Button>
        </div>
      )}
    </>
  )
  return (
    <div className="screen screen--tight screen--flush" style={{ paddingInline: 'var(--spacing-20)' }}>
      {showBanner && <VerifyBanner title={t.verifyBannerTitle} body={t.verifyBannerBody} primary={t.verifyNow} secondary={t.later} onPrimary={() => go('verify:code')} onSecondary={() => go('matches')} />}
      {!showBanner && (
        <div className="greeting">
          <h1 className="t-heading-xl">{fmt(t.matchesFor, { name })}</h1>
          <div className="timetiles"><TimeTile tone="good" label={t.goodTime} time={t.goodTimeVal} /><TimeTile tone="avoid" label={t.rahu} time={t.rahuVal} /></div>
        </div>
      )}
      {chips}
      {body}
      <BottomNav active={0} items={NAV(t)} onSelect={(i) => go(['matches', 'interests', 'calls', 'profile'][i])} />
    </div>
  )
}

// 02 Profile detail (+ Loading, Error). Also the background of the photo nudge.
const pickOf = (p, lang, k) => PICK[k].find((o) => o.id === p[k])?.[lang] ?? ''
export function Detail({ t, lang, go, sel, variant, send }) {
  const p = getProfile(sel)
  const x = p[lang]
  const pick = (k) => PICK[k].find((o) => o.id === p[k])?.[lang] ?? ''
  const [v, setV] = useState(variant)
  useEffect(() => setV(variant), [variant])
  if (v === 'loading') return <div className="screen screen--flush"><div className="stack" style={{ paddingTop: 'var(--spacing-24)' }}><span className="t-body-m t-muted">{t.loadingProfile}</span><LoadingCard /></div></div>
  if (v === 'error') return (
    <div className="screen screen--flush"><StateBlock icon="alert" tone="warning" title={t.errProfile} body={t.errNet}>
      <Button onClick={() => setV(undefined)}>{t.tryAgain}</Button><Button variant="link" onClick={() => go('matches')}>{t.backToMatches}</Button>
    </StateBlock></div>
  )
  const reason = lang === 'ta' ? fmt(t.reasonLong, { cityIn: p.ta.cityIn }) : fmt(t.reasonLong, { city: x.cityName })
  const speak = () => { const u = new SpeechSynthesisUtterance(p.family[lang]); u.lang = lang === 'ta' ? 'ta-IN' : 'en-IN'; speechSynthesis.speak(u) }
  return (
    <div className="screen screen--flush" style={{ paddingTop: 'var(--spacing-24)' }}>
      <div className="stack" style={{ gap: 'var(--spacing-8)' }}>
        <div className="row"><h1 className="t-heading-xl" style={{ flex: 1 }}>{`${x.name}, ${p.age}`}</h1>{p.verified && <Tag tone="success" icon="shield">{t.verified}</Tag>}</div>
        <p className="t-body-s t-muted">{`${x.job} · ${x.cityName} · ${p.height} · ${x.education}`}</p>
        <div className="wrap"><Tag tone="neutral">{fmt(t.nativeTag, { v: x.nativeName })}</Tag><Tag tone="neutral">{fmt(t.starTag, { v: x.starName })}</Tag></div>
      </div>
      <div className="profile-photo">
        <Photo src={p.photo} width="100%" height={327} />
        <span className="t-body-xs t-muted">{t.photoAvail}</span>
      </div>
      <Note icon="sparkles" tone="brand" title={t.whyTitle}>{reason}</Note>
      <div className="stack" style={{ gap: 'var(--spacing-8)' }}>
        <span className="t-header-s">{t.detailsTitle}</span>
        <Card>{[[t.dHeight, p.height], [t.dStar, x.starName], [t.dEdu, x.education], [t.fIncome, pick('income')], [t.dNative, x.nativeName], [t.fMarital, pick('marital')], [t.fReligion, pick('religion')], [t.fCaste, pick('caste')], [t.fSubcaste, pick('subcaste')], [t.dFamily, p.family[lang]]].map(([k, val]) => <DetailRow key={k} readOnly label={k} value={val} />)}</Card>
      </div>
      <PoruthamCard title={t.poruthamTitle} sub={fmt(t.poruthamOf, { n: p.porutham })} score={p.porutham} checks={[t.rajju, t.dinam, t.ganam, t.yoni]} reportLabel={t.fullReport} onReport={() => go('plans')} />
      <ListenBack title={t.familyVoice} sub={t.familyVoiceSub} onClick={speak} />
      <Footer bar>
        <Button onClick={() => send(p.id)}>{t.sendInterest}</Button>
        <Button variant="secondary" onClick={() => go('plans')}>{t.callBtn}</Button>
      </Footer>
    </div>
  )
}

// 03 Photo nudge at send interest: left | required | error
export function Nudge({ t, lang, go, sel, variant, user, setUser, doSend, ...rest }) {
  const pick = useRef()
  const [err, setErr] = useState(variant === 'error')
  useEffect(() => setErr(variant === 'error'), [variant])
  const left = Math.max(0, 5 - user.sends)
  const required = variant === 'required' || (variant !== 'error' && !err && user.sends >= 5)
  const onFile = (e) => {
    const f = e.target.files?.[0]; if (!f) return
    if (!f.type.startsWith('image/')) { setErr(true); return }
    setUser((u) => ({ ...u, hasPhoto: true })); doSend(sel, true); go('detail')
  }
  const sheet = err ? (
    <>
      <span className="state-tile state-tile--warning"><Icon name="alert" size={32} color="var(--text-warning)" /></span>
      <div className="stateblock__text"><h2 className="t-heading-l">{t.upErrTitle}</h2><p className="t-body-m t-muted">{t.upErrBody}</p></div>
      <div className="sheet__buttons"><Button onClick={() => { setErr(false); pick.current.click() }}>{t.tryAgain}</Button><Button variant="link" onClick={() => go('detail')}>{t.later}</Button></div>
    </>
  ) : (
    <>
      <span className="state-tile state-tile--soft"><Icon name="camera" size={32} color="var(--text-primary)" /></span>
      <div className="stateblock__text"><h2 className="t-heading-l">{required ? t.reqTitle : t.nudgeTitle}</h2><p className="t-body-m t-muted">{required ? t.reqBody : t.nudgeBody}</p></div>
      <Tag tone={required ? 'warning' : 'info'}>{required ? t.reqCounter : fmt(t.counterLeft, { n: left })}</Tag>
      <div className="sheet__buttons">
        <Button onClick={() => pick.current.click()}>{required ? t.addPhoto : t.addPhotoNow}</Button>
        <Button variant="link" onClick={() => { if (required) go('detail'); else { doSend(sel, false); go('detail') } }}>{required ? t.notNow : t.sendWithout}</Button>
      </div>
    </>
  )
  return (
    <>
      <Detail t={t} lang={lang} go={go} sel={sel} user={user} send={() => {}} />
      <input ref={pick} type="file" accept="image/*,application/pdf" hidden onChange={onFile} />
      <Sheet>{sheet}</Sheet>
    </>
  )
}

// 09 Phone login (mock): phone | code | wrong
export function Login({ t, go, variant }) {
  const [phone, setPhone] = useState(variant === 'notfound' ? '90000 00001' : '90000 00000')
  const [digits, setDigits] = useState(variant === 'wrong' ? ['4', '8', '2', '1'] : ['4', '8', '2', '7'])
  const [secs, setSecs] = useState(24)
  useEffect(() => { if (variant === 'phone' || !variant || variant === 'notfound') return; setSecs(24); const id = setInterval(() => setSecs((s) => Math.max(0, s - 1)), 1000); return () => clearInterval(id) }, [variant])
  const shown = `+91 ${phone}`
  if (variant === 'notfound') return (
    <div className="screen screen--tight">
      <Heading size="l" title={t.nfTitle} sub={fmt(t.nfBody, { phone: shown })} />
      <PhoneField label={t.phoneLabel} value={phone} onChange={setPhone} />
      <Note icon="alert" tone="warning" title={t.nfNoteT}>{t.nfNoteB}</Note>
      <Footer><Button onClick={() => go('login')}>{t.nfTry}</Button><Button variant="secondary" onClick={() => go('who')}>{t.createProfile}</Button></Footer>
    </div>
  )
  if (!variant || variant === 'phone') return (
    <div className="screen screen--tight">
      <Heading size="l" title={t.yourPhone} sub={t.sendCodeSub} />
      <PhoneField label={t.phoneLabel} value={phone} onChange={setPhone} />
      <Note icon="lock" tone="info">{t.privacy}</Note>
      <Footer>
        <Button onClick={() => go(phone.replace(/\D/g, '') === '9000000001' ? 'login:notfound' : 'login:code')}>{t.sendCode}</Button>
        <Button variant="link" onClick={() => go('who')}>{t.newHere}</Button>
      </Footer>
    </div>
  )
  const wrong = variant === 'wrong'
  const check = () => (digits.join('') === '4827' ? go('matches') : go('login:wrong'))
  return (
    <div className="screen screen--tight">
      <Heading size="l" title={t.enterCode} sub={fmt(t.sentTo, { phone: shown })} />
      <CodeBoxes digits={digits} error={wrong} onChange={(i, v) => setDigits(digits.map((d, j) => (j === i ? v : d)))} />
      {wrong
        ? <><Note icon="alert" tone="warning">{t.wrongCode}</Note><Button variant="link" size="md" onClick={() => { setDigits(['4', '8', '2', '7']); go('login:code') }}>{t.resend}</Button></>
        : <p className="t-body-xs t-muted t-center">{fmt(t.resendIn, { t: `0:${String(secs).padStart(2, '0')}` })}</p>}
      <Footer><Button onClick={check}>{t.checkCode}</Button><Button variant="link" onClick={() => go(wrong ? 'who' : 'login:phone')}>{wrong ? t.guest : t.changeNumber}</Button></Footer>
    </div>
  )
}

// 05 Verify (mock): code | pending | verified. Pending and verified are the "My profile" screen.
export function Verify({ t, go, variant, setUser }) {
  const [digits, setDigits] = useState(['4', '8', '2', '7'])
  return (
    <div className="screen screen--tight">
      <Heading size="l" title={t.enterCode} sub={fmt(t.verifySent, { phone: '+91 90000 00000' })} />
      <CodeBoxes digits={digits} onChange={(i, v) => setDigits(digits.map((d, j) => (j === i ? v : d)))} />
      <p className="t-body-xs t-muted t-center">{fmt(t.resendIn, { t: '0:24' })}</p>
      <Footer><Button onClick={() => { setUser((u) => ({ ...u, pending: true })); go('profile') }}>{t.checkCode}</Button><Button variant="link" onClick={() => go('matches')}>{t.later}</Button></Footer>
    </div>
  )
}
export function Profile({ t, data, go, variant, user }) {
  const verified = variant ? variant === 'verified' : user.verified
  const name = data.name ? `${data.name}${data.age ? `, ${data.age}` : ''}` : t.sampleName
  const meta = data.job ? `${data.job}${data.native ? ` · ${data.native}` : ''}` : t.sampleMeta
  return (
    <div className="screen screen--tight">
      <IdentityCard title={name} meta={meta} tag={verified ? t.verified : t.pendingTag} tagTone={verified ? 'success' : 'warning'} />
      <Note icon={verified ? 'shield' : 'info'} tone={verified ? 'success' : 'info'}>{verified ? t.verifiedNote : t.pendingNote}</Note>
      <Footer><Button onClick={() => go('matches')}>{t.seeMatchesBtn}</Button></Footer>
    </div>
  )
}

// 08 Plans (mock). Prices are placeholders until the team decides them.
export function Plans({ t, go, user, setUser }) {
  const n = user.count || '50'
  const rows = [
    [t.cmpId, false, true, 'bold'], [t.cmpAuto, false, true], [t.cmpVoice, false, true],
    [t.cmpFamily, false, true], [t.cmpHoro, false, true],
  ]
  return (
    <div className="screen screen--tight">
      <Heading size="l" title={t.packHead} sub={t.packSub} />
      <h2 className="t-header-s">{t.compareFree}</h2>
      <CompareTable head={[t.colBenefits, t.colFree, fmt(t.colPaid, { n })]} rows={rows} />
      <h2 className="t-header-s">{t.howMany}</h2>
      <CountPicker options={['20', '50', '70']} value={n} word={t.numbersWord} onSelect={(c) => setUser((u) => ({ ...u, count: c }))} />
      <Footer><Button onClick={() => go('pay')}>{fmt(t.payPack, { price: t.price, n })}</Button><Button variant="link" onClick={() => go('matches')}>{t.contFree}</Button></Footer>
    </div>
  )
}

// 08 Payment (mock): pay | success | error
export function Pay({ t, go, variant, user, setUser }) {
  const [how, setHow] = useState('upi')
  const planName = fmt(t.packName, { n: user.count || '50' })
  if (variant === 'success') return (
    <div className="screen screen--tight"><StateBlock icon="check" tone="success" title={t.paidTitle} body={fmt(t.paidBody, {})}><Button onClick={() => go('matches')}>{t.seeMatchesBtn}</Button></StateBlock></div>
  )
  if (variant === 'error') return (
    <div className="screen screen--tight"><StateBlock icon="alert" tone="warning" title={t.payErrTitle} body={t.payErrBody}><Button onClick={() => go('pay')}>{t.tryAgain}</Button><Button variant="link" onClick={() => go('matches')}>{t.notNow}</Button></StateBlock></div>
  )
  return (
    <div className="screen screen--tight">
      <Heading size="l" title={t.payHow} />
      <Card><DetailRow readOnly label={t.sumPlan} value={planName} /><DetailRow readOnly label={t.sumAmount} value={t.price} /></Card>
      <div className="stack">{[['upi', t.upi], ['card', t.card], ['netbank', t.netbank]].map(([k, l]) => <Option key={k} title={l} sub="" on={how === k} onClick={() => setHow(k)} />)}</div>
      <Note icon="info" tone="info">{t.sampleNote}</Note>
      <Footer><Button onClick={() => { setUser((u) => ({ ...u, paid: true })); go('pay:success') }}>{fmt(t.payBtn, { price: t.price })}</Button><Button variant="link" onClick={() => go('matches')}>{t.notNow}</Button></Footer>
    </div>
  )
}
