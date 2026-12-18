import { useState } from 'react'
import './components.css'

const PATHS = {
  back: 'M15 5l-7 7 7 7', check: 'M5 12l5 5 9-10', user: 'M12 12a4 4 0 100-8 4 4 0 000 8zM4 20a8 8 0 0116 0',
  users: 'M9 11a3 3 0 100-6 3 3 0 000 6zM3 19a6 6 0 0112 0M17 11a2.5 2.5 0 100-5M18 14a5 5 0 013 5',
  pencil: 'M4 20l4-1 11-11-3-3L5 16l-1 4z', trash: 'M4 7h16M10 11v6M14 11v6M5 7l1 12a2 2 0 002 2h8a2 2 0 002-2l1-12M9 7V4h6v3', pause: 'M8 5v14M16 5v14', lock: 'M6 11h12v9H6zM8 11V8a4 4 0 018 0v3', play: 'M8 5l11 7-11 7z',
  stop: 'M6 6h12v12H6z', mic: 'M12 3a3 3 0 013 3v6a3 3 0 01-6 0V6a3 3 0 013-3zM6 11a6 6 0 0012 0M12 17v4',
  plus: 'M12 5v14M5 12h14', chev: 'M9 6l6 6-6 6', image: 'M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4M9 9.5h.01', chat: 'M4 5h16v11H9l-5 4z', camera: 'M4 8h4l2-3h4l2 3h4v11H4zM12 16a3 3 0 100-6 3 3 0 000 6z',
  keyboard: 'M3 6h18v12H3zM7 10h.01M11 10h.01M15 10h.01M7 14h10', info: 'M12 4a8 8 0 100 16 8 8 0 000-16zM12 11v5M12 8h.01', globe: 'M12 3a9 9 0 100 18 9 9 0 000-18zM3 12h18M12 3c3 3 3 15 0 18',
  shield: 'M12 3l8 3v6c0 4.5-3.2 8-8 9-4.8-1-8-4.5-8-9V6zM8.5 12l2.5 2.5 4.5-5', bulb: 'M9 18h6M10 21h4M12 3a6 6 0 00-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0012 3z', x: 'M6 6l12 12M18 6L6 18',
  pin: 'M12 21s-6-5.5-6-11a6 6 0 0112 0c0 5.5-6 11-6 11zM12 12a2 2 0 100-4 2 2 0 000 4z', sun: 'M12 16a4 4 0 100-8 4 4 0 000 8zM12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6L7 7M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4', clock: 'M12 4a8 8 0 100 16 8 8 0 000-16zM12 8v4l3 2',
  bell: 'M18 9a6 6 0 10-12 0c0 6-3 8-3 8h18s-3-2-3-8M10 21h4', star: 'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z', chevron: 'M9 5l7 7-7 7',
  file: 'M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6', volume: 'M4 9h4l5-4v14l-5-4H4zM16.5 9a4 4 0 010 6M19 6.5a8 8 0 010 11', alert: 'M12 4l9 16H3zM12 10v4M12 17h.01',
  send: 'M21 3L3 10.5l7 2.5 2.5 7zM21 3l-11 10', sparkles: 'M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 16v4M17 18h4', home: 'M4 11l8-7 8 7v9h-5v-6H9v6H4z',
  refresh: 'M20 12a8 8 0 01-14 5.3M4 12a8 8 0 0114-5.3M18 3v4h-4M6 21v-4h4', share: 'M12 3v12M8 7l4-4 4 4M5 12v8h14v-8', calendar: 'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4',
  heart: 'M12 20s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.6-7 10-7 10z', phone: 'M6 3h4l2 5-2.5 1.5a11 11 0 005 5L16 12l5 2v4a2 2 0 01-2 2A16 16 0 014 5a2 2 0 012-2z',
}
export const Icon = ({ name, size = 24, color = 'var(--icon-black)', fill }) => (
  <svg className="icon" width={size} height={size} viewBox="0 0 24 24" fill={fill ? color : 'none'} stroke={fill ? 'none' : color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d={PATHS[name]} />
  </svg>
)

// Language switch + Text size button: Figma themes light | dark | photo.
export const LangSwitch = ({ label, onClick, theme = 'light' }) => (
  <button className={`pill-btn pill-btn--${theme} t-caption`} onClick={onClick}><Icon name="globe" size={12} color={theme === 'dark' ? 'var(--icon-white)' : 'var(--icon-black)'} />{label}</button>
)
export const TextSize = ({ label, onClick, theme = 'light' }) => (
  <button className={`pill-btn pill-btn--${theme} t-caption`} onClick={onClick}>{label}</button>
)
// Header: Figma themes light | dark.
export const Header = ({ title, onBack, langLabel, onLang, textLabel, onText, theme = 'light' }) => (
  <div className={`header header--${theme}`}>
    {onBack ? <IconButton icon="back" style="ghost" label="back" color={theme === 'dark' ? 'var(--icon-white)' : undefined} onClick={onBack} /> : null}
    <span className="header__title t-header-s">{title}</span>
    <LangSwitch label={langLabel} onClick={onLang} theme={theme} />
    <TextSize label={textLabel} onClick={onText} theme={theme} />
  </div>
)

export const Progress = ({ step, total = 5, label }) => (
  <div className="progress-wrap">
    <div className="progress">{Array.from({ length: total }, (_, i) => <div key={i} className={`progress__seg${i < step ? ' progress__seg--on' : ''}`} />)}</div>
    {label && <p className="progress__label t-body-xs t-muted">{label}</p>}
  </div>
)

export const Button = ({ variant = 'primary', size = 'lg', icon, children, ...p }) => (
  <button className={`btn btn--${variant}${size === 'md' ? ' btn--md t-header-xs' : ' t-header-s'}`} {...p}>{icon}{children}</button>
)

export const Option = ({ title, sub, on, onClick }) => (
  <button className={`option${on ? ' option--on' : ''}`} onClick={onClick}>
    <span className="option__text"><span className="t-heading-l">{title}</span><span className="t-body-xs t-muted">{sub}</span></span>
    <span className={`radio${on ? ' radio--on' : ''}`}>{on && <Icon name="check" size={18} color="var(--icon-white)" />}</span>
  </button>
)

export const Choice = ({ icon, label, onClick }) => (
  <button className="choice" onClick={onClick}>
    {icon && <span className="icon-tile"><Icon name={icon} size={28} /></span>}
    <span className="t-subheader-s">{label}</span>
  </button>
)

// Action card: Figma "Action card" (emphasis = default | featured). Featured has a brand border, brand icon tile and a badge.
export const Way = ({ icon, title, body, badge, featured, onClick }) => (
  <button className={`way${featured ? ' way--featured' : ''}`} onClick={onClick}>
    <span className="way__top">
      <span className={`icon-tile ${featured ? 'icon-tile--primary' : 'icon-tile--neutral'}`}><Icon name={icon} size={28} color={featured ? 'var(--text-primary)' : undefined} /></span>
      {featured && badge && <Tag tone="brand" icon="check">{badge}</Tag>}
    </span>
    <span className="way__text"><span className="t-heading-m">{title}</span><span className="t-body-xs t-muted">{body}</span></span>
  </button>
)

const NOTE_ICON = { info: 'var(--text-info)', warning: 'var(--text-warning)', success: 'var(--text-secondary-dark)', brand: 'var(--text-primary)' }
export const Note = ({ icon = 'lock', tone, title, children }) => (
  <div className={`note${tone ? ` note--${tone}` : ''}`}>
    <Icon name={icon} size={20} color={NOTE_ICON[tone] ?? 'var(--icon-black)'} />
    <span className="note__text">{title && <span className="t-subheading-xs">{title}</span>}<span className="t-body-xs">{children}</span></span>
  </div>
)

export const InlineNote = ({ children }) => (
  <div className="inline-note t-subline-m"><Icon name="check" size={16} color="var(--text-secondary-dark)" />{children}</div>
)

export const Heading = ({ title, sub, size = 'xl', tag, subSize = 's' }) => (
  <div className="heading">{tag}<h1 className={`t-heading-${size}`}>{title}</h1>{sub && <p className={`t-body-${subSize} t-muted`}>{sub}</p>}</div>
)

export const Card = ({ children }) => <div className="card">{children}</div>

export const DetailRow = ({ label, value, hint, unsure, editing, onEdit, onChange, editLabel, readOnly, add }) => (
  <div className={`drow${unsure ? ' drow--unsure' : ''}`}>
    <div className="drow__text">
      <span className="t-body-xs t-muted">{label}</span>
      {editing
        ? <input className="drow__input t-subheader-s" autoFocus value={value ?? ''} onChange={(e) => onChange(e.target.value)} onBlur={() => onEdit(false)} />
        : <span className="t-subheader-s">{value || '—'}</span>}
      {unsure && hint && <span className="hint t-subline-m">{hint}</span>}
    </div>
    {!readOnly && <button className="edit-btn" onClick={() => onEdit(true)}><Icon name={add || !value ? 'plus' : 'pencil'} size={16} color="var(--icon-primary)" /><span className="t-header-xs">{editLabel}</span></button>}
  </div>
)

export const ListenBack = ({ title, sub, onClick, icon = 'play' }) => (
  <button className="listen" onClick={onClick}>
    <span className="round"><Icon name={icon} size={18} color="var(--icon-white)" fill={icon === 'play'} /></span>
    <span className="drow__text"><span className="t-subheader-s">{title}</span><span className="t-body-xs t-muted">{sub}</span></span>
  </button>
)

export const Said = ({ done, children }) => (
  <span className={`said t-subline-m${done ? ' said--done' : ''}`}>{done && <Icon name="check" size={14} color="var(--text-secondary-dark)" />}{children}</span>
)

export const HeightChip = ({ value, unit, pressed, onClick }) => (
  <button className="hchip" aria-pressed={!!pressed} onClick={onClick}><span className="t-heading-m">{value}</span><span className="t-body-xs t-muted">{unit}</span></button>
)

export const Chip = ({ pressed, onClick, children }) => (
  <button className="chip t-subheader-s" aria-pressed={!!pressed} onClick={onClick}>{children}</button>
)

export const Or = ({ children, strong }) => <div className={`or ${strong ? 't-header-s' : 't-subheading-xs'}`}>{children}</div>

export const Recording = ({ listening, tapLabel, onStop, time, paused, onPause, onDelete, pauseLabel, deleteLabel, hint }) => (
  <div className="recording">
    <div className="row">
      <div className={`wave${paused ? ' wave--paused' : ''}`}>{[8, 16, 24, 14, 20, 10, 22, 12, 18, 8].map((h, i) => <i key={i} style={{ height: h, animationDelay: `${i * 0.1}s` }} />)}</div>
      <span className="t-subheading-xs recording__label">{listening}</span>
      {time && <span className="t-subheading-xs t-muted">{time}</span>}
    </div>
    {onPause
      ? (
        <div className="row recording__ctl">
          <button className="match__round" onClick={onDelete} aria-label={deleteLabel}><Icon name="trash" size={22} color="var(--text-error)" /></button>
          <span className="t-body-xs t-center" style={{ flex: 1 }}>{hint}</span>
          <button className="match__round" onClick={onPause} aria-label={pauseLabel}><Icon name={paused ? 'play' : 'pause'} size={22} fill={paused} /></button>
        </div>
      )
      : (
        <div className="row">
          <button className="stop" onClick={onStop} aria-label="stop"><span><Icon name="stop" size={32} color="var(--icon-white)" fill /></span></button>
          <span className="t-body-s">{tapLabel}</span>
        </div>
      )}
  </div>
)

export const Transcript = ({ children }) => <div className="transcript t-body-s">{children}</div>
export const Viewfinder = ({ children }) => <div className="viewfinder">{children}</div>
export const Paper = () => <div className="paper">{[70, 50, 60, 40, 55, 65].map((w, i) => <i key={i} style={{ width: `${w}%` }} />)}</div>
export const Spinner = () => <div className="spinner" role="status" />

export const CamButton = ({ icon, label, onClick }) => (
  <button className="cam-btn" onClick={onClick}><span className="cam-circle"><Icon name={icon} size={24} color="var(--icon-white)" /></span><span className="t-subline-m">{label}</span></button>
)
export const Shutter = ({ label, onClick }) => (
  <button className="cam-btn" style={{ width: 84 }} onClick={onClick}><span className="shutter"><span /></span><span className="t-body-xs">{label}</span></button>
)

// Match card: mirrors the Figma "Match card" component (photo, name, verified, details, why box, actions).
export const MatchCard = ({ locked, blur, photo, initial, name, verified, verifiedLabel, meta, extra, line, lines, tags = [], whyTitle, why, sendLabel, skipLabel, whatsappLabel, callLabel, paid, onOpen, onSend, onSkip, onWhatsapp, onCall }) => (
  <div className={`match${locked ? ' match--locked' : ''}`}>
    <button className="match__photo" onClick={locked ? undefined : onOpen} aria-label={name} tabIndex={locked ? -1 : undefined}>
      <Photo src={photo} initial={initial} width="100%" height="100%" blur={blur || locked} />
      {verified && <span className="match__verified t-caption"><Icon name="shield" size={16} color="var(--text-info)" />{verifiedLabel}</span>}
      {tags.length > 0 && <span className="match__tags">{tags.map((x) => <Tag key={x.text} tone={x.tone} icon={x.icon}>{x.text}</Tag>)}</span>}
    </button>
    <div className="match__body">
      <button className="match__top" onClick={onOpen}>
        <span className="t-heading-m">{name}</span>
        {(meta || extra) && <span className="match__meta t-body-s">{[meta, extra].filter(Boolean).join(' · ')}</span>}
        {line && <span className="match__meta t-body-s">{line}</span>}
        {lines && lines.filter(Boolean).map((l) => <span key={l} className="match__meta t-body-s">{l}</span>)}
      </button>
      {why && (
        <div className="match__why">
          <Icon name="bulb" size={16} color="var(--text-primary)" />
          <span className="match__why-copy"><span className="t-subheading-xs">{whyTitle}</span><span className="t-body-xs t-muted">{why}</span></span>
        </div>
      )}
      {sendLabel && (
        <div className="match__actions">
          <button className="match__send t-header-xs" onClick={onSend}>{sendLabel}</button>
          {skipLabel && whatsappLabel
            ? <>
                <button className="match__round" onClick={onSkip} aria-label={skipLabel}><Icon name="x" size={22} /></button>
                <button className="match__round" onClick={onWhatsapp} aria-label={whatsappLabel}>
                  <svg className="icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--text-success)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" /><path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" /></svg>
                </button>
                {paid && <button className="match__round" onClick={onCall} aria-label={callLabel}><Icon name="phone" size={22} /></button>}
              </>
            : skipLabel && <button className="match__skip t-header-xs" onClick={onSkip}>{skipLabel}</button>}
        </div>
      )}
    </div>
  </div>
)

// Bottom nav: mirrors Figma "Bottom nav" + "Nav item" (Active / Default). items: [{ icon, label }]
export const BottomNav = ({ items, active = 0, onSelect }) => (
  <nav className="bottom-nav">
    {items.map((it, i) => (
      <button key={it.label} className={`nav-item t-subline-m${i === active ? ' nav-item--active' : ''}`} onClick={() => onSelect && onSelect(i)} aria-current={i === active ? 'page' : undefined}>
        <Icon name={it.icon} color={i === active ? 'var(--text-primary)' : 'var(--text-tertiary)'} />
        {it.label}
      </button>
    ))}
  </nav>
)

// Suggestion card: mirrors Figma "Suggestion card" (preference question after the parent opens similar profiles).
export const SuggestionCard = ({ icon = 'pin', question, reason, yesLabel, noLabel, footnote, onYes, onNo }) => (
  <div className="suggest">
    <div className="suggest__row">
      <span className="suggest__icon"><Icon name={icon} size={22} color="var(--text-primary)" /></span>
      <span className="suggest__text"><span className="t-heading-m">{question}</span><span className="t-body-xs t-muted">{reason}</span></span>
    </div>
    <div className="suggest__buttons">
      <button className="suggest__btn suggest__btn--yes t-header-s" onClick={onYes}>{yesLabel}</button>
      <button className="suggest__btn suggest__btn--no t-header-s" onClick={onNo}>{noLabel}</button>
    </div>
    <span className="t-subline-m t-muted">{footnote}</span>
  </div>
)

// Time tile: mirrors Figma "Time tile" (tone = good | avoid), for good and bad times from the jathagam.
export const TimeTile = ({ tone = 'good', label, time }) => (
  <div className={`timetile timetile--${tone}`}>
    <span className="timetile__top t-subline-m"><Icon name={tone === 'good' ? 'sun' : 'clock'} size={16} color="currentColor" />{label}</span>
    <span className="t-subheader-s">{time}</span>
  </div>
)

// Tag: mirrors Figma "Tag" (tone = brand | soft | success | info | warning | neutral), optional check icon.
const TAG_ICON = { brand: 'var(--text-white)', soft: 'var(--text-primary-dark)', success: 'var(--text-secondary-dark)', info: 'var(--text-info)', warning: 'var(--text-warning)', neutral: 'var(--text-tertiary)' }
export const Tag = ({ tone = 'soft', icon, children }) => (
  <span className={`tag tag--${tone} t-subline-m`}>{icon && <Icon name={icon} size={14} color={TAG_ICON[tone]} />}{children}</span>
)

// Icon button: mirrors Figma "Icon button" (style = ghost | outline | photo | dark | soft), 44 x 44.
export const IconButton = ({ icon, style = 'ghost', label, color, onClick }) => (
  <button className={`icon-btn icon-btn--${style}`} onClick={onClick} aria-label={label}>
    <Icon name={icon} size={22} color={color || (style === 'dark' ? 'var(--icon-white)' : 'var(--icon-black)')} />
  </button>
)

// Photo: Figma "Photo". Shows the picture; falls back to initials (if given) or a person icon.
export const Photo = ({ src, initial, width = 92, height = 112, blur }) => (
  <span className={`photo${blur ? ' photo--blur' : ''}`} style={{ width, height }}>
    {initial ? <span className="t-heading-l photo__initial">{initial}</span> : <Icon name="user" size={36} color="var(--icon-tertiary)" />}
    {src && <img src={src} alt="" onError={(e) => { e.currentTarget.style.display = 'none' }} />}
  </span>
)

// State block: Figma icon tile + title + text + buttons (empty, error, success states).
const TILE = { primary: 'var(--text-primary)', success: 'var(--text-secondary-dark)', warning: 'var(--text-warning)' }
export const StateBlock = ({ icon, tone = 'primary', title, body, children }) => (
  <div className="stateblock">
    <span className={`state-tile state-tile--${tone}`}><Icon name={icon} size={40} color={TILE[tone]} /></span>
    <div className="stateblock__text"><h2 className="t-heading-l">{title}</h2>{body && <p className="t-body-m t-muted">{body}</p>}</div>
    {children && <div className="stateblock__buttons">{children}</div>}
  </div>
)

// Loading card: skeleton of a match card.
export const LoadingCard = () => (
  <div className="loadcard">
    <div className="row" style={{ alignItems: 'flex-start' }}>
      <span className="skel" style={{ width: 72, height: 72, borderRadius: 'var(--radius-md)' }} />
      <span className="stack" style={{ gap: 'var(--spacing-8)', flex: 1 }}>
        <span className="skel" style={{ height: 16 }} /><span className="skel" style={{ height: 12, width: '55%' }} /><span className="skel" style={{ height: 12, width: '45%' }} />
      </span>
    </div>
    <span className="skel" style={{ height: 40, borderRadius: 'var(--radius-pill)' }} />
  </div>
)

// Phone field: label + country code + number.
export const PhoneField = ({ label, code = '+91', value, onChange }) => (
  <label className="field">
    <span className="t-subheading-xs t-muted">{label}</span>
    <span className="field__input"><span className="t-body-l t-muted">{code}</span><input className="field__number t-body-l" inputMode="numeric" value={value} onChange={(e) => onChange(e.target.value)} /></span>
  </label>
)

// Code boxes: 4 digit boxes. error = wrong code.
export const CodeBoxes = ({ digits, onChange, error }) => (
  <div className="codeboxes">
    {digits.map((d, i) => (
      <input key={i} id={`code-${i}`} className={`codebox t-heading-xl${error ? ' codebox--error' : ''}`} inputMode="numeric" maxLength={1} value={d}
        onChange={(e) => { const v = e.target.value.replace(/\D/g, '').slice(-1); onChange(i, v); if (v && i < digits.length - 1) document.getElementById(`code-${i + 1}`)?.focus() }}
        onKeyDown={(e) => { if (e.key === 'Backspace' && !d && i > 0) document.getElementById(`code-${i - 1}`)?.focus() }} />
    ))}
  </div>
)

// Plan card: title, optional tag, price, benefits.
export const PlanCard = ({ title, tag, price, benefits, selected, onClick }) => (
  <button className={`plan${selected ? ' plan--on' : ''}`} onClick={onClick} aria-pressed={selected}>
    <span className="plan__top"><span className="t-header-s">{title}</span>{tag && <Tag tone="brand">{tag}</Tag>}</span>
    <span className="t-heading-l">{price}</span>
    <span className="plan__benefits">{benefits.map((b) => <span key={b} className="plan__benefit t-body-s"><Icon name="check" size={16} color="var(--text-secondary-dark)" />{b}</span>)}</span>
  </button>
)

// Porutham card: score, bar and four checks.
export const PoruthamCard = ({ title, sub, score, checks, reportLabel, onReport }) => (
  <div className="porutham">
    <div className="porutham__top"><span className="stack" style={{ gap: 'var(--spacing-4)', flex: 1 }}><span className="t-heading-m">{title}</span><span className="t-body-xs t-muted">{sub}</span></span><span className="t-heading-l porutham__score">{score}/10</span></div>
    <div className="porutham__bar"><span style={{ width: `${score * 10}%` }} /></div>
    <div className="porutham__checks">{checks.map((c) => <span key={c} className="porutham__check t-body-xs"><Icon name="check" size={16} color="var(--text-secondary-dark)" />{c}</span>)}</div>
    <Button variant="link" size="md" onClick={onReport}>{reportLabel}</Button>
  </div>
)

// Verify banner.
export const VerifyBanner = ({ title, body, primary, secondary, onPrimary, onSecondary }) => (
  <div className="vbanner">
    <div className="row" style={{ alignItems: 'flex-start' }}>
      <Icon name="shield" size={24} color="var(--text-info)" />
      <span className="stack" style={{ gap: 'var(--spacing-4)' }}><span className="t-header-s">{title}</span><span className="t-body-s t-muted">{body}</span></span>
    </div>
    <div className="stack" style={{ gap: 'var(--spacing-8)' }}>
      <Button size="md" onClick={onPrimary}>{primary}</Button>
      <Button size="md" variant="secondary" onClick={onSecondary}>{secondary}</Button>
    </div>
  </div>
)

// Identity card for "My profile".
export const IdentityCard = ({ title, meta, tag, tagTone }) => (
  <div className="idcard">
    <span className="state-tile state-tile--soft"><Icon name="user" size={40} color="var(--text-primary)" /></span>
    <span className="t-heading-l">{title}</span><span className="t-body-s t-muted">{meta}</span>
    <Tag tone={tagTone}>{tag}</Tag>
  </div>
)

// Bottom sheet over a dimmed screen.
// Bottom sheet with ready choices (no typing). Used by the Review screen's Edit and Add buttons.
export const PickSheet = ({ title, sub, options, lang, value, onSave, onClose, saveLabel }) => {
  const [sel, setSel] = useState(value)
  return (
    <>
      <div className="scrim" onClick={onClose} />
      <div className="sheet sheet--pick" role="dialog" aria-label={title}>
        <span className="sheet__grab" />
        <div className="stack" style={{ gap: 'var(--spacing-4)', width: '100%' }}><h2 className="t-heading-l">{title}</h2><p className="t-body-s t-muted">{sub}</p></div>
        <div className="wrap">{options.map((x) => <Chip key={x.id} pressed={sel === x.id} onClick={() => setSel(x.id)}>{x[lang]}</Chip>)}</div>
        <Button onClick={() => onSave(sel)}>{saveLabel}</Button>
      </div>
    </>
  )
}
export const Sheet = ({ children }) => (<><div className="scrim" /><div className="sheet">{children}</div></>)

// Toast.
export const Toast = ({ children }) => <div className="toast t-subheader-s" role="status">{children}</div>

// Live transcript: Figma "04 Speak · Live transcript". Final words in black, the newest words in the brand colour.
export const LiveTranscript = ({ label, liveLabel, finalText, interim, placeholder }) => {
  let done = finalText, fresh = interim
  if (!fresh && done) { const i = done.trimEnd().lastIndexOf(' '); fresh = done.slice(i + 1); done = done.slice(0, i + 1) }
  return (
    <div className="transcript live">
      <div className="row live__head"><span className="t-subheading-xs t-muted" style={{ flex: 1 }}>{label}</span><Tag tone="info">{liveLabel}</Tag></div>
      <p className="t-body-s">{done || fresh ? <>{done}<span className="live__fresh">{fresh}</span></> : <span className="t-muted">{placeholder}</span>}</p>
    </div>
  )
}

// Tabs: Figma "Tab" chips (Received / Sent / Accepted).
export const Tabs = ({ items, active, onSelect }) => (
  <div className="wrap">{items.map(([k, label]) => <Chip key={k} pressed={active === k} onClick={() => onSelect(k)}>{label}</Chip>)}</div>
)

// Request card: a person (initials, name, meta, status line) with optional buttons underneath.
export const RequestCard = ({ initial, name, meta, line, children }) => (
  <div className="req">
    <div className="req__top">
      <span className="req__avatar t-header-s">{initial}</span>
      <span className="req__text"><span className="t-subheading-xs">{name}</span><span className="t-body-xs t-muted">{meta}</span><span className="t-subline-m t-muted">{line}</span></span>
    </div>
    {children && <div className="req__actions">{children}</div>}
  </div>
)

// Notification card: icon tile, title, text, time. Unread cards are tinted with a dot.
export const NotifCard = ({ icon, title, body, time, unread }) => (
  <div className={`notif${unread ? ' notif--unread' : ''}`}>
    <span className="notif__icon"><Icon name={icon} size={22} color="var(--text-primary-dark)" /></span>
    <span className="notif__text"><span className="t-subheading-xs">{title}</span><span className="t-body-xs t-muted">{body}</span><span className="t-subline-m t-muted">{time}</span></span>
    {unread && <span className="notif__dot" />}
  </div>
)

// Free vs Paid comparison table. rows: [label, free, paid, tone]; free/paid are true, false or 'dash'.
export const CompareTable = ({ head, rows }) => {
  const mark = (v) => v === 'dash' ? <span className="cmp__dash t-header-s">—</span> : <Icon name={v ? 'check' : 'x'} size={22} color={v ? 'var(--text-secondary-dark)' : 'var(--text-tertiary)'} />
  return (
    <div className="cmp" role="table">
      <div className="cmp__row cmp__row--head t-header-xs" role="row"><span className="cmp__label">{head[0]}</span><span className="cmp__col cmp__col--free">{head[1]}</span><span className="cmp__col cmp__col--paid">{head[2]}</span></div>
      {rows.map(([label, free, paid, tone]) => (
        <div key={label} className={`cmp__row${tone === 'bold' ? ' t-header-xs' : ' t-body-s'}`} role="row"><span className="cmp__label">{label}</span><span className="cmp__col cmp__col--free">{mark(free)}</span><span className="cmp__col cmp__col--paid">{mark(paid)}</span></div>
      ))}
    </div>
  )
}

// Count options (20 / 50 / 70): one is selected.
export const CountPicker = ({ options, value, word, onSelect }) => (
  <div className="counts">
    {options.map((n) => (
      <button key={n} className={`count${value === n ? ' count--on' : ''}`} onClick={() => onSelect(n)} aria-pressed={value === n}>
        {value === n && <span className="count__check"><Icon name="check" size={14} color="var(--text-white)" /></span>}
        <span className="t-heading-l">{n}</span><span className="t-subline-m t-muted">{word}</span>
      </button>
    ))}
  </div>
)
