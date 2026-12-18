// Sample profiles for the demo (made-up people, not real). Replace with a database later:
// the app reads profiles only through getProfiles(), so only this file needs to change.
// Photos: put files in public/photos/male and public/photos/female with these names.
export const profiles = [
  { id: 'm1', gender: 'male', caste: 'mudaliar', subcaste: 'same', income: 'i12', marital: 'never', religion: 'hindu', porutham: 8, verified: true, sameNative: true, why: 'native', family: { ta: 'அப்பா, அம்மா, ஒரு தங்கை', en: 'Father, mother, one younger sister' }, photo: '/photos/male/male-01.png', age: 29, height: `5' 9"`, native: 'madurai', city: 'chennai', star: 'hastham',
    ta: { name: 'அருண் குமார்', job: 'மென்பொருள் பொறியாளர்', education: 'B.E.', cityName: 'சென்னை', cityIn: 'சென்னையில்', nativeName: 'மதுரை', starName: 'ஹஸ்தம்' },
    en: { name: 'Arun Kumar', job: 'Software Engineer', education: 'B.E.', cityName: 'Chennai', nativeName: 'Madurai', starName: 'Hastham' } },
  { id: 'm2', gender: 'male', caste: 'pillai', subcaste: 'same', income: 'i8', marital: 'never', religion: 'hindu', porutham: 9, verified: true, sameNative: false, why: 'stars', family: { ta: 'அப்பா, அம்மா, ஒரு அண்ணன்', en: 'Father, mother, one elder brother' }, photo: '/photos/male/male-02.png', age: 30, height: `5' 8"`, native: 'madurai', city: 'madurai', star: 'rohini',
    ta: { name: 'கணேஷ் ராஜா', job: 'வங்கி மேலாளர்', education: 'MBA', cityName: 'மதுரை', cityIn: 'மதுரையில்', nativeName: 'மதுரை', starName: 'ரோகிணி' },
    en: { name: 'Ganesh Raja', job: 'Bank Manager', education: 'MBA', cityName: 'Madurai', nativeName: 'Madurai', starName: 'Rohini' } },
  { id: 'm3', gender: 'male', caste: 'chettiar', subcaste: 'other', income: 'i20', marital: 'divorced', religion: 'hindu', porutham: 7, verified: false, sameNative: true, why: 'native', family: { ta: 'அம்மா, ஒரு தம்பி', en: 'Mother, one younger brother' }, photo: '/photos/male/male-03.png', age: 28, height: `5' 10"`, native: 'trichy', city: 'chennai', star: 'anusham',
    ta: { name: 'விக்னேஷ்', job: 'பட்டயக் கணக்காளர்', education: 'CA', cityName: 'சென்னை', cityIn: 'சென்னையில்', nativeName: 'திருச்சி', starName: 'அனுஷம்' },
    en: { name: 'Vignesh', job: 'Chartered Accountant', education: 'CA', cityName: 'Chennai', nativeName: 'Trichy', starName: 'Anusham' } },
  { id: 'm4', gender: 'male', caste: 'naicker', subcaste: 'same', income: 'i20p', marital: 'never', religion: 'hindu', porutham: 9, verified: true, sameNative: false, why: 'education', family: { ta: 'அப்பா, அம்மா', en: 'Father, mother' }, photo: '/photos/male/male-04.png', age: 31, height: `5' 7"`, native: 'coimbatore', city: 'coimbatore', star: 'pooram',
    ta: { name: 'சூர்யா பிரகாஷ்', job: 'மருத்துவர்', education: 'MBBS', cityName: 'கோயம்புத்தூர்', cityIn: 'கோயம்புத்தூரில்', nativeName: 'கோயம்புத்தூர்', starName: 'பூரம்' },
    en: { name: 'Surya Prakash', job: 'Doctor', education: 'MBBS', cityName: 'Coimbatore', nativeName: 'Coimbatore', starName: 'Pooram' } },
  { id: 'm5', gender: 'male', caste: 'thevar', subcaste: 'other', income: 'i5', marital: 'never', religion: 'hindu', porutham: 8, verified: true, sameNative: false, why: 'height', family: { ta: 'அப்பா, அம்மா, இரண்டு சகோதரிகள்', en: 'Father, mother, two sisters' }, photo: '/photos/male/male-05.png', age: 29, height: `5' 6"`, native: 'trichy', city: 'trichy', star: 'swathi',
    ta: { name: 'பாலாஜி', job: 'அரசு ஆசிரியர்', education: 'M.Sc., B.Ed.', cityName: 'திருச்சி', cityIn: 'திருச்சியில்', nativeName: 'திருச்சி', starName: 'சுவாதி' },
    en: { name: 'Balaji', job: 'Government Teacher', education: 'M.Sc., B.Ed.', cityName: 'Trichy', nativeName: 'Trichy', starName: 'Swathi' } },
  { id: 'f1', gender: 'female', caste: 'mudaliar', subcaste: 'same', income: 'i5', marital: 'never', religion: 'hindu', photo: '/photos/female/female-01.png', age: 26, height: `5' 3"`, native: 'madurai', city: 'chennai', star: 'rohini',
    ta: { name: 'பிரியா', job: 'வங்கி அலுவலர்', education: 'B.Com', cityName: 'சென்னை', nativeName: 'மதுரை', starName: 'ரோகிணி' },
    en: { name: 'Priya', job: 'Bank Officer', education: 'B.Com', cityName: 'Chennai', nativeName: 'Madurai', starName: 'Rohini' } },
  { id: 'f2', gender: 'female', caste: 'pillai', subcaste: 'same', income: 'i8', marital: 'never', religion: 'hindu', photo: '/photos/female/female-02.png', age: 27, height: `5' 4"`, native: 'trichy', city: 'trichy', star: 'hastham',
    ta: { name: 'திவ்யா', job: 'ஆசிரியை', education: 'M.A., B.Ed.', cityName: 'திருச்சி', nativeName: 'திருச்சி', starName: 'ஹஸ்தம்' },
    en: { name: 'Divya', job: 'Teacher', education: 'M.A., B.Ed.', cityName: 'Trichy', nativeName: 'Trichy', starName: 'Hastham' } },
  { id: 'f3', gender: 'female', caste: 'iyer', subcaste: 'other', income: 'i12', marital: 'never', religion: 'hindu', photo: '/photos/female/female-03.png', age: 25, height: `5' 2"`, native: 'coimbatore', city: 'coimbatore', star: 'anusham',
    ta: { name: 'காவ்யா', job: 'மென்பொருள் பொறியாளர்', education: 'B.Tech', cityName: 'கோயம்புத்தூர்', nativeName: 'கோயம்புத்தூர்', starName: 'அனுஷம்' },
    en: { name: 'Kavya', job: 'Software Engineer', education: 'B.Tech', cityName: 'Coimbatore', nativeName: 'Coimbatore', starName: 'Anusham' } },
  { id: 'f4', gender: 'female', caste: 'chettiar', subcaste: 'same', income: 'i3', marital: 'never', religion: 'hindu', photo: '/photos/female/female-04.png', age: 28, height: `5' 5"`, native: 'madurai', city: 'madurai', star: 'pooram',
    ta: { name: 'அபிநயா', job: 'பல் மருத்துவர்', education: 'BDS', cityName: 'மதுரை', nativeName: 'மதுரை', starName: 'பூரம்' },
    en: { name: 'Abinaya', job: 'Dentist', education: 'BDS', cityName: 'Madurai', nativeName: 'Madurai', starName: 'Pooram' } },
  { id: 'f5', gender: 'female', caste: 'nadar', subcaste: 'same', income: 'i8', marital: 'never', religion: 'hindu', photo: '/photos/female/female-05.png', age: 26, height: `5' 3"`, native: 'chennai', city: 'chennai', star: 'swathi',
    ta: { name: 'ஷர்மிளா', job: 'மனிதவள மேலாளர்', education: 'MBA', cityName: 'சென்னை', nativeName: 'சென்னை', starName: 'சுவாதி' },
    en: { name: 'Sharmila', job: 'HR Manager', education: 'MBA', cityName: 'Chennai', nativeName: 'Chennai', starName: 'Swathi' } },
]

export const getProfiles = (gender) => profiles.filter((p) => p.gender === gender)

export const getProfile = (id) => profiles.find((p) => p.id === id) ?? profiles[0]
