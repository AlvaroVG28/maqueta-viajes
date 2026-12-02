// ===== Datos de la agencia: cambia aquí =====
const CFG = { nombre: "Ruta Viva", wa: "573001234567" }; // WhatsApp con indicativo, sin + (EJEMPLO)
const CIUDADES = [
  { id:"cartagena", n:"Cartagena",       p:"Colombia",  lat:10.39,  lon:-75.48,  tags:["Cultura", "Mar"],            t:"Murallas, balcones de colores y atardeceres lentos.", s:"Se recorre mejor a pie y de tarde, cuando el calor afloja, las plazas se llenan de música y cada esquina tiene algo que contar." },
  { id:"medellin",  n:"Medellín",        p:"Colombia",  lat:6.25,   lon:-75.57,  tags:["Ciudad", "Naturaleza"],      t:"Una ciudad de valle, de montaña y de gente cálida.",  s:"Entre cerros y flores, la ciudad cuenta cómo se reinventó. Sube, mira desde arriba y baja a caminar sus barrios." },
  { id:"cusco",     n:"Cusco",           p:"Perú",      lat:-13.53, lon:-71.97,  tags:["Historia", "Montaña"],       t:"Piedra antigua y caminos que suben al cielo.",         s:"Calles empedradas, mercados y montañas alrededor. Un lugar para ir despacio, tomar mate de coca y escuchar historias de siglos." },
  { id:"mexico",    n:"Ciudad de México",p:"México",    lat:19.43,  lon:-99.13,  tags:["Gastronomía", "Cultura"],    t:"Mil sabores, museos y mercados que nunca duermen.",    s:"Se come de pie, se camina sin rumbo y se descubre algo nuevo en cada barrio. Un viaje que se cuenta en platos y colores." },
  { id:"lisboa",    n:"Lisboa",          p:"Portugal",  lat:38.72,  lon:-9.14,   tags:["Ciudad", "Mar"],             t:"Colinas, tranvías amarillos y luz de río.",            s:"Una ciudad para perderse en sus cuestas, probar algo dulce en una esquina y despedir el día mirando el agua." },
  { id:"marrakech", n:"Marrakech",       p:"Marruecos", lat:31.63,  lon:-7.99,   tags:["Cultura", "Aventura"],       t:"Zocos, especias y patios secretos.",                   s:"Un laberinto de callejones llenos de olores y color. Perderse es parte del plan, y el té de menta, el mejor guía." },
  { id:"estambul",  n:"Estambul",        p:"Turquía",   lat:41.01,  lon:28.98,   tags:["Historia", "Gastronomía"],   t:"Dos continentes, una sola ciudad.",                    s:"Entre mezquitas, barcos y bazares, aquí se mezclan mundos. Un viaje para mirar el estrecho con una taza de té en la mano." },
  { id:"ciudadcabo",n:"Ciudad del Cabo", p:"Sudáfrica", lat:-33.92, lon:18.42,   tags:["Naturaleza", "Aventura"],    t:"Una montaña plana frente al océano.",                  s:"El mar, el viento y una montaña que domina todo. Un lugar para caminar con vista y comer frente al agua." },
  { id:"tokio",     n:"Tokio",           p:"Japón",     lat:35.68,  lon:139.69,  tags:["Ciudad", "Gastronomía"],     t:"Neón, templos y trenes puntuales.",                    s:"Una ciudad que mezcla lo muy antiguo con lo muy nuevo. Se viaja de barrio en barrio, y cada uno parece otro país." },
  { id:"sidney",    n:"Sídney",          p:"Australia", lat:-33.87, lon:151.21,  tags:["Mar", "Ciudad"],             t:"Bahías, ferris y playas urbanas.",                     s:"Una ciudad abierta al agua, donde el plan es caminar por la costa, nadar y ver el sol caer sobre el puerto." }
];
const MESES = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"];
const ESTILOS = ["Cultura", "Naturaleza", "Gastronomía", "Descanso"];
const ciu = id => CIUDADES.find(c => c.id === id);

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const rad = d => d * Math.PI / 180;
const lget = (k, f) => { try { return JSON.parse(localStorage.getItem(k)) ?? f; } catch { return f; } };
const lset = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
$$(".nombre").forEach(e => e.textContent = CFG.nombre);
$$(".ico").forEach(e => e.innerHTML = `<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="17" fill="none" stroke="#38e6c9" stroke-width="1.6"/><ellipse cx="20" cy="20" rx="7" ry="17" fill="none" stroke="#38e6c9" stroke-width="1.2" opacity=".7"/><path d="M3 20 H37 M6 11 H34 M6 29 H34" stroke="#38e6c9" stroke-width="1" opacity=".5"/><circle cx="27" cy="13" r="3" fill="#ffb454"/></svg>`);

