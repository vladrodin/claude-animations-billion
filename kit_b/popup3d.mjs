// Billion Counter kit B · popup3d.mjs (6 Dec 2026, owner: "Test options 1 and 2"; option 2 of the papercraft depth review).
// OPT-IN, an ES module: a page that wants 3D pop-up moments loads three.js through an import map and this file, then calls
// kitBoot() (pattern: tests/depth/depth.html). Nothing else in the kit loads it.
//
// The idea: OUR marker drawings, printed on thin cards with real thickness, standing on the sketchbook page in 3D. They rise on
// hinges (papercraft's spring), cast soft warm shadows that are crisp where a card meets the page and widen with the gap, and the
// camera moves around them. The frame is drawn into the kit's normal 2D canvas, so subtitles, cues and the ledger draw on top
// exactly as now, and render.py / precheck / mix are unchanged.
//
// Ported from xikhar/papercraft (MIT, assets/lib/paperkit-3d.js, three r187): the matte paper material (soft terminator, shadows
// that let the world's colour through instead of going black, light through thin card), the PCSS soft shadows and the light set.
//
//   const S = new PaperStage({ page: canvas })    renderer + scene + light + the page (a 2D canvas, e.g. one drawn with paperB)
//   S.card({ canvas, shape, w, h, thick })        a Group standing on its base hinge (origin = middle of the base edge, card in
//                                                 x/y, facing +z); shape 'rect' | 'round' (corner radius) | 'circle' | [[x,y]...]
//   setHinge(g, p)                                p 0 = lying flat (folded back, away from the camera), 1 = standing, >1 leans in
//   S.look(pos, target, fov)                      the camera this frame
//   S.drawTo(c, { tilt })                         render and paint onto a 2D context, with the tilt-shift (sharp band + soft top
//                                                 and bottom: the miniature look); tilt = { band: [y0, y1] of 0..1, blur px }
//   refresh(card)                                 after redrawing a card's canvas (a clock whose hands move)
//   S.standee({ canvas, w, h, flat })             a figure (the host) standing on the page, cut along the drawing's own outline;
//                                                 flat: unlit, exactly his 2D colours; S.billboard(g) turns it to the camera each frame
//   S.blob({ w, d })                              a soft warm floor shadow under a figure
//   S.paperWorld({ tile, size })                  an endless tiled sketchbook floor fading into paper (eye-level / low / orbit cameras)
//   S.decal({ canvas, w, d, x, z })               a transparent print lying on the floor
import * as THREE from 'three';

const PAPER_LIGHT = {
  wrap: { value: 0.3 }, leak: { value: new THREE.Color('#9c6a3c') }, trans: { value: 0.22 }, transTint: { value: new THREE.Color('#ffc890') } };

const LAMBERT_PAPER = /* glsl */`
varying vec3 vViewPosition;
uniform float uPaperWrap; uniform vec3 uPaperLeak; uniform float uPaperTrans; uniform vec3 uPaperTransTint;
float gPaperShadow = 1.0; float gPaperShadowT = 1.0;
struct LambertMaterial { vec3 diffuseColor; float specularStrength; };
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
  float nl = dot( geometryNormal, directLight.direction );
  float front = saturate( ( nl + uPaperWrap ) / ( 1.0 + uPaperWrap ) );
  vec3 irradiance = front * directLight.color * mix( uPaperLeak, vec3( 1.0 ), gPaperShadow );
  float back = saturate( ( - nl + 0.1 ) / 1.1 );
  irradiance += back * uPaperTrans * uPaperTransTint * directLight.color * gPaperShadowT;
  reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
  gPaperShadow = 1.0; gPaperShadowT = 1.0;
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
  reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct RE_Direct_Lambert
#define RE_IndirectDiffuse RE_IndirectDiffuse_Lambert
`;
let lightsPatched = null;
function paperLightsChunk() { if (lightsPatched !== null) return lightsPatched; const src = THREE.ShaderChunk.lights_fragment_begin;
  const key = 'directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ]', at = src.indexOf(key);
  if (at < 0) { console.warn('popup3d: lights chunk changed; paper shadows fall back to plain multiply'); return (lightsPatched = src); }
  const end = src.indexOf(';', at) + 1, call = src.slice(at + 'directLight.color *= '.length, end);
  return (lightsPatched = src.slice(0, at) + 'gPaperShadow = ' + call + '\n#ifdef PAPERCRAFT_PCSS\ngPaperShadowT = orLitT;\n#else\ngPaperShadowT = gPaperShadow;\n#endif\n' + src.slice(end)); }

