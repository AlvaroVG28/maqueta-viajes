# Ruta Viva · viajes con historia (2 páginas)

Sitio estático: **Explorar** y **Planear viaje**. No necesita instalar nada: abre `index.html` en el navegador.

## Idea de diseño
Un globo 3D hecho a mano en `<canvas>` (sin librerías): puntos de tierra, retícula, arcos que se elevan sobre la esfera y luces que viajan por ellos. Negro profundo, verde agua y ámbar; tipografía Sora (ligera) con Newsreader cursiva para las palabras clave.

## Archivos
| Archivo | Qué es |
|---|---|
| `index.html` | Inicio: globo, historias de cada destino con el globo que viaja al hacer scroll |
| `planear.html` | Planificador de ruta con distancia real y solicitud por WhatsApp |
| `styles.css` | Estilos |
| `script.js` | Datos, motor del globo y todo lo dinámico |

## Qué cambiar para tu agencia
Al inicio de `script.js`: `CFG` (nombre, WhatsApp) y `CIUDADES` (nombre, país, coordenadas `lat`/`lon`, etiquetas y la historia de cada una). Las historias son textos de ejemplo.

## Partes dinámicas
- **Globo 3D:** se arrastra con el mouse o el dedo, gira con inercia, rota solo cuando lo sueltas y se puede tocar una ciudad. Los continentes son polígonos simplificados convertidos en puntos (`TIERRA`/`PUNTOS`), por eso son aproximados.
- **Arcos y luces:** líneas curvas entre destinos con un pulso de luz que viaja; sobre la ruta elegida se ven en ámbar.
- **Historias con scroll:** el globo queda fijo y viaja a la ciudad cuyo texto estás leyendo; muestra el arco desde la anterior.
- **Mi ruta:** desde cada historia puedes agregar destinos; se guarda en el navegador y el contador sigue en las dos páginas.
- **Planificador:** elige destinos (en la lista o tocando el globo), reordénalos con las flechas, escoge mes, viajeros y estilo. Calcula la **distancia real entre ciudades** (fórmula de Haversine, línea recta) y un tiempo de vuelo aproximado. Envía todo por WhatsApp.

## Importante
- Los continentes son aproximados (dibujo estilizado, no un mapa exacto).
- La distancia es en línea recta y el tiempo de vuelo es una estimación sencilla (800 km/h + 1,5 h por escala); no son datos de aerolíneas.
- Textos de las ciudades, nombre y WhatsApp son de ejemplo.

## Accesibilidad
Foco visible, los controles del planificador son botones con etiquetas, y respeta "reducir movimiento" (el globo no gira solo ni pulsa).

## Novedades (v2)
- Línea de la ruta pegada al globo (ya no se desplaza al girar), con distancia, destellos y numeración.
- Globo con día y noche según la hora real, estrellas y cinta de hora mundial.
- Cada destino con hora local, clima típico, distancia desde Medellín, mejor época e imperdibles (datos aproximados de ejemplo: están en `EXTRA` en `script.js`).
- Planificador: mejor mes, días sugeridos, ordenar por cercanía y copiar enlace.
- Fuentes (Sora, Newsreader, JetBrains Mono) y librerías (GSAP, Lenis) incluidas en `fonts/` y `vendor/`; no necesita internet.
