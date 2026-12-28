// The Black Box. The page is complete without this: it adds the arrows, dragging, votes, the speakers and the random entry.
import { $, $$, el, root, calm, header, scroll } from './site.js';
import { perDay } from './lore-data.js';

const bb = $('.bb'); root.classList.add('ready'); header(() => false); document.body.classList.toggle('no-speech', !window.speechSynthesis); root.classList.toggle('js', true);
const go = (y, now) => scroll.lenis ? scroll.lenis.scrollTo(y, now ? { immediate: true } : { duration: 1.2 }) : scrollTo({ top: y, behavior: now || calm ? 'auto' : 'smooth' });

/* ---------- the recorder opens: a film of pictures that the scroll plays ---------- */
// Pictures are unpacked away from the page's own thread, and only the ones near the current place are kept.
(function film() {
  const canvas = $('#film'), small = matchMedia('(max-width: 820px)').matches, N = small ? 36 : 44, /* the pictures after these are blank white */ dir = small ? 'assets/lore/film-m/' : 'assets/lore/film/';
  if (calm || !window.createImageBitmap || navigator.connection?.saveData || !CSS.supports('animation-timeline', 'view()')) return;
  const ctx = canvas.getContext('2d'), files = [], ready = new Map(), busy = new Set(); [canvas.width, canvas.height] = small ? [600, 1080] : [1280, 720]; let drawn = -1, queued = false, run = 1, last = -1, rest = 0; const size = () => { run = Math.max(1, bb.offsetHeight - innerHeight); if (small) { const h = Math.round(600 * canvas.clientHeight / canvas.clientWidth); if (h && canvas.height !== h) { canvas.height = h; drawn = -1; if (ready.size) draw(); } } ask(); };
  // On a tall phone the whole recorder fits the width, with the plain wall continued above it. As the camera goes in, the picture grows to fill the screen.
  const wall = document.createElement('canvas'), brush = wall.getContext('2d'); wall.width = 6; wall.height = 1;
  function put(img, at) { const h = canvas.height, extra = h - 1080; if (!small || extra <= 0) return ctx.drawImage(img, 0, small ? extra : 0); const q = Math.min(1, Math.max(0, (at / (N - 1) - .42) / .3)), grow = 1 + (h / 1080 - 1) * q * q * (3 - 2 * q), w = 600 * grow, y = h - 1080 * grow; if (y > 0) { brush.drawImage(img, 0, 0, 600, 24, 0, 0, 6, 1); ctx.drawImage(wall, (600 - w) / 2, 0, w, y + 1); } ctx.drawImage(img, (600 - w) / 2, y, w, 1080 * grow); }
  const near = i => { let best = -1; for (const k of ready.keys()) if (best < 0 || Math.abs(k - i) < Math.abs(best - i)) best = k; return best; };
  // Between two pictures both are drawn, the second one see-through, so a slow scroll has no steps. When the scroll stops, it settles on one picture.
  function draw() { queued = false; if (scrollY > run + innerHeight) return; const now = Math.min(1, scrollY / (run * .8)) * (N - 1); if (now !== last) { last = now; rest = performance.now(); } const still = Math.min(1, Math.max(0, (performance.now() - rest - 60) / 170)), at = now + (Math.round(now) - now) * still, low = Math.floor(at), mix = Math.round((at - low) * 12) / 12; keep(Math.round(at)); const both = ready.has(low) && ready.has(low + 1), i = both ? low : near(Math.round(at)); if (i < 0) return;
    const key = both ? low + mix : i; if (key === drawn) { if (still < 1) ask(); return; } ctx.globalAlpha = 1; put(ready.get(i), at); if (both && mix) { ctx.globalAlpha = mix; put(ready.get(low + 1), at); } drawn = key; if (!canvas.classList.contains('on')) canvas.classList.add('on'); if (still < 1) ask(); }
  function ask() { if (!queued) { queued = true; requestAnimationFrame(draw); } }
  function keep(i) { for (const [k, b] of ready) if (Math.abs(k - i) > 9) { b.close(); ready.delete(k); }
    for (let d = 0; d <= 6; d++) for (const k of d ? [i + d, i - d] : [i]) if (files[k] && !ready.has(k) && !busy.has(k)) { busy.add(k); createImageBitmap(files[k]).then(b => { ready.set(k, b); ask(); }).catch(() => {}).finally(() => busy.delete(k)); } }
  // Every eighth picture first, so an early scroll already moves, and the rest after.
  const order = [...Array(N).keys()].sort((a, b) => (a % 8 ? 1 : 0) - (b % 8 ? 1 : 0) || a - b); let next = 0;
  const load = async () => { while (next < N) { const k = order[next++]; try { const r = await fetch(`${dir}${String(k).padStart(2, '0')}.webp`); if (r.ok) { files[k] = await r.blob(); ask(); } } catch { /* the still picture stays */ } } };
  addEventListener('scroll', ask, { passive: true }); new ResizeObserver(size).observe(bb); const go = () => { for (let i = 0; i < 5; i++) load(); }; document.readyState === 'complete' ? go() : addEventListener('load', go, { once: true });
})();

