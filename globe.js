// The globe on the flight page: turn it, pick a place, then fly the real route.
import * as T from './assets/vendor/three-r180-2.js';
import { makeEarth, orbit, cruise, between, spot, clamp, step, mix } from './earth.js';
import { places } from './places.js';
import { $ } from './site.js';

// Where the sun is overhead right now, so day and night on the globe are the real ones.
function sunNow() { const d = new Date(), n = (d - Date.UTC(d.getUTCFullYear(), 0, 0)) / 864e5, h = d.getUTCHours() + d.getUTCMinutes() / 60; return spot(-23.44 * Math.cos((n + 10) / 365.25 * 2 * Math.PI), (12 - h) * 15); }

export async function startGlobe({ canvas, state, onAir, tip, onPick }) {
  const small = Math.min(innerWidth, innerHeight) < 600 || matchMedia('(pointer: coarse)').matches, renderer = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.toneMapping = T.ACESFilmicToneMapping; renderer.autoClear = false; const dpr = Math.min(devicePixelRatio || 1, small ? 1.5 : 1.75); let W = 0, H = 0, appliedDpr = 0;
  if (small && CSS.supports('height','100lvh')) canvas.style.height = '100lvh';
  const earth = makeEarth(renderer, { small }), dots = places.map(p => ({ p, d: earth.dot(p, .085) })), sun = sunNow(), light = new T.Vector3();
  let origin = null, line = null, drawn = 0, lat = 22, lon = 60, wantLat = 22, wantLon = 60, spin = 0, hold = false, hot = null, clock = 0, zoom = 0, at = 0;
  const wide = () => W > 820, air = $('#air');
  let measureFrame = 0, airEnd = 0, airViewport = 0;
  function measure() { measureFrame = 0; const w = canvas.clientWidth || innerWidth, h = canvas.clientHeight || innerHeight; if (w !== W || h !== H || dpr !== appliedDpr) { W = w; H = h; appliedDpr = dpr; renderer.setPixelRatio(dpr); renderer.setSize(W, H, false); earth.resize(W, H); } airEnd = air.offsetTop + air.offsetHeight; airViewport = air.firstElementChild?.clientHeight || document.documentElement.clientHeight; }
  const scheduleMeasure = () => { if (!measureFrame) measureFrame = requestAnimationFrame(measure); }; const sizes = new ResizeObserver(scheduleMeasure); sizes.observe(document.body); sizes.observe(air); new MutationObserver(scheduleMeasure).observe(air, { attributes: true, attributeFilter: ['hidden'] }); addEventListener('resize', scheduleMeasure, { passive: true }); measure();

  /* turning and picking */
  let sx = 0, sy = 0, moved = 0; const free = e => state.mode === 'desk' && !e.target.closest?.('a,button,input,label,.bot,.top');
  addEventListener('pointerdown', e => { if (!free(e)) return; hold = true; moved = 0; sx = e.clientX; sy = e.clientY; });
  addEventListener('pointermove', e => {
    if (hold) { const k = .22 * 900 / H; wantLon -= (e.clientX - sx) * k; if (e.pointerType === 'mouse') wantLat = clamp(wantLat + (e.clientY - sy) * k, -55, 70); moved += Math.abs(e.clientX - sx) + Math.abs(e.clientY - sy); sx = e.clientX; sy = e.clientY; }
    hot = e.pointerType === 'mouse' && state.mode === 'desk' && (!hold || moved < 8) && free(e) ? pickAt(e.clientX, e.clientY, 22) : null; canvas.ownerDocument.body.style.cursor = hot ? 'pointer' : hold ? 'grabbing' : '';
    tip.classList.toggle('on', !!hot); if (hot) { tip.textContent = hot.name; tip.style.transform = `translate(${Math.min(e.clientX + 14, W - 200)}px,${e.clientY - 44}px)`; }
  });
  addEventListener('pointerup', e => { if (hold && moved < 8) { const p = pickAt(e.clientX, e.clientY, e.pointerType === 'mouse' ? 22 : 30); if (p) { tip.classList.remove('on'); document.body.style.cursor = ''; onPick(p); } } hold = false; }); addEventListener('pointercancel', () => { hold = false; });
  function pickAt(x, y, reach) { let best = null, d = reach; for (const { p } of dots) { const s = earth.locate(p); if (!s) continue; const k = Math.hypot(s[0] * W - x, s[1] * H - y); if (k < d) { d = k; best = p; } } return best; }

  const place = () => wide() ? [mix(.56, .5, zoom), 0] : [0, -.86], far = () => wide() ? 3.3 : 5.4;
  function pose(p) {
    const desk = orbit(lat, lon, mix(far(), far() * .96, zoom), place()); if (p <= 0 || !line) return desk;
    const u = clamp((p - .1) / .74), c = cruise(line.path, mix(.02, .985, u), small ? 1.2 : 1); return p < .12 ? between(desk, c, step(0, .12, p)) : c;
  }
  let last = performance.now(), wasSeen = null, airDrawn = null;
  function frame(now) {
    requestAnimationFrame(frame); const raw = (now - last) / 1000, dt = Math.min(raw, .05); last = now; clock += dt;
    const flying = state.mode === 'air' && !air.hidden, end = flying ? airEnd : H, seen = scrollY < end; if (seen !== wasSeen) { canvas.style.visibility = seen ? 'visible' : 'hidden'; wasSeen = seen; } if (!seen || document.hidden) { airDrawn = null; return; } earth.feed();
    if (state.mode === 'desk' && !hold) { spin += (1 - spin) * dt; wantLon += dt * 1.6 * spin; } else spin = 0;
    const k = 1 - Math.exp(-dt * (hold ? 14 : 2.6)); lat += (wantLat - lat) * k; lon += (wantLon - lon) * k; zoom += ((state.mode === 'desk' ? 0 : 1) - zoom) * k;
    const want = flying ? clamp(scrollY / Math.max(1, end - airViewport)) : 0; at = small ? want : at + (want - at) * (1 - Math.exp(-dt * 14)); if (Math.abs(want - at) < .0001) at = want;
    const p = at < .0004 ? 0 : at, u = clamp((p - .1) / .74); if (line) { drawn = Math.min(1, drawn + dt * .55); line.set(p > .02 ? Math.min(1, .05 + u * 1.02) : step(0, 1, drawn)); }
    dots.forEach(({ p: q, d }) => d.set(state.mode === 'desk' ? 1 : q === state.to ? (p > .1 ? 0 : 1) : p > 0 ? 0 : .28, q === hot || q === state.to ? 1 : 0)); if (home) home.set(p > .1 ? 0 : 1, 1);
    // In the air you take off at night and fly into the sunrise.
    light.copy(sun); if (p > 0 && line) light.lerp(line.path.at(u * line.path.angle + mix(1.95, .75, step(.12, .8, u))), step(0, .1, p));
    const pic = state.to && flying ? earth.photo(state.to.photo) : null, ready = pic?.live, land = p > .87, thick = Math.max(step(.77, .855, p) * (1 - step(.885, .95, p)), land && !ready ? 1 : 0);
    earth.render({ pose: pose(p), light, clock, glow: 1, wake: 1, veil: { show: land && ready ? 1 : 0, photo: pic, zoom: 1.22 - .16 * step(.87, 1, p), thick, fly: p * 12 + clock * .012 } });
    if (flying && airDrawn !== p) { onAir(p, clamp((p - .1) / .77), Math.sin(u * Math.PI) ** .6); airDrawn = p; } else if (!flying) airDrawn = null;
  }
  let home = null;
  await earth.ready; while (earth.feed()); await earth.warm(); requestAnimationFrame(frame);
  return {
    photo: n => earth.photo(n), debug: () => ({ at, dpr, calls: renderer.info.render.calls }),
    home(s) { origin = s; home?.drop(); home = earth.dot(s, .075, '#ff8ae0'); if (state.mode === 'desk') { wantLat = clamp(s.lat, -30, 40); wantLon = s.lon + 12; } },
    pick(a, b) { this.home(a); line?.drop(); line = null; drawn = 0; at = 0; if (state.near) { wantLat = clamp(b.lat, -40, 50); wantLon = b.lon; return; } line = earth.route(a, b, { width: .005, high: .12 }); earth.photo(b.photo); const m = line.path.at(line.path.angle / 2); wantLat = clamp(90 - Math.acos(m.y) * 180 / Math.PI, -45, 50); let l = Math.atan2(m.z, -m.x) * 180 / Math.PI - 180; while (l - wantLon > 180) l -= 360; while (l - wantLon < -180) l += 360; wantLon = l; },
    clear() { line?.drop(); line = null; at = 0; },
  };
}