// distancia real entre dos ciudades (fórmula de Haversine)
const km = (a, b) => { const dl = rad(b.lat - a.lat), dn = rad(b.lon - a.lon), h = Math.sin(dl / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dn / 2) ** 2; return 6371 * 2 * Math.asin(Math.sqrt(h)); };

// ===== Tierra: continentes simplificados (lon, lat) =====
const TIERRA = [
  [[-168,66],[-162,70],[-141,70],[-125,70],[-95,72],[-80,73],[-62,60],[-56,52],[-66,45],[-70,42],[-76,36],[-81,31],[-80,25],[-84,30],[-90,29],[-97,26],[-97,20],[-92,18],[-88,21],[-87,16],[-83,10],[-79,9],[-83,8],[-86,12],[-92,15],[-105,20],[-110,24],[-113,31],[-118,34],[-124,40],[-124,48],[-131,55],[-140,60],[-152,60],[-166,55],[-160,60],[-165,64]],
  [[-79,9],[-73,12],[-62,10],[-52,5],[-50,0],[-35,-6],[-39,-14],[-41,-22],[-48,-26],[-58,-35],[-65,-42],[-68,-52],[-72,-54],[-75,-48],[-73,-38],[-71,-30],[-70,-18],[-76,-14],[-81,-5],[-80,0],[-77,7]],
  [[-10,36],[-9,43],[-2,44],[-5,48],[2,51],[8,54],[10,58],[5,62],[15,69],[30,71],[60,69],[80,73],[110,77],[140,72],[170,70],[180,66],[160,60],[155,52],[142,53],[135,44],[128,40],[122,40],[121,31],[120,25],[108,21],[106,10],[100,13],[103,2],[98,8],[98,16],[92,22],[88,22],[80,15],[77,8],[73,17],[68,23],[60,25],[57,26],[50,30],[56,25],[59,22],[52,16],[43,13],[35,28],[34,31],[36,36],[28,37],[26,40],[23,37],[19,41],[13,45],[16,38],[10,44],[3,43],[-5,36]],
  [[-17,21],[-10,30],[-6,36],[10,37],[11,33],[25,32],[32,31],[35,28],[43,12],[51,12],[41,-2],[40,-15],[35,-24],[31,-30],[20,-35],[17,-30],[12,-17],[13,-6],[9,3],[-8,4],[-17,14]],
  [[114,-22],[122,-18],[131,-12],[137,-12],[142,-11],[146,-19],[153,-26],[150,-37],[141,-38],[131,-31],[116,-35]],
  [[-55,60],[-45,60],[-20,70],[-20,80],[-50,83],[-70,78],[-60,70]],
  [[-6,50],[2,51],[0,58],[-5,59],[-6,55]], [[130,31],[141,36],[142,45],[140,41],[132,35]], [[95,5],[105,-6],[115,-8],[110,-2],[100,2]], [[44,-25],[50,-15],[48,-13],[43,-22]],
  [[168,-46],[174,-41],[178,-38],[172,-34],[170,-44]], [[-85,22],[-74,20],[-78,23]], [[106,-6],[119,-4],[134,-3],[150,-7],[141,-10],[120,0],[110,1]]
];
const dentro = (lon, lat, poly) => { let c = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const [xi, yi] = poly[i], [xj, yj] = poly[j]; if ((yi > lat) !== (yj > lat) && lon < (xj - xi) * (lat - yi) / (yj - yi) + xi) c = !c; } return c; };
const PUNTOS = (() => { const out = [], N = 7200, ga = Math.PI * (3 - Math.sqrt(5)); for (let i = 0; i < N; i++) { const y = 1 - 2 * (i + .5) / N, lat = Math.asin(y) * 180 / Math.PI, lon = ((i * ga * 180 / Math.PI + 180) % 360) - 180; if (TIERRA.some(p => dentro(lon, lat, p))) out.push([rad(lat), rad(lon)]); } return out; })();

