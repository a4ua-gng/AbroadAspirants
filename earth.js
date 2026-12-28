// The Earth, the flight paths over it, and the clouds between the sky and a photograph.
import * as T from './assets/vendor/three-r180-2.js';

export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const step = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); };
export const mix = (a, b, t) => a + (b - a) * t;
const RAD = Math.PI / 180, UP = new T.Vector3(0, 1, 0);

/* ---------- places on the sphere ---------- */
export function spot(lat, lon, r = 1) { const p = (90 - lat) * RAD, q = (lon + 180) * RAD; return new T.Vector3(-r * Math.sin(p) * Math.cos(q), r * Math.cos(p), r * Math.sin(p) * Math.sin(q)); }
export function km(a, b) { return Math.round(spot(a.lat, a.lon).angleTo(spot(b.lat, b.lon)) * 6371); }
// A great circle from one place to another, measured by angle, so it can also run past the end.
export function circle(a, b) {
  const from = spot(a.lat, a.lon), to = spot(b.lat, b.lon), angle = from.angleTo(to), side = to.clone().addScaledVector(from, -from.dot(to)).normalize();
  return { angle, at: (x, r = 1) => from.clone().multiplyScalar(Math.cos(x) * r).addScaledVector(side, Math.sin(x) * r) };
}

/* ---------- camera positions ---------- */
const look = new T.Matrix4();
function shot(pos, target, up, shift = [0, 0], fov = 35) { return { pos, quat: new T.Quaternion().setFromRotationMatrix(look.lookAt(pos, target, up)), shift, fov }; }
// Looking straight at the globe from above one point. `shift` slides the picture in screen halves.
export function orbit(lat, lon, dist, shift, fov) { return shot(spot(lat, lon, dist), new T.Vector3(), UP, shift, fov); }
// In the air on a flight, `u` of the way along, looking ahead to the horizon.
export function cruise(path, u, height = 1, fov = 48) {
  const x = u * path.angle, alt = (.07 + .2 * Math.sin(clamp(u) * Math.PI) * Math.min(1, path.angle / .8)) * height, pos = path.at(x, 1 + alt), ahead = Math.acos(1 / (1 + alt));
  return shot(pos, path.at(x + ahead * .82, 1), pos.clone().normalize(), [0, -.12], fov);
}
export function between(a, b, t) {
  const d = mix(a.pos.length(), b.pos.length(), t), q = new T.Quaternion().setFromUnitVectors(a.pos.clone().normalize(), b.pos.clone().normalize());
  return { pos: a.pos.clone().normalize().applyQuaternion(new T.Quaternion().slerp(q, t)).multiplyScalar(d), quat: a.quat.clone().slerp(b.quat, t), shift: [mix(a.shift[0], b.shift[0], t), mix(a.shift[1], b.shift[1], t)], fov: mix(a.fov, b.fov, t) };
}

const COVER = `vec2 cover(vec2 p, float aspect, float zoom, vec2 shift, vec2 res) { float s = res.x / res.y; vec2 k = s > aspect ? vec2(1., aspect / s) : vec2(s / aspect, 1.); return (p - .5) * k / zoom + .5 + shift * (1. - k / zoom) * .5; }`;
const FULL = 'void main(){ gl_Position = vec4(position.xy, 1., 1.); }';

