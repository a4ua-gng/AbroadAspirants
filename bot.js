// The scholarship bot's window. The thinking happens in worker/index.js.
import { el, day, JOIN } from './site.js';

let box, log, field, send, opener; const talk = [], TRY = ['I am in class 11 in India and want a fully funded degree abroad. Where do I start?', 'Which deadlines are closing soon?', 'How do I start a scholarship essay?', 'I have no money for application fees. What can I do?'];
// Turns the few marks the bot uses into real elements. Nothing it says is ever treated as HTML.
const rich = t => t.split(/\*\*(.+?)\*\*/g).map((s, i) => i % 2 ? el('strong', {}, s) : s.replace(/\*(.+?)\*/g, '$1'));
function dress(text) {
  const out = []; let list = null;
  for (const l of text.split('\n').map(x => x.trim()).filter(Boolean)) { const m = l.match(/^(?:[-•*]|\d+[.)])\s+(.*)/); if (m) { if (!list) out.push(list = el('ul')); list.append(el('li', {}, rich(m[1]))); } else { list = null; out.push(el('p', {}, rich(l.replace(/^#+\s*/, '')))); } }
  return out;
}
const down = () => log.scrollTo({ top: log.scrollHeight, behavior: 'smooth' });
async function ask(text) {
  text = text.trim(); if (!text || send.disabled) return; send.disabled = true; field.value = ''; box.querySelector('.bot-try')?.remove();
  talk.push({ role: 'user', text }); log.append(el('div', { className: 'me' }, text)); const it = el('div', { className: 'it' }, el('span', { className: 'dots' }, el('i'), el('i'), el('i'), el('span', { className: 'sr' }, 'Thinking'))); log.append(it); down();
  let r; try { const res = await fetch('api/ask', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ messages: talk.slice(-8), to: new URLSearchParams(location.search).get('to') }), signal: AbortSignal.timeout(65000) }); r = await res.json(); if (!r.text) throw Error(r.error); if (!r.busy && !r.limited) talk.push({ role: 'bot', text: r.text }); else talk.pop(); }
  catch { talk.pop(); field.value = text; r = { text: 'I could not reach the server, so your question is still in the box. Check your connection and send it again, or ask in the group.', cards: [], join: true }; }
  it.replaceChildren(...dress(r.text)); log.append(...(r.cards || []).map(c => el('a', { className: 'bot-card', href: c.url, target: '_blank', rel: 'noopener' }, el('strong', {}, c.name), el('span', {}, `${c.land[0].toUpperCase() + c.land.slice(1)}, ${c.fund}. ${c.date ? `Closes ${day(c.date)}` : 'Check the official page for dates'}`))));
  if (r.limited || r.join) log.append(el('a', { className: 'bot-card', href: JOIN, target: '_blank', rel: 'noopener' }, el('strong', {}, 'Ask a person instead'), el('span', {}, 'Members in the WhatsApp group have done this before.')));
  log.scrollTo({ top: it.offsetTop - 70, behavior: 'smooth' }); send.disabled = false;
}
function build() {
  field = el('textarea', { rows: 1, maxLength: 700, placeholder: 'Ask about any scholarship', 'aria-label': 'Your question' }); send = el('button', { type: 'submit' }, 'Send'); log = el('div', { className: 'bot-log', 'aria-live': 'polite' });
  log.append(el('div', { className: 'it' }, el('p', {}, 'Tell me your class, your country and what you want to study. I search our whole list, including the locked ones, and tell you what fits.')), el('div', { className: 'bot-try' }, TRY.map(t => { const b = el('button', { type: 'button' }, t); b.addEventListener('click', () => ask(t)); return b; })));
  const shut = el('button', { type: 'button', 'aria-label': 'Close' }, '×'), form = el('form', {}, field, send); shut.addEventListener('click', () => show(false));
  form.addEventListener('submit', e => { e.preventDefault(); ask(field.value); }); field.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); ask(field.value); } });
  field.addEventListener('input', () => { field.style.height = '50px'; field.style.height = Math.min(130, field.scrollHeight + 2) + 'px'; });
  box = el('section', { className: 'bot shut', role: 'dialog', 'aria-label': 'Scholarship bot' }, el('div', { className: 'bot-top' }, el('strong', {}, 'Scholarship bot'), shut), log, form, el('p', { className: 'bot-note' }, 'This is an AI and it can be wrong. Check the official page before you apply, and do not share personal details.'));
  addEventListener('keydown', e => { if (e.key === 'Escape' && !box.classList.contains('shut')) show(false); }); document.body.append(box); void box.offsetWidth;
}
function show(on) { box.classList.toggle('shut', !on); box.inert = !on; opener.setAttribute('aria-expanded', String(on)); opener.style.visibility = on ? 'hidden' : ''; if (on) { void box.offsetWidth; matchMedia('(pointer: coarse)').matches || field.focus(); } else opener.focus(); }
export function toggle(button) { opener = button; if (!box) build(); show(box.classList.contains('shut')); }