// ===== Globo 3D en canvas =====
function Globo(canvas, o = {}){
  const ctx = canvas.getContext("2d"); let W = 0, H = 0, R = 0, dpr = 1;
  const S = { yaw: rad(-72), tilt: rad(16), vy: 0, ty: null, tt: null, drag: false, auto: !reduce && o.auto !== false, ciudades: o.ciudades || CIUDADES, sel: null, ruta: [], pulso: 0, ult: performance.now(), hover: null };
  const tamano = () => { dpr = Math.min(2, devicePixelRatio || 1); const r = canvas.getBoundingClientRect(); W = r.width; H = r.height; canvas.width = W * dpr; canvas.height = H * dpr; R = Math.min(W, H) * .44; pinta(); };
  const xyz = (lat, lon, k = 1) => [k * Math.cos(lat) * Math.sin(lon), k * Math.sin(lat), k * Math.cos(lat) * Math.cos(lon)];
  function proy(lat, lon, k = 1){
    let [x, y, z] = xyz(lat, lon - S.yaw, k), c = Math.cos(S.tilt), s = Math.sin(S.tilt), y2 = y * c - z * s, z2 = y * s + z * c;
    return [W / 2 + x * R, H / 2 - y2 * R, z2];
  }
  const ptoVec = (lat, lon) => xyz(lat, lon);
  const slerp = (a, b, t) => { const d = clamp(a[0] * b[0] + a[1] * b[1] + a[2] * b[2], -1, 1), w = Math.acos(d), s = Math.sin(w) || 1, p = Math.sin((1 - t) * w) / s, q = Math.sin(t * w) / s; return [p * a[0] + q * b[0], p * a[1] + q * b[1], p * a[2] + q * b[2]]; };
  function arco(a, b, t){ const va = ptoVec(rad(a.lat), rad(a.lon)), vb = ptoVec(rad(b.lat), rad(b.lon)), w = Math.acos(clamp(va[0] * vb[0] + va[1] * vb[1] + va[2] * vb[2], -1, 1)), v = slerp(va, vb, t), k = 1 + .32 * Math.sin(Math.PI * t) * Math.min(1, w / 1.6 + .2); return [v[0] * k, v[1] * k, v[2] * k]; }
  function aPantalla(v){ // vector -> pantalla con yaw/tilt
    const lat = Math.asin(clamp(v[1] / Math.hypot(...v), -1, 1)), lon = Math.atan2(v[0], v[2]) + S.yaw, k = Math.hypot(...v); return proy(lat, lon, k);
  }
  function pinta(){
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H); if (!R) return;
    const cx = W / 2, cy = H / 2;
    // halo y esfera
    const hr = Math.min(R * 1.13, Math.min(W, H) / 2 - 1); let g = ctx.createRadialGradient(cx, cy, R * .94, cx, cy, hr); g.addColorStop(0, "rgba(56,230,201,.26)"); g.addColorStop(1, "rgba(56,230,201,0)"); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, hr, 0, 7); ctx.fill();
    g = ctx.createRadialGradient(cx - R * .3, cy - R * .35, R * .1, cx, cy, R); g.addColorStop(0, "#0e2230"); g.addColorStop(1, "#050b12"); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.fill();
    ctx.strokeStyle = "rgba(56,230,201,.5)"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.stroke();
    // retícula
    ctx.lineWidth = .6; ctx.strokeStyle = "rgba(233,241,243,.07)";
    for (let la = -60; la <= 60; la += 30) { ctx.beginPath(); let on = false; for (let lo = -180; lo <= 180; lo += 4) { const p = proy(rad(la), rad(lo)); if (p[2] > 0) { on ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); on = true; } else on = false; } ctx.stroke(); }
    for (let lo = -180; lo < 180; lo += 30) { ctx.beginPath(); let on = false; for (let la = -88; la <= 88; la += 4) { const p = proy(rad(la), rad(lo)); if (p[2] > 0) { on ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); on = true; } else on = false; } ctx.stroke(); }
    // tierra (puntos)
    for (const [la, lo] of PUNTOS) { const p = proy(la, lo); if (p[2] <= 0) continue; const a = .25 + .7 * p[2]; ctx.fillStyle = `rgba(120,${(200 + 40 * p[2]) | 0},${(190 + 20 * p[2]) | 0},${a.toFixed(2)})`; ctx.fillRect(p[0] - .8, p[1] - .8, 1.7, 1.7); }
    // arcos
    const trazos = []; if (o.todos !== false) { const C = S.ciudades; for (let i = 0; i < C.length; i++) trazos.push([C[i], C[(i + 1) % C.length], .22, false]); trazos.push([ciu("cartagena"), ciu("lisboa"), .3, false], [ciu("medellin"), ciu("mexico"), .3, false]); }
    for (let i = 0; i + 1 < S.ruta.length; i++) trazos.push([S.ruta[i], S.ruta[i + 1], 1, true]);
    for (const [a, b, al, fuerte] of trazos) {
      ctx.lineWidth = fuerte ? 2 : 1; let prev = null;
      for (let k = 0; k <= 48; k++) { const p = aPantalla(arco(a, b, k / 48)); if (prev && prev[2] > 0 && p[2] > 0) { ctx.strokeStyle = fuerte ? `rgba(255,180,84,${.9 * Math.min(1, p[2] * 3 + .3)})` : `rgba(56,230,201,${al * Math.min(1, p[2] * 2)})`; ctx.beginPath(); ctx.moveTo(prev[0], prev[1]); ctx.lineTo(p[0], p[1]); ctx.stroke(); } prev = p; }
      if (!reduce || fuerte) { const t = (S.pulso * (fuerte ? .5 : .25) + (a.lat + b.lon) % 1 * 3) % 1, p = aPantalla(arco(a, b, Math.abs(t))); if (p[2] > 0) { const gr = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], fuerte ? 12 : 8); gr.addColorStop(0, fuerte ? "rgba(255,200,120,.95)" : "rgba(120,255,230,.9)"); gr.addColorStop(1, "rgba(0,0,0,0)"); ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(p[0], p[1], fuerte ? 12 : 8, 0, 7); ctx.fill(); } }
    }
    // ciudades
    S.vis = [];
    for (const c of S.ciudades) { const p = proy(rad(c.lat), rad(c.lon)); if (p[2] <= .02) continue; const act = (S.sel === c.id) || (S.hover === c.id) || S.ruta.includes(c), rr = act ? 5.5 : 3.4, pul = (Math.sin(S.pulso * 3 + c.lat) + 1) / 2;
      ctx.strokeStyle = `rgba(255,180,84,${(act ? .9 : .5) * (1 - pul * .6)})`; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(p[0], p[1], rr + 3 + pul * 8, 0, 7); ctx.stroke();
      ctx.fillStyle = act ? "#ffb454" : "#ffd9a3"; ctx.beginPath(); ctx.arc(p[0], p[1], rr, 0, 7); ctx.fill();
      if (act || R > 150) { ctx.font = `${act ? 600 : 400} ${act ? 13 : 11}px Sora, sans-serif`; ctx.fillStyle = act ? "#fff" : "rgba(233,241,243,.7)"; ctx.fillText(c.n, p[0] + 11, p[1] + 4); }
      S.vis.push({ id:c.id, x:p[0], y:p[1] }); }
  }
  function bucle(ms){
    const dt = Math.min(.05, (ms - S.ult) / 1000); S.ult = ms; S.pulso += dt;
    if (S.ty !== null) { let d = S.ty - S.yaw; d = Math.atan2(Math.sin(d), Math.cos(d)); S.yaw += d * Math.min(1, dt * 4.2); S.tilt += (S.tt - S.tilt) * Math.min(1, dt * 4.2); if (Math.abs(d) < .002) S.ty = null; }
    else if (!S.drag) { S.yaw += S.vy * dt; S.vy *= Math.pow(.04, dt); if (S.auto && Math.abs(S.vy) < .05) S.yaw += dt * .16; }
    if (!reduce || S.ty !== null || S.drag || Math.abs(S.vy) > .01) pinta(); else if (S.dirty) { pinta(); S.dirty = false; }
    requestAnimationFrame(bucle);
  }
  // arrastrar
  let lx = 0, mov = 0;
  canvas.addEventListener("pointerdown", e => { S.drag = true; lx = e.clientX; mov = 0; S.ty = null; S.vy = 0; canvas.setPointerCapture(e.pointerId); canvas.classList.add("drag"); });
  canvas.addEventListener("pointermove", e => {
    const r = canvas.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    if (S.drag) { const dx = e.clientX - lx; lx = e.clientX; mov += Math.abs(dx); const v = dx / R * 1; S.yaw -= v; S.vy = -v * 60; S.dirty = true; }
    else { const h = (S.vis || []).find(v => Math.hypot(v.x - x, v.y - y) < 14); const id = h ? h.id : null; if (id !== S.hover) { S.hover = id; canvas.style.cursor = id ? "pointer" : ""; S.dirty = true; } }
  });
  const fin = e => { if (!S.drag) return; S.drag = false; canvas.classList.remove("drag");
    if (mov < 6 && e.type === "pointerup") { const r = canvas.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, h = (S.vis || []).find(v => Math.hypot(v.x - x, v.y - y) < 16); if (h && o.onPick) o.onPick(h.id); } };
  canvas.addEventListener("pointerup", fin); canvas.addEventListener("pointercancel", fin);
  new ResizeObserver(tamano).observe(canvas); tamano(); requestAnimationFrame(bucle);
  return {
    S,
    ir(c, suave = true){ S.sel = c.id; S.ty = rad(c.lon); S.tt = rad(clamp(c.lat * .5, -35, 45)) * 1 + rad(8); S.vy = 0; if (!suave || reduce) { S.yaw = S.ty; S.tilt = S.tt; S.ty = null; } S.dirty = true; },
    ruta(arr){ S.ruta = arr; S.dirty = true; },
    verRuta(arr){ if (!arr.length) return; const la = arr.reduce((a, c) => a + c.lat, 0) / arr.length; let sx = 0, sz = 0; arr.forEach(c => { sx += Math.sin(rad(c.lon)); sz += Math.cos(rad(c.lon)); }); S.ty = Math.atan2(sx, sz); S.tt = rad(clamp(la * .5, -30, 40) + 8); S.dirty = true; if (reduce) { S.yaw = S.ty; S.tilt = S.tt; S.ty = null; } },
    pinta(){ S.dirty = true; pinta(); }
  };
}

