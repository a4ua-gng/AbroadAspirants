// Pick a place, get a ticket from where you are, fly there, and see what is open to you.
import { $, $$, el, root, calm, header, day, left, scroll, JOIN } from './site.js';
import { places, starts, find } from './places.js';
import { open, locked } from './opps-open.js';
import { portals } from './portals.js';

const names = { hs: 'High school', ug: 'Undergraduate', ms: 'Masters', phd: 'PhD', grad: 'Graduates', any: 'Any level' };
const kinds = { scholarship: 'Scholarship', exchange: 'Exchange', research: 'Research program', competition: 'Competition', course: 'Course', volunteering: 'Volunteering', advice: 'Advice', board: 'Youth board', fellowship: 'Fellowship', summer: 'Summer program', conference: 'Conference', mun: 'Model UN', aid: 'University aid', school: 'School', hackathon: 'Hackathon', work: 'Work program', loan: 'Scholarship loan', award: 'Award' };
const money = { full: 'Fully funded', part: 'Partly funded', need: 'Need-based aid', free: 'Free', aid: 'Financial aid available', prize: 'Prizes', low: 'Small fee', paid: 'Paid entry' };
const rad = Math.PI / 180, apart = (a, b) => Math.round(6371 * 2 * Math.asin(Math.sqrt(Math.sin((b.lat - a.lat) * rad / 2) ** 2 + Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin((b.lon - a.lon) * rad / 2) ** 2)));
const clock = tz => new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: tz });
const state = { from: null, to: null, km: 0, near: false, stage: null, mode: 'desk' };
root.classList.add('ready'); header(y => y < innerHeight * .5 || state.mode === 'air');

/* ---------- the check-in desk ---------- */
const from = $('#from'), to = $('#to'), note = $('#note'), label = s => `${s.city} (${s.air})`;
$('#from-list').append(...starts.map(s => el('option', { value: label(s) }))); $('#to-list').append(...places.map(p => el('option', { value: p.name })));
const plain = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim().toLowerCase();
const startOf = t => { const q = plain(t); return q ? starts.find(s => plain(label(s)) === q || s.air.toLowerCase() === q || plain(s.city) === q) || starts.find(s => plain(s.city).startsWith(q)) || (places.find(p => plain(p.name) === q) && starts.find(s => s.air === places.find(p => plain(p.name) === q).air)) : null; };
let touched = false; from.addEventListener('input', () => { touched = true; });
function nearest(lat, lon) { return starts.reduce((a, b) => apart({ lat, lon }, b) < apart({ lat, lon }, a) ? b : a); }
// The server sees roughly which city a visit comes from. Nothing is stored and the browser is not asked for GPS.
async function locate() {
  try { const r = await fetch('api/where', { signal: AbortSignal.timeout(4000) }), w = await r.json(); if (Number.isFinite(w.lat) && Number.isFinite(w.lon)) { const s = nearest(w.lat, w.lon); return [s, `You look close to ${w.city || s.city}, so you fly from ${s.city}. Change it if that is wrong.`]; } } catch {}
  const zone = plain((Intl.DateTimeFormat().resolvedOptions().timeZone || '').split('/').pop().replace(/_/g, ' ')), old = { calcutta: 'delhi', kolkata: 'delhi', katmandu: 'kathmandu', saigon: 'ho chi minh city', rangoon: 'yangon' };
  const s = startOf(old[zone] || zone); return s ? [s, `Your clock says ${s.city} time, so you fly from ${s.city}. Change it if that is wrong.`] : [startOf('Delhi'), 'We could not find your city, so you fly from Delhi. Change it if that is wrong.'];
}
$('#quick').append(...['JP', 'US', 'UK', 'DE', 'KR', 'CA', 'FR', 'AU'].map(id => places.find(p => p.id === id)).map(p => { const a = el('a', { href: `?to=${p.id}` }, p.name); a.addEventListener('click', e => { e.preventDefault(); book(p); }); return a; }));
$('#book').addEventListener('submit', e => { e.preventDefault(); const hit = find(to.value)[0]; if (!hit || !to.value.trim()) return complain(to, `We have no route to "${to.value.trim()}" yet. Try a country such as Japan or Germany.`); book(hit); });
function complain(field, text) { note.textContent = text; note.classList.add('bad'); field.focus(); }

