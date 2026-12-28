import { $, $$, el, root, calm, step, header, measured, onSight, day, left, scroll, flap } from './site.js';
import { people, chats, deadlines, yearly, wins, reviews, hours, team } from './data.js';
import { lore } from './lore-data.js';
import { places } from './places.js';
import { open, locked } from './opps-open.js';
import { documents } from './templates.js';

const names = who => who.map(w => people[w]).join(', ');

/* ---------- where to ---------- */
const total = open.length + locked.length, lands = new Set([...open, ...locked].map(o => o.to).filter(x => x !== 'XX')).size;
$('#count').textContent = `${total} opportunities in ${lands} countries so far. Pick one. We find where you are, print your ticket and fly you there.`;
$('#dests').append(...places.map(p => el('option', { value: p.name })));
$('#quick').append(...['JP', 'US', 'UK', 'DE', 'KR', 'CA'].map(id => places.find(p => p.id === id)).map(p => el('a', { href: `fly?to=${p.id}` }, p.name)));

/* ---------- the departures board: every letter is a flap ---------- */
const short = d => new Date(d + 'T12:00').toLocaleDateString('en-GB', { day: '2-digit', month: 'short' }).toUpperCase().replace('SEPT', 'SEP');
const rows = [...deadlines, ...locked.filter(o => o.date).map(o => ({ date: o.date, hidden: o }))].filter(d => left(d.date) >= 0).sort((a, b) => a.date.localeCompare(b.date));
$('#deadlines').append(...rows.map((d, i) => {
  const n = left(d.date), status = n ? `${n} ${n === 1 ? 'day' : 'days'}` : 'Today', where = d.hidden && places.find(p => p.id === d.hidden.to)?.name;
  return el('div', { className: d.hidden ? 'row shut' : 'row', role: 'row' },
    el('span', { className: 'when', role: 'cell' }, el('span', { className: 'sr' }, day(d.date)), flap(short(d.date), i)),
    d.hidden ? el('span', { className: 'what', role: 'cell' }, el('strong', { className: 'blur', 'aria-hidden': 'true' }, 'x'.repeat(Math.min(22, d.hidden.len))), el('small', {}, `${where || 'Open from anywhere'}. Named in the group.`)) : el('span', { className: 'what', role: 'cell' }, el('strong', {}, el('a', { href: d.url, target: '_blank', rel: 'noopener' }, d.name)), el('small', {}, `${d.by}. ${d.what}.`)),
    el('span', { className: 'cost', role: 'cell' }, d.hidden ? 'In the group' : d.cost), el('span', { className: `left${n < 8 ? ' soon' : ''}`, role: 'cell' }, el('span', { className: 'sr' }, status), flap(status.toUpperCase(), i)));
}));
if (!rows.length) $('#deadlines').append(el('p', { className: 'none' }, 'No dated deadlines right now. New ones go up in the group first.'));
onSight($$('.row'));
$('#yearly').append(...yearly.map(([n, w, url]) => el('li', {}, el('a', { href: url, target: '_blank', rel: 'noopener' }, n, el('span', {}, w)))));
$('#templates').append(...documents.map(d => { const b = el('button', { type: 'button', title: d.desc }, d.short); b.setAttribute('aria-label', `Copy the ${d.title} template`);
  b.addEventListener('click', async () => { let ok = true; try { await navigator.clipboard.writeText(d.text); } catch { ok = false; } b.textContent = ok ? 'Copied' : 'Copy blocked'; $('#copied').textContent = ok ? `${d.title} copied` : 'The browser blocked copying'; setTimeout(() => { b.textContent = d.short; }, 1600); });
  return el('li', {}, b); }));