// ===== Ruta compartida =====
let ruta = lget("rv_ruta", []).filter(id => ciu(id));
const cont = () => { $$(".rcount").forEach(e => e.textContent = ruta.length); };
cont();

// ===== Inicio =====
const heroG = $("#gHero");
if (heroG) {
  const gh = Globo(heroG, { onPick: id => { gh.ir(ciu(id)); $("#hotn").textContent = ciu(id).n; } });
  gh.S.yaw = rad(-60);
  $("#hotn").textContent = "Arrástralo o toca una ciudad";
  // historias con globo fijo
  const col = $("#col"), g2 = Globo($("#gStory"), { onPick: id => { const el = $(`[data-id="${id}"]`); el && el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block:"center" }); } });
  col.innerHTML = CIUDADES.map((c, i) => `<article class="blk" data-id="${c.id}" data-i="${i}"><span class="num">${String(i + 1).padStart(2, "0")}</span><p class="lab"><b>${c.p}</b></p><h2>${c.n.split(" ").slice(0, -1).join(" ")} <em>${c.n.split(" ").slice(-1)}</em></h2><p><strong style="font-weight:600;color:var(--ink)">${c.t}</strong> ${c.s}</p><div class="tags">${c.tags.map(t => `<span>${t}</span>`).join("")}</div><div class="acts"><button type="button" class="btn ghost" data-add="${c.id}">${ruta.includes(c.id) ? "✓ En mi ruta" : "+ Agregar a mi ruta"}</button></div></article>`).join("");
  const bl = $$(".blk", col); let act = -1;
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { const i = +e.target.dataset.i; if (i !== act) { act = i; bl.forEach((b, k) => b.classList.toggle("on", k === i)); g2.ir(CIUDADES[i]); $("#hudn").textContent = CIUDADES[i].n; $("#hudc").textContent = `${String(i + 1).padStart(2, "0")} / ${CIUDADES.length}`; const prev = CIUDADES[(i + CIUDADES.length - 1) % CIUDADES.length]; g2.ruta(i ? [prev, CIUDADES[i]] : []); } } }), { rootMargin:"-45% 0px -45% 0px" });
  bl.forEach(b => io.observe(b));
  col.addEventListener("click", e => { const b = e.target.closest("[data-add]"); if (!b) return; const id = b.dataset.add; ruta = ruta.includes(id) ? ruta.filter(x => x !== id) : [...ruta, id]; lset("rv_ruta", ruta); cont(); b.textContent = ruta.includes(id) ? "✓ En mi ruta" : "+ Agregar a mi ruta"; const ch = $(".chipr"); ch.classList.remove("bump"); void ch.offsetWidth; ch.classList.add("bump"); });
}

