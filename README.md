# Casa en Vatios: precio de la luz

Web https://casaenvatios.es (GitHub Pages, rama main, raíz). Archivo `CNAME` = dominio.

- Los precios vienen de `casaenvatios/tarifas` (`pvpc.json`, `reglas.json`). El workflow
  `web.yml` los descarga en `datos/` (no se sube) y ejecuta `generar_web.py` 4 veces al día.
- `generar_web.py` escribe el precio de hoy dentro de `index.html` (marcas PRE, DIAS, VIDEOS,
  APARATOS), las páginas `dias/AAAA-MM-DD/`, las páginas por aparato, `estilo.css` y `sitemap.xml`.
- Vídeos y aparatos se editan en las listas `VIDEOS` y `APARATOS` de `generar_web.py`.
- Este repo no toca nada de la app: la app sigue leyendo de casaenvatios.github.io/tarifas.

La web no pertenece a la CNMC, Datadis ni Red Eléctrica.
