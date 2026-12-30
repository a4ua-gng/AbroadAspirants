// One fixed canvas with two scenes: the flight round the world and the Hall of Fame.
import * as T from './assets/vendor/three-r180-2.js';
import { makeEarth, orbit, cruise, between, spot, km, clamp, step, mix } from './earth.js';
import { places } from './places.js';
import { people, wins } from './data.js';

const P1 = '#C850C0', P5 = '#06B6D4';

// The flight, measured in beats. Clouds close over the picture at each landing and each take-off.
const HOME = { lat: 28.56, lon: 77.1, air: 'DEL', city: 'Delhi' }, CAIRO = { lat: 30.12, lon: 31.41, air: 'CAI', city: 'Cairo' }, KYOTO = { lat: 34.43, lon: 135.24, air: 'KIX', city: 'Kyoto' }, PUNE = { lat: 18.58, lon: 73.92, air: 'PNQ', city: 'Pune' };
const legs = [{ from: HOME, to: PUNE, go: 2.1, land: 3.5, leave: 4.9, photo: 'pune' }, { from: PUNE, to: KYOTO, go: 4.9, land: 6.4, leave: 7.8, photo: 'japan' }, { from: KYOTO, to: CAIRO, go: 7.8, land: 9.1, leave: 10.5, photo: 'giza' }];
const END = 12.4;

