// Everything the page says about people lives here.
//
// Members are shown by initial until they agree to be named. When someone says yes,
// replace their initial with their first name on this list and it changes everywhere.
export const people = {
  m28: 'R.', m5: 'A.', m7: 'B.', m12: 'D.', m1: 'A.', m39: 'V.', m37: 'T.', m20: 'M.',
  m33: 'S.', m27: 'Member', m36: 'S.', m16: 'J.', m38: 'T.', m4: 'A.', m3: 'A.',
  m31: 'S.', m9: 'B.', m2: 'A.', m14: 'H.', m29: 'R.', m24: 'P.', m17: 'J.', m35: 'S.', m40: 'V.',
  m6: 'A.', m32: 'S.', m25: 'P.', m30: 'S.', m34: 'S.', m23: 'Ö.', m21: 'M.', m41: 'Z.', m18: 'K.', m10: 'B.', X: 'A member', m8: 'B.', m26: 'P.', m11: 'C.', m13: 'D.', m19: 'K.', m15: 'H.', m22: 'M.', m44: 'N.', m45: 'B.',
  m42: 'Arish', m43: 'Kunjal', // the same two people as below
  harsh: 'Harsh', arish: 'Arish', sahas: 'Sahas', nawaz: 'Nawaz', kunjal: 'Kunjal',
};

// The chats on the phone. Words are copied from the group as they were sent.
export const chats = [
  { day: '8 June 2026', messages: [
    ['arish', "Gng, who's flying ALONE for the first time?", '8:51 PM'],
    ['m18', 'Mee', '8:51 PM'],
    ['kunjal', 'I was.. but now you are travelling with me!', '8:56 PM'],
    ['arish', 'Gonna meet everyone', '9:01 PM'],
  ] },
  { day: '1 July 2026', messages: [
    ['m28', 'GUYSSS!!!!!!', '10:18 PM'],
    ['m28', 'I AM GOING TO EGYPT FOR A HACKATHON\nFULLY FUNDED!!!!!!!!', '10:18 PM'],
    ['m28', 'Thnx a lot it still feels pretty unreal', '10:19 PM'],
    ['m40', 'Congratulations mannnnn!!', '10:20 PM'],
    ['m5', 'Wohhh!! Congratulations 🎊', '10:24 PM'],
  ] },
  { day: '1 July 2026', messages: [
    ['m1', "This year I'll be going to Japan for a semester.", '6:13 PM'],
    ['m1', 'Have a great day!!', '6:13 PM'],
    ['m24', 'WE ARE GETTING VLOGS FROM JAPAN AND EGYPT', '10:25 PM'],
  ] },
  { day: 'June 2026', messages: [
    ['harsh', 'I GOT ITALY', '11:02 PM'],
    ['arish', 'Gonna meet everyone', '9:01 PM'],
    ['arish', 'Well we are on our way to the airport', '12:33 PM'],
  ] },
];

