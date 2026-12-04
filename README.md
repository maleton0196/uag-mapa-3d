# Mapa Virtual 3D · Ciudad Universitaria UAG

Mapa interactivo 3D de Ciudad Universitaria (Universidad Autónoma de Guadalajara) optimizado para **móvil y escritorio**:
- **Orientación geográfica real (Norte arriba · 20.694° N, 103.419° O)**
- **GPS real** (`navigator.geolocation`) calibrado al campus
- **Diseño móvil compacto y gestos táctiles** (pellizco con 2 dedos para zoom, arrastre directo, etiquetas sin encimarse y paneles inferiores responsivos)
- **103 puntos de interés**, edificios A–N, Facultad de Psicología, Preparatoria UAG, Biblioteca Central, Estadio 3 de Marzo y rutas peatonales A*

## URL en vivo (GitHub Pages)

`https://maleton0196.github.io/uag-mapa-3d/`

## Incrustar en Zoho Sites (Escritorio + Móvil)

En **Zoho Sites** agrega un elemento **Code Snippet** (`Add -> Elements -> Others -> Code Snippet`) y pega:

```html
<div id="uag-mapa-wrap" style="position:relative;width:100%;max-width:1280px;margin:0 auto;border-radius:14px;overflow:hidden;box-shadow:0 12px 32px rgba(15,23,35,0.14);background:#dce7f2;">
  <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 12px;background:#7C1D25;color:#fff;font:600 13px/1.2 system-ui,-apple-system,sans-serif;">
    <span>📍 Mapa Virtual 3D · CU UAG</span>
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
    style="display:block;width:100%;height:clamp(500px,76dvh,760px);border:0;"
    allow="geolocation *; fullscreen *"
    allowfullscreen
    loading="lazy"
  ></iframe>
</div>
```
