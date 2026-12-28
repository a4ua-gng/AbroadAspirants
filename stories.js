// Flight logs: one aeroplane window per trip, and the log beside it. The photograph in the window follows the log.
import { $, $$, el, root, calm, header, measured, onSight, flap, pane, scroll } from './site.js';
import { people } from './data.js';
import { stories, hops, shots, other } from './stories-data.js';

const names = who => who.map(w => people[w]).join(', '), src = l => l.real ? `assets/real/${l.real}.webp` : `assets/photo/${l.photo}-m.webp`;
const LIBRARY = { japan: 'Kyoto, Japan', wing: 'a wing over clouds', bridge: 'Westminster Bridge, London' }, whole = ['innovators', 'literati'];
const caption = l => l.photo ? `Library photo of ${LIBRARY[l.photo]}` : other.includes(l.real) ? "Out of another member's window" : 'Photo by a member';
root.classList.add('ready'); const hero = $('.log-top'); const heroEnd = measured(() => hero.offsetHeight - 90); header(y => y < heroEnd());

/* ---------- the board ---------- */
$('#board').replaceChildren(...stories.map((s, i) => el('a', { className: 'trip-row', href: `#${s.id}` },
  el('span', { className: 'way' }, el('span', { className: 'sr' }, `${s.from} to ${s.to}`), flap(s.from, i), el('i', { className: 'arrow', 'aria-hidden': 'true' }), flap(s.to, i)),
  el('span', { className: 'what' }, el('strong', {}, s.title), el('small', {}, `${s.what}. ${names(s.who)}`)),
  el('span', { className: 'left' }, el('span', { className: 'sr' }, s.status), flap(s.status.toUpperCase(), i)))));
onSight($$('.trip-row'), null, '0px');

/* ---------- the trips ---------- */
const bubble = ([who, text]) => el('span', { className: 'line' }, el('b', {}, people[who]), text);
const letter = ([file, text]) => el('span', { className: 'letter' }, el('img', { src: `assets/real/${file}.webp`, alt: `From the email: ${text}`, loading: 'lazy' }));
const trips = stories.map(s => {
  const pics = []; s.log.forEach((l, i) => { l.pic = pics.findIndex(p => src(p) === src(l)); if (l.pic < 0) { l.pic = pics.length; pics.push(l); } });
  const win = pane(null), glass = win.firstChild, cap = el('p', { className: 'cap' }), shade = el('i', { className: 'shade', 'aria-hidden': 'true' });
  const imgs = pics.map((p, i) => { const n = el('img', { src: src(p), alt: p.real ? shots[p.real] : `Library photo of ${LIBRARY[p.photo]}`, loading: 'lazy', decoding: 'async' }); if (whole.includes(p.real)) { n.classList.add('whole'); n.style.setProperty('--pic', `url(${new URL(src(p), location.href)})`); } return n; });
  glass.append(...imgs, shade);
  const items = s.log.map(l => el('li', {}, el('time', {}, l.when), el('h3', {}, l.head), l.letter && letter(l.letter), l.lines.map(bubble), l.text && el('p', {}, l.text)));
  const list = el('ol', { className: 'log' }, items), box = el('section', { className: 'trip', id: s.id, style: `--tint:${s.tint}` }, el('div', { className: 'wrap' },
    el('div', { className: 'trip-head' }, el('p', { className: 'route', 'aria-hidden': 'true' }, s.from, el('i', { className: 'arrow' }), s.to), el('h2', {}, s.title), el('p', { className: 'intro' }, s.intro)),
    el('div', { className: 'cabin' }, el('div', { className: 'seat' }, win, cap), list),
    s.next && el('p', { className: 'next' }, 'Want this trip? ', el('a', { href: s.next[1], target: '_blank', rel: 'noopener' }, s.next[0]))));
  let now = -1; const set = i => { if (i === now) return; now = i; const l = s.log[i]; imgs.forEach((n, k) => { n.classList.toggle('on', k === l.pic); if (k === l.pic || k === l.pic + 1) n.loading = 'eager'; }); cap.textContent = caption(l); items.forEach((n, k) => { n.classList.toggle('now', k === i); n.classList.toggle('been', k < i); }); };
  set(0); return { box, list, items, set };
});
$('#trips').replaceChildren(...trips.map(t => t.box));
onSight(trips.map(t => t.box.querySelector('.pane')), null, '0px 0px -30% 0px');
// The entry at the reading line decides what is behind the glass, and the plane beside the list keeps up with it.
// Positions are measured when the layout changes, never while the page is moving.
let queued = false, marks = [];
function survey() { const y = scrollY; marks = trips.map(t => { const r = t.list.getBoundingClientRect(); return { t, top: r.top + y, h: r.height, items: t.items.map(n => n.getBoundingClientRect().top + y), p: -1 }; }); read(); }
function read() { queued = false; const line = scrollY + innerHeight * (innerWidth > 820 ? .52 : .68);
  for (const m of marks) { if (m.top + m.h < scrollY - 200 || m.top > scrollY + innerHeight + 200) continue;
    let i = 0; m.items.forEach((y, k) => { if (y <= line) i = k; }); m.t.set(i); const p = Math.min(1, Math.max(0, (line - m.top) / m.h)); if (Math.abs(p - m.p) > .0004) { m.p = p; m.t.list.style.setProperty('--p', p.toFixed(4)); } } }
