// Schools and partners: a list for the notice board and a proposal letter that writes itself. Nothing typed here leaves the page.
import { $, $$, el, root, header, onSight, day, pane } from './site.js';
import { people } from './data.js';
import { open, locked } from './opps-open.js';

const MAIL = 'abroadaspirants343@gmail.com';
root.classList.add('ready'); header(() => false);

/* ---------- text size ---------- */
$$('.size button').forEach(b => b.addEventListener('click', () => { $('#page').style.zoom = b.dataset.size; $$('.size button').forEach(x => x.setAttribute('aria-pressed', String(x === b))); }));

/* ---------- a row of choices ---------- */
const pick = (box, name, type, items, on) => $(box).append(el('div', { className: 'picks' }, items.map(([value, label], i) => { const input = el('input', { type, name, value, checked: type === 'radio' ? i === 0 : i < 2 }); input.addEventListener('change', on); return el('label', { className: 'pick' }, input, el('span', {}, label)); })));
const chosen = name => $$(`input[name="${name}"]:checked`).map(i => i.value);

/* ---------- what students can apply for ---------- */
const money = { full: 'Fully funded', part: 'Partly funded', need: 'Need-based aid', free: 'Free', aid: 'Financial aid available', prize: 'Prizes', low: 'Small fee', paid: 'Paid entry' };
const at = level => o => o.level.includes(level) || o.level.includes('any'), is = (...t) => o => t.includes(o.type);
const groups = {
  hs: [['Exchanges and schools abroad', is('exchange', 'school')], ['Competitions and essays', is('competition', 'mun')], ['Science and technology', is('research', 'hackathon')], ['Free online courses', is('course')]],
  ug: [['Fully funded degrees', o => o.fund === 'full' && o.type === 'scholarship'], ['Universities with financial aid', o => ['need', 'aid', 'part'].includes(o.fund)]],
};
let from = 0;
function kinds() { $('#kind .picks')?.remove(); pick('#kind', 'kind', 'radio', groups[chosen('who')[0]].map(([n], i) => [i, n]), () => { from = 0; list(); }); from = 0; list(); }
function list() {
  const level = chosen('who')[0], [name, test] = groups[level][chosen('kind')[0]], all = open.filter(o => at(level)(o) && test(o)), show = Array.from({ length: Math.min(6, all.length) }, (_, i) => all[(from + i) % all.length]);
  const more = locked.filter(o => at(level)(o) && test(o)).length;
  $('#found').textContent = `${name}. Showing ${show.length} of the ${all.length} on this site.${more ? ` Our members track ${more} more, and we can put them in your bulletin.` : ''}`; $('#more').hidden = all.length <= 6;
  $('#notice').replaceChildren(...show.map(o => el('li', {}, el('a', { href: o.url, target: '_blank', rel: 'noopener' }, el('strong', {}, o.name), el('span', {}, `${o.by}. ${o.what}.`), el('em', {}, `${o.india === 'yes' ? 'Open to students from India' : o.india === 'no' ? 'Not for Indian citizens' : o.type === 'course' ? 'Open to anybody' : 'Check which countries can apply'}.${o.note ? ` ${o.note}.` : ''}`), el('b', {}, `${money[o.fund]}. ${o.date ? `Closes ${day(o.date)}` : "This year's dates are on the official page"}`), el('small', {}, o.url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, ''))))));
}
pick('#who', 'who', 'radio', [['hs', 'In school now'], ['ug', 'Finishing school this year']], kinds); kinds();
$('#more').addEventListener('click', () => { from += 6; list(); });

