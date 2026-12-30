// Shared by every page: helpers, the header, smooth scrolling and the bot button.
export const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
export const root = document.documentElement, calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const step = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
export function el(tag, props = {}, ...kids) { const n = document.createElement(tag); for (const [k, v] of Object.entries(props)) k === 'style' ? n.style.cssText = v : k in n && k !== 'role' ? n[k] = v : n.setAttribute(k, v); n.append(...kids.flat().filter(k => k != null && k !== false)); return n; }
export const JOIN = 'https://chat.whatsapp.com/Ids6JnoyoYY4f7yQ2eGI9h';
export const day = d => new Date(d + 'T12:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
export const left = d => Math.floor((new Date(d + 'T23:59:59') - Date.now()) / 864e5);

// A word on a departures board: every letter is a flap.
export const flap = (text, n) => el('span', { className: 'flap', 'aria-hidden': 'true' }, [...text].map((c, i) => el('i', { style: `--d:${n * 90 + i * 22}ms` }, c === ' ' ? '\u00a0' : c)));
// An aeroplane window with a photograph behind the glass.
export const pane = (src, alt = '', more = {}) => el('span', { className: 'pane', ...more }, el('span', { className: 'glass' }, src && el('img', { src, alt, loading: 'lazy', decoding: 'async' })));

export const scroll = { lenis: null };
// Let the browser own scrolling. The 3D camera already interpolates its position.

const top = $('.top'), nav = $('#nav'), menu = $('.menu'); let lastY = scrollY;
function setMenu(open) { nav.classList.toggle('open', open); $$('main,footer,.ask').forEach(n => { n.inert = open; }); menu.setAttribute('aria-expanded', String(open)); open ? scroll.lenis?.stop() : scroll.lenis?.start(); }
menu.addEventListener('click', () => { const open = !nav.classList.contains('open'); setMenu(open); if (open) nav.querySelector('a').focus({ preventScroll: true }); });
nav.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); }, true);
addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menu.focus(); } });
// Remembers a measurement and takes it again only when the page changes size. Asking the browser for sizes while it scrolls costs frames.
export function measured(take) { let v = take(), pending = 0; const schedule = () => { if (!pending) pending = requestAnimationFrame(() => { pending = 0; v = take(); }); }; new ResizeObserver(schedule).observe(document.body); addEventListener('resize', schedule, { passive: true }); return () => v; }
// `clear` says whether the header sits on a dark picture right now.
export function header(clear) {
  const on = () => { const y = scrollY; top.classList.toggle('solid', !clear(y)); if (Math.abs(y - lastY) > 6) { top.classList.toggle('away', y > lastY && y > innerHeight && !nav.classList.contains('open')); lastY = y; } };
  let pending = 0; addEventListener('scroll', () => { if (!pending) pending = requestAnimationFrame(() => { pending = 0; on(); }); }, { passive: true }); on();
}
// A phone goes straight to WhatsApp. A computer goes to the QR code first, when the page has one.
if (matchMedia('(pointer: coarse)').matches || !$('#join')) $$('[data-join]').forEach(a => { a.href = JOIN; a.target = '_blank'; a.rel = 'noopener'; });
// Adds `seen` the first time something scrolls into view.
export function onSight(nodes, run, margin = '0px 0px -18% 0px') { const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { io.unobserve(e.target); e.target.classList.add('seen'); run?.(e.target); } }), { rootMargin: margin }); nodes.forEach(n => io.observe(n)); }

// Photo credits load when somebody opens them.
$('footer details')?.addEventListener('toggle', async e => { const box = $('#credits'); if (box.childNodes.length) return; const { credits } = await import('./credits.js');
  box.append('Photographs from Wikimedia Commons, cropped and colour graded. '); credits.forEach(([p, by, lic, f], i) => box.append(el('a', { href: 'https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(f) }, p), ` by ${by}, ${lic}${i < credits.length - 1 ? '; ' : '. '}`));
  box.append('Earth and Mars maps by ', el('a', { href: 'https://www.solarsystemscope.com/textures/' }, 'Solar System Scope'), ', CC BY 4.0, based on NASA images. The bench, ukulele, lantern and night garden by ', el('a', { href: 'https://polyhaven.com' }, 'Poly Haven'), ', CC0.'); }, { once: true });

// The bot's button folds to its icon while the page moves down, so it never covers what is being read.
let askFrom = scrollY, askFrame = 0; addEventListener('scroll', () => { if (askFrame) return; askFrame = requestAnimationFrame(() => { askFrame = 0; const y = scrollY; if (Math.abs(y - askFrom) < 40) return; askButton.classList.toggle('small', y > askFrom && y > document.documentElement.clientHeight * .5); askFrom = y; }); }, { passive: true });
const askButton = el('button', { type: 'button', className: 'ask', 'aria-expanded': 'false' }, el('i', { 'aria-hidden': 'true' }), el('span', { className: 'long' }, 'Ask the scholarship bot'), el('span', { className: 'short' }, 'Scholarship bot'));
document.body.append(askButton);
askButton.addEventListener('click', () => import('./bot.js').then(m => m.toggle(askButton)));
