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
  { id:"sidney",    n:"Sídney",          p:"Australia", lat:-33.87, lon:151.21,  tags:["Mar", "Ciudad"],             t:"Bahías, ferris y playas urbanas.",                     s:"Una ciudad abierta al agua, donde el plan es caminar por la costa, nadar y ver el sol caer sobre el puerto." },
  { id:"paris",      n:"París",           p:"Francia",   lat:48.86,  lon:2.35,    tags:["Cultura", "Gastronomía"],    t:"Luz, río y café en cada esquina.",                     s:"Una ciudad para caminar junto al Sena, sentarse en una terraza sin afán y dejarse sorprender por sus museos y barrios." },
  { id:"roma",       n:"Roma",            p:"Italia",    lat:41.90,  lon:12.50,   tags:["Historia", "Gastronomía"],   t:"Mil años de historia a cada paso.",                    s:"Entre ruinas, fuentes y plazas, Roma se recorre mejor a pie, con un helado en la mano y sin mirar el reloj." },
  { id:"barcelona",  n:"Barcelona",       p:"España",    lat:41.39,  lon:2.17,    tags:["Mar", "Cultura"],            t:"Gaudí, playa y tapas hasta tarde.",                    s:"Una ciudad que mezcla arquitectura de fantasía con mar abierto. Se almuerza tarde, se cena más tarde y se camina siempre." },
  { id:"nuevayork",  n:"Nueva York",      p:"Estados Unidos", lat:40.71, lon:-74.01, tags:["Ciudad", "Cultura"],        t:"La ciudad que nunca baja el ritmo.",                   s:"Rascacielos, parques enormes y barrios que parecen países distintos. Un viaje para caminar mucho y mirar hacia arriba." },
  { id:"rio",        n:"Río de Janeiro",  p:"Brasil",    lat:-22.91, lon:-43.17,  tags:["Mar", "Naturaleza"],         t:"Montañas que caen directo al mar.",                    s:"Playas famosas, morros verdes y música en cada plaza. Aquí el plan es subir a mirar y bajar a bailar." },
  { id:"buenosaires",n:"Buenos Aires",    p:"Argentina", lat:-34.60, lon:-58.38,  tags:["Cultura", "Gastronomía"],    t:"Tango, parrilla y librerías abiertas de noche.",       s:"Una ciudad europea con alma latina. Se camina por barrios de colores, se come carne despacio y se baila hasta tarde." },
  { id:"dubai",      n:"Dubái",           p:"Emiratos Árabes", lat:25.20, lon:55.27, tags:["Ciudad", "Aventura"],       t:"Desierto, rascacielos y lujo a otra escala.",          s:"Una ciudad que sorprende por exagerada: la torre más alta del mundo a un rato de las dunas." },
  { id:"bangkok",    n:"Bangkok",         p:"Tailandia", lat:13.76,  lon:100.50,  tags:["Gastronomía", "Cultura"],    t:"Templos dorados y comida callejera infinita.",         s:"Calor, motos, mercados y templos que brillan. Un viaje para comer de pie y navegar el río al atardecer." },
  { id:"bali",       n:"Bali",            p:"Indonesia", lat:-8.51,  lon:115.26,  tags:["Naturaleza", "Descanso"],    t:"Arrozales, templos y atardeceres de postal.",          s:"Una isla para bajar el ritmo: yoga por la mañana, cascadas al mediodía y mar al final del día." },
  { id:"elcairo",    n:"El Cairo",        p:"Egipto",    lat:30.04,  lon:31.24,   tags:["Historia", "Aventura"],      t:"Faraones, bazares y el Nilo al atardecer.",            s:"Una ciudad enorme y ruidosa con las pirámides a las afueras. Un viaje al origen de muchas historias." }
];
const ORDEN = ["cartagena","medellin","cusco","rio","buenosaires","mexico","nuevayork","lisboa","barcelona","paris","roma","marrakech","estambul","elcairo","dubai","bangkok","bali","tokio","sidney","ciudadcabo"];
const MESES = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"];
const ESTILOS = ["Cultura", "Naturaleza", "Gastronomía", "Descanso"];
// recomendaciones por destino (texto de ejemplo; usd = gasto diario por persona en destino, sin vuelos)
const REC = {
  cartagena:{usd:90,comer:["Cazuela de mariscos","Arepa de huevo","Cocadas en la plaza"],llevar:"Ropa muy ligera, sombrero, repelente y sandalias cómodas.",moverse:"A pie dentro de la ciudad amurallada; taxi o lancha para las islas.",tip:"Camina temprano o al atardecer: entre las 12 y las 3 el calor aprieta."},
  medellin:{usd:70,comer:["Bandeja paisa","Buñuelos con café","Frutas en Plaza Minorista"],llevar:"Capa ligera para la noche y calzado cómodo para las laderas.",moverse:"El Metro y el Metrocable son rápidos y seguros; taxi por app de noche.",tip:"Sube al Parque Arví en Metrocable: es el mejor paseo corto."},
  cusco:{usd:70,comer:["Cuy y alpaca","Sopa de quinua","Chocolate caliente andino"],llevar:"Capas de abrigo, protector solar fuerte y botella reutilizable.",moverse:"A pie por el centro; tren o bus hacia Machu Picchu.",tip:"Pasa 1 o 2 días aclimatándote a la altura antes de caminar mucho."},
  mexico:{usd:75,comer:["Tacos al pastor","Chilaquiles","Elote en la calle"],llevar:"Ropa por capas y zapatos cerrados para caminar.",moverse:"Metro y Metrobús baratos; apps de taxi para la noche.",tip:"Los domingos cierran calles para caminar y andar en bici: aprovéchalos."},
  lisboa:{usd:110,comer:["Pastel de nata","Bacalao","Sardinas asadas"],llevar:"Zapatos con buen agarre: las cuestas y el empedrado cansan.",moverse:"Tranvía, metro y a pie; el tranvía 28 se llena temprano.",tip:"Mira el atardecer desde un mirador; hay muchos y casi todos son gratis."},
  marrakech:{usd:70,comer:["Tajín de cordero","Cuscús los viernes","Té de menta"],llevar:"Ropa cómoda que cubra hombros y rodillas, y pañuelo para el polvo.",moverse:"A pie por la medina; taxis con precio acordado antes de subir.",tip:"Regatea con una sonrisa: el primer precio casi nunca es el final."},
  estambul:{usd:85,comer:["Kebab y baklava","Pescado en el puente","Té turco"],llevar:"Ropa cómoda y pañuelo para entrar a mezquitas.",moverse:"Tranvía y ferris; el ferri por el Bósforo es un paseo en sí mismo.",tip:"Visita las mezquitas fuera de las horas de oración."},
  ciudadcabo:{usd:80,comer:["Braai (parrilla)","Pescado fresco del puerto","Vinos del Cabo"],llevar:"Cortavientos, protector solar y botas ligeras para la montaña.",moverse:"Auto alquilado o tours; transporte público limitado.",tip:"Revisa el clima antes de subir a Table Mountain: el teleférico cierra con viento."},
  tokio:{usd:130,comer:["Ramen","Sushi de mercado","Okonomiyaki"],llevar:"Zapatos cómodos (se camina mucho) y efectivo para lugares pequeños.",moverse:"Metro y trenes impecables; compra una tarjeta recargable.",tip:"No propina: en Japón no se acostumbra y puede incomodar."},
  sidney:{usd:150,comer:["Pescado con papas","Meat pie","Flat white"],llevar:"Protector solar de sobra, gafas y traje de baño.",moverse:"Ferris, tren y tranvía; el ferri a Manly es un clásico.",tip:"Camina de Bondi a Coogee: unas 2 horas de acantilados y playas."},
  paris:{usd:170,comer:["Croissant y café","Baguette con queso","Crepas"],llevar:"Zapatos cómodos y una chaqueta, incluso en verano.",moverse:"Metro y a pie; evita el auto en el centro.",tip:"Reserva la Torre Eiffel y el Louvre con anticipación para evitar filas."},
  roma:{usd:140,comer:["Pasta carbonara","Pizza al taglio","Gelato"],llevar:"Zapatos cómodos y ropa que cubra hombros para entrar a iglesias.",moverse:"Casi todo se hace a pie; metro para distancias largas.",tip:"Toma agua gratis de las fuentes públicas (nasoni)."},
  barcelona:{usd:130,comer:["Tapas","Paella","Crema catalana"],llevar:"Ropa ligera, zapatos cómodos y traje de baño.",moverse:"Metro y a pie; la ciudad es compacta.",tip:"Cuida tus cosas en zonas muy turísticas como Las Ramblas."},
  nuevayork:{usd:220,comer:["Pizza por porción","Bagel con salmón","Hot dog de carrito"],llevar:"Ropa por capas y los zapatos más cómodos que tengas.",moverse:"Metro 24 horas y mucho caminar.",tip:"Camina el puente de Brooklyn al atardecer, de Brooklyn hacia Manhattan."},
  rio:{usd:85,comer:["Feijoada","Açaí","Pastel de feria"],llevar:"Ropa de playa, sandalias y protector solar.",moverse:"Metro y apps de taxi; evita llevar objetos de valor a la playa.",tip:"Sube al Cristo Redentor en la mañana, cuando hay menos nubes."},
  buenosaires:{usd:80,comer:["Asado y provoleta","Empanadas","Medialunas con café"],llevar:"Ropa por capas, según la estación.",moverse:"Subte (metro) y colectivos con tarjeta SUBE.",tip:"Las cenas son tarde: reserva después de las 9 de la noche."},
  dubai:{usd:180,comer:["Shawarma","Machboos","Dátiles con café árabe"],llevar:"Ropa ligera y respetuosa, y un abrigo fino para los centros comerciales con aire acondicionado.",moverse:"Metro limpio y taxis; el calor hace difícil caminar mucho.",tip:"Evita el verano (junio a agosto): el calor es extremo."},
  bangkok:{usd:60,comer:["Pad thai","Mango con arroz pegajoso","Tom yum"],llevar:"Ropa fresca, pañuelo para templos y repelente.",moverse:"Skytrain, metro y barcos por el río; tuk-tuk para el paseo.",tip:"Cubre hombros y rodillas para entrar a templos."},
  bali:{usd:65,comer:["Nasi goreng","Satay","Frutas tropicales"],llevar:"Traje de baño, repelente, impermeable ligero y sandalias.",moverse:"Moto o conductor privado; el tráfico es lento.",tip:"Reserva un conductor por día: sale más barato que taxis sueltos."},
  elcairo:{usd:55,comer:["Koshari","Falafel","Té con hierbabuena"],llevar:"Ropa ligera que cubra hombros, sombrero y mucha agua.",moverse:"Apps de taxi y metro; para las pirámides, un guía de confianza.",tip:"Visita las pirámides temprano, antes del calor y de los grupos."}
};
// datos extra por ciudad: zona horaria, clima típico (°C, aprox.), días sugeridos, mejores meses (0=Ene) e imperdibles
const EXTRA = {
  cartagena:{tz:"America/Bogota",c:28,d:4,m:[11,0,1,2,3],i:["Ciudad amurallada","Islas del Rosario","Getsemaní al atardecer"]},
  medellin:{tz:"America/Bogota",c:22,d:4,m:[11,0,1,5,6,7],i:["Comuna 13","Parque Arví en Metrocable","Guatapé y la Piedra"]},
  cusco:{tz:"America/Lima",c:14,d:5,m:[4,5,6,7,8],i:["Machu Picchu","Valle Sagrado","Moray y las salineras"]},
  mexico:{tz:"America/Mexico_City",c:18,d:5,m:[10,11,0,1,2,3],i:["Centro histórico","Teotihuacán","Coyoacán"]},
  lisboa:{tz:"Europe/Lisbon",c:17,d:4,m:[3,4,5,8,9],i:["Alfama en tranvía","Belém y sus pasteles","Sintra"]},
  marrakech:{tz:"Africa/Casablanca",c:24,d:4,m:[2,3,9,10],i:["Medina y zocos","Jardín Majorelle","Desierto de Agafay"]},
  estambul:{tz:"Europe/Istanbul",c:16,d:5,m:[3,4,8,9],i:["Santa Sofía","Gran Bazar","Paseo por el Bósforo"]},
  ciudadcabo:{tz:"Africa/Johannesburg",c:20,d:5,m:[10,11,0,1,2],i:["Table Mountain","Cabo de Buena Esperanza","Ruta del vino"]},
  tokio:{tz:"Asia/Tokyo",c:16,d:6,m:[2,3,9,10],i:["Asakusa","Shibuya al anochecer","Monte Fuji"]},
  paris:{tz:"Europe/Paris",c:12,d:5,m:[3,4,5,8,9],i:["Torre Eiffel al atardecer","Louvre y Orsay","Montmartre"]},
  roma:{tz:"Europe/Rome",c:16,d:4,m:[3,4,8,9],i:["Coliseo y Foro","Vaticano","Trastevere de noche"]},
  barcelona:{tz:"Europe/Madrid",c:16,d:4,m:[4,5,8,9],i:["Sagrada Familia","Parque Güell","Barrio Gótico"]},
  nuevayork:{tz:"America/New_York",c:13,d:5,m:[3,4,8,9,10],i:["Central Park","Puente de Brooklyn","Times Square de noche"]},
  rio:{tz:"America/Sao_Paulo",c:24,d:5,m:[3,4,8,9],i:["Cristo Redentor","Pan de Azúcar","Playa de Ipanema"]},
  buenosaires:{tz:"America/Argentina/Buenos_Aires",c:18,d:4,m:[2,3,8,9,10],i:["La Boca y Caminito","Recoleta","Noche de tango"]},
  dubai:{tz:"Asia/Dubai",c:28,d:4,m:[10,11,0,1,2],i:["Burj Khalifa","Safari en el desierto","Zoco del oro"]},
  bangkok:{tz:"Asia/Bangkok",c:29,d:4,m:[10,11,0,1],i:["Wat Arun","Mercado flotante","Chinatown de noche"]},
  bali:{tz:"Asia/Makassar",c:27,d:6,m:[3,4,5,8,9],i:["Arrozales de Tegallalang","Templos sobre el agua","Atardecer en Uluwatu"]},
  elcairo:{tz:"Africa/Cairo",c:22,d:4,m:[9,10,2,3],i:["Pirámides de Giza","Museo Egipcio","Bazar Khan el-Khalili"]},
  sidney:{tz:"Australia/Sydney",c:22,d:5,m:[8,9,10,2,3],i:["Casa de la Ópera","Caminata Bondi–Coogee","Blue Mountains"]}
};
CIUDADES.forEach(c => Object.assign(c, EXTRA[c.id], REC[c.id]));
CIUDADES.sort((a, b) => ORDEN.indexOf(a.id) - ORDEN.indexOf(b.id));
// ===== Punto de salida: lista de ciudades o ubicación del navegador (se queda en el dispositivo) =====
const HUBS = [
  { n:"Medellín", lat:6.25, lon:-75.57 }, { n:"Bogotá", lat:4.71, lon:-74.07 }, { n:"Cali", lat:3.45, lon:-76.53 }, { n:"Barranquilla", lat:10.96, lon:-74.78 },
  { n:"Cartagena", lat:10.39, lon:-75.48 }, { n:"Ciudad de México", lat:19.43, lon:-99.13 }, { n:"Lima", lat:-12.05, lon:-77.04 }, { n:"Quito", lat:-0.18, lon:-78.47 },
  { n:"Buenos Aires", lat:-34.60, lon:-58.38 }, { n:"Santiago", lat:-33.45, lon:-70.67 }, { n:"São Paulo", lat:-23.55, lon:-46.63 }, { n:"Miami", lat:25.76, lon:-80.19 },
  { n:"Nueva York", lat:40.71, lon:-74.01 }, { n:"Madrid", lat:40.42, lon:-3.70 }
];
let ORIGEN = (() => { try { return JSON.parse(localStorage.getItem("rv_origen")); } catch { return null; } })(); if (!ORIGEN || typeof ORIGEN.lat !== "number") ORIGEN = HUBS[0];
const origenCbs = [];
const setOrigen = o => { ORIGEN = o; lset("rv_origen", o); origenCbs.forEach(f => f()); };
function origenUI(el) {
  if (!el) return;
  const enLista = HUBS.some(h => h.n === ORIGEN.n);
  el.innerHTML = `<label class="lab" for="orSel">Salgo desde</label><select id="orSel">${HUBS.map(h => `<option value="${h.n}" ${h.n === ORIGEN.n ? "selected" : ""}>${h.n}</option>`).join("")}${enLista ? "" : `<option value="__gps" selected>${ORIGEN.n}</option>`}</select><button class="btn ghost sm" id="orGps" type="button"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/></svg> Usar mi ubicación</button><span class="orm" id="orMsg" role="status"></span>`;
  $("#orSel", el).addEventListener("change", e => { const h = HUBS.find(x => x.n === e.target.value); if (h) setOrigen(h); });
  $("#orGps", el).addEventListener("click", () => {
    const msg = $("#orMsg", el);
    if (!navigator.geolocation) { msg.textContent = "Tu navegador no permite ubicación. Elige tu ciudad en la lista."; return; }
    msg.textContent = "Buscando tu ubicación…";
    navigator.geolocation.getCurrentPosition(pos => {
      const p = { lat: pos.coords.latitude, lon: pos.coords.longitude }, cerca = HUBS.map(h => [km(p, h), h]).sort((a, b) => a[0] - b[0])[0];
      const o = { n: cerca[0] < 120 ? "Cerca de " + cerca[1].n : "Tu ubicación", lat: p.lat, lon: p.lon, gps: true };
      setOrigen(o); origenUI(el); $("#orMsg", el).textContent = "Listo. Tu ubicación se usa solo en tu navegador; no se envía a nadie.";
    }, () => { msg.textContent = "No pude saber dónde estás (¿negaste el permiso?). Elige tu ciudad en la lista."; }, { timeout: 9000, maximumAge: 600000 });
  });
}
// precio estimado de vuelo por persona (USD), solo orientativo: base + valor por km
const vueloUSD = d => [Math.round(60 + .045 * d), Math.round(110 + .085 * d)];
const COP = 4000; // tasa de ejemplo
const horaEn = tz => new Intl.DateTimeFormat("es-CO", { timeZone: tz, hour:"2-digit", minute:"2-digit", hour12:false }).format(new Date());
const horaN = tz => +new Intl.DateTimeFormat("en-US", { timeZone: tz, hour:"numeric", hour12:false }).format(new Date()) % 24;
const FOTOS = window.FOTOS || {};
const foto = (c, cls = "ph") => { const F = FOTOS[c.id]; return F ? `<figure class="${cls}"><img src="${F.f}" alt="${c.n}, ${c.p}" loading="lazy" width="1280" height="853"><figcaption>Foto: ${F.by} · ${F.lic}</figcaption></figure>` : ""; };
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
  const S = { yaw: rad(-72), tilt: rad(16), vy: 0, ty: null, tt: null, drag: false, auto: !reduce && o.auto !== false, ciudades: o.ciudades || CIUDADES, sel: null, ruta: [], sc: 1, tsc: 1, pulso: 0, ult: performance.now(), hover: null };
  let Rb = 0; const tamano = () => { dpr = Math.min(2, devicePixelRatio || 1); const r = canvas.getBoundingClientRect(); W = r.width; H = r.height; canvas.width = W * dpr; canvas.height = H * dpr; Rb = Math.min(W, H) * .44; R = Rb * S.sc; pinta(); };
  const xyz = (lat, lon, k = 1) => [k * Math.cos(lat) * Math.sin(lon), k * Math.sin(lat), k * Math.cos(lat) * Math.cos(lon)];
  function proy(lat, lon, k = 1){
    let [x, y, z] = xyz(lat, lon - S.yaw, k), c = Math.cos(S.tilt), s = Math.sin(S.tilt), y2 = y * c - z * s, z2 = y * s + z * c;
    return [W / 2 + x * R, H / 2 - y2 * R, z2];
  }
  const ptoVec = (lat, lon) => xyz(lat, lon);
  const slerp = (a, b, t) => { const d = clamp(a[0] * b[0] + a[1] * b[1] + a[2] * b[2], -1, 1), w = Math.acos(d), s = Math.sin(w) || 1, p = Math.sin((1 - t) * w) / s, q = Math.sin(t * w) / s; return [p * a[0] + q * b[0], p * a[1] + q * b[1], p * a[2] + q * b[2]]; };
  function arco(a, b, t, lift = .004){ const va = ptoVec(rad(a.lat), rad(a.lon)), vb = ptoVec(rad(b.lat), rad(b.lon)), w = Math.acos(clamp(va[0] * vb[0] + va[1] * vb[1] + va[2] * vb[2], -1, 1)), v = slerp(va, vb, t), k = 1 + lift * Math.sin(Math.PI * t); return [v[0] * k, v[1] * k, v[2] * k]; }
  function aPantalla(v){ // vector -> pantalla con yaw/tilt
    const lat = Math.asin(clamp(v[1] / Math.hypot(...v), -1, 1)), lon = Math.atan2(v[0], v[2]), k = Math.hypot(...v); return proy(lat, lon, k);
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
    // sol: dirección según la hora UTC real
    const nowU = new Date(), dia = (nowU - Date.UTC(nowU.getUTCFullYear(), 0, 0)) / 864e5, dec = rad(23.44) * Math.sin(2 * Math.PI * (dia - 81) / 365), slon = -rad(((nowU.getUTCHours() + nowU.getUTCMinutes() / 60) - 12) * 15), SUN = xyz(dec, slon);
    // tierra (puntos)
    for (const [la, lo] of PUNTOS) { const p = proy(la, lo); if (p[2] <= 0) continue; const v = xyz(la, lo), Lz = v[0] * SUN[0] + v[1] * SUN[1] + v[2] * SUN[2], f = Lz > 0 ? 1 : Math.max(.32, 1 + Lz * 1.6), a = (.25 + .7 * p[2]) * f; ctx.fillStyle = `rgba(120,${(200 + 40 * p[2]) | 0},${(190 + 20 * p[2]) | 0},${a.toFixed(2)})`; ctx.fillRect(p[0] - .8, p[1] - .8, 1.7, 1.7); }
    // arcos
    const trazos = []; if (o.todos !== false) { const C = S.ciudades; for (let i = 0; i < C.length; i++) trazos.push([C[i], C[(i + 1) % C.length], .22, false]); trazos.push([ciu("cartagena"), ciu("lisboa"), .3, false], [ciu("medellin"), ciu("mexico"), .3, false]); }
    for (let i = 0; i + 1 < S.ruta.length; i++) trazos.push([S.ruta[i], S.ruta[i + 1], 1, true]);
    for (const [a, b, al, fuerte] of trazos) {
      const lift = fuerte ? .004 : .05, N = 64, pts = []; for (let k = 0; k <= N; k++) pts.push(aPantalla(arco(a, b, k / N, lift)));
      const tramo = (w, col, solo) => { ctx.lineWidth = w; ctx.strokeStyle = col; ctx.lineCap = "round"; for (let k = 1; k <= N; k++) { const p = pts[k - 1], q = pts[k]; if ((p[2] > 0 && q[2] > 0) === solo) { ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); } } };
      if (fuerte) {
        tramo(7, "rgba(255,180,84,.13)", true);                                   // resplandor
        ctx.setLineDash([2, 7]); tramo(1.2, "rgba(255,180,84,.28)", false); ctx.setLineDash([]); // parte oculta, punteada
        for (let k = 1; k <= N; k++) { const p = pts[k - 1], q = pts[k]; if (p[2] > 0 && q[2] > 0) { const e = Math.min(1, (p[2] + q[2]) * 1.4 + .25); const u = k / N; ctx.lineWidth = 2.2; ctx.strokeStyle = `rgba(255,${(150 + 70 * u) | 0},${(70 + 60 * u) | 0},${(.95 * e).toFixed(2)})`; ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); } }
        // guiones que corren por la línea
        ctx.setLineDash([1, 14]); ctx.lineDashOffset = -S.pulso * 22; tramo(3.2, "rgba(255,244,214,.9)", true); ctx.setLineDash([]); ctx.lineDashOffset = 0;
        // distancia en el punto medio
        const m = pts[N >> 1]; if (m[2] > .3 && Math.hypot(pts[0][0] - pts[N][0], pts[0][1] - pts[N][1]) > 110) { const txt = Math.round(km(a, b)).toLocaleString("es-CO") + " km"; ctx.font = "400 11px 'JetBrains Mono', monospace"; const tw = ctx.measureText(txt).width + 14; ctx.fillStyle = "rgba(4,7,11,.82)"; ctx.beginPath(); ctx.roundRect ? ctx.roundRect(m[0] - tw / 2, m[1] - 25, tw, 20, 10) : ctx.rect(m[0] - tw / 2, m[1] - 25, tw, 20); ctx.fill(); ctx.strokeStyle = "rgba(255,180,84,.55)"; ctx.lineWidth = 1; ctx.stroke(); ctx.fillStyle = "#ffd9a3"; ctx.textAlign = "center"; ctx.fillText(txt, m[0], m[1] - 11); ctx.textAlign = "start"; }
      } else {
        for (let k = 1; k <= N; k++) { const p = pts[k - 1], q = pts[k]; if (p[2] > 0 && q[2] > 0) { ctx.lineWidth = 1; ctx.strokeStyle = `rgba(56,230,201,${(al * Math.min(1, p[2] * 2)).toFixed(2)})`; ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); } }
      }
      if (!reduce || fuerte) { const t = (S.pulso * (fuerte ? .35 : .25) + (a.lat + b.lon) % 1 * 3) % 1, p = aPantalla(arco(a, b, Math.abs(t), lift)); if (p[2] > 0) { const gr = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], fuerte ? 14 : 8); gr.addColorStop(0, fuerte ? "rgba(255,225,160,1)" : "rgba(120,255,230,.9)"); gr.addColorStop(1, "rgba(0,0,0,0)"); ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(p[0], p[1], fuerte ? 14 : 8, 0, 7); ctx.fill(); } }
    }
    // ciudades
    S.vis = [];
    for (const c of S.ciudades) { const p = proy(rad(c.lat), rad(c.lon)); if (p[2] <= .02) continue; const act = (S.sel === c.id) || (S.hover === c.id) || S.ruta.includes(c), rr = act ? 5.5 : 3.4, pul = (Math.sin(S.pulso * 3 + c.lat) + 1) / 2;
      ctx.strokeStyle = `rgba(255,180,84,${(act ? .9 : .5) * (1 - pul * .6)})`; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(p[0], p[1], rr + 3 + pul * 8, 0, 7); ctx.stroke();
      const ri = S.ruta.indexOf(c); ctx.fillStyle = act ? "#ffb454" : "#ffd9a3"; ctx.beginPath(); ctx.arc(p[0], p[1], ri >= 0 ? 9 : rr, 0, 7); ctx.fill();
      if (ri >= 0) { ctx.fillStyle = "#04070b"; ctx.font = "600 10px Sora, sans-serif"; ctx.textAlign = "center"; ctx.fillText(ri + 1, p[0], p[1] + 3.5); ctx.textAlign = "start"; }
      if (act || R > 150) { ctx.font = `${act ? 600 : 400} ${act ? 13 : 11}px Sora, sans-serif`; ctx.fillStyle = act ? "#fff" : "rgba(233,241,243,.7)"; ctx.fillText(c.n, p[0] + 11, p[1] + 4); }
      S.vis.push({ id:c.id, x:p[0], y:p[1] }); }
  }
  function bucle(ms){
    const dt = Math.min(.05, (ms - S.ult) / 1000); S.ult = ms; S.pulso += dt;
    if (S.ty !== null) { let d = S.ty - S.yaw; d = Math.atan2(Math.sin(d), Math.cos(d)); S.yaw += d * Math.min(1, dt * 4.2); S.tilt += (S.tt - S.tilt) * Math.min(1, dt * 4.2); if (Math.abs(d) < .002 && Math.abs(S.tt - S.tilt) < .002) S.ty = null; }
    else if (!S.drag) { S.yaw += S.vy * dt; S.vy *= Math.pow(.04, dt); if (S.auto && !S.ruta.length && Math.abs(S.vy) < .05) S.yaw += dt * .16; }
    if (Math.abs(S.tsc - S.sc) > .0008) { S.sc += (S.tsc - S.sc) * Math.min(1, dt * 4.2); R = Rb * S.sc; S.dirty = true; }
    if (!reduce || S.ty !== null || S.drag || Math.abs(S.vy) > .01 || S.ruta.length) pinta(); else if (S.dirty) { pinta(); S.dirty = false; }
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
    ir(c, suave = true){ S.sel = c.id; S.tsc = 1; S.ty = rad(c.lon); S.tt = rad(clamp(c.lat * .5, -35, 45)) * 1 + rad(8); S.vy = 0; if (!suave || reduce) { S.yaw = S.ty; S.tilt = S.tt; S.ty = null; } S.dirty = true; },
    ruta(arr){ S.ruta = arr; S.dirty = true; },
    verRuta(arr){ // centra el globo en la ruta completa y ajusta el zoom para que se vea entera
      if (!arr.length) { S.tsc = 1; return; }
      let m = [0, 0, 0]; for (let i = 0; i < arr.length; i++) { const v = ptoVec(rad(arr[i].lat), rad(arr[i].lon)); m = [m[0] + v[0], m[1] + v[1], m[2] + v[2]]; if (i) for (let k = 1; k < 8; k++) { const u = slerp(ptoVec(rad(arr[i - 1].lat), rad(arr[i - 1].lon)), v, k / 8); m = [m[0] + u[0], m[1] + u[1], m[2] + u[2]]; } }
      const n = Math.hypot(...m) || 1; m = m.map(x => x / n);
      S.ty = Math.atan2(m[0], m[2]); S.tt = clamp(Math.asin(clamp(m[1], -1, 1)), rad(-80), rad(80));
      let th = 0; arr.forEach(c => { const v = ptoVec(rad(c.lat), rad(c.lon)); th = Math.max(th, Math.acos(clamp(v[0] * m[0] + v[1] * m[1] + v[2] * m[2], -1, 1))); });
      S.tsc = arr.length < 2 ? 1 : clamp(.4 / (.44 * Math.max(Math.sin(Math.min(th, 1.45)), .12)), .85, 1.08);
      S.dirty = true; if (reduce) { S.yaw = S.ty; S.tilt = S.tt; S.ty = null; S.sc = S.tsc; R = Rb * S.sc; } },
    pinta(){ S.dirty = true; pinta(); }
  };
}

