/**
 * Medak (Bride) × Nizamabad (Groom) Dual-Heritage Invitation Config
 * Update names, dates, parents, venue, Google Maps URL, or ceremonyMode here.
 */
export const CONFIG = {
  // "engagement" | "wedding"
  ceremonyMode: 'wedding',
  // "groom" (Nizamabad) | "bride" (Medak)
  defaultSide: 'groom',

  ceremonyCopy: {
    engagement: {
      enTitle: 'Engagement Celebration',
      teTitle: '॥ నిశ్చితార్థ మహోత్సవం ॥',
      doorSignTe: 'నిశ్చితార్థ వేదిక',
      doorSignSub: 'Engagement Home',
    },
    wedding: {
      enTitle: 'Shubh Vivah',
      teTitle: '॥ శుభ వివాహ మహోత్సవం ॥',
      doorSignTe: 'పెళ్ళి ఇల్లు',
      doorSignSub: 'Wedding Home',
    },
  },

  invocationTe: '॥ శ్రీ గణేశాయ నమః ॥',

  groom: {
    enName: 'Dheeraj Konda',
    shortName: 'Dheeraj',
    teName: 'ధీరజ్ కొండ',
    enRole: 'The Groom',
    teRole: 'వరుడు',
    districtEn: 'Nizamabad',
    districtTe: 'నిజామాబాద్',
    landmarkLabel: 'Nizamabad Killa & Turmeric Heritage',
    parentsLine: 'Konda Family',
    roomParentsLine: 'S/o Santhosh Konda & Sarala Konda',
    photo: './assets/people/groom-opt.webp',
    familyMembers: [
      { role: 'Father', name: 'Santhosh Konda' },
      { role: 'Mother', name: 'Sarala Konda' },
      { role: 'Sister', name: 'Laxmipriya Konda' },
    ],
    contactName: 'Konda Family',
    phone: '', // Optional e.g. '+919876543210'
  },

  bride: {
    enName: 'Dacha Sri Varsha',
    shortName: 'Sri Varsha',
    teName: 'దాచ శ్రీ వర్ష',
    enRole: 'The Bride',
    teRole: 'వధువు',
    districtEn: 'Medak',
    districtTe: 'మెదక్',
    landmarkLabel: 'Medak Fort (Methuku Durgam)',
    parentsLine: 'Dacha Family',
    roomParentsLine: 'D/o Dacha Gangaraju & Dacha Gyaneshwari',
    photo: './assets/people/bride-opt.webp',
    familyMembers: [
      { role: 'Father', name: 'Dacha Gangaraju' },
      { role: 'Mother', name: 'Dacha Gyaneshwari' },
    ],
    contactName: 'Dacha Family',
    phone: '', // Optional e.g. '+919876543210'
  },

  familyPhoto: './assets/people/family-clean.webp',

  displayDate: {
    en: 'Sunday, February 21, 2027',
    te: 'ఆదివారం, ఫిబ్రవరి 21, 2027',
  },
  muhurtham: {
    en: 'Muhurtham / Timing to be announced',
    te: 'ముహూర్తం త్వరలో తెలియజేయబడును',
  },
  countdownTarget: '2027-02-21T09:00:00+05:30',

  venue: {
    enName: 'Venue to be announced',
    teName: 'వేదిక త్వరలో తెలియజేయబడును',
    enAddress: 'Formal invitation & exact location to follow',
    googleMapsUrl: '', // Empty shows clean toast; populated opens Google Maps
  },

  moments: [
    { img: './assets/people/groom-opt.webp', caption: 'Dheeraj' },
    { img: './assets/people/bride-opt.webp', caption: 'Sri Varsha' },
    { img: './assets/people/family-clean.webp', caption: 'Two Families Together', wide: true },
    { img: './assets/scenes/g4.webp', caption: 'Dusk by the Steps' },
    { img: './assets/scenes/g3.webp', caption: 'Looking Ahead Together' },
    { img: './assets/scenes/g5.webp', caption: 'Save the Date • Feb 21' },
  ],

  festivities: [
    {
      teTitle: 'నిశ్చితార్థం',
      enTitle: 'Engagement',
      date: 'Mon, Dec 28, 2026',
      venue: 'Venue to be announced',
    },
    {
      teTitle: 'హల్దీ',
      enTitle: 'Haldi',
      date: 'To be announced',
      venue: 'To be announced',
    },
    {
      teTitle: 'మెహందీ',
      enTitle: 'Mehendi',
      date: 'To be announced',
      venue: 'To be announced',
    },
    {
      teTitle: 'వివాహం',
      enTitle: 'Marriage',
      date: 'Sun, Feb 21, 2027',
      venue: 'To be announced',
    },
    {
      teTitle: 'రిసెప్షన్',
      enTitle: 'Reception',
      date: 'To be announced',
      venue: 'To be announced',
    },
  ],

  calendar: {
    startIso: '2027-02-21T09:00:00+05:30',
    endIso: '2027-02-21T13:00:00+05:30',
    filename: 'dheeraj-varsha-save-the-date.ics',
  },
};
