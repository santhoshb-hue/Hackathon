// Nearby places for the Location preference: the family's city first, then four closest towns.
// Hand-made list for the demo. Replace with the product's real location data.
const T = (id, en, ta) => [id, en, ta]
export const NEAR = {
  chennai: [T('chennai', 'Chennai', 'சென்னை'), T('tambaram', 'Tambaram', 'தாம்பரம்'), T('avadi', 'Avadi', 'ஆவடி'), T('poonamallee', 'Poonamallee', 'பூவிருந்தவல்லி'), T('chengalpattu', 'Chengalpattu', 'செங்கல்பட்டு')],
  madurai: [T('madurai', 'Madurai', 'மதுரை'), T('melur', 'Melur', 'மேலூர்'), T('thirumangalam', 'Thirumangalam', 'திருமங்கலம்'), T('usilampatti', 'Usilampatti', 'உசிலம்பட்டி'), T('dindigul', 'Dindigul', 'திண்டுக்கல்')],
  vellore: [T('vellore', 'Vellore', 'வேலூர்'), T('katpadi', 'Katpadi', 'காட்பாடி'), T('ranipet', 'Ranipet', 'ராணிப்பேட்டை'), T('gudiyatham', 'Gudiyatham', 'குடியாத்தம்'), T('arcot', 'Arcot', 'ஆற்காடு')],
  coimbatore: [T('coimbatore', 'Coimbatore', 'கோயம்புத்தூர்'), T('pollachi', 'Pollachi', 'பொள்ளாச்சி'), T('tiruppur', 'Tiruppur', 'திருப்பூர்'), T('mettupalayam', 'Mettupalayam', 'மேட்டுப்பாளையம்'), T('erode', 'Erode', 'ஈரோடு')],
  trichy: [T('trichy', 'Trichy', 'திருச்சி'), T('srirangam', 'Srirangam', 'ஸ்ரீரங்கம்'), T('thanjavur', 'Thanjavur', 'தஞ்சாவூர்'), T('karur', 'Karur', 'கரூர்'), T('perambalur', 'Perambalur', 'பெரம்பலூர்')],
  salem: [T('salem', 'Salem', 'சேலம்'), T('namakkal', 'Namakkal', 'நாமக்கல்'), T('attur', 'Attur', 'ஆத்தூர்'), T('omalur', 'Omalur', 'ஓமலூர்'), T('mettur', 'Mettur', 'மேட்டூர்')],
  tirunelveli: [T('tirunelveli', 'Tirunelveli', 'திருநெல்வேலி'), T('palayamkottai', 'Palayamkottai', 'பாளையங்கோட்டை'), T('nagercoil', 'Nagercoil', 'நாகர்கோவில்'), T('tenkasi', 'Tenkasi', 'தென்காசி'), T('thoothukudi', 'Thoothukudi', 'தூத்துக்குடி')],
}
export const CITY_IDS = Object.keys(NEAR)

// Which city is the family in? Looks for a city or town name in the native place they gave.
export function homeCity(native) {
  const s = String(native ?? '').toLowerCase()
  if (!s) return null
  return CITY_IDS.find((c) => NEAR[c].some(([, en, ta]) => s.includes(en.toLowerCase()) || s.includes(ta))) ?? null
}
