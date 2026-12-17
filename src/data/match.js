// Matching for the demo. Runs in the browser on the sample profiles, no server.
// In the real product this scoring lives on the server and reads the full database.
//
// prefs: { chennai, madurai, vellore, under32, caste, porutham }   (what the parents chose)
// acts:  { skipped: [ids], sent: [ids] }                          (what the parents did)

export const DEFAULT_PREFS = { chennai: true, madurai: true, vellore: false, under32: false, caste: false, porutham: false }
export const NO_ACTS = { skipped: [], sent: [] }

const PLACES = ['chennai', 'madurai', 'vellore']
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
