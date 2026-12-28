// Everything the page says about people lives here.
//
// Members are shown by initial until they agree to be named. When someone says yes,
// replace their initial with their first name on this list and it changes everywhere.
export const people = {
  R: 'R.', AS: 'A.', B: 'B.', D: 'D.', AA: 'A.', V: 'V.', T: 'T.', M: 'M.',
  SK: 'S.', Q: 'Member', SW: 'S.', J: 'J.', TN: 'T.', AR: 'A.', AN: 'A.',
  SH: 'S.', BH: 'B.', AD: 'A.', HT: 'H.', RO: 'R.', P: 'P.', JV: 'J.', SR: 'S.', VR: 'V.',
  AY: 'A.', SJ: 'S.', PL: 'P.', SD: 'S.', SO: 'S.', OM: 'Ö.', ME: 'M.', ZF: 'Z.', KP: 'K.', BV: 'B.', X: 'A member', BG: 'B.', PS: 'P.', CU: 'C.', DH: 'D.', KR: 'K.', HU: 'H.', MW: 'M.',
  iA: 'A.', iK: 'K.', // the same two people as below, by initial, on the pages about trips
  harsh: 'Harsh', arish: 'Arish', sahas: 'Sahas', nawaz: 'Nawaz', kunjal: 'Kunjal',
};

// The chats on the phone. Words are copied from the group as they were sent.
export const chats = [
  { day: '1 July 2026', messages: [
    ['R', 'GUYSSS!!!!!!', '10:18 PM'],
    ['R', 'I AM GOING TO EGYPT FOR A HACKATHON\nFULLY FUNDED!!!!!!!!', '10:18 PM'],
    ['R', 'Thnx a lot it still feels pretty unreal', '10:19 PM'],
    ['VR', 'Congratulations mannnnn!!', '10:20 PM'],
    ['AS', 'Wohhh!! Congratulations 🎊', '10:24 PM'],
  ] },
  { day: '1 July 2026', messages: [
    ['AA', "This year I'll be going to Japan for a semester.", '6:13 PM'],
    ['AA', 'Have a great day!!', '6:13 PM'],
    ['P', 'WE ARE GETTING VLOGS FROM JAPAN AND EGYPT', '10:25 PM'],
  ] },
  { day: 'June 2026', messages: [
    ['harsh', 'I GOT ITALY', '11:02 PM'],
    ['arish', 'Gonna meet everyone', '9:01 PM'],
    ['arish', 'Well we are on our way to the airport', '12:33 PM'],
  ] },
];

// Dates checked on each organiser's own page on 28 December 2026.
export const deadlines = [
  { name: 'Oxford Essay Prize', by: 'OCAR Academy', date: '2027-01-03', what: 'Essay competition, ages 14 to 18', cost: '£5 late registration fee', url: 'https://oxford-research.uk.com/essay-competition' },
  { name: 'Non-Trivial Fellowship', by: 'Non-Trivial', date: '2027-01-04', what: 'Online research fellowship for teenagers', cost: 'Scholarships up to $10,000', url: 'https://www.non-trivial.org/apply' },
  { name: 'AIMI Summer Research', by: 'Stanford', date: '2027-02-01', what: 'AI in medicine, virtual, grades 9 to 12', cost: '$3,000 tuition, aid by 15 January', url: 'https://aimi.stanford.edu/education/summer-research-internship' },
  { name: 'Science Without Borders', by: 'Living Oceans Foundation', date: '2027-03-01', what: 'Ocean art contest, ages 11 to 19', cost: 'Prizes up to $500', url: 'https://www.livingoceansfoundation.org/science-without-borders-challenge/' },
];

export const yearly = [
  ['MEXT', 'Japan', 'https://www.in.emb-japan.go.jp/Education/Undergraduate_Student.html'],
  ['United World Colleges', 'Global', 'https://in.uwc.org/how-to-apply/'],
  ['AFS Global STEM', 'Global', 'https://afs.org/global-stem/'],
  ['Erasmus+', 'Europe', 'https://erasmus-plus.ec.europa.eu/'],
  ['DAAD', 'Germany', 'https://www.daad.de/en/studying-in-germany/scholarships/daad-scholarship-database/'],
];