// ===== Ruta compartida =====
let ruta = lget("rv_ruta", []).filter(id => ciu(id));
const cont = () => { $$(".rcount").forEach(e => e.textContent = ruta.length); };
cont();

// ===== Datos de cada destino =====
const datos = c => {
  const BASE = ORIGEN, d = km(BASE, c) < 40 ? null : km(BASE, c);
  const [vl, vh] = d ? vueloUSD(d) : [0, 0];
  const vuelo = d ? "≈ " + Math.round(d / 800 + 1) + " h de vuelo · vuelo desde USD " + vl.toLocaleString("es-CO") + " (estimado)" : "Estás en este destino";
  return `<div class="facts"><div><span class="lab">Hora local</span><b class="lt" data-tz="${c.tz}">${horaEn(c.tz)}</b></div><div><span class="lab">Clima típico</span><b>${c.c} °C</b></div><div><span class="lab">Desde ${BASE.n.replace(/^Cerca de /, "")}</span><b>${d ? Math.round(d).toLocaleString("es-CO") + " km" : "Casa"}</b></div></div>
  <p class="lab" style="margin-top:-4px">${vuelo}</p>
  <div><span class="lab">Mejor época</span><div class="mbar">${MESES.map((m, i) => `<span><i class="${c.m.includes(i) ? "ok" : ""}"></i>${m[0]}</span>`).join("")}</div></div>
  <ul class="imp">${c.i.map((t, k) => `<li><span>0${k + 1}</span>${t}</li>`).join("")}</ul>`;
};
setInterval(() => $$(".lt").forEach(e => e.textContent = horaEn(e.dataset.tz)), 20000);