/* ---------- the letter ---------- */
const org = {
  school: { label: 'School', one: 'our students', help: ['A weekly slot where our students can ask questions', 'A monthly bulletin of opportunities for our notice board', 'Workshops on essays and interviews', 'Contact with alumni of the programs'] },
  club: { label: 'Club or society', one: 'our members', help: ['A shared list of opportunities for our members', 'A joint workshop on essays and interviews', 'A joint event', 'A session with students who have been selected'] },
  organisation: { label: 'Organisation', one: 'students in your community', help: ['Telling your members about our program or scholarship', 'An online session where students can ask us questions', 'Feedback from students who applied', 'Places or fee waivers for your members'] },
};
const who = () => org[chosen('side')[0]], form = $('#ask'), field = n => form.elements[n].value.trim(), blank = text => ({ blank: text });
function letter() {
  const o = who(), name = field('name') || blank('your name'), role = field('role') || blank('your role'), place = field('org') || blank(`name of the ${o.label.toLowerCase()}`), city = field('city') || blank('city and country'), help = chosen('help');
  return [['meta', [new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })]], ['meta', ['To the Abroad Aspirants team']], ['title', ['Proposal for a partnership with ', place]],
    ['p', ['Dear Abroad Aspirants team,']], ['p', ['My name is ', name, ' and I am the ', role, ' at ', place, ', ', city, `. We would like to work with you so that ${o.one} hear about scholarships, exchanges and competitions in time, and have somebody to ask when they apply.`]],
    help.length ? ['p', [`We are interested in ${help.length === 1 ? 'this' : 'these'}:`]] : ['p', ['We would like to hear what you suggest.']], ...help.map(h => ['li', [h]]),
    field('count') && ['p', ['Students who would take part: ', field('count'), '.']], ['p', [`We will name one ${chosen('side')[0] === 'school' ? 'teacher' : 'person'} as the point of contact. Please talk to us ${field('talk')} so we can agree on the first step.`]],
    ['p', ['Yours sincerely,']], ['sign', [name, '\n', role, ', ', place]]].filter(Boolean);
}
const flat = parts => parts.map(p => p.blank ? `[${p.blank}]` : p).join('');
const asText = () => letter().map(([k, parts], i, all) => (k === 'li' ? '- ' : '') + flat(parts) + (k === 'li' && all[i + 1]?.[0] === 'li' ? '' : '\n')).join('\n');
function write() {
  $('#org-label').textContent = who().label; const out = []; let ul = null;
  for (const [k, parts] of letter()) { const kids = parts.map(p => p.blank ? el('mark', {}, p.blank) : p); if (k === 'li') { ul ??= el('ul'); if (!ul.childNodes.length) out.push(ul); ul.append(el('li', {}, kids)); } else { ul = null; out.push(el(k === 'title' ? 'h3' : 'p', { className: k }, kids)); } }
  $('#paper').replaceChildren(el('img', { src: 'assets/brand/logo-180.png', width: 165, height: 180, alt: '' }), ...out);
  const place = field('org'); $('#send').href = `mailto:${MAIL}?subject=${encodeURIComponent(place ? `Partnership with ${place}` : 'Partnership proposal')}&body=${encodeURIComponent(asText().replace(/\n/g, '\r\n'))}`;
}
function helps() { $('#q2 .picks')?.remove(); pick('#q2', 'help', 'checkbox', who().help.map(h => [h, h]), write); write(); }
pick('#q1', 'side', 'radio', Object.entries(org).map(([k, o]) => [k, k === 'school' ? 'A school' : k === 'club' ? 'A club or society' : 'An organisation']), helps); helps();
form.addEventListener('input', write); form.addEventListener('submit', e => e.preventDefault());

const say = (b, text) => { const was = b.dataset.was ??= b.textContent; b.textContent = text; $('#said').textContent = text; setTimeout(() => { b.textContent = was; }, 1800); };
$('#copy').addEventListener('click', async e => { const b = e.currentTarget; try { await navigator.clipboard.writeText(asText()); say(b, 'Copied'); } catch { say(b, 'The browser blocked copying'); } });
const paper = kind => { root.dataset.print = kind; print(); }; addEventListener('afterprint', () => { delete root.dataset.print; });
$('#print').addEventListener('click', () => paper('letter')); $('#print-list').addEventListener('click', () => paper('list')); $('#print-sheet').addEventListener('click', () => paper('sheet'));

/* ---------- questions ---------- */
$('#qa').append(...[
  ['Who runs it?', `Students. ${people.harsh} and ${people.arish} founded it. ${people.sahas}, ${people.nawaz} and ${people.kunjal} are admins, and the admins moderate the groups.`],
  ['Can a stranger message my students?', 'The rule is that nobody messages a member privately unless both agreed to it in the group first. Nobody may share another person\'s details or pictures without consent. If someone breaks a rule, a student can tell any admin.'],
  ['Who moderates the group?', 'Students do. That is why we ask each school to name one teacher, and why parents should know before a younger student joins. Your students can also use this website and the bulletin without joining.'],
  ['Will other people see their phone numbers?', 'In a WhatsApp group, members can see each other\'s numbers. A student who does not want that can use this website and the bulletin you receive, without joining and without sharing anything.'],
  ['How old do they have to be?', 'WhatsApp asks its users to be at least 13. We suggest that parents know before a younger student joins.'],
  ['Are the opportunities real?', 'Every one links to the organiser\'s own page. Dates, fees and rules change each year, so students should read the official page before they apply, and never pay anybody who promises them a place.'],
  ['Does our school have to be in India?', 'No. The community has members in many countries, and the opportunities are all over the world.'],
].map(([q, a]) => el('details', {}, el('summary', {}, q), el('p', {}, a))));

$('#proof').append(...[['pyramid', 'A pyramid at Giza, photographed by a member'], ['daly', 'Daly College lit up after dark, photographed by a member'], ['welcome', 'A banner that says Welcome to Cairo, photographed by a member']].map(([f, alt]) => el('li', {}, pane(`assets/real/${f}.webp`, alt))));
onSight($$('.steps li'), null, '0px 0px -15% 0px');
