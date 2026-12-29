/* ==========================================================================
   Hero Beranda — gelombang biru (WebGL murni, tanpa library)
   - Gagal atau tidak didukung: kanvas tetap transparan, gradasi CSS yang tampil.
   - Berhenti menggambar saat hero tidak terlihat.
   - "Kurangi gerakan": satu gambar diam saja.
   ========================================================================== */
(function () {
  'use strict';
  var kanvas = document.getElementById('hero-gl');
  if (!kanvas) return;
  var gl = kanvas.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'low-power' });
  if (!gl) return;

  var diam = window.matchMedia('(prefers-reduced-motion: reduce)');

  var VERT = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
  var FRAG = [
    '#ifdef GL_FRAGMENT_PRECISION_HIGH',
    'precision highp float;',
    '#else',
    'precision mediump float;',
    '#endif',
    'uniform vec2 uUkuran; uniform float uWaktu; uniform vec2 uKursor; uniform float uGelap;',
    'float acak(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}',
    'void main(){',
    '  vec2 uv = gl_FragCoord.xy / uUkuran;',
    '  float rasio = clamp(uUkuran.x / uUkuran.y, .6, 2.2);',
    '  vec2 p = (uv - .5) * vec2(rasio, 1.) * 2.;',
    '  vec2 k = (uKursor - .5) * vec2(rasio, 1.) * 2.;',
    '  float dekat = exp(-dot(p - k, p - k) * 1.6);',
    '  p += (p - k) * dekat * .22;',
    '  float t = uWaktu * .16;',
    '  vec2 q = p;',
    '  for (int i = 0; i < 4; i++) {',
    '    float f = float(i);',
    '    q.x += .42 * sin(q.y * 1.35 + t + f * 1.3);',
    '    q.y += .34 * sin(q.x * 1.15 - t * .8 + f * 2.1);',
    '  }',
    '  float g = .5 + .5 * sin(q.x * 1.1 + q.y * 2.3);',
    '  float kilap = pow(g, 9.);',
    '  vec3 dalam = mix(vec3(.071,.176,.286), vec3(.043,.118,.204), uGelap);',
    '  vec3 tengah = mix(vec3(.118,.294,.463), vec3(.086,.239,.392), uGelap);',
    '  vec3 terang = vec3(.180,.459,.714);',
    '  vec3 w = mix(dalam, tengah, smoothstep(.0, .75, g));',
    /* Area teks tetap gelap agar terbaca: sisi kiri di layar lebar, separuh atas di HP */
    '  float kanan = uUkuran.x > uUkuran.y ? smoothstep(.42, .95, uv.x) : 1. - smoothstep(.12, .48, uv.y);',
    '  w = mix(w, terang, smoothstep(.55, 1., g) * mix(.06, .85, kanan));',
    '  w += vec3(.20,.27,.30) * kilap * kanan * .55;',
    '  w += (acak(gl_FragCoord.xy) - .5) / 128.;',            /* cegah garis-garis gradasi */
    '  gl_FragColor = vec4(w, 1.);',
    '}'
  ].join('\n');

  function buat(jenis, sumber) {
    var s = gl.createShader(jenis);
    gl.shaderSource(s, sumber); gl.compileShader(s);
    return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
  }
  var v = buat(gl.VERTEX_SHADER, VERT), f = buat(gl.FRAGMENT_SHADER, FRAG);
  if (!v || !f) return;
  var prog = gl.createProgram();
  gl.attachShader(prog, v); gl.attachShader(prog, f); gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
  gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  var a = gl.getAttribLocation(prog, 'a');
  gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
  var u = {};
  ['uUkuran', 'uWaktu', 'uKursor', 'uGelap'].forEach(function (n) { u[n] = gl.getUniformLocation(prog, n); });

  var kursor = [.72, .45], tuju = [.72, .45];
  var terlihat = true, id = 0, waktu = 20, lalu = 0, hilang = false;

  function ukur() {
    /* Gambarnya halus, jadi cukup resolusi 1x: hemat baterai */
    kanvas.width = Math.max(1, kanvas.clientWidth);
    kanvas.height = Math.max(1, kanvas.clientHeight);
    gl.viewport(0, 0, kanvas.width, kanvas.height);
  }
  function gambar() {
    gl.uniform2f(u.uUkuran, kanvas.width, kanvas.height);
    gl.uniform1f(u.uWaktu, waktu);
    gl.uniform2f(u.uKursor, kursor[0], kursor[1]);
    gl.uniform1f(u.uGelap, document.documentElement.classList.contains('dark') ? 1 : 0);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  function putar(kini) {
    id = 0;
    if (hilang) return;
    waktu += Math.min(.05, (kini - (lalu || kini)) / 1000);
    lalu = kini;
    kursor[0] += (tuju[0] - kursor[0]) * .045;
    kursor[1] += (tuju[1] - kursor[1]) * .045;
    gambar();
    jalan();
  }
  function jalan() {
    if (id || hilang || !terlihat || diam.matches) return;
    id = requestAnimationFrame(putar);
  }
  function berhenti() { if (id) cancelAnimationFrame(id); id = 0; lalu = 0; }

  ukur(); gambar();
  kanvas.classList.add('nyala');
  jalan();

  new ResizeObserver(function () { if (!hilang) { ukur(); gambar(); } }).observe(kanvas);
  new IntersectionObserver(function (e) {
    terlihat = e[0].isIntersecting;
    if (terlihat) jalan(); else berhenti();
  }).observe(kanvas);
  new MutationObserver(function () { if (!hilang) gambar(); })
    .observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
  if (diam.addEventListener) diam.addEventListener('change', function () { if (diam.matches) berhenti(); else jalan(); });

  kanvas.parentElement.addEventListener('pointermove', function (e) {
    if (e.pointerType === 'touch') return;
    var r = kanvas.getBoundingClientRect();
    tuju = [(e.clientX - r.left) / r.width, 1 - (e.clientY - r.top) / r.height];
  }, { passive: true });
  kanvas.addEventListener('webglcontextlost', function (e) {
    e.preventDefault(); hilang = true; berhenti(); kanvas.classList.remove('nyala');
  });
})();