// ===== Inicio =====
const heroG = $("#gHero");
if (heroG) {
  const gh = Globo(heroG, { onPick: id => { gh.ir(ciu(id)); $("#hotn").textContent = ciu(id).n; } });
  gh.S.yaw = rad(-60);
  origenUI($("#orig")); origenCbs.push(() => $$(".dat").forEach(e => e.innerHTML = datos(ciu(e.dataset.id))));
  $("#hotn").textContent = "Arrástralo o toca una ciudad";
  // historias con globo fijo
  const col = $("#col"), g2 = Globo($("#gStory"), { onPick: id => { const el = $(`[data-id="${id}"]`); el && el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block:"center" }); } });
  col.innerHTML = CIUDADES.map((c, i) => `<article class="blk" data-id="${c.id}" data-i="${i}"><span class="num">${String(i + 1).padStart(2, "0")}</span><p class="lab"><b>${c.p}</b></p><h2>${c.n.split(" ").slice(0, -1).join(" ")} <em>${c.n.split(" ").slice(-1)}</em></h2>${foto(c)}<p><strong style="font-weight:600;color:var(--ink)">${c.t}</strong> ${c.s}</p><div class="tags">${c.tags.map(t => `<span>${t}</span>`).join("")}</div><div class="dat" data-id="${c.id}">${datos(c)}</div><div class="acts"><button type="button" class="btn ghost" data-add="${c.id}">${ruta.includes(c.id) ? "✓ En mi ruta" : "+ Agregar a mi ruta"}</button></div></article>`).join("");
  const bl = $$(".blk", col); let act = -1;
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { const i = +e.target.dataset.i; if (i !== act) { act = i; bl.forEach((b, k) => b.classList.toggle("on", k === i)); g2.ir(CIUDADES[i]); $("#hudn").textContent = CIUDADES[i].n; $("#hudc").textContent = `${String(i + 1).padStart(2, "0")} / ${CIUDADES.length}`; const prev = CIUDADES[(i + CIUDADES.length - 1) % CIUDADES.length]; g2.ruta(i ? [prev, CIUDADES[i]] : []); } } }), { rootMargin:"-45% 0px -45% 0px" });
  bl.forEach(b => io.observe(b));
  col.addEventListener("click", e => { const b = e.target.closest("[data-add]"); if (!b) return; const id = b.dataset.add; ruta = ruta.includes(id) ? ruta.filter(x => x !== id) : [...ruta, id]; lset("rv_ruta", ruta); cont(); b.textContent = ruta.includes(id) ? "✓ En mi ruta" : "+ Agregar a mi ruta"; const ch = $(".chipr"); ch.classList.remove("bump"); void ch.offsetWidth; ch.classList.add("bump"); });
}

