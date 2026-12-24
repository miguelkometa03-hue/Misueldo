# Seguridad

## Cómo reportar un problema de seguridad

**No lo publiques en un issue abierto.** Usa el reporte privado de GitHub: pestaña **Security → Report a vulnerability** de este repositorio. Incluye los pasos para reproducirlo y qué impacto crees que tiene.

Se responde lo antes posible y, una vez corregido, se publica la nota de lo ocurrido en el [CHANGELOG](CHANGELOG.md) cuando exista.

## Versiones con soporte

Solo la última versión publicada en [Releases](https://github.com/miguelkometa03-hue/Misueldo/releases) y la rama principal reciben correcciones.

## Modelo de seguridad, en corto

- **Todo corre en el dispositivo del usuario.** No hay servidor propio, base de datos ni cuentas; por eso no hay datos de usuarios que filtrar desde nuestro lado.
- **Lo que se protege:** los datos guardados en `localStorage` (historial, respuestas, conversaciones) y, sobre todo, la **clave de IA** opcional que el usuario pone en Vigía.
- **El mayor riesgo es el código inyectado en la página** (XSS), porque un script que se ejecute en la página podría leer esa clave y los datos del usuario. Casi todas las reglas de abajo existen por eso.
- **Dependencias externas:** hoy solo las fuentes de Google y, si el usuario lo activa, las APIs de Anthropic y OpenAI.

## Reglas para quien contribuya al código

1. **Escapar todo texto del usuario** (nombres, comentarios, mensajes) antes de ponerlo en `innerHTML`. Preferir `textContent`. En Vigía existe `esc()`; en MiSueldo también. Úsalo en todo.
2. **Nada de `eval`, `new Function` ni `document.write`.**
3. **No cargar scripts de otros sitios.** Si algo externo es imprescindible, se fija su versión y se aprueba en el pull request.
4. **No guardar secretos en el repositorio** (claves, llaves de firma del APK, tokens). La llave de firma y su contraseña van fuera del repositorio. GitHub tiene activado el escaneo de secretos.
5. **La clave de IA solo vive en el navegador del usuario** y solo se envía al proveedor que él eligió. Nunca se registra, copia ni envía a otro destino.
6. **Ningún dato personal en registros, errores ni URLs.**
7. **El Piloto automático nunca mueve dinero sin autorización explícita** del usuario y sin dejar registro. Las llaves de cualquier servicio de pagos viven en un servidor, jamás en el navegador.
8. **Los archivos que importa el usuario (respaldos) se validan** antes de usarse: tipo, forma y claves permitidas. Nunca se ejecutan.
9. **Cambios que tocan el cálculo de dinero llevan pruebas** con casos conocidos.
10. **Cabeceras de seguridad:** el archivo `_headers` define la política de contenido (CSP), `nosniff`, `Referrer-Policy` y `frame-ancestors`. Si agregas un servicio externo, se agrega su dominio ahí y se explica por qué.

## Lista de revisión antes de publicar una versión

- [ ] Se probaron nombres con `<`, `"` y `'` en cada campo de texto y en el historial.
- [ ] No hay claves ni llaves de firma en el repositorio (`git log -p` revisado).
- [ ] La CSP no genera errores en la consola.
- [ ] Se subió `CACHE_NAME` en `serviceworker.js`.
- [ ] La APK se firmó con la misma llave de siempre y se probó en un teléfono.
- [ ] Los parámetros laborales de cada país muestran fecha de verificación.

## Para las personas que usan la app

- Activa el bloqueo de pantalla del teléfono.
- Descarga la APK solo desde este repositorio.
- No pongas tu clave de IA en equipos compartidos y bórrala si prestas el teléfono.
- Usa una clave de IA **con límite de gasto** y revócala si sospechas que se filtró.
- No publiques desprendibles reales en issues ni discusiones.

Más sobre qué datos se guardan y cuáles salen del dispositivo: [PRIVACY.md](PRIVACY.md).
