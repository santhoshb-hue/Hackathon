import { useEffect, useState } from 'react'
import { Header, Progress, Toast } from './components'
import { strings } from './strings'
import { who as WHO } from './strings.who.js'
import * as S from './screens/screens'
import * as J from './screens/journey'
import * as M from './screens/more'
import { DEFAULT_PREFS, NO_ACTS } from './data/match'

// step -> progress segments filled (0 = no progress bar)
const PROGRESS = { method: 1, photo: 1, checkphoto: 1, speak: 1, review: 2, height: 2, jathagam: 3, prefs: 4, addphoto: 5 }
const BACK = { ask: 'matches', notifications: 'matches', who: 'welcome', method: 'who', photo: 'method', checkphoto: 'method', speak: 'method', review: 'method', height: 'review', jathagam: 'review', prefs: 'jathagam', addphoto: 'prefs', done: 'addphoto', login: 'welcome', detail: 'matches', nudge: 'detail', verify: 'matches', profile: 'matches', plans: 'matches', pay: 'plans' }
// step -> title key in the header (Figma header titles)
const TITLE = { welcome: 'appName', matches: 'hello', login: 'loginTitle', verify: 'verifyTitle', profile: 'myProfile', plans: 'plansTitle', pay: 'payTitle', interests: 'interestsTitle', calls: 'callsTitle', notifications: 'notifTitle', ask: 'placesTitle' }

const SCREENS = {
  who: S.Who, method: S.Method, photo: S.Photo, checkphoto: S.CheckPhoto, speak: S.Speak, review: S.Review, height: S.Height, jathagam: S.Jathagam, prefs: S.Prefs, addphoto: S.AddPhoto, done: S.Done,
  welcome: M.Welcome,
  matches: J.Matches, detail: J.Detail, nudge: J.Nudge, login: J.Login, verify: J.Verify, profile: J.Profile, plans: J.Plans, pay: J.Pay,
  ask: M.Ask, interests: M.Interests, calls: M.Calls, notifications: M.Notifications,
}

// Every screen and state, for review: open /?screens
const GALLERY = [
  ['00 Welcome', ['welcome']],
  ['Onboarding', ['who', 'method', 'photo', 'speak', 'review', 'height', 'jathagam', 'prefs', 'addphoto', 'done']],
  ['01 Curated matches', ['matches', 'matches:empty', 'matches:loading', 'matches:error', 'matches:banner', 'matches:blurred']],
  ['15 Preference question', ['ask']],
  ['17 Notifications', ['notifications']],
  ['19 to 22 Interests', ['interests', 'interests:sent', 'interests:accepted', 'interests:empty']],
  ['23 to 25 Calls', ['calls', 'calls:empty', 'calls:failed']],
  ['18 Speak, microphone blocked', ['speak:nomic']],
  ['02 Profile detail', ['detail', 'detail:loading', 'detail:error']],
  ['03 Photo nudge', ['nudge', 'nudge:required', 'nudge:error']],
  ['09 Login (mock)', ['login', 'login:code', 'login:wrong', 'login:notfound']],
  ['05 Verify (mock)', ['verify:code', 'profile:pending', 'profile:verified']],
  ['08 Plans and payment (mock)', ['plans', 'pay', 'pay:success', 'pay:error']],
]

export default function App() {
  const q = new URLSearchParams(location.search)
  const [lang, setLang] = useState(q.get('lang') ?? 'ta')
  const [big, setBig] = useState(false)
  const [route, setRoute] = useState(q.get('go') ?? 'welcome')
  const [data, setData] = useState({})
  const [file, setFile] = useState(null)
  const [sel, setSel] = useState('m1')
  const [user, setUser] = useState({ hasPhoto: false, sends: 3, verified: false, pending: false, plan: '6' })
  const [prefs, setPrefs] = useState(DEFAULT_PREFS)
  const [acts, setActs] = useState(NO_ACTS)
  const [toast, setToast] = useState(null)
  const [who, setWho] = useState('daughter')
  const t = { ...strings[lang], ...WHO[lang][who] }
  const [step, variant] = route.split(':')
  useEffect(() => { document.documentElement.style.setProperty('--type-scale', big ? 1.15 : 1) }, [big])
  useEffect(() => { window.scrollTo(0, 0) }, [route])
  useEffect(() => { document.documentElement.lang = lang }, [lang])
  useEffect(() => { if (!toast) return; const id = setTimeout(() => setToast(null), 2500); return () => clearTimeout(id) }, [toast])

  if (q.has('screens')) {
    return (
      <div className="app gallery">
        <h1 className="t-heading-l">All screens and states</h1>
        <p className="t-body-xs t-muted">Open any screen directly. Add &amp;lang=en for English.</p>
        {GALLERY.map(([group, items]) => (
          <div key={group} className="stack" style={{ gap: 'var(--spacing-4)' }}>
            <span className="t-subheader-s">{group}</span>
            {items.map((r) => <a key={r} className="t-body-s" href={`?go=${r}`}>{r}</a>)}
          </div>
        ))}
      </div>
    )
  }

  const go = (r) => setRoute(r)
  const doSend = (id, withPhoto) => { setActs((a) => ({ ...a, sent: a.sent.includes(id) ? a.sent : [...a.sent, id] })); setUser((u) => ({ ...u, sends: withPhoto ? u.sends : u.sends + 1 })); setToast(t.interestSent) }
  const send = (id) => { setSel(id); if (user.hasPhoto) doSend(id, true); else go('nudge') }
  const openProfile = (id) => { setSel(id); go('detail') }

  const p = { setWho, prefs, setPrefs, acts, setActs, step, t, lang, setLang, go, data, setData, onResult: setData, file, setFile, sel, variant, user, setUser, send, doSend, openProfile, notify: setToast }
  const Screen = SCREENS[step] ?? M.Welcome

  return (
    <div className="app">
      <Header title={TITLE[step] ? t[TITLE[step]] : ''} onBack={BACK[step] ? () => go(BACK[step]) : null} langLabel={t.langSwitch} onLang={() => setLang(lang === 'ta' ? 'en' : 'ta')} textLabel={t.textSize} onText={() => setBig(!big)} />
      {PROGRESS[step] > 0 && <Progress step={PROGRESS[step]} label={t.stepOf.replace('{n}', PROGRESS[step])} />}
      <Screen {...p} restart={() => { setData({}); setFile(null); go('welcome') }} />
      {toast && <Toast>{toast}</Toast>}
    </div>
  )
}
