/* Etiquetas de gelatina: cada una es un cuerpo blando de 22 puntos que intenta
   recuperar su forma (shape matching, Müller et al. 2005) y choca con las demás. */
import { ICONOS } from './iconos.js';

const PUNTOS = 22, ALTO = 46, G = 2300;

export function jalea(caja) {
  const c = caja.querySelector('canvas'), x = c.getContext('2d');
  const quieto = matchMedia('(prefers-reduced-motion:reduce)').matches;
  if (quieto) { caja.classList.add('fija'); return { tira() {} }; }
  let W = 0, H = 0, dpr = 1, cuerpos = [], vivo = false, id = 0, ant = 0, resto = 0, calma = 0, cogido = null, raton = [0, 0], escala = 1;
  const fuente = () => `600 ${16 * escala}px "Mona Sans",system-ui,sans-serif`;

  function talla() {
    const w = caja.clientWidth, h = caja.clientHeight; if (!w || (w === W && h === H)) return;
    W = w; H = h; dpr = Math.min(devicePixelRatio || 1, 2); c.width = W * dpr; c.height = H * dpr; escala = W < 560 ? .72 : 1;
    if (cuerpos.length) tira(); else pinta();
  }

  // contorno de una pastilla redondeada, con los puntos repartidos por igual
  function contorno(w, h) {
    const r = Math.min(h * .34, 18), lados = [[w - 2 * r, 1, 0], [h - 2 * r, 0, 1], [w - 2 * r, -1, 0], [h - 2 * r, 0, -1]], arco = Math.PI * r / 2;
    const per = 2 * (w - 2 * r) + 2 * (h - 2 * r) + 4 * arco, P = [];
    for (let i = 0; i < PUNTOS; i++) {
      let d = i / PUNTOS * per, px = -w / 2 + r, py = -h / 2, a = -Math.PI / 2;
      for (const [l, ux, uy] of lados) {
        if (d <= l) { P.push([px + ux * d, py + uy * d]); break; }
        d -= l; px += ux * l; py += uy * l;
        const cx = px - Math.cos(a) * r, cy = py - Math.sin(a) * r;
        if (d <= arco) { const b = a + d / r; P.push([cx + Math.cos(b) * r, cy + Math.sin(b) * r]); break; }
        d -= arco; a += Math.PI / 2; px = cx + Math.cos(a) * r; py = cy + Math.sin(a) * r;
      }
    }
    return P;
  }

  function nueva([nombre, color, icono, lado = 24], i) {
    x.font = fuente(); const h = ALTO * escala, w = x.measureText(nombre).width + (58 * escala), q = contorno(w, h);
    const ox = w / 2 + 12 + Math.random() * Math.max(1, W - w - 24), oy = -60 - i * 54 * escala, a = (Math.random() - .5) * 1.1, C = Math.cos(a), S = Math.sin(a);
    let xx = 0, xy = 0, yy = 0; for (const [u, v] of q) { xx += u * u; xy += u * v; yy += v * v; } const det = xx * yy - xy * xy;
    const n = parseInt(color.slice(1), 16), L = (.3 * (n >> 16) + .59 * (n >> 8 & 255) + .11 * (n & 255)) / 255;
    return { nombre, color, icono: new Path2D(icono), lado, tinta: L > .66 ? '#1f2328' : '#fff', w, h, q, inv: [yy / det, -xy / det, xx / det], A: [1, 0, 0, 1], cx: ox, cy: oy,
      p: q.map(([u, v]) => ({ x: ox + u * C - v * S, y: oy + u * S + v * C, vx: 0, vy: 0, px: 0, py: 0 })) };
  }

  function forma(b, fuerza, estira) {
    let mx = 0, my = 0; for (const p of b.p) { mx += p.x; my += p.y; } mx /= PUNTOS; my /= PUNTOS; b.cx = mx; b.cy = my;
    let a = 0, c1 = 0, d = 0, e = 0; b.p.forEach((p, i) => { const [u, v] = b.q[i], X = p.x - mx, Y = p.y - my; a += X * u; c1 += X * v; d += Y * u; e += Y * v; });
    const th = Math.atan2(d - c1, a + e), C = Math.cos(th), S = Math.sin(th), [i0, i1, i2] = b.inv;
    let M = [a * i0 + c1 * i1, a * i1 + c1 * i2, d * i0 + e * i1, d * i1 + e * i2]; const D = M[0] * M[3] - M[1] * M[2];
    if (D < .25 || D > 3 || !isFinite(D)) M = [C, -S, S, C]; else { const k = 1 / Math.sqrt(D); M = M.map(v => v * k); }
    b.A = [C + (M[0] - C) * .85, -S + (M[1] + S) * .85, S + (M[2] - S) * .85, C + (M[3] - C) * .85];
    b.p.forEach((p, i) => { const [u, v] = b.q[i], gx = mx + (C + (M[0] - C) * estira) * u + (-S + (M[1] + S) * estira) * v, gy = my + (S + (M[2] - S) * estira) * u + (C + (M[3] - C) * estira) * v; p.x += (gx - p.x) * fuerza; p.y += (gy - p.y) * fuerza; });
  }

  function choque(A, B) {
    for (const p of A.p) {
      if (p.x < B.x0 || p.x > B.x1 || p.y < B.y0 || p.y > B.y1) continue;
      let dentro = false, mejor = 1e9, k = 0, t = 0, qx = 0, qy = 0;
      for (let i = 0, j = PUNTOS - 1; i < PUNTOS; j = i++) {
        const a = B.p[j], b = B.p[i];
        if ((a.y > p.y) !== (b.y > p.y) && p.x < (b.x - a.x) * (p.y - a.y) / (b.y - a.y) + a.x) dentro = !dentro;
        const ex = b.x - a.x, ey = b.y - a.y, u = Math.max(0, Math.min(1, ((p.x - a.x) * ex + (p.y - a.y) * ey) / (ex * ex + ey * ey + 1e-6))), nx = a.x + ex * u, ny = a.y + ey * u, d = (nx - p.x) ** 2 + (ny - p.y) ** 2;
        if (d < mejor) { mejor = d; k = i; t = u; qx = nx; qy = ny; }
      }
      if (!dentro) continue; const dx = (qx - p.x) * .5, dy = (qy - p.y) * .5, a = B.p[(k + PUNTOS - 1) % PUNTOS], b = B.p[k];
      p.x += dx; p.y += dy; a.x -= dx * (1 - t) * 1.3; a.y -= dy * (1 - t) * 1.3; b.x -= dx * t * 1.3; b.y -= dy * t * 1.3;
      // rozamiento: se frenan entre ellas
      const vx = (p.x - p.px) - ((a.x - a.px) + (b.x - b.px)) * .5, vy = (p.y - p.py) - ((a.y - a.py) + (b.y - b.py)) * .5; p.px += vx * .16; p.py += vy * .16;
    }
  }

  // cada etiqueta lleva dentro una cápsula algo más pequeña que no se deja atravesar
  function separa(A, B) {
    const eje = b => { const [a, , d] = b.A, l = Math.hypot(a, d) || 1, m = b.w / 2 - b.h / 2; b.cx = b.cy = 0; for (const p of b.p) { b.cx += p.x / PUNTOS; b.cy += p.y / PUNTOS; } return [b.cx, b.cy, a / l * m, d / l * m]; };
    const [ax, ay, ux, uy] = eje(A), [bx, by, vx, vy] = eje(B), rx = ax - bx, ry = ay - by, a = ux * ux + uy * uy, b = ux * vx + uy * vy, c = vx * vx + vy * vy, d = ux * rx + uy * ry, e = vx * rx + vy * ry, D = a * c - b * b, t1 = v => Math.max(-1, Math.min(1, v));
    let s = D > 1e-6 * a * c ? t1((b * e - c * d) / D) : 0, t = t1((b * s + e) / c); s = t1((b * t - d) / a); t = t1((b * s + e) / c);
    let nx = rx + ux * s - vx * t, ny = ry + uy * s - vy * t, l = Math.hypot(nx, ny); const hueco = (A.h + B.h) / 2 * .9 - l; if (hueco <= 0) return; if (l < .01) { nx = 0; ny = 1; l = 1; }
    const k = hueco * .5 / l; for (const p of A.p) { p.x += nx * k; p.y += ny * k; } for (const p of B.p) { p.x -= nx * k; p.y -= ny * k; }
  }

  function paso(h) {
    for (const b of cuerpos) for (const p of b.p) { p.vy += G * h; p.px = p.x; p.py = p.y; p.x += p.vx * h; p.y += p.vy * h; }
    if (cogido) { const b = cogido.b, C = b.A, tx = b.cx + C[0] * cogido.u + C[1] * cogido.v, ty = b.cy + C[2] * cogido.u + C[3] * cogido.v, dx = raton[0] - tx, dy = raton[1] - ty;
      b.p.forEach((p, i) => { const d = Math.hypot(b.q[i][0] - cogido.u, b.q[i][1] - cogido.v), w = .10 + .32 * Math.exp(-d / 26); p.x += dx * w; p.y += dy * w; }); }
    for (const b of cuerpos) forma(b, .27, .42);
    for (let r = 0; r < 3; r++) {
      for (const b of cuerpos) { b.x0 = b.y0 = 1e9; b.x1 = b.y1 = -1e9; for (const p of b.p) { if (p.x < b.x0) b.x0 = p.x; if (p.x > b.x1) b.x1 = p.x; if (p.y < b.y0) b.y0 = p.y; if (p.y > b.y1) b.y1 = p.y; } }
      for (let i = 0; i < cuerpos.length; i++) for (let j = i + 1; j < cuerpos.length; j++) { const A = cuerpos[i], B = cuerpos[j]; if (A.x0 < B.x1 && A.x1 > B.x0 && A.y0 < B.y1 && A.y1 > B.y0) { separa(A, B); choque(A, B); choque(B, A); } }
      for (const b of cuerpos) for (const p of b.p) { if (p.y > H - 3) { p.y = H - 3; p.px += (p.x - p.px) * .35; } if (p.x < 3) p.x = 3; else if (p.x > W - 3) p.x = W - 3; }
    }
    let e = 0; for (const b of cuerpos) for (const p of b.p) { p.vx = (p.x - p.px) / h * .9985; p.vy = (p.y - p.py) / h * .9985; const v = Math.hypot(p.vx, p.vy); if (v > 1900) { p.vx *= 1900 / v; p.vy *= 1900 / v; } e = Math.max(e, v); }
    return e;
  }

  function pinta() {
    x.setTransform(dpr, 0, 0, dpr, 0, 0); x.clearRect(0, 0, W, H);
    for (const b of cuerpos) {
      const P = b.p; x.beginPath(); const m = (a, d) => [(a.x + d.x) / 2, (a.y + d.y) / 2]; x.moveTo(...m(P[PUNTOS - 1], P[0]));
      for (let i = 0; i < PUNTOS; i++) x.quadraticCurveTo(P[i].x, P[i].y, ...m(P[i], P[(i + 1) % PUNTOS])); x.closePath();
      x.fillStyle = b.color; x.fill(); const [a, c1, d, e] = b.A;
      x.save(); x.clip(); x.transform(a, d, c1, e, b.cx, b.cy);
      const g = x.createLinearGradient(0, -b.h / 2, 0, b.h / 2); g.addColorStop(0, '#ffffff66'); g.addColorStop(.42, '#ffffff14'); g.addColorStop(.7, '#ffffff00'); g.addColorStop(1, '#00000038'); x.fillStyle = g; x.fillRect(-b.w, -b.h, b.w * 2, b.h * 2);
      x.fillStyle = '#ffffff70'; x.beginPath(); x.ellipse(-b.w * .16, -b.h * .33, b.w * .27, b.h * .075, 0, 0, 7); x.fill();
      x.fillStyle = b.tinta; const s = 19 * escala / b.lado; x.save(); x.translate(-b.w / 2 + 15 * escala, -b.lado / 2 * s); x.scale(s, s); x.fill(b.icono); x.restore();
      x.font = fuente(); x.textBaseline = 'middle'; x.fillText(b.nombre, -b.w / 2 + 42 * escala, 1); x.restore();
      x.strokeStyle = '#ffffff40'; x.lineWidth = 1.2; x.stroke();
    }
  }

  function bucle(t) {
    if (!vivo) { id = 0; return; } id = requestAnimationFrame(bucle); resto += Math.min(.034, (t - ant) / 1000 || .016); ant = t; const h = 1 / 180; let e = 0, n = 0;
    while (resto >= h && n < 7) { e = paso(h); resto -= h; n++; } if (n >= 7) resto = 0;
    pinta(); calma = e < 26 && !cogido ? calma + 1 : 0; if (calma > 50) { vivo = false; id = 0; }
  }
  const despierta = () => { calma = 0; if (!vivo) { vivo = true; ant = performance.now(); } if (!id) id = requestAnimationFrame(bucle); };
  function tira() { const o = [...ICONOS].sort(() => Math.random() - .5); cuerpos = o.map(nueva); cogido = null; despierta(); }

  const donde = e => { const b = c.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
  const bajo = ([mx, my]) => { for (let i = cuerpos.length - 1; i >= 0; i--) { const b = cuerpos[i], [a, c1, d, e] = b.A, D = a * e - c1 * d, X = mx - b.cx, Y = my - b.cy, u = (e * X - c1 * Y) / D, v = (-d * X + a * Y) / D; if (Math.abs(u) < b.w / 2 && Math.abs(v) < b.h / 2) return { b, u, v }; } return null; };
  c.addEventListener('pointerdown', e => { raton = donde(e); cogido = bajo(raton); if (cogido) { e.preventDefault(); c.setPointerCapture(e.pointerId); c.style.cursor = 'grabbing'; despierta(); } });
  c.addEventListener('pointermove', e => { const m = donde(e); if (cogido) { raton = m; despierta(); } else c.style.cursor = bajo(m) ? 'grab' : 'default'; });
  // en el móvil: si el dedo cae en una etiqueta se arrastra; si cae en el hueco, la página sigue bajando
  c.addEventListener('touchstart', e => { const t = e.touches[0]; if (bajo(donde(t))) e.preventDefault(); }, { passive: false });
  for (const n of ['pointerup', 'pointercancel']) c.addEventListener(n, () => { cogido = null; c.style.cursor = ''; });
  new ResizeObserver(talla).observe(caja); talla();
  let visto = false; new IntersectionObserver(v => { const s = v.at(-1).isIntersecting; if (s && !visto) { visto = true; document.fonts.ready.then(tira); } else if (s && visto) despierta(); else { vivo = false; } }, { threshold: .3 }).observe(caja);
  return { tira, salta() { for (const b of cuerpos) { const f = 700 + Math.random() * 700, l = (Math.random() - .5) * 700; b.p.forEach((p, i) => { p.vy -= f * (1 + b.q[i][0] / b.w * (Math.random() - .5)); p.vx += l; }); } despierta(); } };
}