export function makeEarth(renderer, { small }) {
  const uploads = [], textures = {}, res = { value: new T.Vector2(1, 1) }, time = { value: 0 }, sun = { value: new T.Vector3(1, .3, 0) }, eye = { value: new T.Vector3() };
  // Pictures decode off the main thread and go to the graphics card one per frame. The options keep the pixels as they are in the file.
  function picture(url, wrap) {
    if (textures[url]) return textures[url];
    const t = textures[url] = new T.Texture(); t.flipY = false; t.generateMipmaps = true; t.minFilter = T.LinearMipmapLinearFilter; t.anisotropy = 8; t.aspect = 1.5; t.live = false; if (wrap) t.wrapS = T.RepeatWrapping;
    t.ready = fetch(url).then(r => { if (!r.ok) throw Error(url); return r.blob(); }).then(b => createImageBitmap(b, { imageOrientation: 'flipY', colorSpaceConversion: 'none', premultiplyAlpha: 'none' })).then(i => { t.image = i; t.aspect = i.width / i.height; t.needsUpdate = true; uploads.push(t); });
    return t;
  }
  const map = n => picture(`assets/earth/${n}${small ? '-m' : ''}.webp`, true), photo = n => picture(`assets/photo/${n}${small ? '-m' : ''}.webp`);

  const scene = new T.Scene(), cam = new T.PerspectiveCamera(35, 1, .005, 40), flat = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const board = (mat, order) => { const m = new T.Mesh(new T.PlaneGeometry(2, 2), mat); m.frustumCulled = false; m.renderOrder = order; return m; };

  /* the sky: stars, and air that glows round the edge of the planet */
  const skyMat = new T.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: { res, eye, sun, time, ray: { value: new T.Matrix4() }, glow: { value: 1 } }, vertexShader: FULL,
    fragmentShader: `uniform vec2 res; uniform vec3 eye, sun; uniform mat4 ray; uniform float time, glow;
      float hash(vec3 p) { p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
      void main() {
        vec4 q = ray * vec4(gl_FragCoord.xy / res * 2. - 1., 1., 1.); vec3 d = normalize(q.xyz / q.w - eye);
        float along = -dot(eye, d), miss = along > 0. ? length(eye + d * along) : length(eye), h = max(0., miss - 1.);
        vec3 edge = normalize(eye + d * max(along, 0.)); float lit = dot(edge, sun);
        vec3 tint = mix(vec3(.55, .28, 1.), mix(vec3(.2, .5, 1.), vec3(.55, .85, 1.), smoothstep(.2, 1., lit)), smoothstep(-.55, .35, lit));
        float air = exp(-h * 42.) * 1.05 + exp(-h * 11.) * .42 + exp(-h * 3.2) * .16;
        vec3 c = mix(vec3(.018, .016, .045), vec3(.03, .03, .1), exp(-h * 1.6)) + tint * air * glow * (.35 + .75 * smoothstep(-.7, .6, lit));
        vec3 g = d * 190., cell = floor(g); float s = hash(cell); if (s > .9935) { vec3 f = fract(g) - .5; float tw = .65 + .35 * sin(time * 1.4 + s * 9000.); c += vec3(.85, .88, 1.) * smoothstep(.34, 0., length(f)) * tw * (s - .9935) * 150. * smoothstep(.0, .25, h); }
        gl_FragColor = vec4(c, 1.);
      }` });
  const sky = new T.Scene(); sky.add(board(skyMat, 0));

  /* the planet */
  const landMat = new T.ShaderMaterial({ uniforms: { day: { value: map('day') }, night: { value: map('night') }, relief: { value: map('relief') }, sun, eye, time, wake: { value: 1 } },
    vertexShader: 'varying vec2 vUv; varying vec3 vN; void main(){ vUv = uv; vN = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader: `uniform sampler2D day, night, relief; uniform vec3 sun, eye; uniform float time, wake; varying vec2 vUv; varying vec3 vN;
      void main() {
        vec3 n = normalize(vN), v = normalize(eye - n), east = normalize(cross(vec3(0., 1., 0.), n)), north = cross(n, east);
        vec2 e = vec2(1. / 2048., 1. / 1024.); vec3 r = texture2D(relief, vUv).rgb; float hx = texture2D(relief, vUv + vec2(e.x, 0.)).r - r.r, hy = texture2D(relief, vUv + vec2(0., e.y)).r - r.r;
        vec3 b = normalize(n - (east * hx + north * hy) * 2.4); float flatSun = dot(n, sun), d = dot(b, sun), lit = smoothstep(-.12, .3, flatSun);
        vec2 cu = vUv + vec2(time * .00025, 0.); float cloud = smoothstep(.22, .95, texture2D(relief, cu).b), shade = smoothstep(.22, .95, texture2D(relief, cu + vec2(.0016, .001)).b);
        vec3 land = texture2D(day, vUv).rgb; float water = smoothstep(.55, .2, r.g);
        land = pow(land, vec3(.95)); land = land / (.72 + .62 * max(land.r, max(land.g, land.b))); land = mix(land, vec3(.035, .13, .34) + land * .55, water * .7);
        vec3 c = land * (.08 + 1.02 * max(0., d)) * (1. - shade * .42);
        vec3 hv = normalize(sun + v); c += vec3(.95, .8, .72) * pow(max(0., dot(n, hv)), 110.) * water * .3 * lit;
        c = mix(c, vec3(.97, .96, 1.) * (.16 + .95 * max(0., flatSun)), cloud * .88);
        vec3 lights = texture2D(night, vUv).rgb; float l = dot(lights, vec3(.33)); vec3 dark = vec3(.018, .02, .058) + texture2D(day, vUv).rgb * vec3(.05, .055, .12) + cloud * vec3(.03, .034, .07);
        dark += (vec3(1., .72, .42) * smoothstep(.12, .75, l) * 1.5 + vec3(1., .5, .75) * smoothstep(.05, .5, l) * .22) * (1. - cloud * .6) * wake;
        c = mix(dark, c, lit);
        float dusk = smoothstep(.0, .14, flatSun) * smoothstep(.36, .12, flatSun); c += vec3(.5, .2, .28) * dusk * .22;
        float rim = pow(1. - max(0., dot(n, v)), 3.2); vec3 air = mix(vec3(.45, .25, 1.), vec3(.3, .62, 1.), smoothstep(-.4, .4, flatSun)); c += air * rim * (.42 + .75 * smoothstep(-.6, .5, flatSun));
        gl_FragColor = vec4(c, 1.);
      }` });
  scene.add(new T.Mesh(new T.SphereGeometry(1, small ? 96 : 160, small ? 64 : 110), landMat));

  /* flight paths */
  function route(a, b, { width = .0034, tone = 0, high = .035 } = {}) {
    const path = circle(a, b), pts = []; for (let i = 0; i <= 90; i++) { const u = i / 90; pts.push(path.at(u * path.angle, 1.0025 + Math.sin(u * Math.PI) * high * Math.min(1, path.angle / 1.2))); }
    const mat = new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, uniforms: { head: { value: 0 }, alpha: { value: 1 }, time, tone: { value: tone } },
      vertexShader: 'varying float u; void main(){ u = uv.x; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
      fragmentShader: `uniform float head, alpha, time, tone; varying float u; void main(){ if (u > head) discard; float tip = exp(-(head - u) * 26.) * smoothstep(0., .12, head), ends = smoothstep(0., .05, u) * smoothstep(0., .014, head - u), run = pow(.5 + .5 * sin(u * 34. - time * 2.4), 6.);
        vec3 c = mix(mix(vec3(.78, .31, .78), vec3(.55, .42, 1.), smoothstep(0., .5, u)), vec3(.1, .8, .95), smoothstep(.45, 1., u)); c = mix(c, vec3(1., .66, .16), tone); gl_FragColor = vec4(c * (.75 + run * .5) + vec3(1.) * tip * .9, alpha * ends * (.8 + tip)); }` });
    const mesh = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts), 110, width, 6), mat); mesh.renderOrder = 3; scene.add(mesh);
    return { path, mesh, set(head, alpha = 1) { mat.uniforms.head.value = head; mat.uniforms.alpha.value = alpha; mesh.visible = head > 0 && alpha > .01; }, drop() { scene.remove(mesh); mesh.geometry.dispose(); mat.dispose(); } };
  }
  /* glowing dots on places */
  const DOT = new T.PlaneGeometry(1, 1);
  function dot(p, size = .035, colour = '#8fd8ff') {
    const mat = new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending, uniforms: { time, alpha: { value: 1 }, hot: { value: 0 }, c: { value: new T.Color(colour) }, seed: { value: Math.abs(p.lat + p.lon) } },
      vertexShader: 'varying vec2 p; void main(){ p = uv * 2. - 1.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
      fragmentShader: `uniform float time, alpha, hot, seed; uniform vec3 c; varying vec2 p; void main(){ float r = length(p), k = fract(time * .35 + seed * .137), ring = smoothstep(.07, 0., abs(r - k * .95)) * (1. - k), core = smoothstep(.24 + hot * .12, .1, r); gl_FragColor = vec4(mix(c, vec3(1.), core * .7), alpha * (core + ring * (.55 + hot))); }` });
    const m = new T.Mesh(DOT, mat), s = spot(p.lat, p.lon, 1.004); m.position.copy(s); m.lookAt(s.clone().multiplyScalar(2)); m.scale.setScalar(size); m.renderOrder = 4; scene.add(m);
    return { mesh: m, set(alpha, hot = 0) { mat.uniforms.alpha.value = alpha; mat.uniforms.hot.value = hot; m.visible = alpha > .01; }, drop() { scene.remove(m); mat.dispose(); } };
  }

  /* a photograph behind clouds */
  const veilMat = new T.ShaderMaterial({ depthTest: false, depthWrite: false, transparent: true, uniforms: { res, time, map: { value: null }, aspect: { value: 1.5 }, show: { value: 0 }, zoom: { value: 1 }, shift: { value: new T.Vector2() }, thick: { value: 0 }, fly: { value: 0 }, night: { value: 0 } }, vertexShader: FULL,
    fragmentShader: `uniform vec2 res, shift; uniform sampler2D map; uniform float aspect, show, zoom, thick, fly, time, night; ${COVER}
      float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
      float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x), mix(hash(i + vec2(0., 1.)), hash(i + 1.), f.x), f.y); }
      float fbm(vec2 p) { float a = .5, s = 0.; for (int i = 0; i < ${small ? 4 : 5}; i++) { s += a * noise(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p + 7.3; a *= .5; } return s; }
      void main() {
        vec2 p = gl_FragCoord.xy / res; vec3 c = vec3(0.); float a = 0.;
        if (show > 0.) { c = texture2D(map, cover(p, aspect, zoom, shift, res)).rgb; a = show; }
        if (thick > .002) {
          vec2 q = (p - vec2(.5, .46)) * vec2(res.x / res.y, 1.); float d = 0., lift = 0., w = 0.;
          for (int i = 0; i < 3; i++) { float k = fract(fly + float(i) / 3.), s = mix(4.2, .55, k), m = sin(k * 3.14159); vec2 o = q * s + float(i) * 19.7 + vec2(time * .02, 0.); float n = fbm(o + fbm(o * .7) * .6); d += n * m; lift += fbm(o + vec2(.1, .22)) * m; w += m; }
          d /= w; lift /= w;
          float t = thick * 1.75 - .28 * (1. - thick) * (p.y - .15) * 2.2, dens = smoothstep(1. - t * .92, 1.32 - t * .92, d + .34); dens = max(dens, smoothstep(.86, 1., thick));
          float light = clamp(.62 + (d - lift) * 2.6 + p.y * .3, 0., 1.);
          vec3 dayCloud = mix(mix(vec3(.62, .55, .86), vec3(.86, .74, .93), p.x), vec3(1., .985, 1.), light), nightCloud = mix(vec3(.07, .08, .22), vec3(.32, .42, .82), light), k = mix(dayCloud, nightCloud, night);
          c = mix(c, k, dens); a = max(a, dens);
          if (show < 1.) c = mix(c, k, (1. - show) * dens);
        }
        gl_FragColor = vec4(c, a);
      }` });
  const veil = new T.Scene(); veil.add(board(veilMat, 0));

  const vp = new T.Matrix4();
  return {
    picture, photo, route, dot, scene, cam, landMat,
    ready: Promise.all(['day', 'night', 'relief'].map(n => map(n).ready)),
    resize(w, h) { renderer.getDrawingBufferSize(res.value); cam.aspect = w / h; },
    queue(t) { uploads.push(t); },
    // Builds every shader before the flight starts, so no frame has to wait for one later.
    async warm() {
      const all = []; scene.traverse(o => { all.push([o, o.visible]); o.visible = true; });
      await Promise.all([renderer.compileAsync(scene, cam), renderer.compileAsync(sky, flat), renderer.compileAsync(veil, flat)]).catch(() => {});
      renderer.setScissorTest(true); renderer.setScissor(0, 0, 4, 4); renderer.render(sky, flat); renderer.render(scene, cam); renderer.render(veil, flat); renderer.setScissorTest(false);
      all.forEach(([o, v]) => { o.visible = v; });
    },
    // One picture upload per frame keeps the scroll smooth.
    feed() { const t = uploads.shift(); if (t) { renderer.initTexture(t); t.live = true; } return !!t; },
    aim(pose) { cam.position.copy(pose.pos); cam.quaternion.copy(pose.quat); cam.fov = cam.aspect < 1 ? pose.fov * mix(1.28, 1, cam.aspect) : pose.fov; cam.updateProjectionMatrix(); cam.projectionMatrix.elements[8] = -pose.shift[0]; cam.projectionMatrix.elements[9] = -pose.shift[1]; cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert(); cam.updateMatrixWorld(); },
    // Where a point on the ground is on the screen, or null when it is behind the planet.
    locate(p) { const s = spot(p.lat, p.lon), out = cam.position.clone().sub(s).dot(s) < 0; if (out) return null; s.project(cam); return [s.x * .5 + .5, .5 - s.y * .5]; },
    render({ pose, light, clock, veil: v = {}, pointer = { x: 0, y: 0 }, glow = 1, wake = 1 }) {
      time.value = clock; const cover = (v.show || 0) >= 1 || (v.thick || 0) >= 1;
      renderer.clear();
      if (!cover) {
        this.aim(pose); eye.value.copy(cam.position); sun.value.copy(light).normalize(); landMat.uniforms.wake.value = wake;
        vp.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse).invert(); skyMat.uniforms.ray.value.copy(vp); skyMat.uniforms.glow.value = glow;
        renderer.render(sky, flat); renderer.render(scene, cam);
      }
      if (v.show > 0 || v.thick > .002) {
        const u = veilMat.uniforms, t = v.photo; u.show.value = t ? v.show : 0; if (t) { u.map.value = t; u.aspect.value = t.aspect; }
        u.zoom.value = v.zoom || 1.05; u.shift.value.set(pointer.x * .1, pointer.y * .06); u.thick.value = v.thick; u.fly.value = v.fly || 0; u.night.value = v.night || 0; renderer.render(veil, flat);
      }
    },
  };
}
