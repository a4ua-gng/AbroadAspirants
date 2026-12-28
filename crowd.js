// One light for every member, on the real globe. The page scrolls it: the lights come on, the lines between countries draw, and the last light is the visitor's.
import * as T from './assets/vendor/three-r180-2.js';
import { makeEarth, orbit, spot, clamp, step, mix } from './earth.js';
import { $, $$, root, calm, measured } from './site.js';
import { crowd, total, lands } from './crowd-data.js';

const GOLD = Math.PI * (3 - Math.sqrt(5)), rnd = (s => () => (s = (s * 16807) % 2147483647) / 2147483647)(343), HOME = { lat: crowd[0][2], lon: crowd[0][3] };
// The members of a country sit in an even spiral round its middle. It shows how many there are, not where anybody lives.
function lights() {
  const all = crowd.flatMap(([, n, lat, lon], c) => { const up = spot(lat, lon), east = new T.Vector3(0, 1, 0).cross(up).normalize(), north = up.clone().cross(east); return Array.from({ length: n }, (_, k) => { const r = n > 1 ? .0108 * Math.sqrt(k + .5) : 0, a = k * GOLD; return { at: up.clone().addScaledVector(east, Math.cos(a) * r).addScaledVector(north, Math.sin(a) * r).normalize(), c }; }); });
  // Two in India first, because two people started it. After that the order is shuffled.
  const first = all.splice(0, 2); for (let i = all.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [all[i], all[j]] = [all[j], all[i]]; } return [...first, ...all];
}

