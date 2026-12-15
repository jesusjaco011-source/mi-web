# elquelloranomama — experiencias digitales

Landing page estática, responsive y accesible construida con HTML, CSS y JavaScript vanilla. No requiere servidor, backend ni dependencias de build.

## Uso local

Abre `index.html` directamente en el navegador o sirve el directorio con cualquier servidor estático:

```bash
python -m http.server 8080
```

Luego visita `http://localhost:8080`.

## Publicación en Cloudflare Pages

1. En Cloudflare, entra en **Workers & Pages → Create application → Pages → Connect to Git**.
2. Selecciona el repositorio y la rama `main`.
3. Usa estos valores:
   - **Framework preset:** None
   - **Build command:** dejar vacío
   - **Build output directory:** `/`
4. Guarda y despliega.

El proyecto incluye `_headers` y `_redirects` en la raíz; Cloudflare Pages los aplica automáticamente. No necesita variables de entorno.

## Estructura

- `index.html`: estructura, contenido y metadatos SEO.
- `styles.css`: sistema visual responsive, estados de foco y soporte de movimiento reducido.
- `script.js`: menú móvil, tema, animaciones, FAQ nativa y formulario local.
- `assets/favicon.svg`: favicon vectorial.
- `_headers`: cabeceras HTTP de seguridad y caché.
- `_redirects`: fallback de navegación para Pages.

