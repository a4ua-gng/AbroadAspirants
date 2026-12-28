// The Black Box. The page is complete without this: it adds the arrows, dragging, votes, the speakers and the random entry.
import { $, $$, el, root, calm, header, onSight, scroll } from './site.js';
import { perDay } from './lore-data.js';

const bb = $('.bb'); root.classList.add('ready'); header(() => false); root.classList.toggle('js', true);
const go = (y, now) => scroll.lenis ? scroll.lenis.scrollTo(y, now ? { immediate: true } : { duration: 1.2 }) : scrollTo({ top: y, behavior: now || calm ? 'auto' : 'smooth' });

/* ---------- the rows: arrows, a bar that fills, and dragging with a mouse ---------- */
$$('.rail-box').forEach(box => {
  const rail = box.querySelector('.rail'), bar = box.querySelector('.rail-bar i'), [back, next] = box.querySelectorAll('[data-go]'); let room = 1, wait = false;
  const size = () => { room = Math.max(1, rail.scrollWidth - rail.clientWidth); bar.style.width = `${Math.max(8, rail.clientWidth / rail.scrollWidth * 100)}%`; mark(); };
  const mark = () => { wait = false; const p = Math.min(1, Math.max(0, rail.scrollLeft / room)), w = Math.max(.08, rail.clientWidth / rail.scrollWidth); bar.style.transform = `translateX(${(p * (1 / w - 1) * 100).toFixed(2)}%)`; back.disabled = p < .004; next.disabled = p > .996; };
  rail.addEventListener('scroll', () => { if (!wait) { wait = true; requestAnimationFrame(mark); } }, { passive: true }); new ResizeObserver(size).observe(rail);
  const step = dir => { const w = rail.firstElementChild.offsetWidth + 20; rail.scrollBy({ left: dir * Math.max(w, Math.floor(rail.clientWidth * .8 / w) * w), behavior: calm ? 'auto' : 'smooth' }); };
  back.addEventListener('click', () => step(-1)); next.addEventListener('click', () => step(1));
  let from = null, speed = 0, last = 0, run = 0;
  rail.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse' || e.button || e.target.closest('button')) return; cancelAnimationFrame(run); from = { x: e.clientX, left: rail.scrollLeft, moved: false }; speed = 0; last = e.clientX; });
  addEventListener('pointermove', e => { if (!from) return; const d = e.clientX - from.x; if (!from.moved && Math.abs(d) < 6) return; if (!from.moved) { from.moved = true; rail.classList.add('held'); getSelection()?.removeAllRanges(); } speed = speed * .7 + (last - e.clientX) * .3; last = e.clientX; rail.scrollLeft = from.left - d; }, { passive: true });
  const drop = () => { if (!from) return; const was = from.moved; from = null; if (!was) return; const glide = () => { if (Math.abs(speed) < .4) { rail.classList.remove('held'); return; } rail.scrollLeft += speed; speed *= .945; run = requestAnimationFrame(glide); }; calm ? rail.classList.remove('held') : glide(); };
  addEventListener('pointerup', drop); addEventListener('pointercancel', drop); addEventListener('blur', drop);
});

/* ---------- votes and the speakers. One listener, so a copy of a card works too ---------- */
const speak = window.speechSynthesis; if (!speak) $$('.hear').forEach(b => b.remove());
$('main').addEventListener('click', e => {
  const vote = e.target.closest('.poll button'), hear = e.target.closest('.hear');
  if (vote) { const box = vote.parentElement; if (box.classList.contains('done')) return; box.classList.add('done'); vote.classList.add('mine'); [...box.children].forEach(b => { b.disabled = true; b.lastElementChild.textContent = b.dataset.n; b.firstElementChild.style.setProperty('--w', b.dataset.w); }); }
  if (hear) { speak.cancel(); const said = hear.parentElement.querySelectorAll('blockquote,.say-it'), first = said[0].cloneNode(true); first.querySelectorAll('b,cite').forEach(n => n.remove()); const u = new SpeechSynthesisUtterance('Ladies and gentlemen. ' + first.textContent.replace(/[^\p{L}\p{N}\p{P}\s]/gu, '')); u.rate = .88; u.pitch = .7; speak.speak(u); }
});

/* ---------- windows, records, and the one that is classified ---------- */
onSight([$('#views')], null, '0px 0px -25% 0px');
const seek = $('#seek'), when = $('#when'), lit = $('.lit'), N = perDay.length;
function day() { const i = +seek.value, text = `${new Date(Date.UTC(2026, 4, 21) + i * 864e5).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', timeZone: 'UTC' })}: ${perDay[i].toLocaleString('en-GB')} ${perDay[i] === 1 ? 'message' : 'messages'}`; when.textContent = text; seek.setAttribute('aria-valuetext', text); lit.style.clipPath = `inset(0 ${(100 - (i + 1) / N * 100).toFixed(2)}% 0 ${(i / N * 100).toFixed(2)}%)`; }
seek.addEventListener('input', day); seek.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse' || e.buttons) return; const r = seek.getBoundingClientRect(); seek.value = Math.floor((e.clientX - r.left) / r.width * N); day(); }); day();
const hid = $('#hid'), open = $('#open'); hid.inert = true;
open.addEventListener('click', () => { hid.inert = false; hid.classList.add('open'); open.remove(); hid.tabIndex = -1; hid.focus({ preventScroll: true }); });

/* ---------- a random one ---------- */
const deck = $('#deck'), slot = $('.deck-card'), all = $$('.card'); let past = [];
function deal() { let pool = all.filter(c => !past.includes(c)); if (!pool.length) { past = []; pool = all; } const c = pool[Math.floor(Math.random() * pool.length)]; past.push(c); const n = el('article', { className: `${c.className} ${c.closest('.ch').className}` }, ...[...c.cloneNode(true).childNodes]); slot.replaceChildren(n); slot.scrollTop = 0; if (!calm) n.animate([{ opacity: 0, transform: 'translateY(26px) scale(.97)' }, { opacity: 1, transform: 'none' }], { duration: 380, easing: 'cubic-bezier(.2,.9,.25,1)' }); }
$('#random').addEventListener('click', () => { deal(); scroll.lenis?.stop(); deck.showModal(); }); $('#again').addEventListener('click', deal); $('#shut').addEventListener('click', () => deck.close());
deck.addEventListener('click', e => { if (e.target === deck) deck.close(); }); deck.addEventListener('close', () => { speak?.cancel(); scroll.lenis?.start(); });
$('main').append(deck);

/* ---------- a link to one entry: down to its row, then along it ---------- */
function visit(id, now) { const n = id && document.getElementById(id); if (!n || !n.closest('.box')) return false; const rail = n.closest('.rail'); if (rail) rail.scrollLeft = n.offsetLeft - (rail.clientWidth - n.offsetWidth) / 2; if (rail || n.matches('article')) { const r = n.getBoundingClientRect(); go(r.top + scrollY - Math.max(90, (innerHeight - r.height) / 2), now); n.classList.remove('hit'); void n.offsetWidth; n.classList.add('hit'); } return true; }
if (location.hash.length > 1) document.fonts.ready.then(() => setTimeout(() => visit(location.hash.slice(1), true), 60));
