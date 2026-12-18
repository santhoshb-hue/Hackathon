// More screens from Figma (sections 15 to 25): preference question, interests (tabs + empty),
// calls (list, empty, did not connect), notifications. Built only from ../components.
import { useEffect, useState } from 'react'
import { Button, Chip, Heading, Note, StateBlock, BottomNav, Tabs, MatchCard, RequestCard, NotifCard, Icon } from '../components'
import { getProfiles } from '../data/profiles'

const fmt = (s, o = {}) => Object.entries(o).reduce((a, [k, v]) => a.replaceAll(`{${k}}`, v), s)
const Footer = ({ children }) => <div className="screen__footer">{children}</div>
const NAV = (t) => [{ icon: 'users', label: t.navMatches }, { icon: 'heart', label: t.navInterests }, { icon: 'phone', label: t.navCalls }, { icon: 'user', label: t.navProfile }]
export const goTab = (go) => (i) => go(['matches', 'interests', 'calls', 'profile'][i])
const Page = ({ children, t, go, active }) => (
  <div className="screen screen--tight screen--flush list" style={{ paddingInline: 'var(--spacing-16)', paddingTop: 'var(--spacing-16)', gap: 'var(--spacing-12)' }}>
    {children}
    <BottomNav active={active} items={NAV(t)} onSelect={goTab(go)} />
  </div>
)

// 15 Preference question: "Show more matches from Vellore?"
export function Ask({ t, go }) {
  const [on, setOn] = useState({ chennai: true, madurai: true, vellore: false })
  const city = t.vellore
  return (
    <div className="screen">
      <Heading title={fmt(t.suggestQ, { city })} sub={fmt(t.suggestWhy, { city })} />
      <div className="places">
        <span className="t-subheading-xs t-muted">{t.placesInSearch}</span>
        <div className="wrap">{['chennai', 'madurai', 'vellore'].map((k) => <Chip key={k} pressed={on[k]} onClick={() => setOn({ ...on, [k]: !on[k] })}>{t[k]}</Chip>)}</div>
      </div>
      <Note icon="sparkles" title={t.otherPlacesT}>{t.suggestNote}</Note>
      <Footer>
        <Button onClick={() => go('matches')}>{t.suggestYes}</Button>
        <Button variant="link" onClick={() => go('matches')}>{t.suggestNo}</Button>
      </Footer>
    </div>
  )
}

// 19 to 22 Interests: Received, Sent, Accepted tabs, and the empty state
export function Interests({ t, lang, go, variant, openProfile }) {
  const [gone, setGone] = useState([])
  const [tab, setTab] = useState(variant === 'sent' || variant === 'accepted' ? variant : 'received')
  useEffect(() => setTab(variant === 'sent' || variant === 'accepted' ? variant : 'received'), [variant])
  const people = getProfiles('male')
  const WHEN = { received: [t.ago10, t.yesterday, t.days2], sent: [t.day1, t.days3, t.days5], accepted: [t.hours2, t.yesterday] }
  const rows = people.slice(0, tab === 'accepted' ? 2 : 3).filter((p) => !gone.includes(p.id))
  const sentLine = (i, when) => fmt(i === 1 ? t.seen : t.waiting, { when })
  return (
    <Page t={t} go={go} active={1}>
      <Tabs items={[['received', t.tabReceived], ['sent', t.tabSent], ['accepted', t.tabAccepted]]} active={tab} onSelect={setTab} />
      {variant === 'empty' ? (
        <StateBlock icon="users" title={t.noInterestsTitle} body={t.noInterestsBody}><Button onClick={() => go('matches')}>{t.seeTodayMatches}</Button></StateBlock>
      ) : rows.map((p, i) => {
        const x = p[lang], when = WHEN[tab][i]
        const line = tab === 'received' ? fmt(t.sentYou, { when }) : tab === 'sent' ? sentLine(i, when) : fmt(t.acceptedLine, { when })
        return (
          <MatchCard key={p.id} photo={p.photo} initial={x.name[0]} name={`${x.name}, ${p.age}`} verified={p.verified} verifiedLabel={t.verified}
            meta={`${x.job} · ${x.cityName}`} line={line} tags={[{ tone: 'soft', icon: 'star', text: fmt(t.poruthamTag, { n: p.porutham }) }]}
            sendLabel={tab === 'received' ? t.accept : tab === 'accepted' ? t.callBtn : undefined}
            skipLabel={tab === 'received' ? t.decline : undefined}
            onOpen={() => openProfile(p.id)} onSkip={() => setGone((g) => [...g, p.id])}
            onSend={() => (tab === 'received' ? setTab('accepted') : go('calls'))} />
        )
      })}
    </Page>
  )
}

