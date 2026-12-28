// The flight logs: what happened, in order, in the words the members sent. `who` keys come from `people` in data.js.
// `real` is a photograph a member took (assets/real, people and personal details removed). `photo` is a library photograph.
// `letter` is the congratulation line of a real email, cropped to that line.
export const stories = [
  { id: 'egypt', from: 'DEL', to: 'CAI', city: 'Cairo', title: 'Thirty-five hours of code, one pyramid', who: ['m28'], what: 'Hack Club Horizons', status: 'Landed', tint: '#c9772f',
    intro: 'Hack Club runs Horizons for teenagers anywhere. Code your own project for 35 hours, get it reviewed, and you are invited to a free three-day hackathon. Extra hours turn into money for the flight. R. did the hours.',
    log: [
      { when: '1 July, 10:18 PM', head: 'The review comes back', real: 'stickers', lines: [['m28', 'GUYSSS!!!!!!'], ['m28', 'I AM GOING TO EGYPT FOR A HACKATHON\nFULLY FUNDED!!!!!!!!']], text: 'The group chat hears it first.' },
      { when: '6 August, 5:57 PM', head: 'Passport, tickets, visa', real: 'passport', lines: [['m28', 'I FINALLY GOT MY VISA TODAY!!!!!!!']], text: 'The visa took five days. The countdown in the chat takes over from everything else.' },
      { when: '12 August, 10:03 PM', head: 'A night in the terminal', real: 'airport', lines: [['m28', "My flights on 3am...\nAm alone here so can't even sleep 😭😭"], ['m28', "At immigration rn....\nFor some reason I'm so fricking scared😭😭😭"]], text: 'Delhi to Mumbai, then a long wait alone, with the group on the other end of the phone.' },
      { when: '13 August, before sunrise', head: 'City lights, far below', real: 'nightflight', lines: [], text: 'Somewhere between Mumbai and Cairo.' },
      { when: '13 August, 12:21 PM', head: 'Cairo', real: 'rooftops', lines: [['m28', 'FINALLY!!\nEGYPT']], text: 'The first photo sent home is a church dome between the rooftops.' },
      { when: '14 August, 7:42 PM', head: 'The clock starts', real: 'welcome', lines: [['m28', 'Hackathon started...\nTheme is Endless cycle']], text: 'Three days at the GrEEK Campus with teenagers from all over the world.' },
      { when: '14 August, 8:45 PM', head: 'Not working', real: 'museum', lines: [['m28', 'I should be working right now... Instead i am going thru the photos']], text: 'They had been to the museum that day.' },
      { when: '15 August, 6:26 PM', head: 'The review of the pyramids', real: 'pyramid', lines: [['m28', '5/10 old rocks, too hot, no aliens...']], text: '' },
      { when: '15 August, 6:28 PM', head: 'The Sphinx loses its nose again', real: 'sphinx', lines: [['m28', 'Gotcha Nose 100...']], text: '' },
      { when: '16 August, 7:14 PM', head: 'Koshari, then the river', real: 'koshari', lines: [['m28', 'The actual event is over\nBut now we are about to go on a unofficial nile river trip']], text: 'Rice, lentils, pasta and chickpeas in one bowl, then a boat on the Nile.' },
      { when: '16 August, 7:42 PM', head: 'Showing the work', real: 'campus', lines: [['m28', 'So i made a network scanner along with a vulnerability scanner to pentest networks']], text: 'Every team presents what it built.' },
      { when: '17 August, 7:00 PM', head: 'The way home', real: 'cap', lines: [['m28', 'Coming back from egypt at the airport rn\n😭😭😭\nIt was a crazy trip']], text: 'The cap says "made in Egypt".' },
      { when: '17 October, 9:44 PM', head: 'The connecting flight', real: 'lights', lines: [['m28', 'I had such a awesome time in Delhi today hosting Hack day teens delhi!!']], text: 'Two months later, R. helps run a hackathon day for teenagers in Delhi.' },
    ], next: ['Try Hack Club', 'https://hackclub.com/'] },
  { id: 'pune', from: 'CHAT', to: 'PNQ', city: 'Pune', title: 'The week the usernames got faces', who: ['harsh', 'm42', 'm43', 'm3'], what: 'AFS Global STEM Innovators', status: 'Landed', tint: '#1b7f86',
    intro: 'People from the chat were picked for the India cohort of AFS Global STEM Innovators. They had talked every day for weeks and had never been in the same room.',
    log: [
      { when: '13 June, 10:18 AM', head: 'Two days to go', real: 'corridor', lines: [['harsh', 'wait we are meeting up day after tmrw damn']], text: '' },
      { when: '17 June, 8:25 PM', head: 'Class by day', real: 'innovators', lines: [], text: 'Talks, projects and a model G20, on a university campus in the hills outside Pune.' },
      { when: '17 June, dinner', head: 'Cafeteria by night', real: 'canteen', lines: [['m42', 'Everyone is in cafeteria']], text: 'The most useful message of the week.' },
      { when: '21 June, 1:17 AM', head: 'Lights out, in theory', real: 'library', lines: [['m42', 'Someone kick these guys outta my room 💔']], text: '' },
      { when: '21 June', head: 'The talent show', real: 'seats', lines: [['m42', 'Sang so good in talent show that everyone ended up crying fr'], ['m43', 'Yaaa everyone cried for me to stop singing😂']], text: 'There are two versions of what happened. Both agree on the crying.' },
      { when: '22 June, 12:33 PM', head: 'The bus to the airport', real: 'track', lines: [['m42', 'Well we are on our way to the airport'], ['m43', 'I just wanna cry badlyy😭😭']], text: '' },
      { when: '29 June, 7:00 PM', head: 'What it was', real: 'dusk', lines: [['harsh', 'ngl we were friends online but offline made us genuinely cry when we were leaving']], text: '' },
    ], next: ['AFS Global STEM programs', 'https://afs.org/global-stem/'] },
  { id: 'indore', from: 'HOME', to: 'IDR', city: 'Indore', title: 'Hogwarts, with Indian architecture', who: ['m36'], what: 'G-Literati literature festival', status: 'Landed', tint: '#a3432f',
    intro: 'Valley of Words, AFS India and Daly College run a literature festival for school students. S. was selected in August and told the group in capital letters.',
    log: [
      { when: '8 August, 4:07 PM', head: 'Selected', real: 'literati', lines: [['m36', 'I AM GOING TO INDORE YALL!!'], ['m36', 'We are getting japan egypt and indore vlogsss']], text: '' },
      { when: '27 August, 7:34 PM', head: 'Packing', photo: 'wing', lines: [['m36', 'I LOST MY WATCH WHICH  I NEED FOR THE LITERATURE FEST IN INDORE FAAHHHH']], text: '' },
      { when: '1 September, 8:38 AM', head: 'Arrival', real: 'brick', lines: [['m36', 'BHAI THIS IS LITERAL HOGWARTS WITH INDIAN ARCHITECTURE']], text: '' },
      { when: '1 September, 5:12 PM', head: 'The signature', real: 'daly', lines: [['m36', 'I GOT MY BOOK SIGNED BY THE AUTHOR HERSELF OML']], text: 'The building lights up after dark. The capital letters stay on.' },
    ] },
  { id: 'japan', from: 'DEL', to: 'HND', city: 'Japan', title: 'One semester, and a lot of rejection emails', who: ['m5', 'm1', 'm39', 'm7', 'm12'], what: 'Asia Kakehashi Project', status: 'Departed', tint: '#b8407f',
    intro: 'The Asia Kakehashi Project sends high school students to live with a family in Japan and go to a Japanese school. Five members are finalists and scholars for 2026. Many more applied and did not get it.',
    log: [
      { when: '1 July, 6:13 PM', head: 'Hello, I am going to Japan', photo: 'japan', lines: [['m1', "This year I'll be going to Japan for a semester."], ['m24', 'WE ARE GETTING VLOGS FROM JAPAN AND EGYPT']], text: 'A new member introduces themselves. The chat does the rest.' },
      { when: '16 July, 8:09 PM', head: 'How hard is it?', photo: 'japan', lines: [['m5', "0.5% was this year's acceptance rate for AKP (India)."], ['m39', 'AKP rarer as hell!!']], text: 'An evening-long argument compares it with one of the hardest exams in the country.' },
      { when: '22 July, 4:40 PM', head: 'Meanwhile, the rejections', real: 'lake', lines: [['X', 'Finally received a Rejection mail for AKP+😭👍🏼🙏🏼🙌🏼'], ['m24', '*Friends trip to Japan*']], text: 'Nobody hides it. A few hours later they are planning to go anyway.' },
      { when: '17 August', head: 'Gate closed', photo: 'japan', lines: [], text: 'A. leaves for Japan and a host family. The answers about interviews and host families stay in the chat for the next applicants.' },
    ], next: ['Asia Kakehashi Project', 'https://www.afs.or.jp/asiakakehashi/'] },
  { id: 'letters', from: 'ESSAY', to: '???', city: 'Somewhere', title: 'Please stop me checking my inbox', who: ['m36'], what: 'UWC and FLEX Global', status: 'In air', tint: '#5b45cf',
    intro: 'Most of an application is waiting. S. applied to United World Colleges and FLEX Global in the same autumn, and the group waited too.',
    log: [
      { when: '7 September, 1:56 PM', head: 'Can someone read this?', real: 'palace', lines: [['m36', 'I have completed all of my essays for UWC can someone please read them and help me improve it!?']], text: 'K. does.' },
      { when: '6 October, 5:03 PM', head: 'Day 29', photo: 'bridge', lines: [['m36', 'Someone please tell me on how to not check my mail box for my UWC application']], text: '' },
      { when: '4 November, 10:11 PM', head: 'The email', real: 'sea', letter: ['uwc', 'Congratulations! You Have Been Shortlisted for the UWC India Entry 2027 Selections'], lines: [['m36', "didi thank you for reviewing my essays it wasn't possible without you 🫡"], ['m36', 'I AM SHAKING SO BAD']], text: '' },
      { when: '11 November', head: 'And another one', real: 'peaks', letter: ['flex', 'Congratulations!! We are writing this email to share that you have been shortlisted for Stage 2, Discovery Day, of the FLEX Global Program 2027-28.'], lines: [], text: 'Several members are through to the second stage of FLEX Global. This flight has not landed yet.' },
    ], next: ['United World Colleges', 'https://www.uwc.org/'] },
];
// What each member's photograph shows. `other` means it was taken by a member on another day, somewhere else.
export const shots = {
  stickers: 'Hack Club stickers on a laptop lid', passport: 'A passport with a boarding pass inside it', airport: 'The airport hall at night, lit pink and green', nightflight: 'City lights seen from the plane window at night',
  rooftops: 'A church dome between the rooftops of Cairo', welcome: 'A banner that says Welcome to Cairo', museum: 'A golden statue of a pharaoh in the museum hall', pyramid: 'A pyramid at Giza under a clear sky', sphinx: 'A hand held up so that it touches the nose of the Sphinx',
  campus: 'The painted wall of the GrEEK Campus', koshari: 'A bowl of koshari with chickpeas', cap: 'A cap with Arabic writing', lights: 'Strings of purple lights under a tent roof', delhi: 'The Hacktoberfest Teens Delhi screen',
  corridor: 'A stone corridor on the campus', innovators: 'A screen that says AFS Global STEM Innovators', canteen: 'The empty cafeteria at night', library: 'Shelves in the campus library', seats: 'Rows of empty seats in the auditorium', track: 'The running track under grey clouds',
  literati: 'The G-Literati welcome poster', brick: 'A red brick building with arches', daly: 'Daly College lit up after dark',
  dusk: 'An orange sunset behind trees', lake: 'A lake between green hills', palace: 'A hilltop building lit up at night', peaks: 'Snow on a row of mountains', sea: 'A red sunset over the sea',
};
export const other = ['dusk', 'lake', 'palace', 'peaks', 'sea'];
// Shorter hops. One card each.
// `pic` is a library photograph of the place, except where `real` names a member's own photograph.
export const hops = [
  { who: 'm33', place: 'Harvard MUN', what: 'Rising Star award, representing Peru', pic: 'boston', line: 'I was expecting the Best Delegate but the USA took it all😭' },
  { who: 'm38', place: 'Myongji University', what: 'Eight weeks of online language exchange with a student in Korea', pic: 'kr', letter: ['myongji', 'Congratulations, you have been selected for the Online Language Exchange Program.'] },
  { who: 'm27', place: "Queen's Commonwealth", what: 'Silver in the essay competition', pic: 'london' },
  { who: 'm33', place: 'John Locke Institute', what: 'Commended in the essay prize', pic: 'oxford' },
  { who: 'm38', place: 'AYIMUN', what: 'Accepted as a delegate in Kuala Lumpur', pic: 'my' },
  { who: 'm45', place: 'Girls Who Code', what: 'Pathways, seven weeks on the data science and AI track', pic: 'nyc' },
  { who: 'm36', place: 'THINK Global School', what: 'A school that travels. Through to the next stage', pic: 'wing' },
  { who: 'm44', place: 'Australia', what: 'Offers from several universities in Melbourne' },
  { who: 'm43', place: 'Model UN', what: 'Best Delegate, twice. Once as the United States' },
  { who: 'm33', place: 'MU20', what: 'Five rounds, 100 ambassadors, top 10 and a full scholarship' },
  { who: 'm28', place: 'YES Program', what: 'Discovery Day, along with other members' },
  { who: 'X', place: 'Creator of the Year', what: 'Top 100 in a public vote, with 2,581 votes' },
];
