/* Navegación, portada y arranque de cada pieza. Los modelos 3D se cargan solo cuando hacen falta. */
import { jalea } from './jalea.js';
import { peli } from './peli.js';

const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const raiz = document.documentElement, quieto = matchMedia('(prefers-reduced-motion:reduce)').matches;
const alVer = (e, f, m = '300px') => { const o = new IntersectionObserver(v => { if (v.some(q => q.isIntersecting)) { o.disconnect(); f(); } }, { rootMargin: m }); o.observe(e); };
const hay3d = (() => { try { return !!document.createElement('canvas').getContext('webgl2'); } catch { return false; } })();
const sin3d = c => c.classList.add('sin3d');
const tres = (caja, modulo, f) => { if (!hay3d) return sin3d(caja); import(modulo).then(f).then(() => caja.classList.add('cargada')).catch(e => { console.error(e); sin3d(caja); }); };

/* ---- vistas: la portada y una por proyecto, con su dirección propia ---- */
const vistas = Object.fromEntries($$('[data-vista]').map(v => [v.dataset.vista, v])), arrancadas = new Set(); let actual = null, altura = 0;
const arranques = {};
function muestra(primera) {
  const h = decodeURIComponent(location.hash.slice(1)), id = vistas[h] ? h : 'inicio';
  const cambia = () => {
    if (actual === 'inicio' && id !== 'inicio') altura = scrollY; const antes = actual; actual = id;
    for (const [k, v] of Object.entries(vistas)) v.hidden = k !== id; raiz.dataset.vista = id;
    document.title = id === 'inicio' ? 'Martxel Asteinza' : `${vistas[id].dataset.titulo}, de Martxel Asteinza`;
    if (!arrancadas.has(id)) { arrancadas.add(id); arranques[id]?.(); window.DEMOS?.arranca(id); }
    if (id !== 'inicio') scrollTo({ top: 0, behavior: 'instant' });
    else { const e = h && document.getElementById(h); if (e) e.scrollIntoView({ behavior: antes && antes !== 'inicio' ? 'instant' : 'smooth' }); else if (antes && antes !== 'inicio') scrollTo({ top: altura, behavior: 'instant' }); }
    if (!primera && id !== antes) $('h1,h2', vistas[id])?.focus({ preventScroll: true });
  };
  if (primera || id === actual || quieto || !document.startViewTransition) cambia(); else document.startViewTransition(cambia);
}
addEventListener('hashchange', () => muestra());

/* ---- la orden de la cabecera se escribe sola ---- */
async function teclea(e) { const t = e.dataset.t || (e.dataset.t = e.textContent); if (quieto) return; e.textContent = ''; for (const c of t) { e.textContent += c; await new Promise(r => setTimeout(r, 28 + Math.random() * 45)); } }

/* ---- noche: se encienden los faros y la página se apaga ---- */
const faros = $('#faros');
faros.onclick = () => { const n = raiz.dataset.noche !== '1'; const pon = () => { raiz.dataset.noche = n ? '1' : ''; faros.setAttribute('aria-pressed', n); faros.querySelector('span').textContent = n ? 'Apagar los faros' : 'Encender los faros'; $('meta[name=theme-color]').content = n ? '#0d1117' : '#ffffff'; dispatchEvent(new Event('noche')); };
  if (quieto || !document.startViewTransition) pon(); else { raiz.classList.add('anochece'); document.startViewTransition(pon).finished.finally(() => raiz.classList.remove('anochece')); } };

/* ---- vídeos: solo corren a la vista y siempre se pueden parar ---- */
const ICONO = { para: 'M3 2h4v14H3zM11 2h4v14h-4z', sigue: 'M4 2l12 7-12 7z' };
$$('.pantalla').forEach(p => {
  const v = $('video', p), b = $('button', p); let parado = quieto;
  const pinta = () => { $('path', b).setAttribute('d', v.paused ? ICONO.sigue : ICONO.para); b.setAttribute('aria-label', v.paused ? 'Reproducir el vídeo' : 'Pausar el vídeo'); }; v.addEventListener('play', pinta); v.addEventListener('pause', pinta); pinta();
  b.onclick = () => { parado = !v.paused; v.paused ? v.play().catch(() => {}) : v.pause(); };
  new IntersectionObserver(e => { if (!e.at(-1).isIntersecting) v.pause(); else if (!parado) v.play().catch(() => {}); }, { threshold: .25 }).observe(p);
});