export async function startCrowd(canvas) {
  const box = $('.crowd'), view = $('.crowd-view'), num = $('#crowd-n'), says = $$('.crowd-say'), chips = $$('#crowd-list button'), stops = $$('#land-list button'), cards = $$('.land-card'), tour = $('#tour');
  const small = innerWidth < 700 || matchMedia('(pointer: coarse)').matches, renderer = new T.WebGLRenderer({ canvas, antialias: !small, powerPreference: 'high-performance' }); renderer.toneMapping = T.ACESFilmicToneMapping; renderer.autoClear = false;
  const earth = makeEarth(renderer, { small }), all = lights(), N = all.length; let dpr = Math.min(devicePixelRatio || 1, small ? 1.4 : 1.6), W = 0, H = 0;

  const geo = new T.BufferGeometry(), at = new Float32Array(N * 3), info = new Float32Array(N * 3); all.forEach((l, i) => { l.at.toArray(at, i * 3); info[i * 3] = i; info[i * 3 + 1] = rnd(); info[i * 3 + 2] = l.c; }); geo.setAttribute('position', new T.Float32BufferAttribute(at, 3)); geo.setAttribute('info', new T.Float32BufferAttribute(info, 3));
  const mat = new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, uniforms: { lit: { value: 0 }, time: { value: 0 }, px: { value: 1 }, only: { value: -1 } },
    vertexShader: `attribute vec3 info; uniform float lit, time, px, only; varying float on, warm, pick;
      void main() { on = smoothstep(0., 6., lit - info.x); warm = info.y; pick = only < 0. ? 1. : (abs(info.z - only) < .5 ? 1.5 : .22);
        float rise = 1.006 + (1. - pow(1. - on, 3.)) * (.012 + info.y * .05) + sin(time * .7 + info.y * 40.) * .0022; vec4 v = modelViewMatrix * vec4(position * rise, 1.); gl_Position = projectionMatrix * v; gl_PointSize = px * (.044 + .02 * info.y + .05 * (1. - on)) / -v.z; }`,
    fragmentShader: `varying float on, warm, pick; void main() { float r = length(gl_PointCoord * 2. - 1.), core = smoothstep(.3, .06, r), halo = exp(-r * 4.2) * smoothstep(1., .7, r); vec3 c = mix(vec3(1., .5, .16), vec3(1., .74, .42), warm); gl_FragColor = vec4(mix(c, vec3(1., .97, .9), core), (core + halo * .8) * on * pick); }` });
  const pts = new T.Points(geo, mat); pts.frustumCulled = false; pts.renderOrder = 5; earth.scene.add(pts);
  const lines = crowd.slice(1).map(([, , lat, lon], i) => ({ r: earth.route({ lat, lon }, HOME, { width: .0021, high: .16 }), i })); lines.forEach(l => l.r.set(0));

  // A gold pin and a gold line for each country where a member won, went or got through.
  const wins = lands.map(([, lat, lon], i) => ({ pin: earth.dot({ lat, lon }, .085, '#ffc23d'), r: lat === HOME.lat ? null : earth.route(HOME, { lat, lon }, { width: .0042, high: .2, tone: 1 }), i, on: 0 })); wins.forEach(w => { w.pin.set(0); w.r?.set(0); });

  // The camera looks at a point on the line, a little before the pin, so the line and the pin are both in view.
  const look = wins.map(({ r }, i) => { if (!r) return { lat: lands[i][1], lon: lands[i][2] }; const v = r.path.at(r.path.angle * .74, 1); return { lat: Math.asin(v.y) * 180 / Math.PI, lon: Math.atan2(v.z, -v.x) * 180 / Math.PI - 180 }; });

  let you = null, me = { lat: HOME.lat, lon: HOME.lon }, chosen = -1, focus = null;
  fetch('api/where', { signal: AbortSignal.timeout(4000) }).then(r => r.json()).then(w => { if (Number.isFinite(w.lat) && Number.isFinite(w.lon)) me = { lat: w.lat, lon: w.lon }; }).catch(() => {}).finally(() => { you = earth.dot(me, .1, '#ffffff'); you.set(0); });

  function size() { W = view.clientWidth; H = view.clientHeight; renderer.setPixelRatio(dpr); renderer.setSize(W, H, false); earth.resize(W, H); mat.uniforms.px.value = H * dpr * 1.55; }
  new ResizeObserver(size).observe(view); size();
  const area = measured(() => { const r = box.getBoundingClientRect(); return { top: r.top + scrollY, run: Math.max(1, r.height - innerHeight), h: r.height }; });

  /* the camera: over India, back to see everybody, round to the Americas, home to the visitor */
  const wide = () => W > 820, keys = () => { const k = wide() ? 1 : 1.42, mid = HOME.lon; return [[0, 16, mid + 7, 2.15 * k], [.1, 18, mid + 4, 2.3 * k], [.27, 20, mid - 16, 3.05 * k], [.45, 22, mid + 24, 3.2 * k], [.78, 24, mid - 158, 3.3 * k], [.93, clamp(me.lat, -40, 48) * .8, mid - 360 + ((me.lon - mid + 540) % 360 - 180), 2.35 * k], [1, clamp(me.lat, -40, 48) * .8, mid - 360 + ((me.lon - mid + 540) % 360 - 180), 2.25 * k]]; };
  function path(p) { const k = keys(); let i = 1; while (i < k.length - 1 && k[i][0] < p) i++; const a = k[i - 1], b = k[i], t = step(a[0], b[0], p); return a.map((v, j) => j ? mix(v, b[j], t) : 0).slice(1); }

  const sun = new T.Vector3(), cam = { lat: 16, lon: 86, d: 3 }; let last = performance.now(), clock = 0, at0 = 0, shown = -1, stage = -1, slow = 0, frames = 0, live = false, started = false;
  const pick = i => { chosen = i; chips.forEach((c, k) => c.setAttribute('aria-pressed', String(k === i))); };
  chips.forEach((b, i) => b.addEventListener('click', () => { pick(chosen === i ? -1 : i); focus = chosen < 0 ? null : { lat: crowd[i][2], lon: crowd[i][3] }; }));
  // The tour of the wins goes on by itself until somebody picks a country or stops it.
  let stop = -1, touring = true, next = 0; const row = $('#land-list');
  function visit(i) { stop = i; next = clock + 3.6; focus = { ...look[i], tour: true }; stops.forEach((b, k) => b.setAttribute('aria-pressed', String(k === i))); cards.forEach((c, k) => c.classList.toggle('on', k === i)); const b = stops[i].parentElement; if (row.scrollWidth > row.clientWidth) row.scrollTo({ left: b.offsetLeft - row.offsetLeft - 20, behavior: 'smooth' }); }
  const drive = on => { touring = on; next = clock + .2; tour.textContent = on ? 'Stop the tour' : 'Start the tour'; }; tour.addEventListener('click', () => drive(!touring)); stops.forEach((b, i) => b.addEventListener('click', () => { drive(false); visit(i); }));
  function frame(now) {
    if (!live) return; requestAnimationFrame(frame); const raw = (now - last) / 1000, dt = Math.min(raw, .05); last = now; clock += dt; earth.feed();
    const a = area(), want = clamp((scrollY - a.top) / a.run); at0 += (want - at0) * (1 - Math.exp(-dt * 7)); if (Math.abs(want - at0) > .4) at0 = want; const p = at0;
    if (focus && !focus.tour) { focus.p ??= want; if (Math.abs(want - focus.p) > .05) { focus = null; pick(-1); } }
    const lit = p < .03 ? 2 : Math.round(mix(2, total, step(.03, .24, p) ** 1.25)); if (lit !== shown) { shown = lit; num.textContent = lit; } const many = p > .17; if (many !== wide.many) { wide.many = many; $('#crowd-h').textContent = many ? 'Now somebody is always awake.' : 'It started with two.'; } mat.uniforms.lit.value += (lit + 7 - mat.uniforms.lit.value) * (1 - Math.exp(-dt * 9)); mat.uniforms.time.value = clock; mat.uniforms.only.value = stage === 2 ? 99 : chosen; if (stage === 2 && touring && clock > next) visit((stop + 1) % lands.length);
    wins.forEach(w => { const want = stage === 2 ? 1 : 0; w.on += (want - w.on) * (1 - Math.exp(-dt * (want ? 2.6 : 6))); const o = w.on < .004 ? 0 : w.on; w.pin.set(o, w.i === stop ? 1 : .55); w.r?.set(o, w.i === stop ? 1 : .34); });
    lines.forEach(({ r, i }) => { const k = step(.2 + (i % 9) * .01, .36 + (i % 9) * .01, p) * (1 - step(.44, .5, p)); r.set(k, chosen < 0 ? .8 - .62 * step(.4, .5, p) : i + 1 === chosen || chosen === 0 ? 1 : .08); }); you?.set(step(.84, .92, p), 1);
    const s = p < .25 ? 0 : p < .48 ? 1 : p < .82 ? 2 : 3; if (s !== stage) { stage = s; if (s === 2) visit(stop < 0 ? 0 : stop); else if (focus) { focus = null; pick(-1); } says.forEach((n, i) => { n.classList.toggle('on', i === s); n.inert = i !== s && !n.contains(document.activeElement); }); }
    let [lat, lon, d] = path(p); if (focus) { lat = clamp(focus.lat, -40, 50); lon = focus.lon + Math.round((cam.lon - focus.lon) / 360) * 360; d = focus.tour ? (wide() ? 2.9 : 4) : wide() ? 2.1 : 3; }
    lon += Math.round((cam.lon - lon) / 360) * 360; const k = focus || cam.free ? 1 - Math.exp(-dt * 3) : 1; cam.free = focus || Math.abs(cam.lon - lon) > .4 && cam.free; cam.lat += (lat - cam.lat) * k; cam.lon += (lon - cam.lon) * k; cam.d += (d - cam.d) * k;
    // Night over the lights, with the sunrise just coming round the edge.
    sun.copy(spot(-12, cam.lon + 128)); earth.render({ pose: orbit(cam.lat, cam.lon + Math.sin(clock * .12) * 1.2, cam.d, wide() ? [.36, 0] : [0, .4]), light: sun, clock, glow: 1, wake: .55 });
    if (raw < .2 && ++frames && (slow += raw) && frames === 80) { if (slow / 80 > .023 && dpr > .8) { dpr = Math.max(.8, dpr - .3); size(); } frames = slow = 0; }
  }
  await earth.ready; while (earth.feed()); await earth.warm();
  new IntersectionObserver(([e]) => { const was = live; live = e.isIntersecting; if (live && !was) { last = performance.now(); requestAnimationFrame(frame); } if (live && !started) { started = true; box.classList.add('live', 'drawn'); document.dispatchEvent(new Event('globe')); } }).observe(view);
  window.aaCrowd = { debug: () => ({ p: at0, lit: shown, stage, stop, touring, dpr, calls: renderer.info.render.calls, N, live }) };
}