// ===== Planificador =====
const planG = $("#gPlan");
if (planG) {
  const q = new URLSearchParams(location.search); if (ciu(q.get("c")) && !ruta.includes(q.get("c"))) ruta.push(q.get("c"));
  if (q.get("r")) { const rr = q.get("r").split(",").filter(id => ciu(id)); if (rr.length) { ruta = [...new Set(rr)]; lset("rv_ruta", ruta); } }
  const E = { mes:new Date().getMonth(), pax:2, est:new Set(["Cultura"]) };
  origenUI($("#orig")); origenCbs.push(() => render(false));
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
    // mejor mes según las ciudades elegidas
    const cuenta = MESES.map((_, i) => L.filter(c => c.m.includes(i)).length), mx = Math.max(0, ...cuenta);
    $$("#mes button").forEach(b => b.classList.toggle("good", L.length > 0 && cuenta[+b.dataset.m] === L.length));
    const mejores = MESES.filter((_, i) => mx > 0 && cuenta[i] === mx);
    $("#best").innerHTML = !L.length ? "Elige destinos y te diremos cuál es el mejor mes." : mx === L.length ? `Mejor época para toda tu ruta: <b>${mejores.join(", ")}</b>` : mx > 0 ? `Mejor mes: <b>${mejores.join(", ")}</b> (${mx} de ${L.length} destinos en buena época)` : "Tus destinos tienen épocas muy distintas.";
    const dias = L.reduce((a, c) => a + c.d, 0); $("#dv").textContent = L.length ? dias + " días" : "—";
    // estimación de costos (ejemplo): vuelos por tramo + gastos diarios en destino
    const pts = [ORIGEN, ...L, ORIGEN]; let fl = [0, 0], dl = 0;
    if (L.length) for (let i = 0; i + 1 < pts.length; i++) { const dd = km(pts[i], pts[i + 1]); if (dd > 40) { const v = vueloUSD(dd); fl[0] += v[0]; fl[1] += v[1]; dl += dd; } }
    const gnd = L.reduce((a, c) => a + c.usd * c.d, 0), lo = Math.round(E.pax * (fl[0] + gnd * .8) / 10) * 10, hi = Math.round(E.pax * (fl[1] + gnd * 1.25) / 10) * 10, f = n => n.toLocaleString("es-CO");
    E.cost = L.length ? { lo, hi } : null;
    $("#est").innerHTML = L.length ? `<span class="lab">Estimación de ejemplo · no es una cotización</span>Vuelos ida y vuelta desde <b>${ORIGEN.n.replace(/^Cerca de /, "")}</b> (por persona): <b>USD ${f(fl[0])} – ${f(fl[1])}</b><br>Hospedaje y comida en destino (por persona): <b>USD ${f(Math.round(gnd * .8))} – ${f(Math.round(gnd * 1.25))}</b><br>Total para <b>${E.pax}</b>: <b class="tot">USD ${f(lo)} – ${f(hi)}</b> <small>≈ COP ${f(Math.round(lo * COP / 1e5) / 10)} – ${f(Math.round(hi * COP / 1e5) / 10)} millones</small>` : "";
    let d = 0, tramos = ""; for (let i = 0; i + 1 < L.length; i++) d += km(L[i], L[i + 1]);
    $("#rt").innerHTML = L.length ? L.map((c, i) => `<div class="rt"><span class="n">${String(i + 1).padStart(2, "0")}</span><img class="th" src="assets/dest/${c.id}-t.webp" alt="" loading="lazy"><div>${c.n}<small>${c.p} · <span class="dias">${c.d} días</span>${i ? " · " + Math.round(km(L[i - 1], c)).toLocaleString("es-CO") + " km desde " + L[i - 1].n : " · " + Math.round(km(ORIGEN, c)).toLocaleString("es-CO") + " km desde " + ORIGEN.n.replace(/^Cerca de /, "")}</small></div><div class="mv"><button type="button" data-up="${i}" aria-label="Subir ${c.n}" ${i === 0 ? "disabled" : ""}>↑</button><button type="button" data-dn="${i}" aria-label="Bajar ${c.n}" ${i === L.length - 1 ? "disabled" : ""}>↓</button></div></div>`).join("") : `<p class="empty">Aún no eliges destinos. Toca ciudades en la lista o en el globo.</p>`;
    $("#kmv").textContent = Math.round(d).toLocaleString("es-CO"); $("#stv").textContent = L.length; $("#hv").textContent = L.length > 1 ? "≈ " + Math.round(d / 800 + (L.length - 1) * 1.5) + " h" : "—";
    $("#path").textContent = L.length ? L.map(c => c.n).join(" → ") : "Tu ruta aparecerá aquí";
    $("#meta").innerHTML = `<b>${E.pax}</b> ${E.pax === 1 ? "viajero" : "viajeros"} · salida en <b>${MESES[E.mes]}</b> · estilo: <b>${[...E.est].join(", ") || "sin definir"}</b><br>Distancia total del recorrido: <b>${Math.round(d).toLocaleString("es-CO")} km</b> (línea recta entre ciudades)`;
    $("#wa").disabled = !L.length;
    if (vuela) gp.verRuta(L);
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
    window.open(`https://wa.me/${CFG.wa}?text=${encodeURIComponent(`Hola ${CFG.nombre}, soy ${nm.value.trim()}. Quiero planear un viaje:\n• Ruta: ${L.map(c => c.n).join(" → ")}\n• Viajeros: ${E.pax}\n• Salida: ${MESES[E.mes]}\n• Estilo: ${[...E.est].join(", ") || "sin definir"}\n• Distancia aprox.: ${Math.round(d).toLocaleString("es-CO")} km\n• Días sugeridos: ${L.reduce((a, c) => a + c.d, 0)}\n• Salgo desde: ${ORIGEN.n.replace(/^Cerca de /, "")}${E.cost ? `\n• Estimado de ejemplo: USD ${E.cost.lo.toLocaleString("es-CO")} – ${E.cost.hi.toLocaleString("es-CO")}` : ""}\n¿Me ayudan a cotizar los vuelos y el viaje?`)}`, "_blank", "noopener");
    $("#okm").textContent = "Listo. Se abrió WhatsApp con tu ruta. Envíalo para que te armemos la propuesta.";
  };
  $("#nombre").addEventListener("input", () => { $("#nombre").removeAttribute("aria-invalid"); $("#e-n").textContent = ""; });
  $("#orden").onclick = () => { // vecino más cercano, empezando por el primer destino
    if (ruta.length < 3) return; const pend = ruta.slice(1).map(ciu), out = [ciu(ruta[0])];
    while (pend.length) { const u = out[out.length - 1]; pend.sort((a, b) => km(u, a) - km(u, b)); out.push(pend.shift()); }
    ruta = out.map(c => c.id); lset("rv_ruta", ruta); render(true); };
  $("#copiar").onclick = async () => { const url = location.origin + location.pathname + "?r=" + ruta.join(","), b = $("#copiar");
    try { await navigator.clipboard.writeText(url); b.textContent = "¡Enlace copiado!"; } catch { prompt("Copia este enlace:", url); }
    setTimeout(() => b.textContent = "Copiar enlace", 1800); };
  $("#limpiar").onclick = () => { ruta = []; lset("rv_ruta", ruta); render(true); };
  render(true); if (!ruta.length) gp.S.yaw = rad(-70);
}


