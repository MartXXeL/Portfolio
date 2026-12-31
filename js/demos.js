/* Una demo por proyecto. Cada una va en su bloque: si una falla, las demás siguen. */
{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const quieto = matchMedia('(prefers-reduced-motion:reduce)').matches;
const cola = {}, demo = (vista, f) => (cola[vista] ||= []).push(f);
const alVer = (e, f, u = .3) => { const o = new IntersectionObserver(v => { if (v.some(q => q.isIntersecting)) { o.disconnect(); f(); } }, { threshold: u }); o.observe(e); };

/* ================= Telescraperra: qué hace cuando no está seguro ================= */
demo('telescraperra', () => {
  const PASOS = ['Leer el aviso', 'Encontrar los partidos', 'Localizar cada cuota', 'Comprobar el cupón', 'Poner el importe', 'Validar la captura con IA', 'Tu decisión'];
  // [paso, estado, texto]; ok = correcto, duda = lo detecta y lo resuelve, no = para
  const base = { 0: [['ok', 'Combinada de tres selecciones, confianza 0,96.']], 1: [['ok', 'Tres partidos abiertos.']], 2: [['ok', 'Tres cuotas en pantalla.']], 3: [['ok', 'El cupón tiene lo pedido y nada más.']], 4: [['ok', 'Dos euros escritos y releídos.']], 5: [['ok', 'Están esas líneas y solo esas.']] };
  const CASOS = [
    ['Todo encaja', {}],
    ['El clic cae en otra cuota', { 3: [['duda', 'El cupón dice «Más de 8,5» y se pidió «Más de 9,5». Se quita y se repite.'], ['ok', 'Segundo intento: coincide.']] }],
    ['Falta un mercado', { 2: [['duda', 'La tercera selección no aparece tras recorrer la página entera. Se omite y se avisa.'], ['ok', 'Sigue con las otras dos.']], 5: [['ok', 'Dos líneas. La omitida no cuenta como fallo.']] }],
    ['El cupón se parte', { 4: [['no', 'La casa lo ha convertido en apuestas simples. Se aborta: nadie pidió eso.']] }],
    ['La captura no se lee', { 5: [['duda', 'Imagen ilegible. La respuesta es no, y la confirmación automática queda bloqueada.']] }],
    ['La cuota se mueve', { fin: [['duda', 'La cuota ha cambiado y la web pide aceptar los cambios. Se reconoce el botón y se sigue.'], ['ok', 'Apuesta hecha: el cupón se ha vaciado.']] }],
  ];
  const caja = $('#sim'), [elige, botones] = caja.querySelectorAll('.mandos'), lista = caja.querySelector('.pasos'), log = caja.querySelector('.registro ol'); let turno = 0;
  lista.innerHTML = PASOS.map(p => `<li>${p}</li>`).join(''); const li = [...lista.children];
  elige.innerHTML = CASOS.map((c, i) => `<button class="opcion" type="button" aria-pressed="false">${c[0]}</button>`).join('');
  const espera = ms => new Promise(r => setTimeout(r, quieto ? 0 : ms));
  const di = (t, k) => { const e = document.createElement('li'); if (k) e.className = k; e.textContent = t; log.append(e); while (log.children.length > 6) log.firstChild.remove(); };
  const boton = (t, f) => { const b = document.createElement('button'); b.className = 'opcion'; b.type = 'button'; b.textContent = t; b.onclick = f; botones.append(b); };
  async function corre(n) {
    const yo = ++turno, [nombre, cambia] = CASOS[n]; [...elige.children].forEach((b, i) => b.setAttribute('aria-pressed', i === n)); li.forEach(e => e.className = ''); log.textContent = ''; botones.textContent = ''; di(nombre, 't');
    for (let i = 0; i < 6; i++) { li[i].className = 'va'; await espera(520); if (yo !== turno) return;
      for (const [k, t] of cambia[i] || base[i]) { li[i].className = k; di(t); await espera(k === 'ok' ? 260 : 1250); if (yo !== turno) return; if (k === 'no') return fin('Parado antes de apostar. Queda en el historial con la captura del momento.', n); } }
    li[6].className = 'va'; di('Listo. No pasa nada hasta que pulses.');
    boton('Aceptar', async () => { botones.textContent = ''; for (const [k, t] of cambia.fin || [['ok', 'Apuesta hecha: el cupón se ha vaciado y el saldo se vuelve a leer.']]) { li[6].className = k; di(t); await espera(900); if (yo !== turno) return; } fin('', n); });
    boton('Descartar', () => { li[6].className = 'ok'; fin('Cupón vaciado. No se ha apostado nada.', n); });
  }
  const fin = (t, n) => { botones.textContent = ''; if (t) di(t); boton('Probar otro caso', () => corre((n + 1) % CASOS.length)); };
  [...elige.children].forEach((b, i) => b.onclick = () => corre(i)); alVer(caja, () => corre(1));
});

/* ================= Akormus: la calculadora ================= */
demo('akormus', () => {
  const NUM = ['A', '2', '3', '4', '5', '6', '7', 'S', 'C', 'R'], NOM = ['As', 'Dos', 'Tres', 'Cuatro', 'Cinco', 'Seis', 'Siete', 'Sota', 'Caballo', 'Rey'], PALO = ['oros', 'copas', 'espadas', 'bastos'];
  const RANGO = [0, 0, 7, 1, 2, 3, 4, 5, 6, 7], PUNTOS = [1, 4, 5, 6, 7, 10, 10, 10], ORDEN = { 31: 8, 32: 7, 40: 6, 37: 5, 36: 4, 35: 3, 34: 2, 33: 1 }, META = 40000;
  const grande = m => { const s = [...m].sort((a, b) => b - a); return ((s[0] * 8 + s[1]) * 8 + s[2]) * 8 + s[3]; }, chica = m => { const s = [...m].sort((a, b) => a - b); return 4095 - (((s[0] * 8 + s[1]) * 8 + s[2]) * 8 + s[3]); };
  const pares = m => { const c = [0, 0, 0, 0, 0, 0, 0, 0]; for (const x of m) c[x]++; let a = -1, b = -1; for (let r = 7; r >= 0; r--) { if (c[r] === 4) return 300 + r * 9; if (c[r] === 3) return 200 + r * 8; if (c[r] === 2) a < 0 ? a = r : b = r; } return b >= 0 ? 300 + a * 8 + b : a >= 0 ? 100 + a * 8 : 0; };
  const suma = m => m.reduce((s, x) => s + PUNTOS[x], 0), gana = v => { let b = 0; for (let i = 1; i < 4; i++) if (v[i] > v[b]) b = i; return b; };
  const caja = $('#mus'), mano = caja.querySelector('.mano'), dl = caja.querySelector('.lances'), pos = caja.querySelector('.mandos'), nota = $('#mus-n');
  let yo = 0, cartas = [], turno = 0; const L = ['Grande', 'Chica', 'Pares', 'Juego o punto'];
  dl.innerHTML = L.map(l => `<div><dt>${l}</dt><dd></dd><i></i></div>`).join(''); const filas = [...dl.children];
  for (const p of ['p1', 'p2', 'p3']) caja.querySelector('.' + p).innerHTML = '<img src="img/mus/Atras.webp" alt="" width="46" height="70">'.repeat(4);
  pos.innerHTML = ['Mano', 'Segundo', 'Tercero', 'Postre'].map(t => `<button class="opcion" type="button">${t}</button>`).join('');
  const botones = [0, 1, 2, 3].map(q => { const b = document.createElement('button'); b.type = 'button'; b.style.setProperty('--q', q); b.onclick = () => { let [n, p] = cartas[q]; do { n = (n + 1) % 10; } while (cartas.some((c, i) => i !== q && c[0] === n && c[1] === p)); cartas[q] = [n, p]; pinta(q); calcula(); }; mano.append(b); return b; });
  function pinta(q) { const [n, p] = cartas[q], t = `${NOM[n]} de ${PALO[p]}`; botones[q].innerHTML = `<img class="nueva" src="img/mus/${NUM[n]}${PALO[p]}.webp" alt="" width="208" height="319">`; botones[q].setAttribute('aria-label', t + ', cambiar'); }
  function calcula() {
    const id = ++turno, miMano = cartas.map(c => RANGO[c[0]]), resto = []; for (let n = 0; n < 10; n++) { const k = 4 - cartas.filter(c => c[0] === n).length; for (let i = 0; i < k; i++) resto.push(RANGO[n]); }
    const g = [0, 0, 0, 0], T = resto.length; let n = 0;
    const tanda = () => {
      if (id !== turno) return; const hasta = Math.min(META, n + 1600);
      for (; n < hasta; n++) {
        for (let i = 0; i < 12; i++) { const j = i + Math.random() * (T - i) | 0, x = resto[i]; resto[i] = resto[j]; resto[j] = x; }
        const m = []; let o = 0; for (let a = 0; a < 4; a++) m.push(a === yo ? miMano : resto.slice(o, o += 4));
        const mio = a => (a & 1) === (yo & 1); if (mio(gana(m.map(grande)))) g[0]++; if (mio(gana(m.map(chica)))) g[1]++;
        const pr = m.map(pares); if (pr.some(Boolean) && mio(gana(pr))) g[2]++;
        const s = m.map(suma), j = s.map(x => ORDEN[x] || 0); if (mio(gana(j.some(Boolean) ? j : s))) g[3]++;
      }
      filas.forEach((f, i) => { const v = g[i] / n * 100; f.querySelector('dd').textContent = v.toFixed(0) + ' %'; f.querySelector('i').style.setProperty('--v', v); });
      nota.textContent = `${n.toLocaleString('es-ES')} repartos simulados`; if (n < META) requestAnimationFrame(tanda);
    }; tanda();
  }
  const sienta = i => { yo = i; [...pos.children].forEach((b, k) => b.setAttribute('aria-pressed', k === i)); calcula(); };
  [...pos.children].forEach((b, i) => b.onclick = () => sienta(i));
  const reparte = fija => { const m = []; if (fija) m.push(...fija); while (m.length < 4) { const c = [Math.random() * 10 | 0, Math.random() * 4 | 0]; if (!m.some(d => d[0] === c[0] && d[1] === c[1])) m.push(c); } cartas = m.sort((a, b) => RANGO[b[0]] - RANGO[a[0]]); [0, 1, 2, 3].forEach(pinta); };
  $('#repartir').onclick = () => { reparte(); calcula(); };
  reparte([[9, 0], [9, 1], [5, 2], [1, 3]]); sienta(1);
});

/* ================= Albaranes: QR y Code 39 en vectorial ================= */
demo('albaranes', () => {
  const C39 = { 0: 'nnnwwnwnn', 1: 'wnnwnnnnw', 2: 'nnwwnnnnw', 3: 'wnwwnnnnn', 4: 'nnnwwnnnw', 5: 'wnnwwnnnn', 6: 'nnwwwnnnn', 7: 'nnnwnnwnw', 8: 'wnnwnnwnn', 9: 'nnwwnnwnn', '*': 'nwnnwnwnn' };
  const barras = t => { let x = 10, d = ''; for (const c of `*${t}*`) { [...C39[c]].forEach((a, i) => { const w = a === 'w' ? 2.5 : 1; if (i % 2 === 0) d += `M${x} 0h${w}v40h-${w}z`; x += w; }); x += 1; } return `<svg class="c39" viewBox="0 0 ${x + 9} 40" preserveAspectRatio="none" role="img" aria-label="Código de barras ${t}"><path d="${d}"/></svg>`; };
  const qr = t => { const q = qrcode(0, 'Q'); q.addData(t); q.make(); const n = q.getModuleCount(); let d = ''; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (q.isDark(y, x)) { let w = 1; while (x + w < n && q.isDark(y, x + w)) w++; d += `M${x + 4} ${y + 4}h${w}v1h-${w}z`; x += w; } return `<svg class="qr" viewBox="0 0 ${n + 8} ${n + 8}" role="img" aria-label="Código QR con los datos del albarán"><path d="${d}"/></svg>`; };
  const hoja = $('#hoja'), num = $('#a-num'), ref = $('#a-ref'), qty = $('#a-qty'), per = $('#a-per'), hoy = new Date(), dos = n => String(n).padStart(2, '0'), fecha = `${dos(hoy.getDate())}/${dos(hoy.getMonth() + 1)}/${hoy.getFullYear()}`;
  const marca = (e, t) => { e.setAttribute('aria-invalid', !!t); $('#e-' + e.id.slice(2)).textContent = t; return !t; };
  function haz() {
    for (const e of [num, qty, per]) e.value = e.value.replace(/\D/g, '');
    const q = +qty.value, p = +per.value, ok = [marca(num, num.value ? '' : 'Falta el número de albarán'), marca(qty, q > 0 ? '' : 'Escribe una cantidad mayor que cero'), marca(per, p > 0 ? '' : 'Escribe cuántas piezas caben')].every(Boolean);
    hoja.classList.toggle('falta', !ok); if (!ok) return; const c = Math.ceil(q / p); if (q % p) $('#e-per').textContent = `El último contenedor lleva ${q % p}`;
    const datos = JSON.stringify({ albaran: num.value, articulo: ref.value, cantidad: q, bultos: c }), mil = n => n.toLocaleString('es-ES');
    hoja.innerHTML = `<header><div><b>Albarán ${num.value}</b>${fecha}<br>De Empresa de ejemplo a Cliente de ejemplo${barras(num.value)}</div>${qr(datos)}</header><table><thead><tr><th>Artículo</th><th>Cantidad</th><th>Contenedores</th></tr></thead><tbody><tr><td>${ref.value}</td><td>${mil(q)}</td><td>${mil(c)}</td></tr></tbody></table><pre>${datos}</pre>`;
    if (!quieto) { const s = hoja.querySelector('.qr'); s.classList.add('giro'); }
  }
  $('#alb').addEventListener('input', haz); haz();
});

/* ================= Kamiñoko: agua ================= */
demo('kaminoko', () => {
  const caja = $('#agua'), c = caja.querySelector('canvas'); if (quieto) return; const gl = c.getContext('webgl', { alpha: false, antialias: false }); if (!gl) return c.remove();
  // el mismo planteamiento que la portada del hotel: diez gotas en un búfer circular que empujan la textura
  const FS = `precision mediump float;varying vec2 v;uniform sampler2D t;uniform vec2 r,m;uniform float s;uniform vec4 d[10];void main(){vec2 a=vec2(r.x/r.y,1.),o=vec2(0.);float l=0.;for(int i=0;i<10;i++){float e=s-d[i].z;if(e<0.||e>3.2)continue;vec2 q=(v-d[i].xy)*a;float c=length(q),f=e*.34,w=sin((c-f)*62.)*exp(-abs(c-f)*20.)*exp(-e*1.5)*d[i].w;o+=q/(c+.001)*w*.017;l+=w;}o+=vec2(sin(v.y*46.+s*1.3)*.0016,sin(v.x*22.+v.y*30.+s*.9)*.0018);vec2 u=v+o;float R=r.x/r.y,M=m.x/m.y;vec2 k=R>M?vec2(1.,M/R):vec2(R/M,1.);u=(u-.5)*k+.5;gl_FragColor=vec4(texture2D(t,u).rgb+l*.09,1.);}`;
  const sh = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); return x; }, p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, 'attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}')); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) return c.remove(); gl.useProgram(p);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.bindAttribLocation(p, 0, 'p'); gl.linkProgram(p); gl.useProgram(p); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const U = n => gl.getUniformLocation(p, n), u = { r: U('r'), m: U('m'), s: U('s'), d: U('d') }, gotas = new Float32Array(40).fill(-99), im = new Image(); let k = 0, t0 = performance.now(), ux = 0, uy = 0, lluvia = 0, id = 0;
  const gota = (x, y, f) => { gotas.set([x, y, (performance.now() - t0) / 1000, f], k * 4); k = (k + 1) % 10; };
  const mueve = e => { const b = caja.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top; if (Math.hypot(x - ux, y - uy) > 46 || e.type === 'pointerdown') { ux = x; uy = y; gota(x / b.width, 1 - y / b.height, e.type === 'pointerdown' ? 1.7 : .9); } };
  caja.addEventListener('pointermove', mueve, { passive: true }); caja.addEventListener('pointerdown', mueve, { passive: true });
  const talla = () => { const r = Math.min(devicePixelRatio || 1, 1.5); c.width = caja.clientWidth * r; c.height = caja.clientHeight * r; gl.viewport(0, 0, c.width, c.height); };
  const pinta = () => { id = requestAnimationFrame(pinta); const s = (performance.now() - t0) / 1000; if (s > lluvia) { lluvia = s + 1 + Math.random() * 1.6; gota(Math.random(), Math.random(), .8); } gl.uniform2f(u.r, c.width, c.height); gl.uniform2f(u.m, im.width, im.height); gl.uniform1f(u.s, s); gl.uniform4fv(u.d, gotas); gl.drawArrays(gl.TRIANGLES, 0, 3); };
  im.onload = () => { gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); for (const w of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, w, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, im); talla(); const ro = new ResizeObserver(talla); ro.observe(caja);
    const io = new IntersectionObserver(e => { cancelAnimationFrame(id); if (e.at(-1).isIntersecting) id = requestAnimationFrame(pinta); }); io.observe(caja); };
  alVer(caja, () => { im.src = 'img/kami/agua.webp'; }, 0);
});

