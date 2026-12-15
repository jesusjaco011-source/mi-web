# Postura de seguridad

## Alcance

`nolloranomama` es una web estática. No contiene servidor propio, base de datos, autenticación ni API, y el formulario de contacto solo muestra una confirmación local: no transmite datos.

## Controles aplicados

- `_headers` aplica Content Security Policy, HSTS, protección contra clickjacking, MIME sniffing, permisos innecesarios y aislamiento de contexto.
- `_redirects` bloquea explícitamente rutas `/.env`, `/.env.*` y `/.git/*` con `404` antes del fallback de la web.
- El JavaScript usa `textContent` para mensajes dinámicos y no usa `eval`, `innerHTML` ni scripts remotos.
- No se guardan credenciales, tokens ni datos personales en el repositorio.
- Cloudflare Pages proporciona HTTPS y protección de borde para el sitio publicado. Las funciones WAF o Bot Fight Mode dependientes de una zona deben habilitarse solo si aparecen disponibles para esta cuenta y este dominio gratuito.

## Respuesta ante incidentes

1. Revisar el despliegue y los registros disponibles en Cloudflare Pages.
2. Identificar el commit que introdujo el cambio y detener el despliegue automático si fuera necesario.
3. Corregir el archivo afectado en GitHub y desplegar una nueva revisión desde `main`.
4. Confirmar HTTPS, cabeceras, rutas sensibles y ausencia de secretos antes de comunicar la recuperación.

