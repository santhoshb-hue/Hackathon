// Demo horoscope: believable values worked out from the birth date and time.
// This is NOT real astrology. A real calculation (ephemeris) comes later.
export const STAR27 = [['அஸ்வினி', 'Ashwini'], ['பரணி', 'Bharani'], ['கார்த்திகை', 'Karthigai'], ['ரோகிணி', 'Rohini'], ['மிருகசீரிஷம்', 'Mrigashirsham'], ['திருவாதிரை', 'Thiruvathirai'], ['புனர்பூசம்', 'Punarpoosam'], ['பூசம்', 'Poosam'], ['ஆயில்யம்', 'Ayilyam'], ['மகம்', 'Magam'], ['பூரம்', 'Pooram'], ['உத்திரம்', 'Uthiram'], ['அஸ்தம்', 'Hastham'], ['சித்திரை', 'Chithirai'], ['சுவாதி', 'Swathi'], ['விசாகம்', 'Visakam'], ['அனுஷம்', 'Anusham'], ['கேட்டை', 'Kettai'], ['மூலம்', 'Moolam'], ['பூராடம்', 'Pooradam'], ['உத்திராடம்', 'Uthiradam'], ['திருவோணம்', 'Thiruvonam'], ['அவிட்டம்', 'Avittam'], ['சதயம்', 'Sathayam'], ['பூரட்டாதி', 'Poorattathi'], ['உத்திரட்டாதி', 'Uthirattathi'], ['ரேவதி', 'Revathi']]
export const RASI12 = [['மேஷம்', 'Mesham'], ['ரிஷபம்', 'Rishabam'], ['மிதுனம்', 'Mithunam'], ['கடகம்', 'Kadagam'], ['சிம்மம்', 'Simmam'], ['கன்னி', 'Kanni'], ['துலாம்', 'Thulaam'], ['விருச்சிகம்', 'Viruchigam'], ['தனுசு', 'Dhanusu'], ['மகரம்', 'Magaram'], ['கும்பம்', 'Kumbam'], ['மீனம்', 'Meenam']]
export const CITIES = ['chennai', 'madurai', 'coimbatore', 'trichy', 'salem', 'vellore', 'tirunelveli', 'other']

const L = (lang) => (lang === 'ta' ? 0 : 1)
export const starName = (v, lang) => { const s = STAR27.find((x) => x[0] === v || x[1] === v); return s ? s[L(lang)] : v }

// dob 'YYYY-MM-DD', tob 'HH:MM' or '' (unknown), knownStar optional (Tamil name from the biodata or speech)
export function makeHoroscope(dob, tob, knownStar, lang) {
  const days = Math.floor(new Date(dob + 'T00:00:00Z').getTime() / 86400000)
  const known = STAR27.findIndex((x) => x[0] === knownStar || x[1] === knownStar)
  const star = known >= 0 ? known : ((days % 27) + 27) % 27 // the moon crosses the 27 stars in about 27 days
  const rasi = Math.floor((star * 4) / 9)
  const hour = tob ? parseInt(tob.slice(0, 2), 10) : null
  const lagnam = hour === null ? null : (rasi + Math.floor(hour / 2)) % 12
  return {
    star: STAR27[star][0],
    rasi: RASI12[rasi][L(lang)],
    lagnam: lagnam === null ? '' : RASI12[lagnam][L(lang)],
    chevvai: days % 9 === 0,
  }
}