const ask = () => { if (!queued) { queued = true; requestAnimationFrame(read); } }; addEventListener('scroll', ask, { passive: true }); new ResizeObserver(survey).observe(document.body); survey();

/* ---------- the short hops ---------- */
$('#hops').replaceChildren(...hops.map(h => el('li', { className: h.pic ? 'has-pic' : '' }, h.pic && el('img', { className: 'hop-pic', src: `assets/photo/${h.pic}-m.webp`, alt: '', loading: 'lazy', decoding: 'async' }), el('span', { className: 'stub' }, people[h.who]), el('h3', {}, h.place), el('p', {}, `${h.what}.`), h.letter && letter(h.letter), h.line && bubble([h.who, h.line]))));

/* ---------- the empty window ---------- */
const lift = $('#lift'), empty = $('#empty'); lift.addEventListener('click', () => { const up = empty.classList.toggle('up'); lift.setAttribute('aria-pressed', String(up)); lift.textContent = up ? 'Lower the shade' : 'Raise the shade'; });

/* ---------- everybody, on a globe ---------- */
// The section takes its full height at once, so nothing below it moves when the 3D is ready. A phone on its side is too low for it and gets the picture and the words.
const people3d = $('.crowd'), tests = document.createElement('canvas'), can = !calm && innerHeight >= 560 && tests.getContext('webgl2');
if (can) {
  tests.width = tests.height = 1; can.getExtension('WEBGL_lose_context')?.loseContext(); people3d.classList.add('live'); const stages = $$('.crowd-say'), at = measured(() => { const r = people3d.getBoundingClientRect(); return { top: r.top + scrollY, run: Math.max(1, r.height - innerHeight) }; });
  // Until the globe is there, the words still follow the scroll.
  const words = () => { const p = (scrollY - at().top) / at().run, s = p < .25 ? 0 : p < .48 ? 1 : p < .82 ? 2 : 3; stages.forEach((n, i) => { n.classList.toggle('on', i === s); n.inert = i !== s; }); }; $('.land-card').classList.add('on'); addEventListener('scroll', words, { passive: true }); words(); document.addEventListener('globe', () => removeEventListener('scroll', words), { once: true });
  // The 3D is only fetched when somebody is on the page and the first screen is done.
  const go = () => import('./crowd.js').then(m => m.startCrowd($('#crowd'))).catch(e => console.warn('The globe did not start.', e)); 'requestIdleCallback' in window ? requestIdleCallback(go, { timeout: 1500 }) : setTimeout(go, 600);
}

// The trips are written by this script, so a link to one of them has to be followed here. Somebody who reloads or comes back keeps their place.
const kept = ['reload', 'back_forward'].includes(performance.getEntriesByType('navigation')[0]?.type), wanted = !kept && location.hash.length > 1 && document.getElementById(location.hash.slice(1));
if (wanted) document.fonts.ready.then(() => setTimeout(() => { const y = wanted.getBoundingClientRect().top + scrollY; scroll.lenis ? scroll.lenis.scrollTo(y, { immediate: true }) : scrollTo(0, y); }, 120));