// 23 to 25 Calls: list, empty, did not connect
export function Calls({ t, lang, go, variant, notify }) {
  const people = getProfiles('male')
  const failed = variant === 'failed'
  const rows = failed ? people.slice(0, 1) : people.slice(0, 3)
  return (
    <Page t={t} go={go} active={2}>
      {variant === 'empty' ? (
        <StateBlock icon="phone" title={t.noCallsTitle} body={t.noCallsBody}><Button onClick={() => go('interests')}>{t.seeInterests}</Button></StateBlock>
      ) : (
        <>
          {failed && <Note icon="alert" tone="info" title={t.callFailTitle}>{t.callFailBody}</Note>}
          {rows.map((p) => {
            const x = p[lang]
            return (
              <RequestCard key={p.id} initial={x.name[0]} name={`${x.name}, ${p.age}`} meta={`${x.job} · ${x.cityName}`} line={failed ? t.triedJustNow : fmt(t.unlockedLine, { when: t.days3 })}>
                <Button size="md" onClick={() => notify(fmt(t.callingToast, { name: x.name }))} icon={failed ? undefined : <Icon name="phone" size={20} color="var(--icon-white)" />}>{failed ? t.tryAgain : t.call}</Button>
                <Button size="md" variant="secondary" onClick={() => notify(fmt(t.waToast, { name: x.name }))} icon={<Icon name="chat" size={20} />}>{t.whatsapp}</Button>
              </RequestCard>
            )
          })}
        </>
      )}
    </Page>
  )
}

// 17 Notifications
export function Notifications({ t, lang, data, go }) {
  const name = String(data.name ?? '').split(' ')[0] || (lang === 'ta' ? 'பிரியா' : 'Priya')
  const arun = getProfiles('male')[0][lang].name.split(' ')[0]
  const items = [
    [t.today, [['heart', fmt(t.nAcceptedT, { name: arun }), t.nAcceptedB, t.ago10, true], ['users', fmt(t.nMatchesT, { name }), t.nMatchesB, t.am8, true], ['clock', t.nTimeT, fmt(t.nTimeB, { time: t.goodTimeVal }), t.am730, false]]],
    [t.earlier, [['shield', t.nVerifyT, t.nVerifyB, t.yesterday, false], ['camera', t.nPhotoT, t.nPhotoB, t.days2, false]]],
  ]
  return (
    <Page t={t} go={go} active={0}>
      {items.map(([label, list]) => (
        <div key={label} className="stack" style={{ gap: 'var(--spacing-8)' }}>
          <span className="t-subheading-xs t-muted">{label}</span>
          {list.map(([icon, title, body, time, unread]) => <NotifCard key={title} icon={icon} title={title} body={body} time={time} unread={unread} />)}
        </div>
      ))}
    </Page>
  )
}

// 00 Welcome: create a profile (register) or log in. Image: public/welcome.jpg
export function Welcome({ t, go }) {
  return (
    <div className="screen screen--welcome">
      <img className="welcome__img" src="/welcome.jpg" alt="" />
      <Heading size="xl" title={t.welcomeTitle} sub={t.welcomeSub} />
      <Note icon="lock" tone="info">{t.safe}</Note>
      <Footer>
        <Button onClick={() => go('who')}>{t.createProfile}</Button>
        <Button variant="secondary" onClick={() => go('login')}>{t.haveProfile}</Button>
      </Footer>
    </div>
  )
}
