# Cómo publicar la APK en GitHub

La APK **no se guarda dentro del código**: se publica como un *Release*. El botón del README apunta a
`https://github.com/miguelkometa03-hue/Misueldo/releases/latest/download/MiSueldo.apk`
y solo funciona si el Release está **publicado** y tiene adjunto un archivo llamado exactamente `MiSueldo.apk`.

## 1. Generar la APK con PWABuilder

1. Publica primero la web (por ejemplo en Cloudflare Pages) y comprueba que abre completa, incluido Vigía. La APK es una envoltura de esa dirección: si la web falla, la app falla igual.
2. En [pwabuilder.com](https://www.pwabuilder.com/) escribe la dirección de tu web y pulsa **Start**.
3. Entra a **Package for stores → Android**. Los campos importantes (los nombres pueden cambiar un poco):
   - **Package ID:** identificador único tipo `app.misueldo.twa` (minúsculas, con puntos, sin espacios). Elígelo una vez y no lo cambies después.
   - **App name:** `MiSueldo`. **Short name:** `MiSueldo`.
   - **App version:** `1.0.0`. **Version code:** `1` (súbelo en 1 en cada versión nueva).
   - **Host / Start URL:** la dirección de tu web y `/`.
   - **Signing key:** elige **Create new** la primera vez. **No elijas "None"**: una APK sin firmar no se puede instalar.
4. Pulsa **Generate** y descarga el resultado.

### Lo que descargas es un .zip, no la APK
El archivo que baja PWABuilder es un **.zip**. Dentro hay, entre otras cosas, la APK firmada, un paquete `.aab` (solo para Google Play), `assetlinks.json` y el archivo de la llave.

- Descomprímelo en un computador (clic derecho → *Extraer todo*) o en el celular con la app **Archivos de Google** (mantén pulsado el .zip → *Extraer*).
- Usa el archivo que termina en **`.apk`**. El `.aab` no se instala en un teléfono.
- **Guarda la llave de firma y su contraseña** en un lugar seguro y fuera del repositorio. Sin ella no podrás publicar actualizaciones.

## 2. Publicar el Release

1. En GitHub: **Releases → Draft a new release** (o el lápiz de *Edit* si ya existe).
2. En **Choose a tag** escribe una versión, por ejemplo `v1.0.0`, y elige **Create new tag**. La etiqueta es el número de versión; **no** el nombre del archivo.
3. Título: `MiSueldo 1.0.0`.
4. Renombra la APK a `MiSueldo.apk` y **arrástrala a la caja *Attach binaries by dropping them here***. Espera a que termine de subir y aparezca en la lista.
5. **Desmarca "Set as a pre-release"** y deja marcado **"Set as the latest release"**: los pre-releases no cuentan como "latest" y el botón del README daría 404.
6. Pulsa **Publish release** (no *Save draft*; un borrador no es visible para nadie).
7. Comprueba: en la página del Release, bajo **Assets**, debe aparecer una línea `MiSueldo.apk` además de *Source code (zip)* y *Source code (tar.gz)*. Si solo ves los dos *Source code*, la APK no se adjuntó.
8. Abre el botón del README en una ventana privada: debe empezar a descargar el archivo.

## 3. Instalar en el celular

1. Descarga `MiSueldo.apk` desde el Release.
2. Ábrelo. Android pedirá permitir la instalación desde esa app (Chrome o Archivos). Es normal.
3. Si Play Protect avisa, elige **Instalar de todos modos**.

### Si al abrir la app se ve la barra de direcciones
Para que la app abra a pantalla completa, la web debe publicar el archivo `assetlinks.json` que viene en el .zip de PWABuilder en la ruta `/.well-known/assetlinks.json`. Sin él la app funciona, pero muestra la barra del navegador.

## Cada actualización

1. Sube el **version code** en PWABuilder y firma con **la misma llave**.
2. Crea un Release nuevo (`v1.1.0`, `v1.1.1`…) con el nuevo `MiSueldo.apk`.

## Activar votos y comentarios

1. **Settings → General → Features**: marca **Discussions** (deja **Issues** activado).
2. GitHub ya trae las categorías **Ideas** y **Polls**. Usa *Ideas* para propuestas (se vota con 👍) y *Polls* para encuestas.
3. En **Issues → Labels** crea las etiquetas `sugerencia`, `error` y `opinión`.
4. Publica una primera discusión fijada: "¿Qué quieres que construyamos después?".

## Antes de publicar una versión web nueva

Si cambias `index.html`, `vigia.html` o `misueldo-liquidacion.js`, sube el número de `CACHE_NAME` en `serviceworker.js` (`misueldo-v5` → `misueldo-v6`) para que los teléfonos descarguen los archivos nuevos.
