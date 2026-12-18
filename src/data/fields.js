// Fields a parent picks by tapping (no typing). Option labels are in both languages.
// The caste and sub-caste lists are short placeholders: replace them with the product's full list.
const o = (id, en, ta) => ({ id, en, ta })
export const PICK_KEYS = ['caste', 'subcaste', 'income', 'marital', 'religion']
export const PICK = {
  caste: [o('mudaliar', 'Mudaliar', 'முதலியார்'), o('pillai', 'Pillai', 'பிள்ளை'), o('chettiar', 'Chettiar', 'செட்டியார்'), o('naicker', 'Naicker', 'நாயக்கர்'), o('nadar', 'Nadar', 'நாடார்'), o('thevar', 'Thevar', 'தேவர்'), o('iyer', 'Iyer', 'ஐயர்'), o('iyengar', 'Iyengar', 'ஐயங்கார்'), o('other', 'Other', 'மற்றவை'), o('later', 'Prefer not to say', 'சொல்ல விரும்பவில்லை')],
  subcaste: [o('same', 'Same as caste', 'ஜாதியைப் போலவே'), o('other', 'Other', 'மற்றவை'), o('unsure', 'Not sure', 'தெரியவில்லை'), o('later', 'Prefer not to say', 'சொல்ல விரும்பவில்லை')],
  income: [o('i3', 'Below ₹3 lakh', '₹3 லட்சத்துக்குக் கீழ்'), o('i5', '₹3 to 5 lakh', '₹3 முதல் 5 லட்சம்'), o('i8', '₹5 to 8 lakh', '₹5 முதல் 8 லட்சம்'), o('i12', '₹8 to 12 lakh', '₹8 முதல் 12 லட்சம்'), o('i20', '₹12 to 20 lakh', '₹12 முதல் 20 லட்சம்'), o('i20p', 'Above ₹20 lakh', '₹20 லட்சத்துக்கு மேல்'), o('later', 'Prefer not to say', 'சொல்ல விரும்பவில்லை')],
  marital: [o('never', 'Never married', 'திருமணம் ஆகவில்லை'), o('divorced', 'Divorced', 'விவாகரத்து ஆனவர்'), o('widowed', 'Widowed', 'கணவன் அல்லது மனைவி இல்லை')],
  religion: [o('hindu', 'Hindu', 'இந்து'), o('muslim', 'Muslim', 'இஸ்லாம்'), o('christian', 'Christian', 'கிறிஸ்தவம்'), o('other', 'Other', 'மற்றவை')],
}

const H = [['h150', `4' 11\"`, 150], ['h155', `5' 1\"`, 155], ['h160', `5' 3\"`, 160], ['h165', `5' 5\"`, 165], ['h170', `5' 7\"`, 170], ['h175', `5' 9\"`, 175], ['h180', `5' 11\"`, 180]]
PICK.height = H.map(([id, ft, cm]) => ({ id, en: `${ft} · ${cm} cm`, ta: `${ft} · ${cm} செ.மீ` }))
