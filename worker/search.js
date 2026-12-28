// Picks the entries that fit a conversation, so the model only reads what matters.
import opps from './opps.json' with { type: 'json' };
import { places } from '../places.js';

const STOP = new Set('a an and are as at be can do for from have how i in is it me my of on or the to what which who with you your want need help find any some please would like get go study studying abroad scholarship scholarships opportunity opportunities program programme programs student students country am im about there best good tell give'.split(' '));
const TYPES = [['competition', /compet|olympiad|contest|essay prize|challenge/], ['exchange', /exchange|host famil|semester/], ['summer', /summer/], ['research', /research|\blab\b|science project/], ['hackathon', /hackathon|coding event/], ['mun', /\bmun\b|model un/], ['volunteering', /volunteer/], ['fellowship', /fellowship/], ['course', /course|learn online/], ['work', /intern|\bjob\b|work/], ['scholarship', /scholar|tuition|degree|bachelor|master|phd|funded/], ['aid', /financial aid|need.?based|afford|can.?t pay|low income/]];
const plain = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
// A word that is in only one to three names, such as AIMI or Chevening, means that the visitor asked for that one.
const named = new Map(); for (const o of opps) for (const x of new Set(plain(`${o.name} ${o.what} ${o.type}`).split(/[^\p{L}\p{N}]+/u))) if (x.length > 2) named.set(x, (named.get(x) || 0) + 1);
const COMMON = new Set('from this way that they their more after before open when time next over here where funding fund money help world global indian india class free fully year school science art arts music writing research summer online maths math science'.split(' ')), rare = x => named.get(x) <= 3 && !COMMON.has(x) && !places.some(p => plain(p.name).includes(x));
export function search(messages, to) {
  const mine = messages.filter(m => m.role === 'user').slice(-4), score = new Map(opps.map(o => [o, 0]));
  mine.reverse().forEach((m, back) => {
    const t = ' ' + plain(m.text).replace(/[^\p{L}\p{N}' .-]/gu, ' ') + ' ', w = back ? .55 / back : 1;
    const lands = places.filter(p => [p.name, p.city, p.sight.replace('the ', ''), ...p.also.split(' ')].filter(x => x.length > 2).some(x => t.includes(' ' + plain(x) + ' ') || t.includes(' ' + plain(x) + '.') || t.includes(' ' + plain(x) + "'"))).map(p => p.id);
    if (/\bUS\b|\bU\.S\.|\b[Tt]he us\b|\b(in|to) us\b(?! )/.test(m.text) || / states /.test(t)) lands.push('US'); if (/ (uk|u\.k\.?) /.test(t)) lands.push('UK'); if (/ europe/.test(t)) lands.push('DE', 'FR', 'NL', 'SE', 'IT', 'HU', 'IE', 'CH', 'AT', 'FI', 'DK', 'BE', 'ES', 'PL', 'CZ', 'RO', 'EE'); if (/ asia/.test(t)) lands.push('JP', 'KR', 'SG', 'CN', 'HK', 'TW', 'MY', 'TH');
    // "I am from India" says who they are, not where they want to go.
    const home = /(from|in|live in|indian|citizen of) (india|pune|mumbai|delhi)|indian/.test(t);
    const levels = []; if (/high school|school student|class (8|9|10|11|12)|grade (8|9|10|11|12)|(9|10|11|12)th|teen|1[3-7] years?|i.?m 1[3-7]\b/.test(t)) levels.push('hs'); if (/undergrad|bachelor|b\.?tech|\bbs\b|\bug\b|college|after (class )?12|(12|11)th|class 1[12]|grade 1[12]/.test(t)) levels.push('ug'); if (/master|\bmsc?\b|m\.?tech|postgrad|\bmba\b/.test(t)) levels.push('ms', 'grad'); if (/ph\.?d|doctora/.test(t)) levels.push('phd');
    const young = /(class|grade) (8|9|10|11)\b|(9|10|11)th|\b1[3-6] years?/.test(t), indian = home || /indian|from india/.test(plain(mine.map(m => m.text).join(' ')));
    const words = [...new Set(t.split(/[^\p{L}\p{N}]+/u).filter(x => x.length > 2 && !STOP.has(x)))];
    for (const o of opps) {
      let s = 0; const hay = plain(`${o.name} ${o.by} ${o.what} ${o.type}`);
      if (lands.includes(o.to)) s += home && o.to === 'IN' ? (/abroad|outside india|overseas/.test(t) ? -4 : 2) : 7; else if (o.to === 'XX') s += 1.5; else if (lands.some(l => l !== 'IN' || !home)) s -= 3;
      if (levels.length) s += o.level.some(l => levels.includes(l)) ? 4 : o.level.includes('any') ? 1.5 : -14;
      for (const [k, r] of TYPES) if (r.test(t) && o.type === k) s += 3;
      if (/full|funded|free|no money|afford|low income|poor/.test(t)) s += ['full', 'need', 'free'].includes(o.fund) ? 2 : -4;
      if (young && o.type === 'exchange' && o.level.includes('hs')) s += o.open ? 6 : 3;
      if (indian && o.india) s += o.india === 'yes' ? 1.5 : -30;
      if (home && /india/.test(hay)) s += 2.5;
      if (/deadline|soon|closing|this month|next month|now|date/.test(t) && o.date) s += 6;
      for (const x of words) if (hay.includes(x)) s += plain(o.name).includes(x) ? 4 : 2;
      if (words.some(x => rare(x) && plain(o.name).split(/[^\p{L}\p{N}]+/u).includes(x))) s += 24;
      score.set(o, score.get(o) + s * w);
    }
  });
  const today = new Date().toISOString().slice(0, 10);
  return opps.filter(o => !o.date || o.date >= today).map(o => [o, score.get(o) + (o.to === to ? 2.5 : 0) + (o.open ? .4 : 0)]).sort((a, b) => b[1] - a[1]).slice(0, 26).map(x => x[0]);
}