const rows24 = wins.map(w => { const inside = [el('strong', {}, w.place), el('span', {}, w.what, el('br'), el('em', {}, w.detail)), el('b', {}, names(w.who), w.story && el('i', {}, 'Read the log'))]; const li = el('li', {}, w.story ? el('a', { href: `stories#${w.story}` }, inside) : el('div', {}, inside)); li.dataset.kind = w.kind; return li; });
$('#roll').append(...rows24, el('li', { className: 'yours' }, el('a', { href: 'fly' }, el('strong', {}, 'You'), el('span', {}, 'You can be here next', el('br'), el('em', {}, 'Pick a destination and start')), el('b', {}, 'Your name'))));
// The counts are the filter: press one to see only those.
const KINDS = [['all', 'results so far'], ['went', 'went there'], ['won', 'won a prize'], ['next', 'got in or got through']];
$('#tally').append(...KINDS.map(([k, label]) => { const n = k === 'all' ? wins.length : wins.filter(w => w.kind === k).length, b = el('button', { type: 'button' }, el('b', {}, String(n)), ` ${label}`); b.setAttribute('aria-pressed', String(k === 'all'));
  b.addEventListener('click', () => { $$('#tally button').forEach(x => x.setAttribute('aria-pressed', String(x === b))); const list = $('#roll'), show = () => rows24.forEach(r => { r.hidden = k !== 'all' && r.dataset.kind !== k; }); if (calm) show(); else { list.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 110, fill: 'forwards' }).finished.then(a => { show(); a.cancel(); list.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 260, easing: 'cubic-bezier(.2,.9,.25,1)' }); }); } }); return b; }));
$('#quotes').append(...reviews.map(([who, text, emoji], i) => el('li', {}, Object.assign(el('span', { className: 'ava', style: `--i:${i}` }, people[who][0]), { title: people[who] }), el('div', { className: 'bub' }, el('p', {}, text), el('span', { className: 'em', 'aria-hidden': 'true' }, emoji)))));
$('#pings').append(...chats[0].messages.slice(0, 4).map(([who, text, time], i) => el('li', { style: `--i:${i}` }, el('b', {}, people[who]), text, el('time', {}, time))));
$('#tease-line').textContent = 'Our own lore: how strangers in a group chat became friends, and what they said on the way. Everyone can come in.';
$('#tease').append(...['martian', 'dosa', 'last-day'].map(id => lore.find(l => l.id === id)).map(l => el('li', {}, el('a', { href: `lore#${l.id}` }, el('h3', {}, l.title), ...l.lines.slice(0, 2).map(([who, t]) => el('span', { className: 'line' }, el('b', {}, people[who]), t))))));
$('#team-list').append(...team.map((m, i) => el('li', { style: `--i:${i}` }, el('span', {}, m.role), el('strong', {}, people[m.id]))));

/* ---------- the 24 hour dial ---------- */
{ const svg = $('#dial'), NS = 'http://www.w3.org/2000/svg', max = Math.max(...hours), make = (t, a, text) => { const n = document.createElementNS(NS, t); for (const k in a) n.setAttribute(k, a[k]); if (text) n.textContent = text; return n; };
  const hour = h => `${h % 12 || 12}${h < 12 ? 'am' : 'pm'}`, big = make('text', { x: 300, y: 306, 'font-size': 58, 'font-weight': 700 }), sub = make('text', { x: 300, y: 340, class: 'hr' });
  const show = h => { big.textContent = hour(h); sub.textContent = `${hours[h].toLocaleString('en-GB')} messages`; bars.forEach((b, i) => b.classList.toggle('on', i === h)); };
  const g = make('linearGradient', { id: 'dg', gradientUnits: 'userSpaceOnUse', x1: 0, y1: 0, x2: 0, y2: -270 }); g.append(make('stop', { offset: '.42', 'stop-color': '#4776e6' }), make('stop', { offset: '.7', 'stop-color': '#8b5cf6' }), make('stop', { offset: 1, 'stop-color': '#c850c0' })); svg.append(g);
  const bars = hours.map((v, h) => { const len = 8 + v / max * 142, rot = `translate(300 300) rotate(${h * 15})`; const b = make('rect', { class: 'bar', x: -11, y: -(118 + len), width: 22, height: len, rx: 8, fill: 'url(#dg)', transform: rot }), hit = make('rect', { x: -19, y: -285, width: 38, height: 190, fill: 'transparent', transform: rot }); hit.addEventListener('pointerenter', () => show(h)); svg.append(b, hit); return b; });
  svg.append(big, sub); svg.addEventListener('pointerleave', () => show(22)); show(22); }