function book(place) {
  const s = startOf(from.value); if (!s) return complain(from, `We do not know an airport called "${from.value}". Try the nearest big city.`);
  note.classList.remove('bad'); Object.assign(state, { from: s, to: place, km: apart(s, place), mode: 'ticket' }); state.near = state.km < 80;
  history.replaceState(null, '', `?to=${place.id}`); to.value = place.name; from.value = label(s);
  const mins = Math.round((state.km / 860 * 60 + 30) / 5) * 5;
  $('#t-from').textContent = s.air; $('#t-from-city').textContent = s.city; $('#t-to').textContent = place.air; $('#t-to-city').textContent = innerWidth < 620 || place.city === place.name ? place.city : `${place.city}, ${place.name}`;
  $('#t-date').textContent = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }); $('#t-km').textContent = `${state.km.toLocaleString('en-GB')} km`; $('#t-time').textContent = state.near ? 'None' : `${Math.floor(mins / 60)} h ${mins % 60} min`;
  $('#hud-from').textContent = s.air; $('#hud-to').textContent = place.air; $('#w-title').textContent = place.sight.replace(/^the /, 'The '); state.mins = mins;
  $('#counter').hidden = true; const t = $('#ticket'); t.classList.remove('torn'); $('#printed').hidden = false; t.style.animation = 'none'; void t.offsetWidth; t.style.animation = ''; $('#board').textContent = state.near ? 'You are already here. Step out' : 'Board flight';
  $('#air').hidden = $('#land').hidden = true; arrivals(); state.stage?.pick(s, place); scrollTo(0, 0); $('#board').focus({ preventScroll: true });
}
$('#again').addEventListener('click', () => { state.mode = 'desk'; $('#printed').hidden = true; $('#counter').hidden = false; $('#air').hidden = $('#land').hidden = true; state.stage?.clear(); history.replaceState(null, '', location.pathname); to.value = ''; to.focus(); });
const who = $('#name'); who.value = localStorage.getItem('aa-name') || ''; who.addEventListener('input', () => localStorage.setItem('aa-name', who.value));