// ===== Planificador =====
const planG = $("#gPlan");
if (planG) {
  const q = new URLSearchParams(location.search); if (ciu(q.get("c")) && !ruta.includes(q.get("c"))) ruta.push(q.get("c"));
  const E = { mes:new Date().getMonth(), pax:2, est:new Set(["Cultura"]) };
  const gp = Globo(planG, { todos:false, auto:true, onPick: id => alterna(id) });
  const lista = () => ruta.map(ciu);
  $("#dest").innerHTML = CIUDADES.map(c => `<button type="button" data-id="${c.id}" aria-pressed="false"><span class="o"></span>${c.n}</button>`).join("");
  $("#mes").innerHTML = MESES.map((m, i) => `<button type="button" data-m="${i}" aria-pressed="false">${m}</button>`).join("");
  $("#est").innerHTML = ESTILOS.map(s => `<button type="button" data-s="${s}" aria-pressed="false">${s}</button>`).join("");
  function alterna(id){ ruta = ruta.includes(id) ? ruta.filter(x => x !== id) : [...ruta, id]; lset("rv_ruta", ruta); render(true); }
  function render(vuela){
    const L = lista(); cont(); gp.ruta(L);
    $$("#dest button").forEach(b => { const i = ruta.indexOf(b.dataset.id); b.setAttribute("aria-pressed", i >= 0); $(".o", b).textContent = i >= 0 ? String(i + 1).padStart(2, "0") : ""; });
    $$("#mes button").forEach(b => b.setAttribute("aria-pressed", +b.dataset.m === E.mes)); $$("#est button").forEach(b => b.setAttribute("aria-pressed", E.est.has(b.dataset.s)));
    $("#pax").textContent = E.pax;
    let d = 0, tramos = ""; for (let i = 0; i + 1 < L.length; i++) d += km(L[i], L[i + 1]);
    $("#rt").innerHTML = L.length ? L.map((c, i) => `<div class="rt"><span class="n">${String(i + 1).padStart(2, "0")}</span><div>${c.n}<small>${c.p}${i ? " · " + Math.round(km(L[i - 1], c)).toLocaleString("es-CO") + " km desde " + L[i - 1].n : " · punto de partida"}</small></div><div class="mv"><button type="button" data-up="${i}" aria-label="Subir ${c.n}" ${i === 0 ? "disabled" : ""}>↑</button><button type="button" data-dn="${i}" aria-label="Bajar ${c.n}" ${i === L.length - 1 ? "disabled" : ""}>↓</button></div></div>`).join("") : `<p class="empty">Aún no eliges destinos. Toca ciudades en la lista o en el globo.</p>`;
    $("#kmv").textContent = Math.round(d).toLocaleString("es-CO"); $("#stv").textContent = L.length; $("#hv").textContent = L.length > 1 ? "≈ " + Math.round(d / 800 + (L.length - 1) * 1.5) + " h" : "—";
    $("#path").textContent = L.length ? L.map(c => c.n).join(" → ") : "Tu ruta aparecerá aquí";
    $("#meta").innerHTML = `<b>${E.pax}</b> ${E.pax === 1 ? "viajero" : "viajeros"} · salida en <b>${MESES[E.mes]}</b> · estilo: <b>${[...E.est].join(", ") || "sin definir"}</b><br>Distancia total del recorrido: <b>${Math.round(d).toLocaleString("es-CO")} km</b> (línea recta entre ciudades)`;
    $("#wa").disabled = !L.length;
    if (vuela && L.length) gp.verRuta(L);
  }
  $("#dest").addEventListener("click", e => { const b = e.target.closest("button"); if (b) alterna(b.dataset.id); });
  $("#rt").addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; let i; if (b.dataset.up !== undefined) { i = +b.dataset.up; [ruta[i - 1], ruta[i]] = [ruta[i], ruta[i - 1]]; } else if (b.dataset.dn !== undefined) { i = +b.dataset.dn; [ruta[i + 1], ruta[i]] = [ruta[i], ruta[i + 1]]; } else return; lset("rv_ruta", ruta); render(false); });
  $("#mes").addEventListener("click", e => { const b = e.target.closest("button"); if (b) { E.mes = +b.dataset.m; render(false); } });
  $("#est").addEventListener("click", e => { const b = e.target.closest("button"); if (b) { E.est.has(b.dataset.s) ? E.est.delete(b.dataset.s) : E.est.add(b.dataset.s); render(false); } });
  $("#pm").onclick = () => { E.pax = Math.max(1, E.pax - 1); render(false); }; $("#pp").onclick = () => { E.pax = Math.min(12, E.pax + 1); render(false); };
  $("#wa").onclick = () => {
    const nm = $("#nombre"); if (!nm.value.trim()) { nm.setAttribute("aria-invalid", "true"); $("#e-n").textContent = "Escribe tu nombre para enviar la solicitud."; nm.focus(); return; }
    nm.removeAttribute("aria-invalid"); $("#e-n").textContent = "";
    const L = lista(); let d = 0; for (let i = 0; i + 1 < L.length; i++) d += km(L[i], L[i + 1]);
    window.open(`https://wa.me/${CFG.wa}?text=${encodeURIComponent(`Hola ${CFG.nombre}, soy ${nm.value.trim()}. Quiero planear un viaje:\n• Ruta: ${L.map(c => c.n).join(" → ")}\n• Viajeros: ${E.pax}\n• Salida: ${MESES[E.mes]}\n• Estilo: ${[...E.est].join(", ") || "sin definir"}\n• Distancia aprox.: ${Math.round(d).toLocaleString("es-CO")} km`)}`, "_blank", "noopener");
    $("#okm").textContent = "Listo. Se abrió WhatsApp con tu ruta. Envíalo para que te armemos la propuesta.";
  };
  $("#nombre").addEventListener("input", () => { $("#nombre").removeAttribute("aria-invalid"); $("#e-n").textContent = ""; });
  $("#limpiar").onclick = () => { ruta = []; lset("rv_ruta", ruta); render(false); };
  render(true); if (!ruta.length) gp.S.yaw = rad(-70);
}
