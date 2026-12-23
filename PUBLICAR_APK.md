# Cómo publicar la APK en GitHub

La APK **no se guarda dentro del código**: se publica como un *Release*. Así el repositorio sigue liviano y el botón de descarga del README siempre apunta a la última versión.

## Primera vez

1. Genera el paquete Android con [PWABuilder](https://www.pwabuilder.com/) usando la dirección donde esté publicada tu PWA. Descarga el `.zip` y saca de ahí el archivo `.apk`.
2. **Guarda en un lugar seguro la llave de firma (keystore) y su contraseña** que entrega PWABuilder. Sin ella no podrás publicar actualizaciones que Android acepte instalar encima de la versión anterior.
3. Renombra el archivo a **`Misueldo.apk`** (con esa mayúscula). El nombre fijo hace que el enlace permanente del README funcione:
   `https://github.com/miguelkometa03-hue/Misueldo/releases/latest/download/Misueldo.apk`
4. En GitHub: pestaña **Releases → Draft a new release**.
5. En *Choose a tag* escribe `v1.0.0` y elige **Create new tag**.
6. Título: `MiSueldo 1.0.0`. En la descripción cuenta en 3 o 4 líneas qué trae esta versión.
7. Arrastra `Misueldo.apk` a la zona *Attach binaries*.
8. Marca **Set as the latest release** y pulsa **Publish release**.

## Cada actualización

Repite los pasos 4 a 8 con una etiqueta nueva (`v1.1.0`, `v1.1.1`…) y firma el APK con **la misma llave** de la primera vez.

## Activar votos y comentarios

1. **Settings → General → Features**: marca **Discussions** (y deja **Issues** activado).
2. GitHub ya trae las categorías **Ideas** y **Polls**. Usa *Ideas* para propuestas (se vota con 👍) y *Polls* para encuestas con opciones.
3. En **Issues → Labels** crea las etiquetas `sugerencia`, `error` y `opinión` para que las plantillas las apliquen solas.
4. Publica una primera discusión fijada ("¿Qué quieres que construyamos después?") con 4 o 5 ideas para que la gente vote con 👍.

## Verificación rápida antes de publicar

- Instala la APK en un teléfono y abre MiSueldo y Vigía sin conexión.
- Comprueba que el enlace del botón del README descarga el archivo (en una ventana privada).
- Si cambias `index.html`, `vigia.html` o `misueldo-liquidacion.js`, sube el número de `CACHE_NAME` en `serviceworker.js` para que los teléfonos no sirvan archivos viejos.