// ===== Capa de movimiento y ambiente =====
(function ambiente() {
  const gs = window.gsap && window.ScrollTrigger;
  let lenis = null;

  // barra de progreso (funciona con o sin librerías)
  const prog = $("#prog");
  const pr = () => { if (prog) prog.style.transform = `scaleX(${clamp(scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight), 0, 1)})`; };
  addEventListener("scroll", pr, { passive: true }); pr();

  // estrellas del héroe: parpadean, siguen al mouse y de vez en cuando cruza una fugaz
  const sc = $("#stars");
  if (sc) {
    const cx = sc.getContext("2d"); let W = 0, H = 0, dpr = 1, mx = 0, my = 0, vis = true, fug = null;
    const E = Array.from({ length: 170 }, () => ({ x: Math.random(), y: Math.random(), z: Math.random() * .9 + .1, f: Math.random() * 6.28, v: .4 + Math.random() * 1.4 }));
    const tam = () => { dpr = Math.min(2, devicePixelRatio || 1); const r = sc.getBoundingClientRect(); W = r.width; H = r.height; sc.width = W * dpr; sc.height = H * dpr; };
    new ResizeObserver(tam).observe(sc); tam();
    addEventListener("pointermove", e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; }, { passive: true });
    new IntersectionObserver(es => vis = es[0].isIntersecting).observe(sc);
    const dib = t => {
      requestAnimationFrame(dib); if (!vis) return;
      cx.setTransform(dpr, 0, 0, dpr, 0, 0); cx.clearRect(0, 0, W, H);
      for (const s of E) {
        const x = ((s.x * W + mx * -30 * s.z) % W + W) % W, y = s.y * H + my * -30 * s.z, a = reduce ? .5 * s.z : (.25 + .6 * s.z) * (.55 + .45 * Math.sin(t / 1000 * s.v + s.f));
        cx.fillStyle = s.z > .8 ? `rgba(255,222,170,${a})` : `rgba(200,240,235,${a})`; cx.beginPath(); cx.arc(x, y, .4 + s.z * 1.1, 0, 7); cx.fill();
      }
      if (!reduce) {
        if (!fug && Math.random() < .004) fug = { x: Math.random() * W * .7, y: Math.random() * H * .4, l: 0 };
        if (fug) { fug.l += .022; const k = fug.l, x = fug.x + k * 260, y = fug.y + k * 110, g = cx.createLinearGradient(x, y, x - 90, y - 38); g.addColorStop(0, `rgba(255,236,200,${.9 * (1 - k)})`); g.addColorStop(1, "rgba(255,236,200,0)"); cx.strokeStyle = g; cx.lineWidth = 1.4; cx.beginPath(); cx.moveTo(x, y); cx.lineTo(x - 90, y - 38); cx.stroke(); if (k >= 1) fug = null; }
      }
    };
    requestAnimationFrame(dib);
  }

  // reloj mundial: cinta con la hora local de cada destino
  const tk = $("#tk");
  if (tk) {
    const pinta = () => {
      const h = CIUDADES.map(c => { const hh = horaN(c.tz), dia = hh >= 7 && hh < 19; return `<span><i class="${dia ? "d" : "n"}"></i>${c.n} <b>${horaEn(c.tz)}</b></span>`; }).join("");
      tk.innerHTML = h + h;
    };
    pinta(); setInterval(pinta, 30000);
    if (gs && !reduce) gsap.to(tk, { xPercent: -50, duration: 60, ease: "none", repeat: -1 });
  }

  if (!gs || reduce) return;
  gsap.registerPlugin(ScrollTrigger);

  // scroll suave sincronizado
  if (window.Lenis) {
    lenis = new Lenis({ lerp: .1 });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0);
    $$('a[href^="#"]').forEach(a => a.addEventListener("click", e => { const t = $(a.getAttribute("href")); if (!t) return; e.preventDefault(); lenis.scrollTo(t, { duration: 1.4 }); }));
  }

  // letras que suben
  const dividir = el => {
    const out = [], label = el.textContent.replace(/\s+/g, " ").trim(), clon = el.cloneNode(true); el.textContent = ""; el.setAttribute("aria-label", label);
    const rec = (nodo, dest) => nodo.childNodes.forEach(n => {
      if (n.nodeType === 3) n.textContent.split(/(\s+)/).forEach(tok => {
        if (!tok) return; if (/^\s+$/.test(tok)) { dest.appendChild(document.createTextNode(" ")); return; }
        const w = document.createElement("span"); w.className = "w"; w.setAttribute("aria-hidden", "true");
        [...tok].forEach(ch => { const s = document.createElement("span"); s.className = "ch"; s.textContent = ch; w.appendChild(s); out.push(s); }); dest.appendChild(w);
      });
      else if (n.nodeName === "BR") dest.appendChild(document.createElement("br"));
      else { const c = n.cloneNode(false); dest.appendChild(c); rec(n, c); }
    });
    rec(clon, el); return out;
  };
  const h1 = $(".hero h1");
  if (h1) {
    const ch = dividir(h1);
    gsap.from(ch, { yPercent: 70, opacity: 0, rotate: 5, filter: "blur(8px)", duration: 1.1, ease: "power4.out", stagger: .03, delay: .15 });
    gsap.from([".ht .lab", ".ht .lead", ".ht .cta"], { y: 24, opacity: 0, duration: 1, ease: "power3.out", stagger: .15, delay: .8 });
    gsap.from(".hero .gl", { scale: .86, opacity: 0, duration: 1.8, ease: "expo.out" });
    gsap.to(".hero .gl", { yPercent: -6, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
    gsap.to(".stars", { yPercent: 14, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
  }
  const fh = $(".fin h2");
  if (fh) { const ch = dividir(fh); gsap.from(ch, { yPercent: 80, opacity: 0, duration: 1, ease: "power4.out", stagger: .02, scrollTrigger: { trigger: fh, start: "top 85%" } }); gsap.from(".fin .btn", { y: 30, opacity: 0, duration: 1, delay: .4, scrollTrigger: { trigger: fh, start: "top 85%" } }); }
  // panel del planificador aparece escalonado
  const pn = $$(".panel > *"); if (pn.length) gsap.from(pn, { y: 36, opacity: 0, duration: .9, ease: "power3.out", stagger: .1, delay: .2 });

  // botones magnéticos
  if (matchMedia("(hover:hover)").matches) $$(".btn,.chipr").forEach(b => {
    b.addEventListener("pointermove", e => { const r = b.getBoundingClientRect(); gsap.to(b, { x: (e.clientX - r.left - r.width / 2) * .22, y: (e.clientY - r.top - r.height / 2) * .3, duration: .35 }); });
    b.addEventListener("pointerleave", () => gsap.to(b, { x: 0, y: 0, duration: .6, ease: "elastic.out(1,.5)" }));
  });
})();


// ===== Página de recomendaciones =====
(function recomendaciones() {
  const grid = $("#recGrid"); if (!grid) return;
  let filtro = "Todos", mes = -1;
  const tags = ["Todos", ...new Set(CIUDADES.flatMap(c => c.tags))];
  $("#recTags").innerHTML = tags.map(t => `<button type="button" data-t="${t}" aria-pressed="${t === filtro}">${t}</button>`).join("");
  $("#recMes").innerHTML = `<option value="-1">Cualquier mes</option>` + MESES.map((m, i) => `<option value="${i}">${m}</option>`).join("");
  const tarjeta = c => { const bueno = mes < 0 || c.m.includes(mes);
    return `<button class="rc ${bueno ? "" : "off"}" type="button" data-id="${c.id}"><span class="im"><img src="assets/dest/${c.id}-t.webp" alt="" loading="lazy" width="480" height="320">${mes >= 0 && bueno ? `<i class="ok">Buena época</i>` : ""}</span><span class="tx"><b>${c.n}</b><small>${c.p}</small><span class="tg">${c.tags.map(t => `<em>${t}</em>`).join("")}</span><span class="pr">Desde USD ${c.usd}/día en destino <u>ej.</u></span></span></button>`; };
  const pinta = () => {
    const L = CIUDADES.filter(c => filtro === "Todos" || c.tags.includes(filtro)).sort((a, b) => mes < 0 ? 0 : (b.m.includes(mes) - a.m.includes(mes)));
    grid.innerHTML = L.map(tarjeta).join("");
    if (window.gsap && !reduce) gsap.from(".rc", { y: 40, opacity: 0, duration: .7, stagger: .04, ease: "power3.out", overwrite: true });
  };
  $("#recTags").addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; filtro = b.dataset.t; $$("#recTags button").forEach(x => x.setAttribute("aria-pressed", x === b)); pinta(); });
  $("#recMes").addEventListener("change", e => { mes = +e.target.value; pinta(); });
  const dlg = $("#recDlg"), cuerpo = $("#recBody");
  const abre = id => {
    const c = ciu(id), en = ruta.includes(id), F = FOTOS[id];
    cuerpo.innerHTML = `${F ? `<img class="big" src="${F.f}" alt="${c.n}, ${c.p}"><p class="cap">Foto: ${F.by} · ${F.lic}</p>` : ""}
      <p class="lab"><b>${c.p}</b></p><h2>${c.n}</h2><p class="ln">${c.t} ${c.s}</p>
      <div class="rg"><div><span class="lab">Qué comer</span><ul>${c.comer.map(x => `<li>${x}</li>`).join("")}</ul></div><div><span class="lab">Imperdibles</span><ul>${c.i.map(x => `<li>${x}</li>`).join("")}</ul></div>
      <div><span class="lab">Qué llevar</span><p>${c.llevar}</p></div><div><span class="lab">Cómo moverte</span><p>${c.moverse}</p></div></div>
      <p class="tip"><span class="lab">Consejo</span>${c.tip}</p>
      <div class="facts"><div><span class="lab">Clima típico</span><b>${c.c} °C</b></div><div><span class="lab">Días sugeridos</span><b>${c.d}</b></div><div><span class="lab">Gasto diario</span><b>USD ${c.usd}</b></div></div>
      <div><span class="lab">Mejor época</span><div class="mbar">${MESES.map((m, i) => `<span><i class="${c.m.includes(i) ? "ok" : ""}" style="transform:none"></i>${m[0]}</span>`).join("")}</div></div>
      <p class="note">Recomendaciones y precios de ejemplo; confírmalos antes de viajar.</p>
      <div class="acts"><button class="btn" id="recAdd" type="button">${en ? "✓ En mi ruta · quitar" : "+ Agregar a mi ruta"}</button><a class="btn ghost" href="planear.html?c=${c.id}">Planear con este destino</a></div>`;
    $("#recAdd").onclick = () => { ruta = ruta.includes(id) ? ruta.filter(x => x !== id) : [...ruta, id]; lset("rv_ruta", ruta); cont(); abre(id); };
    if (!dlg.open) dlg.showModal();
  };
  grid.addEventListener("click", e => { const b = e.target.closest(".rc"); if (b) abre(b.dataset.id); });
  dlg.addEventListener("click", e => { if (e.target === dlg || e.target.closest(".x")) dlg.close(); });
  $("#creditos").innerHTML = CIUDADES.filter(c => FOTOS[c.id]).map(c => `<li>${c.n}: <a href="${FOTOS[c.id].page}" target="_blank" rel="noopener">${FOTOS[c.id].by}</a> · ${FOTOS[c.id].lic} · Wikimedia Commons</li>`).join("");
  const q = new URLSearchParams(location.search).get("d"); pinta(); if (q && ciu(q)) abre(q);
})();

// ===== Menú inferior en celular (el menú de arriba se oculta en pantallas pequeñas) =====
(function tabs() {
  const pag = location.pathname.split("/").pop() || "index.html", it = [["index.html", "Explorar"], ["recomendaciones.html", "Recomendaciones"], ["planear.html", "Planear"]];
  const n = document.createElement("nav"); n.className = "tabs"; n.setAttribute("aria-label", "Secciones");
  n.innerHTML = it.map(([h, t]) => `<a href="${h}" ${h === pag || (pag === "" && h === "index.html") ? 'aria-current="page"' : ""}>${t}</a>`).join("");
  document.body.appendChild(n);
})();
