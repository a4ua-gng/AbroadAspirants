// The two list pages are plain HTML. This only marks what has closed and lights up the section in view.
import { $$, el, root, header, left } from './site.js';
root.classList.add('ready'); header(y => y < innerHeight * .5);
$$('.g-list time, .g-table time').forEach(t => { if (left(t.dateTime) < 0) { t.textContent = t.closest('table') ? `${t.textContent} (passed)` : 'Closed for this year'; t.classList.add('gone'); } });
const links = $$('.g-nav a'), io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) links.forEach(a => a.classList.toggle('on', a.hash === '#' + e.target.id)); }), { rootMargin: '-30% 0px -60%' });
$$('.g-body section').forEach(s => io.observe(s));
$$('.g-doc').forEach(d => { const b = el('button', { type: 'button', className: 'btn btn-s' }, 'Copy this template'), t = d.querySelector('pre'); d.append(b);
  b.addEventListener('click', async () => { try { await navigator.clipboard.writeText(t.textContent); b.textContent = 'Copied'; } catch { getSelection().selectAllChildren(t); b.textContent = 'Selected. Now copy it.'; } setTimeout(() => { b.textContent = 'Copy this template'; }, 2500); }); });