/* ---------- boarding and the flight ---------- */
const air = $('#air'), land = $('#land'), auto = $('#auto'), call = $('#call'), welcome = $('#welcome'), bar = $('#hud-bar'); let pilot = 0;
$('#board').addEventListener('click', () => {
  $('#ticket').classList.add('torn'); land.hidden = false;
  if (state.near || !state.stage) return setTimeout(() => land.scrollIntoView({ behavior: calm ? 'auto' : 'smooth' }), calm ? 0 : 600);
  air.hidden = false; state.mode = 'air'; said = ''; state.stage.photo(state.to.photo); setTimeout(() => { scroll.lenis?.resize(); autopilot(true); }, 650);
});
// The page scrolls itself. Any wheel, touch or key hands the controls back.
function autopilot(on) {
  pilot = on ? performance.now() : 0; auto.textContent = on ? 'Pause autopilot' : 'Resume autopilot'; if (!on) return;
  let last = pilot; const mine = pilot, end = air.offsetTop + air.offsetHeight - innerHeight, speed = (end - innerHeight * .1) / 24; let y = Math.max(scrollY, 1);
  scroll.lenis?.stop();
  (function go(now) { if (pilot !== mine) { scroll.lenis?.start(); return; } const dt = Math.min(.05, (now - last) / 1000 || 0); last = now; y += speed * dt * Math.min(1, (now - mine) / 1500); if (y >= end) { scrollTo(0, end); scroll.lenis?.start(); return autopilot(false); } scrollTo(0, y); requestAnimationFrame(go); })(performance.now());
}
auto.addEventListener('click', () => autopilot(!pilot));
for (const e of ['wheel', 'touchstart', 'keydown']) addEventListener(e, ev => { if (pilot && !ev.target.closest?.('.pilot')) autopilot(false); }, { passive: true });
$('#skip').addEventListener('click', e => { e.preventDefault(); autopilot(false); scroll.lenis?.start(); scroll.lenis ? scroll.lenis.scrollTo(land, { immediate: true }) : land.scrollIntoView(); });
let said = '';
const lines = () => { const { from: a, to: b, km, mins } = state; return [[0, ''], [.055, `This is flight 343 from ${a.city} to ${b.city}.`], [.14, `${km.toLocaleString('en-GB')} km to go. About ${Math.max(1, Math.round(mins / 60))} ${Math.round(mins / 60) > 1 ? 'hours' : 'hour'} in a real one, less than a minute in this one.`], [.36, `It is ${clock(b.tz)} in ${b.city} right now.`], [.56, `${counts().total} opportunities are waiting in ${b.id === 'US' || b.id === 'UK' || b.id === 'NL' || b.id === 'AE' ? 'the ' : ''}${b.name}, or open to you from anywhere.`], [.74, 'Seat upright, tray table up. We are going down through the clouds.'], [.86, '']]; };
function onAir(p, u, alt) {
  const line = lines().filter(l => p >= l[0]).pop()[1]; if (line !== said) { said = line; call.style.opacity = 0; setTimeout(() => { call.textContent = said; call.style.opacity = said ? 1 : 0; }, said ? 380 : 0); }
  bar.style.transform = `scaleX(${u.toFixed(4)})`; $('#hud-phase').textContent = u >= 1 ? 'Landed' : u < .12 ? 'Take-off' : u > .82 ? 'Descent' : 'Cruise'; $('#hud-alt').textContent = u >= 1 ? clock(state.to.tz) : `${(Math.round(alt * 113) * 100).toLocaleString('en-GB')} m`;
  $('.air-view').classList.toggle('cloud', p > .785 && p < .915);
  const w = Math.min(1, Math.max(0, (p - .9) / .06)); welcome.style.opacity = w; welcome.style.visibility = w ? 'visible' : 'hidden'; welcome.style.transform = `translateY(${(1 - w) * 40}px)`; $('#w-line').textContent = `Welcome to ${state.to.id === 'US' || state.to.id === 'UK' || state.to.id === 'NL' || state.to.id === 'AE' ? 'the ' : ''}${state.to.name}${who.value.trim() ? ', ' + who.value.trim() : ''}. Local time in ${state.to.city} is ${clock(state.to.tz)}.`;
}