/* ================= La Cursiva: escritura a pluma ================= */
demo('cursiva', () => {
  const caja = $('#pluma'); caja.innerHTML = ['Escribe', 'con', 'elegancia'].map(w => `<svg viewBox="0 -830 ${GALA[w].w} 1120" aria-hidden="true" data-w="${w}"><path d="${GALA[w].d}"/></svg>`).join(''); if (quieto) return;
  const escribe = () => { const ls = [], ps = [...caja.children].map((e, n) => { const o = GALA[e.dataset.w], [x, y, w, h] = o.b; e.innerHTML = `<mask id="pl${n}" maskUnits="userSpaceOnUse" x="${x - 80}" y="${y - 80}" width="${w + 160}" height="${h + 160}"><g fill="none" stroke="#fff" stroke-width="96" stroke-linecap="round" stroke-linejoin="round">${o.s.map(d => `<path d="${d}" opacity="0"/>`).join('')}</g></mask><path d="${o.d}" mask="url(#pl${n})"/>`; return [...e.querySelectorAll('mask path')]; }).flat();
    ps.forEach(p => ls.push(p.getTotalLength())); const total = ls.reduce((a, b) => a + b, 0); let t = 0;
    ps.forEach((p, i) => { const ms = Math.max(30, ls[i] / total * 4200); p.style.strokeDasharray = `${ls[i]} ${ls[i] * 2 + 300}`; p.animate([{ strokeDashoffset: ls[i], opacity: 1 }, { strokeDashoffset: 0, opacity: 1 }], { delay: t, duration: ms, fill: 'forwards', easing: 'cubic-bezier(.4,.1,.6,.9)' }); t += ms; });
    setTimeout(() => [...caja.children].forEach(e => { e.innerHTML = `<path d="${GALA[e.dataset.w].d}"/>`; }), t + 200); }; alVer(caja, escribe, .4);
});

