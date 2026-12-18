/**
 * Medak (Bride) × Nizamabad (Groom) Dual-Heritage Invitation Config
 * Update names, dates, parents, venue, Google Maps URL, or ceremonyMode here.
 */
export const CONFIG = {
  // "engagement" | "wedding"
  ceremonyMode: 'engagement',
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
    photo: './assets/people/groom.png',
    familyMembers: [
      { role: 'Father', name: 'Santhosh Konda' },
      { role: 'Mother', name: 'Sarala Konda' },
      { role: 'Sister', name: 'Laxmipriya Konda' },
    ],
    contactName: 'Konda Family',
    phone: '', // Optional e.g. '+919876543210'
  },

  bride: {
    enName: 'Dacha Sri Varsha Gupta',
    shortName: 'Sri Varsha',
    teName: 'దాచ శ్రీ వర్ష గుప్త',
    enRole: 'The Bride',
    teRole: 'వధువు',
    districtEn: 'Medak',
    districtTe: 'మెదక్',
    landmarkLabel: 'Medak Fort (Methuku Durgam)',
    parentsLine: 'Dacha Family',
    photo: './assets/people/bride.jpg',
    familyMembers: [
      { role: 'Family', name: 'Dacha Family' },
    ],
    contactName: 'Dacha Family',
    phone: '', // Optional e.g. '+919876543210'
  },

  familyPhoto: './assets/people/family.jpg',

  displayDate: {
    en: 'Monday, December 28, 2026',
    te: 'సోమవారం, డిసెంబర్ 28, 2026',
  },
  muhurtham: {
    en: 'Muhurtham / Timing to be announced',
    te: 'ముహూర్తం త్వరలో తెలియజేయబడును',
  },
  countdownTarget: '2026-12-28T09:00:00+05:30',

  venue: {
    enName: 'Venue to be announced',
    teName: 'వేదిక త్వరలో తెలియజేయబడును',
    enAddress: 'Formal invitation & exact location to follow',
    googleMapsUrl: '', // Empty shows clean toast; populated opens Google Maps
  },

  moments: [
    { img: './assets/people/groom.png', caption: 'Dheeraj' },
    { img: './assets/people/bride.jpg', caption: 'Sri Varsha' },
    { img: './assets/people/family.jpg', caption: 'Two Families Together' },
    { img: './assets/scenes/g1.webp', caption: 'Pocharam & Ali Sagar Dusk' },
    { img: './assets/scenes/g3.webp', caption: 'Together Forever' },
    { img: './assets/scenes/g5.webp', caption: 'Save the Date • Dec 28' },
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
      date: 'To be announced',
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
    startIso: '2026-12-28T09:00:00+05:30',
    endIso: '2026-12-28T13:00:00+05:30',
    filename: 'dheeraj-varsha-save-the-date.ics',
  },
};