/* ---------- what is open to you ---------- */
let level = ''; try { level = localStorage.getItem('aa-level') || ''; } catch { /* private window */ } const fits = o => !level || o.level.includes(level) || o.level.includes('any') || (level === 'ms' && o.level.includes('grad')), fresh = o => !o.date || left(o.date) >= 0;
const pickOpp = to => ({ open: open.filter(o => o.to === to && fresh(o) && fits(o)), shut: locked.filter(o => o.to === to && fresh(o) && fits(o)) });
const counts = (at = '') => { const keep = level; level = at; const a = pickOpp(state.to.id), b = pickOpp('XX'); level = keep; return { here: a.open.length + a.shut.length, total: a.open.length + a.shut.length + b.open.length + b.shut.length }; };
const levels = o => o.level.map(l => names[l]).join(', '), when = o => o.date ? `Closes ${day(o.date)}` : 'Check the official page for this year\'s dates';
const card = o => el('a', { className: 'opp', href: o.url, target: '_blank', rel: 'noopener' }, el('strong', {}, o.name), el('span', { className: 'by' }, `${o.by}. ${kinds[o.type]}`), el('span', { className: 'is' }, `${o.what}.${o.note ? ` ${o.note}.` : ''}`), el('span', { className: 'facts' }, `${money[o.fund]}. ${levels(o)}`, el('span', {}, when(o))));
const lock = () => { const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('aria-hidden', 'true'); const d = document.createElementNS('http://www.w3.org/2000/svg', 'path'); d.setAttribute('fill', 'currentColor'); d.setAttribute('d', 'M7 10V7a5 5 0 0 1 10 0v3h1a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2zm2 0h6V7a3 3 0 0 0-6 0z'); s.append(d); return s; };
const shut = o => el('li', { className: 'shut-card' }, lock(), el('i', { style: `width:${Math.min(80, 26 + o.len * 1.6)}%` }), el('i', { style: 'width:88%' }), el('b', {}, `${kinds[o.type]}. ${money[o.fund]}`), el('span', {}, `${levels(o)}. ${o.date ? `Closes ${day(o.date)}` : 'Name and link in the group'}`));
function group(title, { open: a, shut: b }, place) {
  if (!a.length && !b.length) return null; const shown = b.slice(0, 6), rest = b.length;
  return el('section', { className: 'group' }, el('h3', {}, title), a.length ? el('div', { className: 'opens' }, a.map(card)) : null,
    rest ? el('div', { className: 'vault' }, el('ul', { className: 'shuts' }, shown.map(shut)), el('div', { className: 'unlock' }, el('p', {}, `${rest} more ${rest === 1 ? 'is' : 'are'} locked${place}. ${rest === 1 ? 'Its name and link are' : 'Their names and links are'} in the group.`), el('a', { className: 'btn', href: JOIN, target: '_blank', rel: 'noopener' }, 'Join the group to unlock'))) : null);
}
function arrivals() {
  const p = state.to, c = counts(level), the = ['US', 'UK', 'NL', 'AE'].includes(p.id) ? 'the ' : '';
  $('#l-title').textContent = `${c.total} ${c.total === 1 ? 'way' : 'ways'} to start${level ? ` for ${({ hs: 'school students', ug: "a bachelor's", ms: "a master's", phd: 'a PhD' })[level]}` : ''}.`; $('#l-line').textContent = `${c.here} in ${the}${p.name}, and ${c.total - c.here} more you can enter from anywhere. The well-known ones are open below. Members share the names of the rest in the group, with what applying was like.`;
  const keep = level, usable = ['hs', 'ug', 'ms', 'phd'];
  $('#levels').replaceChildren(...[['', 'Show all'], ...usable.map(k => [k, names[k]])].map(([k, n]) => { const b = el('button', { type: 'button', 'aria-pressed': String(k === level) }, n); b.addEventListener('click', () => { level = k; try { localStorage.setItem('aa-level', k); } catch { /* private window */ } arrivals(); $$('#levels button').find(x => x.textContent === n).focus(); }); return b; }));
  const here = pickOpp(p.id), any = pickOpp('XX'), portal = portals[p.id];
  $('#cards').replaceChildren(...[
    group(`In ${the}${p.name}`, here, ` in ${the}${p.name}`) || el('p', { className: 'group' }, `Nothing at this level in ${the}${p.name} on our list yet. Ask in the group.`),
    group('From anywhere', any, ''),
    portal && el('p', { className: 'portal' }, `Looking for every university and course in ${the}${p.name}? Search the official portal: `, el('a', { href: portal, target: '_blank', rel: 'noopener' }, new URL(portal).hostname.replace('www.', '')), '.'),
    el('p', { className: 'next' }, Object.assign(el('button', { type: 'button', className: 'btn' }, 'Fly somewhere else'), { onclick: () => { scroll.lenis?.scrollTo(0, { immediate: true }); $('#again').click(); } }), Object.assign(el('button', { type: 'button', className: 'link' }, 'Copy this route for a friend'), { onclick: async e => { try { await navigator.clipboard.writeText(location.href); e.target.textContent = 'Copied'; } catch { e.target.textContent = location.href; } } })),
  ].filter(Boolean)); level = keep; scroll.lenis?.resize();
}