/* ---- panel lateral: el mensaje va a mi correo por FormSubmit, sin servidor propio ---- */
{
  const CORREO = 'asteinzamartxel@gmail.com', caja = $('#cajon'), f = $('#mensaje'), dice = $('#resultado'), envia = $('[type=submit]', f), c = { contacto: $('#m-contacto'), titulo: $('#m-titulo'), texto: $('#m-texto') };
  const abre = () => { dice.textContent = ''; caja.showModal(); c.contacto.focus(); };
  $('#abre-cajon').onclick = abre; $$('[data-cajon]').forEach(b => b.onclick = abre); $('.cierra', caja).onclick = () => caja.close(); caja.addEventListener('click', e => { if (e.target === caja) caja.close(); });
  const esCorreo = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v), esTelefono = v => /^\+?[\d\s().-]+$/.test(v) && v.replace(/\D/g, '').length >= 9 && v.replace(/\D/g, '').length <= 15;
  const marca = (k, t) => { c[k].setAttribute('aria-invalid', !!t); $('#e-' + k).textContent = t; return !t; };
  const revisa = { contacto: () => marca('contacto', esCorreo(c.contacto.value.trim()) || esTelefono(c.contacto.value.trim()) ? '' : 'Escribe un correo o un teléfono válido, para poder contestarte'), titulo: () => marca('titulo', c.titulo.value.trim() ? '' : 'Ponle un título'), texto: () => marca('texto', c.texto.value.trim() ? '' : 'Escribe el mensaje') };
  for (const k in c) c[k].addEventListener('input', () => { if (c[k].getAttribute('aria-invalid') === 'true') revisa[k](); });
  const di = (t, mal, enlace) => { dice.className = 'resultado ' + (mal ? 'mal' : 'bien'); dice.textContent = t; if (enlace) { const a = document.createElement('a'); a.href = enlace; a.textContent = 'Abrirlo en mi app de correo'; dice.append(' ', a); } };
  f.onsubmit = async e => {
    e.preventDefault(); const mal = Object.keys(c).filter(k => !revisa[k]()); if (mal.length) return c[mal[0]].focus(); if ($('#m-web').value) return di('Mensaje enviado. Gracias.');
    const contacto = c.contacto.value.trim(), titulo = c.titulo.value.trim(), texto = c.texto.value.trim(), carta = `mailto:${CORREO}?subject=${encodeURIComponent(titulo)}&body=${encodeURIComponent(`${texto}\n\n${contacto}`)}`;
    if (raiz.dataset.visor) return di(`Desde esta vista previa no se puede enviar. Escríbeme a ${CORREO}.`, true, carta);
    envia.disabled = true; envia.textContent = 'Enviando'; dice.textContent = '';
    try {
      const datos = { Contacto: contacto, Título: titulo, Mensaje: texto, _subject: `Portfolio: ${titulo}`, _template: 'table' }; if (esCorreo(contacto)) datos._replyto = contacto;
      const r = await fetch(`https://formsubmit.co/ajax/${CORREO}`, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(datos) }), j = await r.json().catch(() => ({}));
      if (!r.ok || String(j.success) !== 'true') throw Object.assign(new Error(j.message || `error ${r.status}`), { respuesta: true }); f.reset(); di('Mensaje enviado. Te contesto en cuanto lo lea.');
    } catch (x) { console.warn('No se pudo enviar:', x.message); di(/activat/i.test(x.message) ? 'El buzón está pendiente de activar, así que aún no ha llegado. Tu mensaje sigue aquí.' : x.respuesta ? `No se ha podido enviar (${x.message}). Tu mensaje sigue aquí.` : 'No se ha podido conectar para enviarlo. Revisa la conexión o el bloqueador de anuncios. Tu mensaje sigue aquí.', true, carta); }
    envia.disabled = false; envia.textContent = 'Enviar mensaje';
  };
}

