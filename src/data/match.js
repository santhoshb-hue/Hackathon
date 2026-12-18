// Matching for the demo. Runs in the browser on the sample profiles, no server.
// In the real product this scoring lives on the server and reads the full database.
//
// prefs: { chennai, madurai, vellore, under32, caste, porutham }   (what the parents chose)
// acts:  { skipped: [ids], sent: [ids] }                          (what the parents did)

export const DEFAULT_PREFS = { chennai: true, madurai: true, vellore: false, under32: false, caste: false, porutham: false, idv: false }

// Age groups, income bands and marital status the parents can tick (none ticked = no limit)
export const AGE_GROUPS = { age20: [20, 25], age26: [26, 30], age31: [31, 35], age36: [36, 99] }
export const INCOME_BANDS = { inc_low: ['i3', 'i5'], inc_mid: ['i8', 'i12'], inc_high: ['i20', 'i20p'] }
// Height bands in inches, and education / job groups matched on the profile's English text
export const HEIGHT_BANDS = { hgt_a: [0, 62], hgt_b: [63, 65], hgt_c: [66, 68], hgt_d: [69, 99] }
export const EDU_GROUPS = { edu_deg: /B\.Com|B\.Sc|B\.A\b/, edu_eng: /B\.E\b|B\.Tech/, edu_pg: /M\.Sc|M\.A\b|MBA|M\.Tech/, edu_prof: /MBBS|BDS|^CA$/ }
export const JOB_GROUPS = { job_it: /Software|Engineer/, job_gov: /Government/, job_bank: /Bank|Accountant|Finance/, job_med: /Doctor|Dentist/, job_edu: /Teacher/ }
const inches = (h) => { const m = String(h).match(/(\d+)'\s*(\d+)?/); return m ? +m[1] * 12 + +(m[2] || 0) : null }
export const MARITAL = { mar_never: 'never', mar_divorced: 'divorced', mar_widowed: 'widowed' }
const ticked = (prefs, map) => Object.keys(map).filter((k) => prefs[k])
// Religion, caste and sub-caste the parents tick: prefs.caste_mudaliar, prefs.religion_hindu ...
const ownTicks = (prefs, field) => Object.keys(prefs).filter((k) => k.startsWith(field + '_') && prefs[k]).map((k) => k.slice(field.length + 1))
export const NO_ACTS = { skipped: [], sent: [] }

const PLACES = ['chennai', 'madurai', 'vellore', 'coimbatore', 'trichy', 'salem', 'tirunelveli']
const W = { place: 30, native: 15, verified: 8, porutham: 5, skipCity: -12, skipEdu: -6, sentCity: 8 }

// Learning from actions: people like ones they sent interest to, unlike ones they skipped.
function learned(p, all, acts) {
  const byId = (id) => all.find((x) => x.id === id)
  let n = 0
  for (const id of acts.skipped) { const s = byId(id); if (!s) continue; if (s.city === p.city) n += W.skipCity; if (s.en.education === p.en.education) n += W.skipEdu }
  for (const id of acts.sent) { const s = byId(id); if (s && s.city === p.city) n += W.sentCity }
  return n
}

// Returns [{ p, score, why }] best first. `why` is a key for the "Why this match?" text.
export function rankMatches(all, prefs, acts = NO_ACTS) {
  const picked = PLACES.filter((k) => prefs[k])
  return all
    .filter((p) => !acts.skipped.includes(p.id))                 // skipped today: gone
    .filter((p) => !prefs.under32 || p.age < 32)                 // hard rule: age
    .filter((p) => !prefs.porutham || p.porutham >= 8)           // hard rule: stars must match well
    .filter((p) => !prefs.idv || p.verified)                     // only ID-verified profiles
    .filter((p) => { const g = ticked(prefs, AGE_GROUPS); return !g.length || g.some((k) => p.age >= AGE_GROUPS[k][0] && p.age <= AGE_GROUPS[k][1]) })
    .filter((p) => { const g = ticked(prefs, INCOME_BANDS); return !g.length || g.some((k) => INCOME_BANDS[k].includes(p.income)) })
    .filter((p) => ['religion', 'caste', 'subcaste'].every((f) => { const g = ownTicks(prefs, f); return !g.length || g.includes(p[f]) }))
    .filter((p) => { const g = ticked(prefs, HEIGHT_BANDS); const h = inches(p.height); return !g.length || h === null || g.some((k) => h >= HEIGHT_BANDS[k][0] && h <= HEIGHT_BANDS[k][1]) })
    .filter((p) => { const g = ticked(prefs, EDU_GROUPS); return !g.length || g.some((k) => EDU_GROUPS[k].test(p.en.education)) })
    .filter((p) => { const g = ticked(prefs, JOB_GROUPS); return !g.length || g.some((k) => JOB_GROUPS[k].test(p.en.job)) })
    .filter((p) => { const g = ticked(prefs, MARITAL); return !g.length || g.some((k) => MARITAL[k] === p.marital) })
    .map((p) => {
      const learn = learned(p, all, acts)
      const place = picked.length === 0 || picked.includes(p.city) ? W.place : 0
      const score = p.porutham * W.porutham + place + (p.sameNative ? W.native : 0) + (p.verified ? W.verified : 0) + learn
      const why = learn >= W.sentCity ? 'default' : p.sameNative ? 'native' : prefs.porutham && p.porutham >= 9 ? 'stars' : p.why
      return { p, score, why }
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 5)
}