// `photo` puts a win on the wall of the 3D hall. Every win is in the list under it.
export const wins = [
  { place: 'Egypt', what: 'Hack Club Horizons', detail: 'Fully funded hackathon trip', who: ['R'], real: 'pyramid', story: 'egypt' },
  { place: 'Japan', what: 'Asia Kakehashi Project 2026', detail: 'Finalists and scholars', who: ['AS', 'B', 'D', 'AA', 'V'], photo: 'japan', story: 'japan' },
  { place: 'Indore', what: 'G-Literati literature festival', detail: 'Selected student', who: ['SW'], real: 'daly', story: 'indore' },
  { place: 'Rising Star', what: 'Harvard Model United Nations', detail: 'Representing Peru', who: ['SK'], photo: 'boston' },
  { place: 'Silver', what: "Queen's Commonwealth Essay Competition", detail: '2026', who: ['Q'], photo: 'london' },
  { place: 'Commended', what: 'John Locke Institute Essay Prize', detail: '2026', who: ['SK'], photo: 'oxford' },
  { place: 'Pune', what: 'AFS Global STEM Innovators', detail: 'India cohort, 2026', who: ['harsh', 'iA', 'iK', 'AN'], real: 'innovators', story: 'pune' },
  { place: 'FLEX', what: 'FLEX Global 2027-28', detail: 'Through to the second stage', who: ['harsh', 'iA', 'SW', 'J', 'BV'], photo: 'nyc', story: 'letters' },
  { place: 'Delhi', what: 'Hacktoberfest Teens Delhi', detail: 'On the team that hosted it', who: ['R'], real: 'lights', story: 'egypt' },
  { place: 'Korea', what: 'Myongji University', detail: 'Online language exchange', who: ['TN'], photo: 'kr', story: 'hops' },
  { place: 'Top 10', what: 'MU20 Ambassador', detail: 'Top 10 of 100, with a full scholarship', who: ['SK'], photo: 'clouds' },
  { place: 'UWC', what: 'United World Colleges, India', detail: 'Shortlisted for entry in 2027', who: ['SW'], story: 'letters' },
  { place: 'YES', what: 'YES Programme', detail: 'Discovery Day', who: ['R'] },
  { place: 'Finalist', what: 'FLEX', detail: 'From Uzbekistan', who: ['M'] },
  { place: 'Japan', what: 'Asia Kakehashi Project+ 2025', detail: 'Four months with a host family', who: ['T'] },
  { place: 'Kuala Lumpur', what: 'AYIMUN', detail: 'Accepted as a delegate', who: ['TN'] },
  { place: 'Top 100', what: 'Creator of the Year 2026', detail: 'Public vote, 2,581 votes', who: ['X'] },
  { place: 'Best Delegate', what: 'Model United Nations', detail: 'July 2026', who: ['iK'] },
  { place: 'Best Writer', what: 'Literary society bootcamp', detail: 'Award', who: ['SR'] },
];

export const reviews = [
  ['AD', 'he was absolutely the sweetest🥹, encouraged me, so if you\'re seeing this, thank you for being so generous and kind🥹❤️', '❤️'],
  ['BH', 'Tbh tho this group seems very mature considering it\'s random teens online', '😂'],
  ['HT', 'I love this conversation. Would love to continue it, when it is not 3:00am here. 😂🥀', '🥀'],
  ['JV', 'I\'m here to explore scholarships, study abroad opportunities, and figure out how people my age already have five international awards and a startup 😭', '😭'],
  ['RO', 'Hmm thanks again! Rly helped me', '🙌'],
  ['AN', 'I miss y\'all too gng 🥀💔', '💔'],
  ['AD', 'Harsh do you know you\'re a angel sent by heaven, doing such wonderful work💌', '💌'],
];

// Messages by hour of the day in the informal group, 15 February to 14 November 2026.
export const hours = [1678, 979, 198, 96, 63, 86, 153, 182, 305, 405, 798, 802, 880, 1225, 2034, 2296, 2919, 3256, 2854, 2353, 2251, 3010, 4278, 3643];

export const team = [
  { id: 'harsh', role: 'Co-founder' },
  { id: 'arish', role: 'Co-founder' },
  { id: 'sahas', role: 'Senior admin' },
  { id: 'nawaz', role: 'Community admin' },
  { id: 'kunjal', role: 'Community admin' },
];
