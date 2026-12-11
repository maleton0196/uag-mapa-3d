# Mapa Virtual 3D v2 · Ciudad Universitaria UAG

Segunda generación del mapa interactivo 3D de **Ciudad Universitaria (Universidad Autónoma de Guadalajara)** construido con **Three.js (WebGL)**, optimizado principalmente para **dispositivos móviles** y **computadoras de escritorio**, e actualizado con información institucional vigente a **diciembre de 2026**.

## Novedades de la versión 2 (v2)

- **Motor WebGL 3D real (`Three.js` local en `vendor/`)**: Iluminación solar direccional, sombras suaves, edificios multinivel con losas divisorias y ventanales, Estadio 3 de Marzo / Coliseo GNP Seguros con gradas y torres de luz, Alberca Olímpica, Estadio 23 de Octubre, 7 Canchas de Tenis, Canchas de Pádel, Plaza de las Banderas con astas, árboles instanciados y ruta peatonal animada en 3D. Sin dependencias externas de CDN en tiempo de ejecución.
- **Buscador inteligente de Aulas, Edificios y Carreras**:
  - Localiza códigos de aula (ej. `E-111`, `B-306`, `A-204`, `G-105`, `I-205`) o espacios clave (`Aulas Creativas`, `La Pecera`, `Laboratorio de Telemática`, `Admisión`, `Cajas`).
  - **Explorador interactivo de Pisos (`PB`, `P1`, `P2`)**: Al seleccionar un nivel en cualquier edificio académico, ese piso se ilumina directamente en el modelo 3D.
- **Tour Guiado para Aspirantes (`🎓 Tour Aspirantes`)**: Recorrido paso a paso por Puerta 1, Admisión UAG, Cajas y Pagos, Plaza de las Banderas y Rectoría, Food Point Central, Edificios Académicos A–N y Distrito 3 de Marzo.
- **Datos actualizados 2026**: Basado en el plano oficial de Ciudad Universitaria UAG (`1–69`, `E1–E11`, `Puerta 1–2`, `Rectoría`, `Edificios A–J, N`), Google Maps y UAG Media Hub 2026 (incluye `Admisión UAG`, `Cajas`, `UAG Posgrados`, `Aulas Creativas`, `OXXO Campus`, `Rollo Factory`, `Canchas de Pádel`, `Canchas de Tochito/Flag` y `Consultorio P.M.C.`).
- **Orientación geográfica real y GPS**: Norte arriba (`20.6945° N, 103.4187° O`), brújula interactiva, alternancia **2D / 3D** y geolocalización real (`navigator.geolocation`) calibrada al campus.
- **UX móvil tipo app de mapas**: Barra superior compacta, chips horizontales, hoja inferior deslizable/expandible, ocultamiento automático de controles laterales al abrir paneles y encuadre inteligente en el área visible superior.

## Arquitectura del proyecto

```text
├── index.html             # Shell HTML5 semántico, importmap y metadatos SEO
├── styles.css             # Diseño responsivo mobile-first y paleta institucional UAG
├── data/
│   └── campus-data.js     # Catálogo 2026 de edificios, aulas, POIs, grafo A* y GPS
├── js/
│   ├── map3d.js           # Escena 3D Three.js, raycasting, etiquetas y ruta animada
│   └── app.js             # Controlador UI, buscador de aulas, rutas A* y tour aspirantes
└── vendor/
    ├── three.module.min.js
    └── OrbitControls.js
```

## URL en vivo (GitHub Pages)

`https://maleton0196.github.io/uag-mapa-3d/`

## Incrustar en Zoho Sites (Escritorio + Móvil)

En **Zoho Sites** agrega un elemento **Code Snippet** (`Add -> Elements -> Others -> Code Snippet`) y pega:

```html
<div id="uag-mapa-wrap" style="position:relative;width:100%;max-width:1280px;margin:0 auto;border-radius:14px;overflow:hidden;box-shadow:0 12px 32px rgba(15,23,35,0.14);background:#dce9f5;">
  <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 12px;background:#6E1322;color:#fff;font:600 13px/1.2 system-ui,-apple-system,sans-serif;">
    <span>📍 Mapa Virtual 3D v2 · CU UAG</span>
    <button
      type="button"
      onclick="var el=document.getElementById('uag-mapa-wrap'); if(document.fullscreenElement){document.exitFullscreen();}else if(el.requestFullscreen){el.requestFullscreen();}"
      style="background:rgba(255,255,255,0.16);color:#fff;border:1px solid rgba(255,255,255,0.32);border-radius:999px;padding:5px 11px;font:700 11.5px/1.2 system-ui,-apple-system,sans-serif;cursor:pointer;white-space:nowrap;"
    >⛶ Pantalla completa</button>
  </div>
  <iframe
    id="uag-mapa-frame"
    src="https://maleton0196.github.io/uag-mapa-3d/"
    title="Mapa Virtual 3D · Ciudad Universitaria UAG"
    style="display:block;width:100%;height:clamp(520px,78dvh,780px);border:0;"
    allow="geolocation *; fullscreen *"
    allowfullscreen
    loading="lazy"
  ></iframe>
</div>
```