export async function startStage({ canvas, onFilm, onReady }) {
  const small = Math.min(innerWidth, innerHeight) < 600 || matchMedia('(pointer: coarse)').matches;
  const renderer = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.toneMapping = T.ACESFilmicToneMapping; renderer.autoClear = false;
  const dpr = Math.min(devicePixelRatio || 1, small ? 1.5 : 1.75); let W = 0, H = 0, appliedDpr = 0, hallNeedsRender = true;
  if (small && CSS.supports('height','100lvh')) canvas.style.height = '100lvh';
  const earth = makeEarth(renderer, { small }), photo = earth.photo;
  const pointer = { x: 0, y: 0 }, aim = { x: 0, y: 0 };
  if (!small) addEventListener('pointermove', e => { aim.x = e.clientX / innerWidth * 2 - 1; aim.y = 1 - e.clientY / innerHeight * 2; }, { passive: true });

  /* ---------- the flight ---------- */
  legs.forEach(l => { l.line = earth.route(l.from, l.to); l.km = km(l.from, l.to); });
  const fan = places.filter(p => p.id !== 'IN').map((p, i) => ({ line: earth.route(HOME, p, { width: .0028, high: .16 }), wait: (i * 7 % 17) / 17 })), dots = places.map(p => earth.dot(p, .05));
  const suns = [[0, spot(58, -128)], [.9, spot(48, -140)], [1.5, spot(12, -138)], [2.2, spot(14, 52)], [4.8, spot(14, 48)], [4.95, spot(6, 78)], [7.7, spot(4, 74)], [7.9, spot(14, 66)], [10.4, spot(14, 24)], [10.6, spot(18, 28)], [END, spot(18, 24)]];
  const light = new T.Vector3();
  function sunAt(t) { let i = suns.findIndex(s => s[0] > t); if (i < 1) i = suns.length - 1; const [a, x] = suns[i - 1], [b, y] = suns[i]; return light.copy(x).lerp(y, step(a, b, t)); }
  const bank = (l, t) => cruise(l.line.path, mix(.03, .97, clamp((t - l.go) / (l.land - l.go))), small ? 1.25 : 1);
  function poseAt(t, intro) {
    const wide = W / H > 1, low = wide ? -1.94 : -1.42, hero = orbit(-22 + t * 5, 82 - t * 4, wide ? 2.35 : 3.5, [0, mix(low - .75, low, intro) + step(0, 1.1, t) * .25]);
    if (t < .75) return hero;
    const night = orbit(12 + (t - 1) * 5, 80 - (t - 1) * 3, wide ? mix(2, 1.62, clamp(t - .8)) : 2.9, wide ? [.34, .02] : [0, .44]);
    if (t < 1.95) return between(hero, night, step(.75, 1.35, t));
    if (t < 2.45) return between(night, bank(legs[0], t), step(1.95, 2.45, t));
    const l = legs.find(x => t < x.leave) || null; if (l) return bank(l, t);
    const far = orbit(20, 62 + (t - 10.5) * 9, wide ? mix(2.5, 3.5, step(10.5, 11.7, t)) : mix(3.6, 7.4, step(10.5, 11.7, t)), wide ? [mix(0, .46, step(10.6, 11.7, t)), 0] : [0, mix(.3, .66, step(10.5, 11.7, t))]);
    return between(cruise(legs[2].line.path, .97), far, step(10.35, 11.3, t));
  }
  let clock = 0, intro = 0, filmDrawn = null;
  function renderFlight(t) {
    let thick = 0, show = 0, pic = null, zoom = 1.05, leg = null;
    for (const l of legs) {
      const near = Math.max(0, 1 - Math.abs(t - l.land) / .24), away = Math.max(0, 1 - Math.abs(t - l.leave) / .2); thick = Math.max(thick, step(0, .86, near), step(0, .86, away));
      if (t >= l.land && t < l.leave) { show = 1; pic = photo(l.photo); zoom = 1.24 - .17 * step(l.land, l.land + .8, t) + .3 * step(l.leave - .5, l.leave, t); thick = Math.max(thick, .22 * (1 - step(l.land + .15, l.land + .6, t))); }
      const u = clamp((t - l.go) / (l.land - l.go)), over = t > 10.5 ? 1 - step(11, 11.6, t) : t > l.leave ? .35 : 1; l.line.set(t < l.go - .2 ? 0 : Math.min(1, u * 1.04 + .05 * step(0, .06, u)), over);
      if (t >= l.go - .05 && t < l.leave - .25) leg = { from: l.from, to: l.to, km: l.km, u, landed: t >= l.land, climb: t < l.land ? Math.sin(u * Math.PI) : 0 };
    }
    fan.forEach(f => f.line.set(step(10.7 + f.wait * .5, 11.6 + f.wait * .6, t), 1)); const lit = step(10.6, 11.4, t); dots.forEach(d => d.set(lit));
    earth.render({ pose: poseAt(t, intro), light: sunAt(t), clock, pointer, glow: mix(.0, 1, intro), wake: mix(.4, 1, step(.3, 1.3, t)), veil: { show: show && pic?.live ? 1 : 0, photo: pic, zoom, thick: show && !pic?.live ? 1 : thick, fly: t * .9 + clock * .012 } });
    if (filmDrawn !== t) { onFilm(t, leg, thick > .55); filmDrawn = t; }
  }

  /* ---------- hall ---------- */
  let hall = null;
  let env = null, logo = null;
  // Heavy work waits for a moment when the page is not moving, unless the visitor is about to reach the hall.
  let moved = 0; addEventListener('scroll', () => { moved = performance.now(); }, { passive: true });
  const quiet = () => new Promise(ok => { (function look() { inView(spots.hall, 1) || performance.now() - moved > 260 ? requestAnimationFrame(() => setTimeout(ok)) : setTimeout(look, 80); })(); });
  async function buildHall() {
    const scene = new T.Scene(), eye = new T.PerspectiveCamera(50, 1, .05, 80), shown = [...wins.filter(w => w.photo || w.real), { empty: true }], gap = 4.1, end = -(shown.length * gap + 9.8);
    scene.background = new T.Color('#07050f'); scene.fog = new T.Fog('#07050f', 6, 25); scene.environment = env; scene.environmentIntensity = .3;
    const things = new T.Group(); scene.add(things);
    const loader = new T.TextureLoader();
    const tile = (n, srgb) => { const t = loader.load(`assets/tex/herringbone-${n}.webp`); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(3, 22); if (srgb) t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t; };
    const length = -end + 10, midZ = end / 2 + 1;
    const wallMat = new T.MeshStandardMaterial({ color: '#2b1f47', roughness: .92, envMapIntensity: .5 });
    for (const s of [-1, 1]) { const w = new T.Mesh(new T.PlaneGeometry(length, 4.4), wallMat); w.position.set(s * 3.1, 2.2, midZ); w.rotation.y = -s * Math.PI / 2; things.add(w);
      const strip = new T.Mesh(new T.BoxGeometry(.03, .035, length), new T.MeshBasicMaterial({ color: s < 0 ? P1 : P5 })); strip.position.set(s * 3.06, .14, midZ); things.add(strip);
      const wash = document.createElement('canvas'); wash.width = 4; wash.height = 128; const q = wash.getContext('2d'), l = q.createLinearGradient(0, 0, 0, 128); l.addColorStop(0, '#0000'); l.addColorStop(1, s < 0 ? P1 : P5); q.fillStyle = l; q.fillRect(0, 0, 4, 128);
      const glow = new T.Mesh(new T.PlaneGeometry(length, 1.7), new T.MeshBasicMaterial({ map: new T.CanvasTexture(wash), transparent: true, opacity: .42, blending: T.AdditiveBlending, depthWrite: false })); glow.position.set(s * 3.08, .95, midZ); glow.rotation.y = -s * Math.PI / 2; things.add(glow); }
    const roof = new T.Mesh(new T.PlaneGeometry(6.4, length), new T.MeshStandardMaterial({ color: '#0d0918', roughness: 1 })); roof.position.set(0, 4.4, midZ); roof.rotation.x = Math.PI / 2; things.add(roof);

    const gold = new T.MeshPhysicalMaterial({ color: '#c9bfe6', metalness: 1, roughness: .22, envMapIntensity: 3.2 });
    const w = 2.3, h = 1.62, frames = [];
    const hang = (win, i) => {
      const s = i % 2 ? 1 : -1, f = new T.Group(); f.position.set(s * 1.72, 1.78, -(i * gap + 6.4)); f.rotation.y = -s * .62;
      f.add(new T.Mesh(new T.BoxGeometry(w + .1, h + .1, .07), gold));
      const c = document.createElement('canvas'), q = c.getContext('2d'); c.width = small ? 1280 : 1536; c.height = Math.round(c.width * h / w); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
      const art = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map: t, toneMapped: false })); art.position.z = .038; f.add(art);
      if (!small) { const pane = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshPhysicalMaterial({ color: 0, roughness: .1, transparent: true, blending: T.AdditiveBlending, depthWrite: false, envMapIntensity: 1 })); pane.position.z = .046; f.add(pane); }
      for (const x of [-w * .4, w * .4]) { const wire = new T.Mesh(new T.BoxGeometry(.008, 2, .008), gold); wire.position.set(x, h / 2 + 1, 0); f.add(wire); }
      things.add(f);
      if (win.empty) { const S = c.width / 1152, g = q.createLinearGradient(0, 0, c.width, c.height); q.fillStyle = '#120b24'; q.fillRect(0, 0, c.width, c.height); g.addColorStop(0, P1); g.addColorStop(.5, '#8b5cf6'); g.addColorStop(1, P5); q.strokeStyle = g; q.lineWidth = 7 * S; q.setLineDash([34 * S, 22 * S]); q.strokeRect(46 * S, 46 * S, c.width - 92 * S, c.height - 92 * S); q.fillStyle = '#fff'; q.textAlign = 'center'; q.font = `700 ${122 * S}px Syne`; q.fillText('You can be', c.width / 2, c.height / 2 - 34 * S); q.fillText('here next', c.width / 2, c.height / 2 + 100 * S); q.fillStyle = '#e2d9f5'; q.font = `400 ${40 * S}px Outfit`; q.fillText('This frame is waiting for a name.', c.width / 2, c.height / 2 + 196 * S); t.needsUpdate = true; earth.queue(t); return f; }
      fetch(win.real ? `assets/real/${win.real}.webp` : `assets/photo/${win.photo}.webp`).then(r => r.ok ? r : (win.real ? Promise.reject(Error('Photo unavailable')) : fetch(`assets/photo/${win.photo}-m.webp`))).then(r => { if (!r.ok) throw Error('Photo unavailable'); return r.blob(); }).then(b => createImageBitmap(b)).then(im => {
        const S = c.width / 1152, k = Math.max(c.width / im.width, c.height / im.height);
        q.drawImage(im, (c.width - im.width * k) / 2, (c.height - im.height * k) / 2, im.width * k, im.height * k); im.close();
        const l = q.createLinearGradient(0, c.height * .3, 0, c.height); l.addColorStop(0, '#09090f00'); l.addColorStop(1, '#09090fee'); q.fillStyle = l; q.fillRect(0, 0, c.width, c.height);
        q.fillStyle = '#fff'; q.font = `700 ${116 * S}px Syne`; q.fillText(win.place, 54 * S, c.height - 178 * S); q.font = `500 ${44 * S}px Outfit`; q.fillText(win.what, 58 * S, c.height - 108 * S, c.width - 116 * S);
        q.fillStyle = '#e2d9f5'; q.font = `400 ${36 * S}px Outfit`; q.fillText(win.who.map(x => people[x]).join('  '), 58 * S, c.height - 54 * S, c.width - 116 * S); t.needsUpdate = true; earth.queue(t);
      }).catch(() => {});
      return f;
    };
    for (const [i, win] of shown.entries()) { if (i % 3 === 0) await quiet(); frames.push(hang(win, i)); }
    await quiet();
    const logoTex = new T.CanvasTexture((() => { const c = document.createElement('canvas'); c.width = 768; c.height = 840; c.getContext('2d').drawImage(logo, 0, 0, 768, 840); return c; })()); logoTex.colorSpace = T.SRGBColorSpace;
    const sign = new T.Mesh(new T.PlaneGeometry(2.6, 2.6 * logo.height / logo.width), new T.MeshBasicMaterial({ map: logoTex, transparent: true, toneMapped: false, fog: false })); sign.position.set(0, 1.95, end + .5); things.add(sign);
    const wall = new T.Mesh(new T.PlaneGeometry(6.4, 4.4), new T.MeshStandardMaterial({ color: '#140d26', roughness: 1 })); wall.position.set(0, 2.2, end); things.add(wall);

    // Polished floor: the hall drawn again upside down, seen through dark wood.
    if (!small) { const under = things.clone(); under.scale.y = -1; scene.add(under); }
    const floor = new T.Mesh(new T.PlaneGeometry(6.4, length), new T.MeshStandardMaterial({ map: tile('dif', true), normalMap: tile('nor'), roughnessMap: tile('rou'), color: '#4b3a72', transparent: !small, opacity: small ? 1 : .8, envMapIntensity: .8 })); floor.rotation.x = -Math.PI / 2; floor.position.z = midZ; floor.renderOrder = 2; scene.add(floor);
    scene.add(new T.HemisphereLight('#b9a4ff', '#1a0f2e', 1.5));
    const lamp = new T.PointLight('#ffe6f5', 14, 11, 1.6); scene.add(lamp);
    const look = new T.Vector3(), at = new T.Vector3();
    return { scene, eye, render(p) {
      const wide = W / H; eye.fov = wide > 1 ? 50 : 59; const lead = wide > 1 ? 2.75 : 3.4, z = mix(1.6, end + (wide > 1 ? 4.6 : 5.6), clamp(p)), pos = (-(z - lead) - 4.2) / gap, n = Math.floor(pos), f = pos - n;
      const target = k => k < 0 ? at.set(0, 1.7, z - 6) : k >= frames.length ? at.set(0, 1.85, end) : at.copy(frames[k].position);
      look.copy(target(n)); look.lerp(target(n + 1), wide > 1 ? step(.2, .7, f) : step(.08, .5, f));
      const turn = wide > 1 ? .62 : .96; look.x *= turn; const sway = look.x * (wide > 1 ? -.22 : -.46);
      eye.position.set(sway + pointer.x * .12, 1.62 + pointer.y * .06, z); eye.lookAt(look.x + pointer.x * .1, look.y - .06, look.z); eye.updateProjectionMatrix(); lamp.position.set(0, 3.3, z - 2.4);
      renderer.clear(); renderer.render(scene, eye);
    } };
  }

  /* ---------- loop ---------- */
  const filmEl = document.querySelector('[data-scene="film"]'), hallEl = document.querySelector('[data-scene="hall"]'), spots = {};
  let measureFrame = 0;
  function measure() {
    measureFrame = 0;
    const nextW = canvas.clientWidth || innerWidth, nextH = canvas.clientHeight || innerHeight;
    if (W !== nextW || H !== nextH || appliedDpr !== dpr) { W = nextW; H = nextH; appliedDpr = dpr; hallNeedsRender = true; renderer.setPixelRatio(dpr); renderer.setSize(W, H, false); earth.resize(W, H); if (hall) { hall.eye.aspect = W / H; hall.eye.updateProjectionMatrix(); } }
    for (const [k, el] of [['film', filmEl], ['hall', hallEl]]) { const r = el.getBoundingClientRect(); spots[k] = { top: r.top + scrollY, h: r.height, viewport: el.firstElementChild?.clientHeight || H }; }
  }
  const scheduleMeasure = () => { if (!measureFrame) measureFrame = requestAnimationFrame(measure); }; const sizes = new ResizeObserver(scheduleMeasure); sizes.observe(document.body); sizes.observe(filmEl); sizes.observe(hallEl); addEventListener('resize', scheduleMeasure, { passive: true }); measure();

  // The picture follows the scroll with weight, like an aircraft, instead of jumping with each notch of the wheel.
  let last = performance.now(), at = null, opened = 0, hallAt = null, hallDrawn = null, visibleScene = null;
  const inView = (s, m = 0) => scrollY + s.viewport * (1 + m) > s.top && scrollY < s.top + s.h + s.viewport * m;
  const progress = s => clamp((scrollY - s.top) / Math.max(1, s.h - s.viewport));
  function frame(now) {
    requestAnimationFrame(frame);
    const raw = (now - last) / 1000, dt = Math.min(raw, .05); last = now; clock += dt;
    const s = inView(spots.film) ? 'film' : inView(spots.hall) ? 'hall' : null;
    if (s !== visibleScene) { canvas.style.visibility = s ? 'visible' : 'hidden'; visibleScene = s; hallDrawn = null; }
    if (!s || document.hidden) { at = hallAt = hallDrawn = filmDrawn = null; return; }
    const uploaded = earth.feed();
    for (const k of ['x', 'y']) pointer[k] += (aim[k] - pointer[k]) * (1 - Math.exp(-dt * 3));
    if (opened) { intro = 1 - Math.pow(1 - clamp((clock - opened) / 3.6), 3); }
    if (s === 'film') { const want = progress(spots.film) * END; at = at === null || small ? want : at + (want - at) * (1 - Math.exp(-dt * 14)); if (Math.abs(want - at) < .001) at = want; renderFlight(at); hallAt = hallDrawn = null; } else { at = null; const want = progress(spots.hall); hallAt = hallAt === null || small ? want : hallAt + (want - hallAt) * (1 - Math.exp(-dt * 14)); if (Math.abs(want - hallAt) < .00015) hallAt = want; if (hall && (!small || uploaded || hallNeedsRender || hallDrawn === null || Math.abs(hallAt - hallDrawn) > .00008)) { hall.render(hallAt); hallDrawn = hallAt; hallNeedsRender = false; } }
    // The backing buffer remains stable while scrolling; only actual viewport changes resize it.
  }
  // The hall is built while the opening line is still on screen.
  const art = [new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = 'assets/brand/logo.webp'; }), ...['700 40px Syne', '400 40px Outfit', '500 40px Outfit'].map(f => document.fonts.load(f).catch(() => {}))];
  async function openHall() { [logo] = await Promise.all(art); const h = await buildHall(); h.eye.aspect = W / H; h.eye.updateProjectionMatrix(); await renderer.compileAsync(h.scene, h.eye).catch(() => {}); await quiet(); renderer.setScissorTest(true); renderer.setScissor(0, 0, 4, 4); h.render(0); renderer.setScissorTest(false); hall = h; hall.eye.aspect = W / H; }
  await earth.ready; while (earth.feed()); await earth.warm(); env = new T.PMREMGenerator(renderer).fromScene(new T.RoomEnvironment(), .03).texture; openHall().catch(e => console.warn('Hall:', e.message)); legs.forEach(l => photo(l.photo));
  requestAnimationFrame(frame); requestAnimationFrame(() => requestAnimationFrame(onReady));
  return { open() { opened = opened || clock || .001; }, skip() { opened = clock - 9; }, debug: () => ({ dpr, hall: !!hall, at, calls: renderer.info.render.calls }) };
}
