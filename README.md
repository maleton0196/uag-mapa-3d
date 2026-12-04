# Mapa Virtual 3D · Ciudad Universitaria UAG

Mapa interactivo 3D de Ciudad Universitaria (Universidad Autónoma de Guadalajara) con:
- **Orientación geográfica real (Norte arriba · 20.694° N, 103.419° O)**
- **GPS real** (`navigator.geolocation`) calibrado al campus
- **103 puntos de interés**, edificios A–N, Facultad de Psicología, Preparatoria UAG, Biblioteca Central, Estadio 3 de Marzo y rutas peatonales A*
- Vista **A ras de suelo** y giro libre 360°

## Incrustar en Zoho Sites

Una vez activado **GitHub Pages** (`Settings -> Pages -> Branch: main / (root)`), tu mapa quedará publicado en:

`https://maleton0196.github.io/uag-mapa-3d/`

En **Zoho Sites** agrega un elemento **Code Snippet** (`Add -> Elements -> Others -> Code Snippet`) y pega:

```html
<div id="uag-mapa-wrap" style="position:relative;width:100%;max-width:1280px;margin:0 auto;border-radius:14px;overflow:hidden;box-shadow:0 12px 32px rgba(15,23,35,0.14);background:#dce7f2;">
  <iframe
    id="uag-mapa-frame"
    src="https://maleton0196.github.io/uag-mapa-3d/"
    title="Mapa Virtual 3D · Ciudad Universitaria UAG"
    style="display:block;width:100%;height:78vh;min-height:560px;border:0;"
    allow="geolocation *; fullscreen *"
    allowfullscreen
    loading="lazy"
  ></iframe>
  <button
    type="button"
    onclick="var el=document.getElementById('uag-mapa-wrap'); if(document.fullscreenElement){document.exitFullscreen();}else if(el.requestFullscreen){el.requestFullscreen();}"
    style="position:absolute;bottom:14px;right:68px;z-index:10;background:#ffffff;color:#7C1D25;border:1px solid rgba(15,23,35,0.14);border-radius:999px;padding:7px 12px;font:700 12px/1.2 system-ui,-apple-system,sans-serif;cursor:pointer;box-shadow:0 4px 12px rgba(0,0,0,0.12);"
  >⛶ Pantalla completa</button>
</div>
```
