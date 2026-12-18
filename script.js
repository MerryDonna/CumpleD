(() => {
  // Valores por defecto: si falta algo en config.js se usan estos.
  const D = {
    textos: { script: "Cumpleaños de", grande: "Dayanna", sub: "y despedida de ciclo", horario: "A partir de las 3 pm · Sábado 19", lugar: "Campoy", encuentro: "Punto de encuentro: Santa Clara" },
    imagen: "imagenes/fondo.jpg", textoArriba: 24,
    tamano: { script: 1, grande: 1, sub: 1, horario: 1, lugar: 1, encuentro: 1 },
    colores: { script: "#fff", sub: "#fff", horario: "#ffd21a", lugar: "#fff", encuentro: "#fff", degradadoGrande: ["#ff8a1a", "#ff4d4d", "#ff1f7d"] },
    balanceo: { activo: true, grados: 2.4, segundos: 3.8 },
    temblor: { activo: true, fuerza: 1 },
    confeti: { activo: true, despuesDe: 5, cantidad: 1, velocidad: 1, tamano: 1,
      colores: ["#ff2d7a", "#ff8a1a", "#ffd21a", "#2ed16b", "#19b5ff", "#7a4dff", "#ff4757", "#ffffff"] },
    fondoPagina: ["#f4f2e8", "#e4e2d3", "#cfcdbd"]
  };
  const U = window.FIESTA || {};
  const merge = (a, b) => { const o = Array.isArray(a) ? a.slice() : Object.assign({}, a);
    for (const k in (b || {})) o[k] = (b[k] && typeof b[k] === 'object' && !Array.isArray(b[k]) && a[k]) ? merge(a[k], b[k]) : b[k]; return o; };
  const C = merge(D, U);
  const $ = id => document.getElementById(id);
  const root = document.documentElement.style;

  /* ---------- Aplicar configuración ---------- */
  $('t-script').textContent = C.textos.script;
  $('t-grande').textContent = C.textos.grande;
  $('t-sub').textContent = C.textos.sub;
  $('t-horario').textContent = C.textos.horario;
  $('t-lugar').textContent = C.textos.lugar;
  $('t-encuentro').textContent = C.textos.encuentro;
  document.title = [C.textos.script, C.textos.grande].filter(Boolean).join(' ') || 'Fiesta';

  root.setProperty('--top', C.textoArriba + '%');
  ['script', 'grande', 'sub', 'horario', 'lugar', 'encuentro'].forEach(k => root.setProperty('--s-' + k, C.tamano[k]));
  root.setProperty('--c-script', C.colores.script);
  root.setProperty('--c-sub', C.colores.sub);
  root.setProperty('--c-horario', C.colores.horario);
  root.setProperty('--c-lugar', C.colores.lugar);
  root.setProperty('--c-encuentro', C.colores.encuentro);
  const g = C.colores.degradadoGrande;
  root.setProperty('--g1', g[0]); root.setProperty('--g2', g[1] || g[0]); root.setProperty('--g3', g[2] || g[1] || g[0]);
  root.setProperty('--bg1', C.fondoPagina[0]); root.setProperty('--bg2', C.fondoPagina[1]); root.setProperty('--bg3', C.fondoPagina[2]);
  root.setProperty('--sway-deg', C.balanceo.grados + 'deg');
  root.setProperty('--sway-time', C.balanceo.segundos + 's');
  root.setProperty('--tremble', C.temblor.fuerza);
  $('sway').classList.toggle('on', !!C.balanceo.activo);
  $('tremble').classList.toggle('on', !!C.temblor.activo);

  /* ---------- Imagen (el cuadro toma su proporción) ---------- */
  const img = $('fondo');
  img.onload = () => { root.setProperty('--ratio', img.naturalWidth + '/' + img.naturalHeight); fit(); };
  img.onerror = () => { console.warn('No se encontró la imagen:', C.imagen); };
  img.src = C.imagen.split('/').map(encodeURIComponent).join('/');

  /* ---------- Ajuste automático de textos largos ---------- */
  function fit() {
    document.querySelectorAll('.fit').forEach(el => {
      el.style.fontSize = '';
      const cw = $('card').clientWidth, max = cw * (parseFloat(el.dataset.max) / 100);
      const w = el.scrollWidth;
      if (w > max) el.style.fontSize = (parseFloat(getComputedStyle(el).fontSize) * max / w) + 'px';
    });
  }
  addEventListener('resize', fit);
  (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(fit);
  fit();

  /* ---------- Confeti ---------- */
  if (!C.confeti.activo) return;
  const cv = $('confetti'), ctx = cv.getContext('2d');
  const K = C.confeti;
  let W = 0, H = 0, dpr = 1, parts = [], running = false, last = 0;
  function size() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight;
    cv.width = W * dpr; cv.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  addEventListener('resize', size); size();
  const rnd = (a, b) => a + Math.random() * (b - a);
  function make(fromTop) {
    const s = rnd(6, 13) * K.tamano;
    return {
      x: rnd(0, W), y: fromTop ? rnd(-H * 1.1, -10) : rnd(-30, -10),
      w: s, h: s * rnd(.45, 1.1),
      vy: rnd(70, 190) * K.velocidad, vx: rnd(-25, 25),
      rot: rnd(0, 6.28), vr: rnd(-5, 5), flip: rnd(0, 6.28), vf: rnd(3, 9),
      sw: rnd(0, 6.28), swv: rnd(1, 2.6), amp: rnd(12, 38),
      c: K.colores[(Math.random() * K.colores.length) | 0], round: Math.random() < .22
    };
  }
  function start() {
    const n = Math.round(Math.min(600, Math.max(60, (W * H / 5500) * K.cantidad)));
    parts = Array.from({ length: n }, () => make(true));
    running = true; last = performance.now(); requestAnimationFrame(tick);
  }
  function tick(now) {
    if (!running) return;
    const dt = Math.min(.05, (now - last) / 1000); last = now;
    ctx.clearRect(0, 0, W, H);
    for (let i = 0; i < parts.length; i++) {
      const p = parts[i];
      p.y += p.vy * dt; p.sw += p.swv * dt; p.rot += p.vr * dt; p.flip += p.vf * dt;
      p.x += p.vx * dt + Math.cos(p.sw) * p.amp * dt;
      if (p.y > H + 20 || p.x < -40 || p.x > W + 40) { parts[i] = make(false); continue; }
      if (p.y < -20) continue;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.scale(1, Math.cos(p.flip));
      ctx.fillStyle = p.c;
      if (p.round) { ctx.beginPath(); ctx.arc(0, 0, p.w / 2, 0, 6.283); ctx.fill(); }
      else ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    }
    requestAnimationFrame(tick);
  }
  setTimeout(start, Math.max(0, K.despuesDe) * 1000);
})();