// Dates checked on each organiser's own page on 28 December 2026.
export const deadlines = [
  { name: 'Oxford Essay Prize', by: 'OCAR Academy', date: '2027-01-03', what: 'Essay competition, ages 14 to 18', cost: 'Late registration, small fee', url: 'https://oxford-research.uk.com/essay-competition' },
  { name: 'Non-Trivial Fellowship', by: 'Non-Trivial', date: '2027-01-04', what: 'Online research fellowship for teenagers', cost: 'Scholarships up to $10,000', url: 'https://www.non-trivial.org/apply' },
  { name: 'AIMI Summer Research', by: 'Stanford', date: '2027-02-01', what: 'AI in medicine, virtual, grades 9 to 12', cost: '$3,000. Aid only if you live in the US', url: 'https://aimi.stanford.edu/education/summer-research-internship' },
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
// `kind` is went (was there), won (an award) or next (accepted, or through to a later stage). `land` is the country of the program, for the globe on Flight logs.
export const wins = [
  { place: 'Egypt', what: 'Hack Club Horizons', detail: 'Fully funded hackathon trip', who: ['m28'], real: 'pyramid', story: 'egypt', kind: 'went', land: 'Egypt' },
  { place: 'Japan', what: 'Asia Kakehashi Project 2026', detail: 'Finalists and scholars', who: ['m5', 'm7', 'm12', 'm1', 'm39'], photo: 'japan', story: 'japan', kind: 'next', land: 'Japan' },
  { place: 'Indore', what: 'G-Literati literature festival', detail: 'Selected student', who: ['m36'], real: 'daly', story: 'indore', kind: 'went', land: 'India' },
  { place: 'Rising Star', what: 'Harvard Model United Nations', detail: 'Representing Peru', who: ['m33'], photo: 'boston', kind: 'won', land: 'United States' },
  { place: 'Silver', what: "Queen's Commonwealth Essay Competition", detail: '2026', who: ['m27'], photo: 'london', kind: 'won', land: 'United Kingdom' },
  { place: 'Commended', what: 'John Locke Institute Essay Prize', detail: '2026', who: ['m33'], photo: 'oxford', kind: 'won', land: 'United Kingdom' },
  { place: 'Pune', what: 'AFS Global STEM Innovators', detail: 'India cohort, 2026', who: ['harsh', 'm42', 'm43', 'm3'], real: 'innovators', story: 'pune', kind: 'went', land: 'India' },
  { place: 'FLEX', what: 'FLEX Global 2027-28', detail: 'Through to the second stage', who: ['harsh', 'm42', 'm36', 'm16', 'm10'], photo: 'nyc', story: 'letters', kind: 'next', land: 'United States' },
  { place: 'Australia', what: 'University admission', detail: 'Offers from several universities in Melbourne', who: ['m44'], kind: 'next', land: 'Australia' },
  { place: 'Delhi', what: 'Hacktoberfest Teens Delhi', detail: 'On the team that hosted it', who: ['m28'], real: 'lights', story: 'egypt', kind: 'went', land: 'India' },
  { place: 'Korea', what: 'Myongji University', detail: 'Online language exchange', who: ['m38'], photo: 'kr', story: 'hops', kind: 'next', land: 'South Korea' },
  { place: 'Kuala Lumpur', what: 'AYIMUN', detail: 'Accepted as a delegate', who: ['m38'], photo: 'my', kind: 'next', land: 'Malaysia' },
  { place: 'Top 10', what: 'MU20 Ambassador', detail: 'Top 10 of 100, with a full scholarship', who: ['m33'], photo: 'wing', kind: 'won' },
  { place: 'Japan', what: 'Asia Kakehashi Project+ 2025', detail: 'Four months with a host family', who: ['m37'], kind: 'went', land: 'Japan' },
  { place: 'UWC', what: 'United World Colleges, India', detail: 'Shortlisted for entry in 2027', who: ['m36'], story: 'letters', kind: 'next', land: 'India' },
  { place: 'Finalist', what: 'FLEX', detail: 'From Uzbekistan', who: ['m20'], kind: 'next', land: 'Uzbekistan' },
  { place: 'YES', what: 'YES Program', detail: 'Discovery Day', who: ['m28'], kind: 'next', land: 'United States' },
  { place: 'Best Delegate', what: 'Model United Nations', detail: 'Twice, once as the United States', who: ['m43'], kind: 'won' },
  { place: 'Best Writer', what: 'Literary society bootcamp', detail: 'Award', who: ['m35'], kind: 'won', land: 'India' },
  { place: 'Top 100', what: 'Creator of the Year 2026', detail: 'Public vote, 2,581 votes', who: ['X'], kind: 'won' },
  { place: 'First try', what: 'Model United Nations', detail: 'Won at a first conference', who: ['m39'], kind: 'won' },
  { place: 'Pathways', what: 'Girls Who Code', detail: 'Seven weeks of data science and AI', who: ['m45'], kind: 'next', land: 'United States' },
  { place: 'World school', what: 'THINK Global School', detail: 'Through to the next stage', who: ['m36'], kind: 'next' },
  { place: 'Alumni', what: 'AFS Global STEM Innovators', detail: 'An earlier cohort', who: ['m27'], kind: 'next' },
];

export const reviews = [
  ['m2', 'he was absolutely the sweetest🥹, encouraged me, so if you\'re seeing this, thank you for being so generous and kind🥹❤️', '❤️'],
  ['m9', 'Tbh tho this group seems very mature considering it\'s random teens online', '😂'],
  ['m14', 'I love this conversation. Would love to continue it, when it is not 3:00am here. 😂🥀', '🥀'],
  ['m17', 'I\'m here to explore scholarships, study abroad opportunities, and figure out how people my age already have five international awards and a startup 😭', '😭'],
  ['m29', 'Hmm thanks again! Rly helped me', '🙌'],
  ['m3', 'I miss y\'all too gng 🥀💔', '💔'],
  ['m2', 'Harsh do you know you\'re a angel sent by heaven, doing such wonderful work💌', '💌'],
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