// dead-matte paper: Lambert, soft terminator, shadows that leak the world's colour, a little light through thin card. No specular.
export function paperMat({ color = '#ffffff', map = null, side = THREE.FrontSide } = {}) {
  const m = new THREE.MeshLambertMaterial({ color, map, side });
  m.onBeforeCompile = sh => { sh.uniforms.uPaperWrap = PAPER_LIGHT.wrap; sh.uniforms.uPaperLeak = PAPER_LIGHT.leak; sh.uniforms.uPaperTrans = PAPER_LIGHT.trans; sh.uniforms.uPaperTransTint = PAPER_LIGHT.transTint;
    sh.fragmentShader = sh.fragmentShader.replace('#include <lights_lambert_pars_fragment>', LAMBERT_PAPER).replace('#include <lights_fragment_begin>', paperLightsChunk()); };
  m.customProgramCacheKey = () => 'bc-paper'; return m; }

// PCSS: crisp where a card meets the page, wider with the gap (papercraft enableSoftShadows, unchanged in substance)
function enableSoftShadows(light, { softness = 0.26, maxPenumbra = 1.2, minPenumbra = 0.02, sheet = 0.3, blockerSamples = 16, filterSamples = 24 } = {}) {
  const chunk = THREE.ShaderChunk.shadowmap_pars_fragment; if (chunk.includes('papercraftPCSS')) return true;
  const cam = light.shadow.camera, width = cam.right - cam.left, range = cam.far - cam.near, f = v => v.toFixed(6);
  const fn = `
#define PAPERCRAFT_PCSS
#define OR_SEARCH_UV ${f(maxPenumbra / width)}
#define OR_PENUMBRA ${f((range * softness) / width)}
#define OR_MIN_UV ${f(minPenumbra / width)}
#define OR_THICK ${f(sheet / range)}
float orLitT = 1.0;
float orIGN( vec2 p ) { return fract( 52.9829189 * fract( dot( p, vec2( 0.06711056, 0.00583715 ) ) ) ); }
vec2 orVogel( int i, int n, float phi ) { float r = sqrt( ( float( i ) + 0.5 ) / float( n ) ); float t = float( i ) * 2.39996323 + phi; return vec2( cos( t ), sin( t ) ) * r; }
float papercraftPCSS( sampler2D sm, vec2 uv, float zr ) {
  float phi = orIGN( gl_FragCoord.xy ) * 6.2831853; float blk = 0.0; float n = 0.0;
  for ( int i = 0; i < ${blockerSamples}; i ++ ) { float d = textureLod( sm, uv + orVogel( i, ${blockerSamples}, phi ) * OR_SEARCH_UV, 0.0 ).r; if ( d < zr ) { blk += d; n += 1.0; } }
  if ( n < 0.5 ) { orLitT = 1.0; return 1.0; }
  blk /= n; float rad = clamp( ( zr - blk ) * OR_PENUMBRA, OR_MIN_UV, OR_SEARCH_UV ); float s = 0.0; float st = 0.0;
  for ( int i = 0; i < ${filterSamples}; i ++ ) { float d = textureLod( sm, uv + orVogel( i, ${filterSamples}, phi + 1.7 ) * rad, 0.0 ).r; s += step( zr, d ); st += step( zr - OR_THICK, d ); }
  orLitT = st / float( ${filterSamples} ); return s / float( ${filterSamples} );
}
`;
  const basic = chunk.lastIndexOf('float getShadow( sampler2D shadowMap'), read = 'float depth = texture2D( shadowMap, shadowCoord.xy ).r;', at = basic < 0 ? -1 : chunk.indexOf(read, basic);
  if (at < 0) { console.warn('popup3d: shadow chunk changed; soft shadows off'); return false; }
  const patched = chunk.slice(0, at) + 'return mix( 1.0, papercraftPCSS( shadowMap, shadowCoord.xy, shadowCoord.z ), shadowIntensity );\n' + chunk.slice(at);
  THREE.ShaderChunk.shadowmap_pars_fragment = patched.replace('#ifdef USE_SHADOWMAP', '#ifdef USE_SHADOWMAP\n' + fn); return true; }