/* ---------- the flight ---------- */
const hallSay = $('.hall-say'), hallEl = $('.hall'), filmEl = $('.film'), says = $$('.say').map(n => ({ n, on: n.dataset.on.split(',').map(Number) })), hud = $('#hud'), bar = $('#hud-bar');
const spans = measured(() => ({ film: filmEl.offsetTop + filmEl.offsetHeight, hall: hallEl.offsetTop, end: hallEl.offsetTop + hallEl.offsetHeight }));
header(y => { const s = spans(); return y < innerHeight * .4 || y < s.film - innerHeight || (y > s.hall - 80 && y < s.end - innerHeight); });
addEventListener('scroll', () => { if (!root.classList.contains('still')) hallSay.style.opacity = 1 - step(0, .32, (scrollY - spans().hall) / innerHeight); }, { passive: true });
says.forEach(({ n }) => n.style.setProperty('--photo', `url(${new URL(`assets/photo/${n.dataset.photo}.webp`, location.href)})`));

let hudKey = '';
function onFilm(t, leg, cloudy) {
  for (const { n, on: [a, b, c, d] } of says) { const inn = step(a, b, t), out = step(c, d, t), o = inn * (1 - out); n.style.opacity = o; n.style.visibility = o > .01 ? 'visible' : 'hidden'; n.style.transform = `translateY(${((1 - inn) * 46 - out * 46).toFixed(1)}px)`; n.classList.toggle('on', o > .3); }
  hud.classList.toggle('on', !!leg); hud.classList.toggle('dark', cloudy); if (!leg) return;
  const key = leg.from.air + leg.to.air; if (key !== hudKey) { hudKey = key; $('#hud-from').textContent = leg.from.air; $('#hud-to').textContent = leg.to.air; }
  bar.style.transform = `scaleX(${leg.u.toFixed(4)})`;
  const phase = leg.landed ? `Landed in ${leg.to.city}` : leg.u < .16 ? 'Take-off' : leg.u > .8 ? 'Descent' : 'Cruise', alt = leg.landed ? `${leg.km.toLocaleString('en-GB')} km flown` : `${(Math.round(leg.climb * 113) * 100).toLocaleString('en-GB')} m`;
  $('#hud-phase').textContent = phase; $('#hud-alt').textContent = alt;
}

/* ---------- the opening ---------- */
const preface = $('#preface'), seen = sessionStorage.getItem('aa-opened') || location.hash || scrollY > 200, began = performance.now();
function lift(stage) { root.classList.add('ready'); stage?.open(); if (seen) stage?.skip(); preface.classList.add('gone'); setTimeout(() => preface.remove(), 1400); sessionStorage.setItem('aa-opened', '1'); }
function still() { root.classList.add('still'); hallSay.style.opacity = ''; lift(); }
if (seen) preface.classList.add('quick');
if (calm) still(); else import('./stage.js').then(m => { let api = null, set = false; const go = () => { if (api && set) { const wait = seen ? 0 : Math.max(0, 3000 - (performance.now() - began)), t = setTimeout(() => lift(api), wait); for (const e of ['wheel', 'pointerdown', 'keydown', 'touchmove']) addEventListener(e, () => { clearTimeout(t); if (preface.isConnected && !preface.classList.contains('gone')) lift(api); }, { once: true, passive: true }); } };
  return m.startStage({ canvas: $('#stage'), onFilm, onReady: () => { set = true; go(); } }).then(a => { api = window.aaStage = a; go(); }); }).catch(e => { console.warn('3D unavailable:', e.message); still(); });