/* ---------- copies of entries. The folders hold the only originals ---------- */
const cards = $$('.folder .card'), mix = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }, rnd = (a, b) => a + Math.random() * (b - a);
const copy = (c, tag = 'article', quiet = false) => { const n = el(tag, { className: c.className }, ...[...c.cloneNode(true).childNodes]); n.classList.remove('hit'); if (quiet) n.querySelectorAll('.hear').forEach(x => x.remove()); n.dataset.of = c.id; return n; };

/* ---------- the board: twelve bulletins and three photographs, never the same twelve ---------- */
{
  const board = $('#pinned'), SNAPS = [['pyramid', 'Giza, from the member who flew alone.'], ['lights', 'Hosting a hackathon in Delhi.'], ['rooftops', 'The first photo sent home from Cairo.'], ['stickers', 'The reason nobody has room on a laptop.'], ['sphinx', 'Gotcha nose.'], ['canteen', 'The canteen near Pune, after dark.'], ['koshari', 'Koshari, then the river.'], ['corridor', 'The corridor near Pune.'], ['peaks', "Out of a member's window."], ['lake', "Out of another member's window."], ['dusk', 'The sky, sent to the group. It happens a lot.'], ['daly', 'Indore, for a literature festival.'], ['cap', 'The way home.']];
  const small = innerWidth <= 620; let pool = [], snaps = [], up = [];
  const plain = c => c.matches('.k-chat,.k-quote');
  // Every deal has at least five that are not plain chat, so the board always looks pinned together by different people.
  const draw = (want, n) => { const out = []; for (let pass = 0; pass < 2 && out.length < n; pass++) { for (const c of [...pool]) if (out.length < n && want(c)) { out.push(c); pool.splice(pool.indexOf(c), 1); } if (out.length < n) pool = mix(cards.filter(c => !out.includes(c) && !up.includes(c.id))); } return out; };
  const fill = () => { up = $$('#pinned .card').map(n => n.dataset.of); const kinds = [], odd = draw(c => !plain(c) && !kinds.includes(c.className.match(/k-\w+/)[0]) && kinds.push(c.className.match(/k-\w+/)[0]), small ? 3 : 5), rest = draw(c => plain(c) && !c.matches('.dense'), small ? 4 : 7);
    if (snaps.length < 3) snaps = mix(SNAPS); const pics = snaps.splice(0, small ? 1 : 3).map(([f, t]) => el('li', { className: 'snap' }, el('img', { src: `assets/real/${f}-m.webp`, alt: '', width: 700, height: 700, decoding: 'async' }), el('p', {}, t)));
    board.replaceChildren(...mix([...odd, ...rest].map(c => copy(c, 'li')).concat(pics))); };
  fill();
  let busy = false; $('#shake').addEventListener('click', async () => { if (busy) return; busy = true; const y = board.getBoundingClientRect();
    if (!calm) { const old = [...board.children]; await Promise.all(old.map((n, i) => n.animate([{ transform: 'none' }, { transform: `rotate(${rnd(-5, 5)}deg)`, offset: .18 }, { transform: `rotate(${rnd(-4, 4)}deg)`, offset: .36 }, { transform: `translateY(${innerHeight * .9}px) rotate(${rnd(-28, 28)}deg)`, opacity: 0 }], { duration: 620, delay: (i % 5) * 28, easing: 'cubic-bezier(.5,0,.8,.4)', fill: 'forwards' }).finished)); board.style.minHeight = `${y.height}px`; }
    fill(); if (!calm) await Promise.all([...board.children].map((n, i) => n.animate([{ transform: 'translateY(-60px) scale(1.16)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 420, delay: i * 34, easing: 'cubic-bezier(.2,.9,.25,1)', fill: 'backwards' }).finished)); board.style.minHeight = ''; busy = false; });
}

/* ---------- everything else: a corridor inside the recorder. The scroll walks, and entries come past in a new order each time ---------- */
(function corridorOfThings() {
  const hall = $('#else'); if (calm || !CSS.supports('animation-timeline', 'view()')) { const wall = hall.querySelector('.mems'), turn = () => wall.replaceChildren(...mix(cards.filter(c => c.matches('.p-memory'))).slice(0, 12).map(c => copy(c, 'li'))); turn(); return $('#mix').addEventListener('click', turn); }
  hall.classList.add('fly');
  const view = $('.hall-view'), fly = $('.hall-fly'), canvas = view.querySelector('canvas'), ctx = canvas.getContext('2d', { alpha: false }), when = $('.hall-when'), small = matchMedia('(max-width: 820px)').matches, GAP = .42, START = -1.5;
  const words = cards.filter(c => !c.matches('.dense,.k-poll,.k-report,.k-ticket,.k-tag,.k-stat,.k-poster') && c.textContent.length < 230), fresh = () => { const up = $$('#pinned .card').map(n => n.dataset.of); return words.filter(c => !up.includes(c.id)); };
  const photos = ['pyramid', 'lights', 'rooftops', 'library', 'courtyard', 'seats', 'stickers', 'cap', 'sphinx', 'peaks', 'lake', 'dusk', 'sea', 'palace', 'airport', 'canteen', 'daly', 'glyphs', 'shirt', 'welcome', 'brick', 'palms'];
  const hold = (a, b, x) => Math.min(1, Math.max(0, (x - a) / (b - a)));
  let items = [], W = 0, H = 0, top = 0, run = 1, end = 1, queued = false, shown = '', k = 1;
  // Mostly odds and ends, with some from the other folders, so no two walks are the same.
  function deal() {
    const left = fresh(), own = left.filter(c => c.matches('.p-memory')), rest = left.filter(c => !c.matches('.p-memory')); const picked = mix([...mix(own).slice(0, small ? 8 : 10), ...mix(rest).slice(0, small ? 4 : 5)]); let side = Math.random() < .5 ? 1 : -1; items = [];
    picked.forEach((c, i) => { side = -side; const n = copy(c, 'article', true); n.classList.add('mem');
      items.push({ n, z: i * GAP, x: small ? side * .045 : side * rnd(.17, .27), y: small ? (i % 2 ? rnd(.01, .07) : -rnd(.13, .2)) : rnd(-.15, .13), r: side * rnd(1, 7), date: c.querySelector('time')?.textContent || '' }); });
    // A photograph only joins the walk once it is ready, so no empty white card flies past.
    mix(photos).slice(0, small ? 5 : 7).forEach((f, i, all) => { const s = i % 2 ? 1 : -1, img = el('img', { src: `assets/real/${f}-m.webp`, alt: '' }), o = { n: el('figure', { className: 'mem photo' }, img), wait: true, z: (i + .5) * (picked.length * GAP / all.length) + .2, x: s * (small ? rnd(.34, .46) : rnd(.36, .46)), y: rnd(-.36, .34), r: s * rnd(4, 14) }; img.decode().then(() => { o.wait = false; ask(); }).catch(() => {}); items.push(o); });
    items.sort((a, b) => b.z - a.z); items.forEach(o => { o.n.style.visibility = 'hidden'; }); fly.replaceChildren(...items.map(o => o.n)); end = picked.length * GAP + .1; shown = '';
    if (small) for (const o of items) if (o.date) { const free = (innerHeight - 122 - o.n.offsetHeight / 2) / innerHeight - .5; o.y = Math.max(-.2, Math.min(o.y, free)); } } // a tall card stays above the date and the button
  const mixc = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t)), css = c => `rgb(${c})`, NEAR = [96, 30, 11], FAR = [255, 196, 124], LIGHT = [255, 176, 102];
  // The corridor is drawn from the far end to the near one: four walls a piece, with a rib and a strip of light between the pieces.
  function corridor(c, glow) {
    const cw = canvas.width, ch = canvas.height, cx = cw / 2, cy = ch / 2, far = 7.4, len = .74; ctx.fillStyle = css(FAR); ctx.fillRect(0, 0, cw, ch); const first = Math.floor((c - .42) / len), last = Math.ceil((c + far) / len), at = z => { const s = 1 / Math.max(.3, 1 + z - c); return [cw * .64 * s, ch * .62 * s]; };
    for (let i = last; i >= first; i--) { const [ax, ay] = at((i + 1) * len), [bx, by] = at(i * len), d = Math.max(0, i * len - c), t = Math.min(1, d / far) ** .62, wall = (x1, y1, x2, y2, x3, y3, x4, y4, dim) => { ctx.fillStyle = css(mixc(NEAR, FAR, Math.min(1, Math.max(0, t - dim)))); ctx.beginPath(); ctx.moveTo(cx + x1, cy + y1); ctx.lineTo(cx + x2, cy + y2); ctx.lineTo(cx + x3, cy + y3); ctx.lineTo(cx + x4, cy + y4); ctx.fill(); };
      wall(-bx, -by, bx, -by, ax, -ay, -ax, -ay, .02); wall(-bx, by, bx, by, ax, ay, -ax, ay, .1); wall(-bx, -by, -ax, -ay, -ax, ay, -bx, by, -.02); wall(bx, -by, ax, -ay, ax, ay, bx, by, -.02);
      const a = .2 + .5 * (1 - t); ctx.strokeStyle = `rgba(20,5,2,${(a * .8).toFixed(2)})`; ctx.lineWidth = Math.max(1, 9 * bx / cw); ctx.strokeRect(cx - bx, cy - by, bx * 2, by * 2); ctx.strokeStyle = `rgba(255,190,120,${(.16 + t * .5).toFixed(2)})`; ctx.lineWidth = Math.max(1, 5 * bx / cw); ctx.beginPath(); for (const s of [-1, 1]) { ctx.moveTo(cx + s * bx, cy - by * .72); ctx.lineTo(cx + s * ax, cy - ay * .72); ctx.moveTo(cx + s * bx * .34, cy + by); ctx.lineTo(cx + s * ax * .34, cy + ay); } ctx.stroke(); }
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, cw * .34); g.addColorStop(0, 'rgba(255,226,180,.95)'); g.addColorStop(.3, 'rgba(255,190,120,.5)'); g.addColorStop(1, 'rgba(255,170,90,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, cw, ch); if (glow > 0) { ctx.fillStyle = `rgba(${LIGHT},${glow.toFixed(3)})`; ctx.fillRect(0, 0, cw, ch); } }
  function draw() { queued = false; const y = scrollY - top; if (y < -innerHeight || y > run + innerHeight) return; const p = Math.min(1, Math.max(0, y / run)), c = START + p * (end - START), glow = Math.max(1 - hold(.02, .1, p), hold(.9, .97, p)); corridor(c, glow); let best = 9, text = '';
    for (const o of items) { const d = o.z - c, on = !o.wait && d > -.3 && d < 4.4; if (!on) { if (o.on !== false) { o.on = false; o.n.style.visibility = 'hidden'; } continue; } const s = 1 / (1 + d), out = 1 + Math.max(0, -d) * (small ? 5 : 1.4); if (!o.on) { o.on = true; o.n.style.visibility = 'visible'; } o.n.style.transform = `translate3d(${(o.x * W * s * out).toFixed(1)}px,${(o.y * H * s * out).toFixed(1)}px,0) translate(-50%,-50%) rotate(${(o.r * hold(0, .9, d)).toFixed(2)}deg) scale(${s.toFixed(4)})`; o.n.style.opacity = (hold(4.4, 3, d) * hold(-.3, -.16, d) * (1 - glow)).toFixed(3); if (o.date && Math.abs(d - .04) < best) { best = Math.abs(d - .04); text = o.date; } }
    if (text !== shown) when.textContent = shown = text; view.classList.toggle('mid', p > .1 && p < .9); }
  const ask = () => { if (!queued) { queued = true; requestAnimationFrame(draw); } };
  // Setting the size of a canvas empties it, so that only happens when the size is really new, and it is painted again before the browser shows it.
  const size = () => { const w = view.clientWidth, h = view.clientHeight; top = hall.getBoundingClientRect().top + scrollY; run = Math.max(1, hall.offsetHeight - h); if (w !== W || h !== H) { W = w; H = h; k = Math.min(1, 1100 / W); canvas.width = Math.round(W * k); canvas.height = Math.round(H * k); draw(); } else ask(); };
  // Dealt before the first scroll if possible, so nothing is built while the page moves.
  const start = () => { if (!items.length) { deal(); size(); } }, soon = () => (window.requestIdleCallback || setTimeout)(start, { timeout: 1500 }); document.readyState === 'complete' ? soon() : addEventListener('load', soon, { once: true }); addEventListener('scroll', ask, { passive: true }); new ResizeObserver(size).observe(document.body); new ResizeObserver(size).observe(view);
  $('#mix').addEventListener('click', () => { const old = fly.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'scale(1.12)' }], { duration: 220, easing: 'ease-in' }); old.onfinish = () => { deal(); draw(); fly.animate([{ opacity: 0, transform: 'scale(.82)' }, { opacity: 1, transform: 'none' }], { duration: 520, easing: 'cubic-bezier(.2,.9,.25,1)' }); }; });
})();

/* ---------- votes and the speakers. One listener, so a copy of a card works too ---------- */
const speak = window.speechSynthesis;
$('main').addEventListener('click', e => {
  const vote = e.target.closest('.poll button'), hear = e.target.closest('.hear');
  if (vote) { const box = vote.parentElement; if (box.classList.contains('done')) return; box.classList.add('done'); vote.classList.add('mine'); [...box.children].forEach(b => { b.setAttribute('aria-disabled', 'true'); b.lastElementChild.textContent = b.dataset.n; b.firstElementChild.style.setProperty('--w', b.dataset.w); }); }
  if (hear) { speak.cancel(); const said = hear.parentElement.querySelectorAll('blockquote,.say-it'), first = said[0].cloneNode(true); first.querySelectorAll('b,cite').forEach(n => n.remove()); const u = new SpeechSynthesisUtterance('Ladies and gentlemen. ' + first.textContent.replace(/[^\p{L}\p{N}\p{P}\s]/gu, '')); u.rate = .88; u.pitch = .7; speak.speak(u); }
});

/* ---------- records ---------- */
const seek = $('#seek'), when = $('#when'), lit = $('.lit'), N = perDay.length;
function day() { const i = +seek.value, text = `${new Date(Date.UTC(2026, 4, 21) + i * 864e5).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', timeZone: 'UTC' })}: ${perDay[i].toLocaleString('en-GB')} ${perDay[i] === 1 ? 'message' : 'messages'}`; when.textContent = text; seek.setAttribute('aria-valuetext', text); lit.style.clipPath = `inset(0 ${(100 - (i + 1) / N * 100).toFixed(2)}% 0 ${(i / N * 100).toFixed(2)}%)`; }
seek.addEventListener('input', day); seek.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse' || e.buttons) return; const r = seek.getBoundingClientRect(); seek.value = Math.floor((e.clientX - r.left) / r.width * N); day(); }); day();

/* ---------- a random one ---------- */
const deck = $('#deck'), slot = $('.deck-card'); let past = [];
function deal() { let pool = cards.filter(c => !past.includes(c)); if (!pool.length) { past = []; pool = cards; } const c = pool[Math.floor(Math.random() * pool.length)]; past.push(c); const n = copy(c); slot.replaceChildren(n); slot.scrollTop = 0; if (!calm) n.animate([{ opacity: 0, transform: 'translateY(26px) scale(.97)' }, { opacity: 1, transform: 'none' }], { duration: 380, easing: 'cubic-bezier(.2,.9,.25,1)' }); }
$('#random').addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); deal(); scroll.lenis?.stop(); deck.showModal(); }); $('#again').addEventListener('click', deal); $('#shut').addEventListener('click', () => deck.close());
deck.addEventListener('click', e => { if (e.target === deck) deck.close(); }); deck.addEventListener('close', () => { speak?.cancel(); scroll.lenis?.start(); });
$('main').append(deck);

/* ---------- a link to one entry opens its folder ---------- */
function visit(id, now) { const n = id ? document.getElementById(id) : null, box = n?.closest('.folder'); if (!box) return; box.open = true; const r = n.getBoundingClientRect(); go(r.top + scrollY - (n === box ? 90 : Math.max(90, (innerHeight - r.height) / 2)), now); if (n !== box) { n.classList.remove('hit'); void n.offsetWidth; n.classList.add('hit'); } }
if (location.hash.length > 1) document.fonts.ready.then(() => setTimeout(() => visit(location.hash.slice(1), true), 60)); addEventListener('hashchange', () => visit(location.hash.slice(1)));