/* ================= La Cursiva: medir la letra ================= */
demo('cursiva', () => {
  const hoja = $('.lienzo'), c = $('#tinta'), g = c.getContext('2d'), out = $('#medidas'), HUECO = 420, SUBE = 1400, BAJA = 700, SALTO = 1950; let T = [], vivo = null, M = {};
  function prepara() { const w = hoja.clientWidth; if (w === M.w) return; const F = w < 620 ? ['Hoy empiezo', 'a escribir'] : ['Hoy empiezo a escribir'], an = Math.max(...F.map(l => l.split(' ').reduce((a, p) => a + MODELO[p].w + HUECO, -HUECO))) + 160, k = w / an, H = (SUBE + BAJA + SALTO * (F.length - 1)) * k, r = Math.min(devicePixelRatio || 1, 2);
    if (M.w) T = T.map(t => t.map(p => [p[0] * w / M.w, p[1] * H / M.H])); M = { w, H, xh: 500 * k, b: F.map((_, i) => (SUBE + i * SALTO) * k) }; hoja.style.height = H + 'px'; c.width = w * r; c.height = H * r; g.setTransform(r, 0, 0, r, 0, 0);
    const p = $('#pauta'); p.setAttribute('viewBox', `0 0 ${w} ${H}`); p.innerHTML = M.b.map(b => `<rect y="${b - M.xh}" width="${w}" height="${M.xh}" fill="#f3e6c9"/><path d="M0 ${b}H${w}" stroke="#8a6a48"/><path d="M0 ${b - M.xh}H${w}" stroke="#b79a78" stroke-width=".7"/>`).join('');
    const m = $('#modelo'); m.setAttribute('viewBox', `0 0 ${an} ${H / k}`); m.innerHTML = F.map((l, i) => { let x = 80, h = ''; for (const q of l.split(' ')) { h += `<path fill="#8e2f23" transform="translate(${x} ${SUBE + i * SALTO})" d="${MODELO[q].d}"/>`; x += MODELO[q].w + HUECO; } return h; }).join(''); pinta(); }
  const pinta = () => { g.clearRect(0, 0, M.w, M.H); g.lineCap = g.lineJoin = 'round'; g.strokeStyle = '#1f2328'; g.lineWidth = Math.max(2.2, M.xh * .085); for (const t of T) { g.beginPath(); g.moveTo(...t[0]); if (t.length < 3) g.lineTo(t.at(-1)[0] + .1, t.at(-1)[1]); for (let i = 1; i < t.length - 1; i++) g.quadraticCurveTo(...t[i], (t[i][0] + t[i + 1][0]) / 2, (t[i][1] + t[i + 1][1]) / 2); g.stroke(); } };
  const pt = e => { const b = c.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
  c.addEventListener('pointerdown', e => { if (vivo !== null || e.button) return; e.preventDefault(); c.setPointerCapture(e.pointerId); vivo = e.pointerId; T.push([pt(e)]); pinta(); });
  c.addEventListener('pointermove', e => { if (vivo !== e.pointerId) return; const q = e.getCoalescedEvents?.() || []; for (const x of q.length ? q : [e]) T.at(-1).push(pt(x)); pinta(); });
  for (const n of ['pointerup', 'pointercancel']) c.addEventListener(n, e => { if (vivo === e.pointerId) { vivo = null; mide(); } });
  function bajadas() { const { xh, b } = M, r = []; for (const t of T) { const p = [t[0]]; for (const q of t) if (Math.hypot(q[0] - p.at(-1)[0], q[1] - p.at(-1)[1]) > xh * .05) p.push(q); let a = 0;
    for (let i = 1; i <= p.length; i++) if (i === p.length || p[i][1] < p[i - 1][1]) { const h = p[i - 1][1] - p[a][1]; if (h > xh * .55) { const n = i - 1 - a, u = p[a + Math.round(n * .25)], v = p[a + Math.round(n * .75)], y = b.reduce((m, z) => Math.abs(z - p[i - 1][1]) < Math.abs(m - p[i - 1][1]) ? z : m); r.push({ h, ang: Math.atan2(u[0] - v[0], v[1] - u[1]) * 180 / Math.PI, pie: (p[i - 1][1] - y) / xh }); } a = i; } } return r; }
  const media = a => a.reduce((s, v) => s + v, 0) / a.length, desv = a => { const m = media(a); return Math.sqrt(media(a.map(v => (v - m) ** 2))); }, reparto = a => { const s = [...a].sort((x, y) => x - y), q = f => s[Math.round((s.length - 1) * f)]; return (q(.8) - q(.2)) / 1.68; };
  const pon = L => { out.innerHTML = L.map(([a, b]) => `<div><b>${a}</b><span>${b}</span></div>`).join(''); };
  function mide() { const b = bajadas(), ba = b.filter(q => q.h < M.xh * 1.5), pi = b.filter(q => Math.abs(q.pie) < .5); if (b.length < 6 || ba.length < 4 || pi.length < 4) return vacio();
    const i = reparto(b.map(q => q.ang)), h = desv(ba.map(q => q.h)) / media(ba.map(q => q.h)), a = media(pi.map(q => Math.abs(q.pie))), n = (v, x, y) => v < x ? 0 : v < y ? 1 : 2;
    pon([[['Palos parejos', 'Los palos bailan un poco', 'Cada palo va por su lado'][n(i, 10, 16)], `Inclinación: varía ${Math.round(i)} grados`], [['Letras del mismo tamaño', 'El tamaño cambia algo', 'El tamaño cambia mucho'][n(h, .13, .24)], `Altura: varía un ${Math.round(h * 100)} %`], [['Se apoya en la línea', 'Se separa algo de la línea', 'Flota o se hunde'][n(a, .13, .25)], `Apoyo: se aparta un ${Math.round(a * 100)} %`]]); }
  const vacio = () => pon([['Inclinación', 'Si los palos van paralelos'], ['Tamaño', 'Si las letras bajas miden lo mismo'], ['Apoyo', 'Si descansan en la línea']]);
  $('#borrar').onclick = () => { T = []; pinta(); vacio(); }; const ro = new ResizeObserver(prepara); ro.observe(hoja); prepara(); vacio();
});
// se arrancan la primera vez que se entra en cada proyecto, cuando ya tienen tamaño
window.DEMOS = { arranca(vista) { for (const f of cola[vista] || []) { try { f(); } catch (e) { console.error(e); } } delete cola[vista]; } };
}