/* ---------- the ticket as a picture ---------- */
$('#save').addEventListener('click', async () => {
  const pic = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; }), [logo, qr] = await Promise.all([pic('assets/brand/logo.webp'), pic('assets/brand/join-qr.svg')]);
  const W = 1800, H = 760, c = el('canvas', { width: W, height: H }), g = c.getContext('2d'), t = (s, x, y, f, a = 'left', col = '#09090f') => { g.font = f; g.textAlign = a; g.fillStyle = col; g.fillText(s, x, y); }, grad = g.createLinearGradient(0, 0, W, H); [['#c850c0', 0], ['#8b5cf6', .3], ['#4776e6', .6], ['#06b6d4', 1]].forEach(([k, o]) => grad.addColorStop(o, k));
  g.fillStyle = grad; g.fillRect(0, 0, W, H); g.fillStyle = '#fff'; g.beginPath(); g.roundRect(50, 50, W - 100, H - 100, 44); g.fill(); g.globalCompositeOperation = 'destination-out'; for (const y of [50, H - 50]) { g.beginPath(); g.arc(1340, y, 26, 0, 7); g.fill(); } g.globalCompositeOperation = 'destination-over'; g.fillStyle = grad; g.fillRect(0, 0, W, H); g.globalCompositeOperation = 'source-over';
  g.setLineDash([2, 13]); g.lineCap = 'round'; g.lineWidth = 6; g.strokeStyle = '#09090f55'; g.beginPath(); g.moveTo(1340, 96); g.lineTo(1340, H - 96); g.stroke(); g.drawImage(logo, 100, 88, 92, 100); t('Abroad Aspirants', 214, 152, '700 38px Syne'); t('Boarding pass', 1280, 150, '500 32px Outfit', 'right');
  t(state.from.air, 96, 372, '800 178px Syne'); t(state.to.air, 1284, 372, '800 178px Syne', 'right'); t(state.from.city, 104, 428, '500 34px Outfit'); t($('#t-to-city').textContent, 1280, 428, '500 34px Outfit', 'right'); g.lineWidth = 7; g.strokeStyle = grad; g.beginPath(); g.moveTo(590, 330); g.quadraticCurveTo(690, 215, 790, 330); g.stroke(); g.setLineDash([]);
  g.font = '600 36px Outfit'; let x = 104; [['Passenger', who.value.trim() || 'Future student'], ['Flight', '343'], ['Seat', '11A'], ['Date', $('#t-date').textContent], ['Distance', $('#t-km').textContent]].forEach(([a, b]) => { t(a, x, 560, '400 26px Outfit', 'left', '#544a6e'); g.font = '600 36px Outfit'; while (g.measureText(b).width > 440) b = b.slice(0, -2) + '…'; t(b, x, 610, '600 36px Outfit'); x += Math.max(g.measureText(b).width, 90) + 56; });
  g.drawImage(qr, 1410, 170, 290, 290); t('Scan to join the crew', 1555, 520, '600 28px Outfit', 'center'); const blob = await new Promise(r => c.toBlob(r, 'image/png')), a = el('a', { href: URL.createObjectURL(blob), download: `abroad-aspirants-${state.from.air}-${state.to.air}.png` }); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
});

/* ---------- start ---------- */
const asked = new URLSearchParams(location.search).get('to') || '';
if (calm) root.classList.add('flat'); else import('./globe.js').then(m => m.startGlobe({ canvas: $('#stage'), state, onAir, tip: $('#tip'), onPick: book })).then(g => { state.stage = window.aaGlobe = g; requestAnimationFrame(() => requestAnimationFrame(() => root.classList.add('turning'))); if (state.mode !== 'desk') { g.pick(state.from, state.to); } }).catch(e => { console.warn('3D unavailable:', e.message); root.classList.add('flat'); });
locate().then(([s, text]) => { if (!touched) { from.value = label(s); note.textContent = text; state.stage?.home(s); state.here = s; } else note.textContent = ''; const hit = asked && (places.find(p => p.id === asked.toUpperCase()) || find(asked)[0]); if (hit) book(hit); else if (asked) complain(to, `We have no route to "${asked}" yet. Try a country such as Japan or Germany.`); });