/* ================= portada ================= */
arranques.inicio = () => {
  teclea($('.portada .orden b'));
  const caja = $('#coche'); tres(caja, './3d/heroe.js', m => { const h = m.iniciar(caja); window.__coche = h; });
  const J = jalea($('#jalea')); $('#tira').onclick = () => J.tira(); $('#salta').onclick = () => J.salta?.();
  if (!quieto && matchMedia('(hover:hover)').matches) $$('.pieza').forEach(p => { const i = $('.foto', p); p.addEventListener('pointermove', e => { const b = p.getBoundingClientRect(); i.style.setProperty('--ry', ((e.clientX - b.left) / b.width - .5) * 14 + 'deg'); i.style.setProperty('--rx', ((e.clientY - b.top) / b.height - .5) * -10 + 'deg'); }); p.addEventListener('pointerleave', () => { i.style.setProperty('--ry', '0deg'); i.style.setProperty('--rx', '0deg'); }); });
};

/* ---- una arquitectura en capas: el modelo y su lista van de la mano ---- */
function arquitectura(id, capas, extra = {}) {
  const sec = $(`#capas-${id}`), caja = $('.escena', sec), li = $$('.lista li', sec), junta = $('.junta', sec);
  alVer(caja, () => tres(caja, './3d/capas.js', async m => { const L = await capas(m); const p = m.iniciar(caja, { capas: L, ...extra, alElegir: i => li.forEach((l, k) => { $('button', l).setAttribute('aria-expanded', k === i); l.classList.toggle('abierta', k === i); }) });
    li.forEach((l, i) => $('button', l).onclick = () => p.elige(i)); let abierta = true; junta.onclick = () => { abierta = !abierta; p.abre(abierta ? 1 : 0); junta.textContent = abierta ? 'Juntar las capas' : 'Separar las capas'; }; }));
  li.forEach(l => $('button', l).onclick = () => { const a = l.classList.toggle('abierta'); $('button', l).setAttribute('aria-expanded', a); });
}