const tex = cv => { const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
const darker = (hex, k) => { const c = new THREE.Color(hex); c.multiplyScalar(k); return c; };

function outline(shape, w, h, r) { const s = new THREE.Shape();
  if (Array.isArray(shape)) { shape.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); s.closePath(); return s; }
  if (shape === 'circle') { s.absarc(0, h / 2, w / 2, 0, Math.PI * 2, false); return s; }
  const R = shape === 'round' ? Math.min(r ?? w * 0.06, w / 2, h / 2) : 0.0001, x0 = -w / 2, x1 = w / 2;
  s.moveTo(x0 + R, 0); s.lineTo(x1 - R, 0); s.quadraticCurveTo(x1, 0, x1, R); s.lineTo(x1, h - R); s.quadraticCurveTo(x1, h, x1 - R, h);
  s.lineTo(x0 + R, h); s.quadraticCurveTo(x0, h, x0, h - R); s.lineTo(x0, R); s.quadraticCurveTo(x0, 0, x0 + R, 0); return s; }
function fitUV(geo, w, h, x0 = -w / 2, y0 = 0) { const p = geo.attributes.position, uv = geo.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) - x0) / w, (p.getY(i) - y0) / h); uv.needsUpdate = true; }

export class PaperStage {
  constructor({ width = 1920, height = 1080, page, pageSize = [48, 27], key = '#fff1de', keyI = 2.6, fill = '#f6e6d2', fillI = 0.75, sky = '#fff6ea', ground = '#c8b08a', skyI = 1.05, leak = '#9c6a3c' } = {}) {
    this.canvas = document.createElement('canvas'); this.canvas.width = width; this.canvas.height = height;
    const r = this.renderer = new THREE.WebGLRenderer({ canvas: this.canvas, antialias: true, preserveDrawingBuffer: true, alpha: false });
    r.setPixelRatio(1); r.setSize(width, height, false); r.outputColorSpace = THREE.SRGBColorSpace; r.toneMapping = THREE.NoToneMapping;
    r.shadowMap.enabled = true; r.shadowMap.type = THREE.BasicShadowMap;
    PAPER_LIGHT.leak.value.set(leak);
    this.scene = new THREE.Scene(); this.scene.background = new THREE.Color('#efe6d4');
    this.camera = new THREE.PerspectiveCamera(28, width / height, 0.5, 300);
    // light: key from the upper left and a little toward the camera (shadows fall right and back, where the camera sees them)
    const k = this.key = new THREE.DirectionalLight(key, keyI), D = 60; k.position.set(-0.62, 0.92, 0.48).normalize().multiplyScalar(D); k.castShadow = true;
    const s = k.shadow; s.mapSize.set(2048, 2048); s.camera.left = -30; s.camera.right = 30; s.camera.top = 30; s.camera.bottom = -30; s.camera.near = D * 0.4; s.camera.far = D * 1.6; s.bias = -0.0004; s.normalBias = 0.02;
    const f = new THREE.DirectionalLight(fill, fillI); f.position.set(0.45, 0.5, 1).normalize().multiplyScalar(D);
    this.scene.add(k, k.target, f, f.target, new THREE.HemisphereLight(sky, ground, skyI));
    enableSoftShadows(k);
    // the page: the sketchbook sheet the cards stand on (x right, z toward the camera, y up)
    if (page) { const [pw, ph] = pageSize, g = new THREE.PlaneGeometry(pw, ph), m = paperMat({ map: tex(page) }), mesh = new THREE.Mesh(g, m);
      mesh.rotation.x = -Math.PI / 2; mesh.receiveShadow = true; this.scene.add(mesh); this.page = mesh; }
  }
  // a card: the drawing on its front, the stock's thickness on its sides (a darker copy of the print, never a pale strip),
  // kraft on its back; origin at the middle of the base edge (its hinge), standing in x/y, facing +z
  card({ canvas, shape = 'rect', w = 4, h = 4, thick = 0.07, r, back = '#c9ac82', side = null, x0, y0, bw, bh } = {}) {
    const g = new THREE.Group(), sh = outline(shape, w, h, r);
    const body = new THREE.ExtrudeGeometry(sh, { depth: thick, bevelEnabled: false, curveSegments: 36 });
    const sideCol = side || '#7d6a55', mats = [paperMat({ color: back }), paperMat({ color: sideCol })];
    const m = new THREE.Mesh(body, mats); m.position.z = -thick; m.castShadow = true; m.receiveShadow = true; g.add(m);
    const face = new THREE.ShapeGeometry(sh, 36); fitUV(face, bw ?? w, bh ?? h, x0 ?? -w / 2, y0 ?? 0);
    const fm = new THREE.Mesh(face, paperMat({ map: canvas ? tex(canvas) : null })); fm.position.z = 0.002; fm.castShadow = true; fm.receiveShadow = true; g.add(fm);
    const hinge = new THREE.Group(); hinge.add(g); hinge.userData = { face: fm, body: m }; this.scene.add(hinge); return hinge; }
  // a standee (6 Dec, owner: "render my presenter on the floor walking and pointing"): a die-cut paper figure, the drawing's own
  // outline is its edge (alpha-tested), and its shadow on the page is the figure's shape, not a rectangle. Origin = the middle of
  // its feet, standing in x/y, facing +z; redraw `canvas` and call refresh(g) to animate it (walk cycle, poses, mouth).
  // flat: true (6 Dec, owner: "keep it the same colour/style as when he is in 2D"): unlit, no paper shading, no cast shadow, so
  // the drawing's colours come out exactly as in the 2D shots; turn it to the camera with billboard(g) (a 2D sprite in the scene)
  standee({ canvas, w = 4, h = 6, flat = false } = {}) {
    const T = new THREE.CanvasTexture(canvas); T.colorSpace = THREE.SRGBColorSpace; T.anisotropy = 8;
    const geo = new THREE.PlaneGeometry(w, h); geo.translate(0, h / 2, 0);
    const m = flat ? new THREE.MeshBasicMaterial({ map: T, alphaTest: 0.5, fog: false }) : paperMat({ map: T }); m.alphaTest = 0.5;
    const fm = new THREE.Mesh(geo, m); fm.castShadow = !flat; fm.receiveShadow = !flat;
    if (!flat) fm.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: T, alphaTest: 0.5 });
    const g = new THREE.Group(); g.add(fm); g.userData = { face: fm }; this.scene.add(g); return g; }
  billboard(g) { g.quaternion.copy(this.camera.quaternion); }
  // a soft warm shadow on the page under a figure (not his cut-out shape): a blurred ellipse lying on the floor
  blob({ w = 2.6, d = 1.0, col = '74,46,24', alpha = 0.32 } = {}) { const cv = document.createElement('canvas'); cv.width = 256; cv.height = 128; const q = cv.getContext('2d');
    const gr = q.createRadialGradient(128, 64, 0, 128, 64, 64); gr.addColorStop(0, `rgba(${col},${alpha})`); gr.addColorStop(0.55, `rgba(${col},${alpha * 0.55})`); gr.addColorStop(1, `rgba(${col},0)`);
    q.setTransform(2, 0, 0, 1, 0, 0); q.fillStyle = gr; q.fillRect(0, 0, 128, 128); const T = new THREE.CanvasTexture(cv); T.colorSpace = THREE.SRGBColorSpace;
    const m = new THREE.MeshBasicMaterial({ map: T, transparent: true, depthWrite: false, fog: false, polygonOffset: true, polygonOffsetFactor: -2 });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, d), m); mesh.rotation.x = -Math.PI / 2; mesh.position.y = 0.01; this.scene.add(mesh); return mesh; }
  // the endless sketchbook (6 Dec, camera tests): a big floor tiled from one canvas, fading into a background of the same paper,
  // so eye-level, low and orbiting cameras never find the edge of the page. tile = canvas, size = world units per tile
  paperWorld({ tile, size = 12, extent = 500, bg = '#F6EAD3', fog = [45, 115] } = {}) {
    const T = new THREE.CanvasTexture(tile); T.colorSpace = THREE.SRGBColorSpace; T.wrapS = T.wrapT = THREE.RepeatWrapping; T.repeat.set(extent / size, extent / size); T.anisotropy = 16;
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(extent, extent), paperMat({ map: T })); mesh.rotation.x = -Math.PI / 2; mesh.position.y = -0.002; mesh.receiveShadow = true; this.scene.add(mesh);
    this.scene.background = new THREE.Color(bg); this.scene.fog = new THREE.Fog(bg, fog[0], fog[1]); this.floor = mesh; return mesh; }
  // a print on the page (words, marks) on a transparent canvas, lying on the floor
  decal({ canvas, w, d, x = 0, z = 0 }) { const m = paperMat({ map: tex(canvas) }); m.transparent = true; m.depthWrite = false; m.polygonOffset = true; m.polygonOffsetFactor = -1;
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, d), m); mesh.rotation.x = -Math.PI / 2; mesh.position.set(x, 0.003, z); mesh.receiveShadow = true; this.scene.add(mesh); return mesh; }
  look(pos, target, fov = 28) { this.camera.fov = fov; this.camera.position.set(...pos); this.camera.lookAt(...target); this.camera.updateProjectionMatrix(); }
  render() { this.renderer.render(this.scene, this.camera); return this.canvas; }
  // render and paint onto a 2D context: sharp band in the middle, a soft top and bottom (two blur steps, so the ramp is smooth)
  drawTo(c, { tilt = { band: [0.36, 0.74], blur: 7 } } = {}) { const src = this.render(), Wd = src.width, Hd = src.height;
    c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.drawImage(src, 0, 0, c.canvas.width, c.canvas.height);
    if (tilt && tilt.blur > 0) for (const [k, a] of [[0.5, 1], [1, 1]]) { const T = document.createElement('canvas'); T.width = c.canvas.width; T.height = c.canvas.height; const q = T.getContext('2d');
      q.filter = `blur(${(tilt.blur * k).toFixed(1)}px)`; q.drawImage(src, 0, 0, T.width, T.height); q.filter = 'none'; q.globalCompositeOperation = 'destination-in';
      const [b0, b1] = tilt.band, g = q.createLinearGradient(0, 0, 0, T.height), r0 = k === 1 ? 0.22 : 0.1;
      g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(Math.max(0, b0 - r0), 'rgba(0,0,0,1)'); g.addColorStop(b0, 'rgba(0,0,0,0)'); g.addColorStop(b1, 'rgba(0,0,0,0)'); g.addColorStop(Math.min(1, b1 + r0), 'rgba(0,0,0,1)'); g.addColorStop(1, 'rgba(0,0,0,1)');
      q.fillStyle = g; q.fillRect(0, 0, T.width, T.height); c.globalAlpha = a; c.drawImage(T, 0, 0); }
    c.restore(); }
}
// 0 = lying flat, folded back away from the camera; 1 = standing; past 1 it leans toward the camera (the overshoot)
export function setHinge(g, p) { g.rotation.x = -(1 - p) * Math.PI / 2; g.visible = p > 0.001 || g.userData.showFlat === true; }
export function refresh(g) { const m = g.userData.face.material.map; if (m) m.needsUpdate = true; }
export { THREE };
window.POP3D = { THREE, PaperStage, setHinge, refresh, paperMat };
