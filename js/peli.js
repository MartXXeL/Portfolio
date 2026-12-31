/* Telescraperra de principio a fin, en una maqueta: llega el aviso, la IA lo clasifica, se abre
   el navegador y el ratón monta el cupón. Los equipos, la casa de apuestas y el saldo son inventados. */
const BANCO = 250, REF = 100; // en este grupo, 100 € del aviso equivalen a un 1 % del banco
const eur = n => n.toLocaleString('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €', num = n => n.toFixed(2).replace('.', ',');

export const AVISOS = [
  { boton: 'Una apuesta simple', texto: ['Vamos con el partido de las 21:00', 'Puerto Norte - Real Ensanche', 'Más de 2,5 goles, cuota 1,85', 'Le metemos 200 €'], apuesta: true, combi: false, deporte: 'futbol', importe: 200, conf: .97,
    patas: [{ busca: 'Puerto Norte', partido: 'Puerto Norte - Real Ensanche', hora: 'Hoy, 21:00', mercado: 'Número total de goles', opciones: [['Más de 1,5', 1.28], ['Menos de 1,5', 3.6], ['Más de 2,5', 1.85], ['Menos de 2,5', 1.95], ['Más de 3,5', 3.05], ['Menos de 3,5', 1.36]], elige: 2, antes: { titulo: 'Resultado', opciones: [['Puerto Norte', 2.1], ['Empate', 3.25], ['Real Ensanche', 3.4]] } }] },
  { boton: 'Una combinada', texto: ['COMBI del día, 100 €', 'Tenis: gana Vega a Rubín', 'Baloncesto: Olmos +4,5 en Cantera'], apuesta: true, combi: true, deporte: 'tenis, baloncesto', importe: 100, conf: .94,
    patas: [{ busca: 'Vega', partido: 'I. Vega - T. Rubín', hora: 'Hoy, 18:30', mercado: 'Ganador del partido', opciones: [['I. Vega', 1.62], ['T. Rubín', 2.25]], elige: 0, antes: { titulo: 'Primer set', opciones: [['I. Vega', 1.7], ['T. Rubín', 2.05]] } },
      { busca: 'Cantera', partido: 'CB Cantera - CB Olmos', hora: 'Hoy, 20:45', mercado: 'Diferencia de puntos', opciones: [['CB Cantera -4,5', 1.9], ['CB Olmos +4,5', 1.88]], elige: 1, antes: { titulo: 'Ganador del partido', opciones: [['CB Cantera', 1.45], ['CB Olmos', 2.7]] } }] },
  { boton: 'Un mensaje que no lo es', texto: ['¡Buenos días, grupo!', 'Ayer cerramos con 3 unidades arriba.', 'Esta tarde os paso algo.'], apuesta: false, combi: false, deporte: null, importe: null, conf: .99, patas: [] },
];

export function peli(caja, { alClasificar } = {}) {
  const $ = s => caja.querySelector(s), quieto = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const chat = $('.chat ol'), json = $('.json code'), nav = $('.pagina'), url = $('.url'), mouse = $('.raton'), rastro = $('.rastro'), pie = $('.dice'), pasos = [...caja.querySelectorAll('.tramo')], escenario = $('.set'), pausa = $('.pausa');
  let turno = 0, parado = false, pos = [0, 0], cual = 0, casos = [...caja.querySelectorAll('.casos button')];
  class Fuera extends Error {}
  const vale = y => { if (y !== turno) throw new Fuera(); };
  const espera = async (ms, y) => { let q = quieto ? Math.min(ms, 40) : ms; while (q > 0 || parado) { await new Promise(r => setTimeout(r, Math.min(60, Math.max(16, q)))); vale(y); if (!parado) q -= 60; } vale(y); };
  const di = t => { pie.textContent = t; };
  const tramo = i => pasos.forEach((p, k) => { p.classList.toggle('va', k === i); p.classList.toggle('ok', k < i); });
  const foco = f => { escenario.dataset.foco = f; };
  const html = (e, h) => { e.innerHTML = h; };

  // ---- el ratón: curva de Bézier, aceleración y frenada, pulso y un pequeño error que corrige
  const marco = $('.ventana'); const x = rastro.getContext('2d');
  const talla = () => { const d = Math.min(devicePixelRatio || 1, 2), w = marco.clientWidth, h = marco.clientHeight; rastro.width = w * d; rastro.height = h * d; x.setTransform(d, 0, 0, d, 0, 0); };
  new ResizeObserver(talla).observe(marco);
  const cola = [];
  function pintaRastro() { x.clearRect(0, 0, 4000, 4000); const t = performance.now(); while (cola.length && t - cola[0][2] > 900) cola.shift(); x.lineCap = 'round'; for (let i = 1; i < cola.length; i++) { const a = 1 - (t - cola[i][2]) / 900; x.strokeStyle = `rgba(26,127,55,${(a * .6).toFixed(2)})`; x.lineWidth = 1 + a * 2.4; x.beginPath(); x.moveTo(cola[i - 1][0], cola[i - 1][1]); x.lineTo(cola[i][0], cola[i][1]); x.stroke(); } }
  const pon = (a, b) => { pos = [a, b]; mouse.style.transform = `translate(${a.toFixed(1)}px,${b.toFixed(1)}px)`; cola.push([a, b, performance.now()]); };
  async function tramoRaton(A, B, ms, y, arco) {
    if (quieto) { pon(...B); return; }
    const dx = B[0] - A[0], dy = B[1] - A[1], L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L, s = Math.random() < .5 ? -1 : 1, k = L * arco * s;
    const c1 = [A[0] + dx * .28 + nx * k, A[1] + dy * .28 + ny * k], c2 = [A[0] + dx * .72 + nx * k * .55, A[1] + dy * .72 + ny * k * .55]; let t = 0, ant = performance.now(); const f = Math.random() * 9;
    while (t < 1) { await new Promise(r => requestAnimationFrame(r)); vale(y); const n = performance.now(); if (!parado) t = Math.min(1, t + Math.min(50, n - ant) / ms); ant = n; const e = t < .5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2, u = 1 - e, w = Math.sin(e * Math.PI) * 1.5;
      pon(u ** 3 * A[0] + 3 * u * u * e * c1[0] + 3 * u * e * e * c2[0] + e ** 3 * B[0] + Math.sin(t * 21 + f) * w, u ** 3 * A[1] + 3 * u * u * e * c1[1] + 3 * u * e * e * c2[1] + e ** 3 * B[1] + Math.cos(t * 17 + f) * w); pintaRastro(); }
  }
  async function ve(el, y) {
    el = typeof el === 'string' ? nav.querySelector(el) : el; const m = marco.getBoundingClientRect(), b = el.getBoundingClientRect(), fx = .35 + Math.random() * .3, fy = .35 + Math.random() * .3, B = [b.left - m.left + b.width * fx, b.top - m.top + b.height * fy], L = Math.hypot(B[0] - pos[0], B[1] - pos[1]);
    const pasa = L > 160 ? [B[0] + (B[0] - pos[0]) / L * 9, B[1] + (B[1] - pos[1]) / L * 7] : B; await tramoRaton(pos, pasa, 260 + L * 1.25, y, .16); if (pasa !== B) { await espera(50, y); await tramoRaton(pos, B, 170, y, .02); } await espera(130 + Math.random() * 160, y); return el;
  }
  async function clic(el, y) { el = await ve(el, y); mouse.classList.add('pulsa'); el.classList.add('pulsado'); await espera(130, y); mouse.classList.remove('pulsa'); el.classList.remove('pulsado'); await espera(160, y); return el; }
  async function escribe(el, t, y, oculto) { el.classList.add('foco'); let s = ''; for (const c of t) { s += oculto ? '•' : c; el.dataset.v = s; el.querySelector('span').textContent = s; await espera(55 + Math.random() * 95, y); } await espera(200, y); el.classList.remove('foco'); }

  // ---- páginas de la casa inventada
  const cab = (dentro, hueco = '') => `<div class="cab"><b>casa de apuestas</b>${dentro ? `<span class="saldo">${eur(BANCO)}</span>` : '<button class="entrar" type="button" tabindex="-1">Entrar</button>'}</div><div class="cuerpoweb">${hueco}</div>`;
  const campo = (id, t) => `<div class="campo ${id}"><small>${t}</small><span></span></div>`;
  const lista = ['Puerto Norte - Real Ensanche', 'Atlético Faro - Llanera', 'I. Vega - T. Rubín', 'CB Cantera - CB Olmos'].map(p => `<div class="fila"><i></i>${p}</div>`).join('');
  const cupon = L => `<div class="cupon"><b>Cupón</b>${L.length ? L.map(l => `<div class="linea"><strong>${l.t}</strong><small>${l.p}</small><em>${num(l.c)}</em></div>`).join('') : '<p>Vacío</p>'}${L.length ? `<div class="total"><span>Cuota</span><em>${num(L.reduce((a, l) => a * l.c, 1))}</em></div>${campo('importe', 'Importe')}<div class="hacer">Apostar</div>` : ''}</div>`;
  const casa = (izq, L) => cab(true, `<div class="izq">${campo('buscar', 'Buscar')}${izq}</div>${cupon(L)}`);
  const mercado = (m, k) => `<div class="mercado"><b>${m.titulo || m.mercado}</b><div class="ops">${m.opciones.map(([t, c], i) => `<div class="op" data-o="${k}${i}"><span>${t}</span><em>${num(c)}</em></div>`).join('')}</div></div>`;

  async function corre(n) {
    const y = ++turno, a = AVISOS[n]; cual = n; parado = false; pausa.textContent = 'Pausar'; casos.forEach((b, i) => b.setAttribute('aria-pressed', i === n)); caja.classList.remove('fin');
    chat.textContent = ''; json.textContent = ''; html(nav, '<div class="vacia">Navegador en espera</div>'); url.textContent = ''; mouse.hidden = true; cola.length = 0; x.clearRect(0, 0, 4000, 4000); tramo(0); foco('chat'); di('Telethon escucha los grupos que se han elegido en el panel.');
    try {
      const antes = document.createElement('li'); antes.className = 'viejo'; antes.innerHTML = '<p>¿Alguien vio el partido de ayer?</p><time>12:02</time>'; chat.append(antes);
      await espera(900, y); const esc = document.createElement('li'); esc.className = 'escribiendo'; esc.innerHTML = '<i></i><i></i><i></i>'; chat.append(esc); await espera(1100, y); esc.remove();
      const m = document.createElement('li'); m.className = 'nuevo'; m.innerHTML = `<b>Canal de avisos</b>${a.texto.map(t => `<p>${t}</p>`).join('')}<time>12:11</time>`; chat.append(m); di('Llega un mensaje. Entra en la cola tal cual, con su texto y su imagen si la trae.'); await espera(1700, y);

      tramo(1); foco('ia'); di('El clasificador lee el mensaje y tiene que responder con un esquema cerrado.'); m.classList.add('leyendo'); alClasificar?.(n);
      const campos = [['es_apuesta', a.apuesta], ['confianza', a.conf], ['combinada', a.combi], ['deporte', a.deporte], ['importe', a.importe], ...a.patas.flatMap((p, i) => [[a.combi ? `pata_${i + 1}` : 'partido', p.partido], [a.combi ? `opción_${i + 1}` : 'mercado', a.combi ? p.opciones[p.elige][0] : p.mercado], ...(a.combi ? [] : [['opción', p.opciones[p.elige][0]]])])];
      for (const [k, v] of campos) { const l = document.createElement('span'); l.className = 'l'; const t = v === null ? 'null' : typeof v === 'string' ? `"${v}"` : String(v), K = document.createElement('i'), V = document.createElement('b'); K.textContent = `${k}: `; V.textContent = t; V.className = typeof v === 'string' ? 's' : v === false || v === null ? 'f' : 'n'; l.append(K, V); json.append(l); await espera(230, y); }
      await espera(700, y); m.classList.remove('leyendo');
      if (!a.apuesta) { m.classList.add('nada'); tramo(1); di('No es una apuesta: se guarda en el registro y el navegador ni se abre.'); caja.classList.add('fin'); return; }
      const pc = a.importe / REF, stake = BANCO * pc / 100; di(`El aviso dice ${a.importe} €. En este grupo ${REF} € son un 1 % del banco, así que toca el ${pc} % de ${eur(BANCO)}: ${eur(stake)}.`); await espera(3000, y);

      tramo(2); foco('web'); url.textContent = 'https://casa-de-apuestas.ejemplo'; html(nav, cab(false, `<div class="izq">${lista}</div><div class="cupon"><b>Cupón</b><p>Vacío</p></div>`)); await espera(500, y); mouse.hidden = false; pon(marco.clientWidth * .55, marco.clientHeight * .8); di('Se abre el navegador. El ratón va en curva, acelera, frena y a veces se pasa un poco y corrige.');
      await clic('.entrar', y); nav.querySelector('.cuerpoweb').insertAdjacentHTML('beforeend', `<div class="login"><b>Iniciar sesión</b>${campo('usuario', 'Usuario')}${campo('clave', 'Contraseña')}<div class="ok">Entrar</div></div>`);
      await escribe(await clic('.usuario', y), 'demo', y); await escribe(await clic('.clave', y), 'demodemo', y, true); await clic('.login .ok', y);
      const L = []; html(nav, casa(lista, L)); nav.querySelector('.saldo').classList.add('luz'); di('La sesión solo cuenta como iniciada cuando el saldo aparece en la cabecera.'); await espera(1500, y);

      for (const [i, p] of a.patas.entries()) {
        tramo(3); if (i) { html(nav, casa(lista, L)); } di(`Busca «${p.busca}» y elige el partido que mejor puntúa.`); await escribe(await clic('.buscar', y), p.busca, y);
        nav.querySelector('.buscar').insertAdjacentHTML('afterend', `<div class="sale"><div class="fila res">${p.partido}<small>${p.hora}</small></div></div>`); await espera(420, y); await clic('.res', y);
        html(nav, casa(`<h5>${p.partido}<small>${p.hora}</small></h5><div class="rollo">${mercado(p.antes, 'x')}${mercado(p, 'o')}</div>`, L)); di('Recorre los mercados hasta dar con el título y la casilla exactos.'); await espera(500, y);
        const r = nav.querySelector('.rollo'), ops = [...nav.querySelectorAll('.op')]; for (const o of ops) { o.classList.add('mira'); if (o.dataset.o[0] === 'o' && r.scrollHeight > r.clientHeight) r.scrollTop = Math.min(r.scrollHeight, o.offsetTop - 60); await espera(105, y); o.classList.remove('mira'); if (o.dataset.o === 'o' + p.elige) break; }
        const o = nav.querySelector(`[data-o="o${p.elige}"]`); o.classList.add('esta'); await espera(300, y); await clic(o, y); L.push({ t: p.opciones[p.elige][0], p: p.partido, c: p.opciones[p.elige][1] });
        const viejo = nav.querySelector('.cupon'); viejo.outerHTML = cupon(L); tramo(4); const li = nav.querySelectorAll('.linea'); li[li.length - 1].classList.add('entra'); di('Lee el cupón para confirmar que lo añadido es lo pedido, no solo que el clic salió bien.'); await espera(900, y); li[li.length - 1].classList.add('bien'); await espera(800, y);
      }
      tramo(5); di(`Escribe el importe acordado: ${eur(stake)}.`); await escribe(await clic('.importe', y), num(stake), y); nav.querySelector('.importe').classList.add('bien'); await espera(500, y);
      di('Captura del cupón y segunda lectura con IA: ¿están esas líneas y solo esas?'); nav.querySelector('.cupon').classList.add('foto'); await espera(1500, y); nav.querySelector('.cupon').classList.remove('foto');
      tramo(6); nav.insertAdjacentHTML('beforeend', `<div class="aviso"><b>Cupón listo</b><p>${L.length > 1 ? `${L.length} selecciones` : L[0].t} a cuota ${num(L.reduce((s, l) => s * l.c, 1))}, ${eur(stake)}</p><div><button type="button" class="si">Aceptar</button><button type="button" class="no">Descartar</button></div></div>`); di('Aquí se para. La última palabra es de una persona: pulsa tú.');
      nav.querySelector('.si').onclick = () => { nav.querySelector('.aviso').innerHTML = '<b>Hecha</b><p>El cupón se ha vaciado y el saldo se vuelve a leer. En esta maqueta no se ha apostado nada.</p>'; tramo(7); di('Queda en el historial, con su captura.'); caja.classList.add('fin'); };
      nav.querySelector('.no').onclick = () => { nav.querySelector('.aviso').innerHTML = '<b>Descartada</b><p>El cupón se vacía y no se apuesta nada.</p>'; tramo(7); di('Queda en el historial como descartada.'); caja.classList.add('fin'); };
      await tramoRaton(pos, [marco.clientWidth * .62, marco.clientHeight * .4], 700, y, .1); while (cola.length > 1) { await new Promise(r => requestAnimationFrame(r)); vale(y); pintaRastro(); }
    } catch (e) { if (!(e instanceof Fuera)) throw e; }
  }
  casos.forEach((b, i) => b.onclick = () => corre(i)); $('.otra').onclick = () => corre(cual); pausa.onclick = () => { parado = !parado; pausa.textContent = parado ? 'Seguir' : 'Pausar'; };
  document.addEventListener('visibilitychange', () => { if (document.hidden && !parado) { parado = true; pausa.textContent = 'Seguir'; } });
  return { corre, para() { turno++; } };
}