arranques.telescraperra = () => {
  let red = null; const P = peli($('#peli'), { alClasificar: n => red?.mensaje(...[[[1, 1, 1, 1, 1, 0], 1, 0], [[1, 1, 1, 1, 1, 0], 1, 0], [[0, 0, 0, 0, 0, 1], 1, 0]][n]) }); let corre = false;
  new IntersectionObserver(e => { if (e.at(-1).isIntersecting && !corre) { corre = true; P.corre(0); } }, { threshold: .35 }).observe($('#peli'));
  arquitectura('telescraperra', async () => (await import('./3d/modelos.js')).telescraperra);
  const caja = $('#red'); alVer(caja, () => tres(caja, './3d/red.js', m => { red = m.iniciar(caja); const b = $$('#red-casos button'); const C = [[[1, 1, 1, 1, 1, 0], 1, 0], [[1, 1, 1, 1, 1, 0], .4, 1], [[0, 0, 0, 0, 0, 1], 1, 0]]; b.forEach((q, i) => q.onclick = () => { b.forEach(z => z.setAttribute('aria-pressed', z === q)); red.mensaje(...C[i]); }); }));
};
arranques.albaranes = () => {
  arquitectura('albaranes', async m => { const { albaranes } = await import('./3d/modelos.js'); const im = new Image(); im.src = 'doc/en-p-1.webp'; await im.decode().catch(() => {}); const tx = m.lienzo(600, 848, x => { x.drawImage(im, 0, 0, 600, 848); }); return albaranes.map(c => ({ ...c, pinta: k => { k.hoja = tx; c.pinta(k); } })); });
  /* los cinco documentos */
  const caja = $('#documentos'), mesa = $('.mesa5', caja), nota = $('.quien', caja), visor = $('#visor'), copias = $$('.copias5 button', caja), est = { copia: 1, giro: 'p', idioma: 'en' };
  const QUIEN = ['Se la queda el destinatario para su archivo.', 'La usa el destinatario en su gestión interna.', 'El transportista la devuelve sellada como prueba de entrega.', 'El remitente la recibe sellada como prueba de entrega.', 'Se la queda el remitente para su archivo.'];
  const ruta = (c, e = 'webp') => `doc/${est.idioma}-${est.giro}-${c}.${e}`;
  mesa.innerHTML = [1, 2, 3, 4, 5].map(c => `<button type="button" class="hoja5" data-c="${c}"><img alt="" width="1240" height="1754"></button>`).join(''); const hojas = $$('.hoja5', mesa);
  const pinta = () => { mesa.dataset.giro = est.giro; mesa.style.setProperty('--c', est.copia - 3); hojas.forEach((h, i) => { const c = i + 1, d = c - est.copia; h.style.setProperty('--d', d); h.style.setProperty('--a', Math.abs(d)); h.style.zIndex = 10 - Math.abs(d); h.classList.toggle('delante', d === 0); h.setAttribute('aria-label', d ? `Traer la copia ${c}` : `Ampliar la copia ${c}`); const im = $('img', h); im.src = ruta(c); });
    copias.forEach((b, i) => b.setAttribute('aria-pressed', i + 1 === est.copia)); nota.textContent = QUIEN[est.copia - 1]; $$('[data-giro]', caja).forEach(b => b.tagName === 'BUTTON' && b.setAttribute('aria-pressed', b.dataset.giro === est.giro)); $$('[data-idioma]', caja).forEach(b => b.setAttribute('aria-pressed', b.dataset.idioma === est.idioma)); const a = $('#pdf'); if (a) a.href = ruta(est.copia, 'pdf'); };
  const amplia = () => { $('img', visor).src = ruta(est.copia); $('img', visor).alt = `Copia ${est.copia} del albarán, con datos ficticios`; visor.showModal(); };
  hojas.forEach(h => h.onclick = () => { const c = +h.dataset.c; if (c === est.copia) amplia(); else { est.copia = c; pinta(); } }); copias.forEach((b, i) => b.onclick = () => { est.copia = i + 1; pinta(); }); $$('button[data-giro]', caja).forEach(b => b.onclick = () => { est.giro = b.dataset.giro; pinta(); }); $$('[data-idioma]', caja).forEach(b => b.onclick = () => { est.idioma = b.dataset.idioma; pinta(); }); $('#ampliar').onclick = amplia;
  visor.onclick = e => { if (e.target === visor || e.target.closest('button')) visor.close(); }; pinta();
  // donde el visor no deja descargar, se quita el botón
  if (raiz.dataset.visor) $('#pdf').hidden = true;
};
arranques.cursiva = () => { const caja = $('#libro'), n = $('#pagina'), c = i => `img/cursiva/${i}.webp`, P = [['p14', 'p15'], ['p38', 'p39'], ['p46', 'p47'], ['p82', 'p83'], ['p118', 'p119']], T = ['Cubierta', 'Páginas 14 y 15', 'Páginas 38 y 39', 'Páginas 46 y 47', 'Páginas 82 y 83', 'Láminas, páginas 118 y 119'];
  alVer(caja, () => tres(caja, './3d/libro.js', m => { const l = m.iniciar(caja, { tapa: c('tapa'), pares: P.map(p => p.map(c)), alPasar: i => { n.textContent = T[i] || 'Final de la muestra'; $('#antes').disabled = i === 0; $('#luego').disabled = i >= P.length; } }); $('#antes').onclick = () => l.ir(-1); $('#luego').onclick = () => l.ir(1); if (!quieto) setTimeout(() => l.n === 0 && l.ir(1), 1400); })); };
arranques.kaminoko = () => arquitectura('kaminoko', async m => { const { kaminoko } = await import('./3d/modelos.js'); const im = new Image(); im.src = 'img/kami/agua.webp'; await im.decode().catch(() => {}); return kaminoko(m.lienzo(1024, 525, (x, w, h) => { const k = Math.max(w / im.width, h / im.height); x.drawImage(im, (w - im.width * k) / 2, (h - im.height * k) / 2, im.width * k, im.height * k); })); });
arranques.akormus = () => { arquitectura('akormus', async () => { const { TextureLoader } = await import('three'), { akormus } = await import('./3d/modelos.js'), L = new TextureLoader(); return akormus(['Atras', 'Roros', 'Rcopas', 'Cespadas', 'Abastos'].map(n => { const x = L.load(`img/mus/${n}.webp`); x.anisotropy = 8; return x; })); }); };

muestra(true);
