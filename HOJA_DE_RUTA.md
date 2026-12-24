# Hoja de ruta de MiSueldo y Vigía

Auditoría del 24 de diciembre de 2026 sobre el repositorio, el Release de GitHub y la web desplegada.
Cada objetivo dice **qué se encontró**, **qué se hará** y el **esfuerzo** (S = horas, M = días, L = semanas).

---

## Cómo está hoy (datos medidos)

| Medida | Valor |
|---|---|
| Archivos de código | 2 páginas HTML con todo adentro: `index.html` (721 líneas, 54 KB) y `vigia.html` (1.778 líneas, 161 KB), más `misueldo-liquidacion.js` |
| Reglas laborales | Constantes escritas dentro de `index.html` (objeto `K`), una sola versión por país |
| Países | 9: Colombia, México, Argentina, Chile, Perú, Ecuador, Uruguay, Panamá y Costa Rica (actualizado 24 dic 2026) |
| Controles en pantalla | `index.html`: 28 botones y 26 campos. `vigia.html`: 51 botones y 31 campos |
| Gráficas animadas | Solo el radar de Vigía |
| Pruebas automáticas | Ninguna |
| Cabeceras de seguridad | Ninguna (ni CSP ni `_headers`) |
| Recursos externos | Fuentes de Google (`index.html` y `vigia.html`) y, si el usuario lo activa, las APIs de Anthropic y OpenAI |
| Licencia | No hay archivo `LICENSE` |
| Releases | Un Release con `MiSueldo.apk` (2,3 MB), marcado como pre-release |

---

## Avance en la rama `mejoras-botones-y-conexion` (24 de diciembre de 2026)

Hecho y probado con Playwright: 0.2 (texto inyectable en el historial), 0.3 (README), parte de 1.4 (Vigía conectado al sueldo: ingreso, país y moneda prellenados, pantalla «Tu sueldo» con anillo animado, desprendible y liquidación como puerta de entrada), parte de 1.5 (copiloto con temas de sueldo, liquidación, prima, saludos y respuesta de respaldo útil), parte de 1.6 (menos botones: MiSueldo 19 → 12, radar de Vigía 27 → 20) y una parte de 2.1 (anillo animado, respeta «reducir movimiento»). Pendiente: 0.1, 0.4, 1.1, 1.2, 1.3 y el resto.

## Prioridad 0: antes del 1 de enero de 2027

### 0.1 Parámetros de Colombia para 2027 y recargos por fecha  ·  Esfuerzo: M
**Hallazgo.** Colombia tiene `min:1750905` y recargo dominical y festivo `.9` fijos. La Ley 2466 de 2025 sube ese recargo por etapas: 80 % del 1 de julio de 2025 al 30 de junio de 2026, 90 % del 1 de julio de 2026 al 30 de junio de 2027, y 100 % desde el 1 de julio de 2027. Con un valor fijo, un periodo anterior a julio de 2026 se calcula mal y desde julio de 2027 se calculará mal otra vez. Solo las horas semanales (`wk`) tienen vigencia por fecha.
Además, la negociación del salario mínimo 2027 cerró con un acuerdo de +10 %, que según Portafolio deja el mínimo en $1.927.746. El auxilio de transporte 2027 y el decreto oficial se conocen a más tardar el 30 de diciembre.
**Hacer.** Cuando salga el decreto, cargar salario mínimo y auxilio de 2027 y marcarlos con su fecha de entrada en vigencia. Hacer que el recargo dominical y festivo dependa de la fecha del día calculado (80 / 90 / 100 %).

### 0.2 Texto inyectable en el historial (seguridad)  ·  Esfuerzo: S
**Hallazgo.** En `index.html` (función `renderHist`) el nombre del empleado, el país y el periodo se insertan en el HTML sin escapar. Probado: un nombre con `<img onerror=…>` ejecuta código. Como MiSueldo y Vigía comparten origen, ese código podría leer la clave de IA guardada en `localStorage`.
**Hacer.** Escapar todo texto del usuario antes de usarlo en `innerHTML` y revisar las 16 asignaciones de `innerHTML` de `index.html`. En Vigía se probaron el chat, el historial de conversaciones y los datos del cuestionario, y no ejecutan código.

### 0.3 Botón de descarga de la APK  ·  Esfuerzo: S
**Hallazgo.** El archivo del Release se llama `MiSueldo.apk` y el enlace del README decía `Misueldo.apk`. GitHub distingue mayúsculas. Además el Release estaba como pre-release, y esos no cuentan como "latest".
**Hacer.** Usar el README corregido, desmarcar *pre-release*, y dejar la etiqueta como número de versión (`v1.0.0`) en vez de `Misueldo.apk`.

### 0.4 Despliegue en Cloudflare  ·  Esfuerzo: S
**Hallazgo.** La web está en `misueldo.miguelkometa7.workers.dev`, en una cuenta distinta a la conectada a esta sesión (`miguelkometa03`). Cloudflare redirige `/vigia.html` a `/vigia`. El `serviceworker.js` anterior guardaba esa redirección y rompía Vigía; el del repositorio ya está corregido.
**Hacer.** Confirmar que el Worker redespliega solo desde GitHub (Workers Builds) para que cada cambio del repo llegue a la web sin subir archivos a mano, y subir `CACHE_NAME` en cada cambio de archivos.

---

## Prioridad 1: primer trimestre de 2027

### 1.1 Reglas laborales como datos, por país y por año  ·  Esfuerzo: L
**Hallazgo.** Cada cambio de ley obliga a editar código. No se sabe de qué fecha es cada cifra ni de qué ley sale.
**Hacer.** Un archivo por país (`datos/reglas/CO.json`, `MX.json`…) con tramos de vigencia:
```json
{ "pais": "CO", "moneda": "COP",
  "vigencias": [
    { "desde": "2026-01-01", "salario_minimo": 1750905, "auxilio_transporte": 249095 },
    { "desde": "2027-01-01", "salario_minimo": null, "nota": "pendiente de decreto" }
  ],
  "recargo_dominical": [
    { "desde": "2025-07-01", "valor": 0.80 },
    { "desde": "2026-07-01", "valor": 0.90 },
    { "desde": "2027-07-01", "valor": 1.00 } ],
  "fuente": "Ley 2466 de 2025, art. 10", "verificado": "2026-12-24" }
```
La calculadora busca el tramo que corresponde a la fecha del cálculo. Cada país muestra "Parámetros verificados el …". Cada enero y cada vez que salga un decreto se edita un archivo de datos, no la lógica.

### 1.2 Decir con claridad qué se calcula y qué no, por país  ·  Esfuerzo: M
**Hallazgo.** Las deducciones son aproximaciones planas: México solo IMSS 2,375 % (sin ISR ni subsidio), Argentina 17 % fijo (sin ganancias), Chile AFP 11,4 % sin tope ni comisión por administradora, Perú solo ONP 13 % (sin AFP, quinta categoría, gratificaciones ni CTS), Colombia sin retención en la fuente.
**Hacer.** Una tabla en pantalla "Qué incluye este cálculo" por país y, en una segunda etapa, completar lo que más pesa en el neto: ISR en México, retención en la fuente en Colombia, AFP/ONP en Perú.

### 1.3 Más países  ·  Esfuerzo: M por país
**Criterio.** Primero los de reglas simples y cercanos al público actual; cada país entra solo con su archivo de reglas, fuente legal citada y casos de prueba.
**Orden propuesto.** Ecuador, Uruguay, Panamá, Costa Rica, Bolivia, Paraguay, República Dominicana, Guatemala. Después Brasil y España, que además piden otro idioma.
**Regla.** No se publica un país sin al menos 5 casos de prueba verificados contra un desprendible real o la calculadora oficial del ministerio.

### 1.4 Vigía conectado a tu sueldo  ·  Esfuerzo: M
**Hallazgo.** El cuestionario de Vigía pide el ingreso a mano. Solo el Piloto automático lee el neto de MiSueldo. Desde MiSueldo, Vigía se abre con un modal y un botón flotante, y parece otra aplicación.
**Hacer.**
- El cuestionario llega con el ingreso, el país y las deducciones ya llenos desde MiSueldo (el usuario solo confirma).
- Desde el desprendible, un solo botón: "Ver qué hacer con este sueldo".
- Que la liquidación calculada alimente el fondo de emergencia y las alertas de Vigía.
- Una sola barra de navegación para las dos partes.

### 1.5 Arreglar la conversación con Vigía  ·  Esfuerzo: M
**Hallazgo.** Medido con 18 preguntas típicas escritas a mano: 7 no reciben respuesta (`hola`, `gracias`, "gasto mucho en salidas", "me van a hacer una liquidación", "me despidieron", "cómo subo mis ingresos", y una pregunta en inglés con la app en español) y 2 reciben un tema equivocado ("¿cuánto debería ahorrar de mi sueldo?" va a *habilidades*; "cómo calculo mi prima" va a *ingresos extra*). Faltan temas que MiSueldo conoce de sobra: liquidación, despido, prima, presupuesto. Cuando la IA del usuario falla, el mensaje de respaldo no dice qué hacer.
**Hacer.**
- Enrutador por puntaje (sinónimos, sin tildes, varias palabras) y un tema "mi sueldo" que responda con los datos de MiSueldo.
- Saludos, agradecimientos y una respuesta de respaldo útil ("no entendí; ¿es sobre deudas, ahorro, liquidación…?").
- Temas nuevos: liquidación, despido, prima y cesantías, presupuesto.
- Detectar el idioma del texto escrito, no solo el de la app.
- Si la IA falla, decir por qué y seguir con el árbol de respuestas.
- Una prueba automática con 100 preguntas que debe acertar al menos 90 %.

### 1.6 Menos botones  ·  Esfuerzo: M
**Hallazgo.** 28 botones en MiSueldo y 51 en Vigía, muchos de igual peso visual.
**Hacer.**
- Una acción principal por pantalla; el resto en un menú "⋯".
- Quitar el botón flotante y el modal previo a Vigía.
- Agrupar en pestañas lo que hoy está en una sola página larga.
- Revisar cada botón con la pregunta: ¿qué hace falta para que el usuario no lo extrañe si desaparece?

---

## Prioridad 2: segundo trimestre de 2027

### 2.1 Gráficas animadas  ·  Esfuerzo: M
Pensadas para motivar, sin librerías pesadas (SVG y CSS) y con `prefers-reduced-motion` respetado:
- Anillo del sueldo: bruto → deducciones → neto, que se dibuja al calcular.
- Barras animadas de deducciones y aportes del empleador.
- Contador del neto que sube hasta su valor.
- Línea de proyección del fondo de emergencia con el aporte mensual.
- Radar de Vigía que se actualiza al cambiar una respuesta.
- Celebración sutil al cumplir una meta.
- Colores y etiquetas legibles para daltonismo y con alternativa en texto para lectores de pantalla.

### 2.2 Estructura del proyecto  ·  Esfuerzo: L
**Hallazgo.** Todo vive en dos HTML con CSS y JavaScript adentro. Es difícil probar, reutilizar y revisar cambios, y obliga a una política de seguridad que permita `unsafe-inline`.
**Hacer, por pasos que no rompen la APK:**
```
/index.html, /vigia.html        (solo estructura)
/css/        estilos compartidos y por pantalla
/js/
  nucleo/    formato de dinero, fechas, almacenamiento, i18n
  misueldo/  calendario, cálculo, desprendible, liquidación
  vigia/     cuestionario, radar, plan, piloto, chat
/datos/reglas/   un JSON por país y año
/datos/textos/   es.json y en.json
/pruebas/        casos de cálculo y preguntas del chat
```
Módulos nativos del navegador al principio (sin herramienta de construcción); Vite solo si hace falta. Con el JavaScript fuera del HTML se puede activar una CSP estricta sin `unsafe-inline`.

### 2.3 Pruebas y despliegue automáticos  ·  Esfuerzo: M
GitHub Actions que corra las pruebas de cálculo (por país y por fecha) y las del chat en cada cambio, y Workers Builds que despliegue la rama principal. Los números que hoy se comprueban a mano pasan a ser casos de prueba.

### 2.4 Privacidad y seguridad reforzadas  ·  Esfuerzo: M
- Alojar las fuentes en el propio sitio: hoy cada visita a MiSueldo o a Vigía le envía la IP a Google.
- Opción de no guardar la clave de IA (solo en la sesión) y, opcionalmente, cifrarla con un PIN (WebCrypto).
- Cabeceras de seguridad con el archivo `_headers` incluido.
- Dependabot y *private vulnerability reporting* activados en el repositorio (el escaneo de secretos ya lo está).
- Aviso de privacidad dentro de la app, con borrar todo en un toque.

### 2.5 Calidad del proyecto  ·  Esfuerzo: S
`LICENSE` (por ejemplo MIT, o la que elijas), `CHANGELOG.md`, versiones con número (`v1.0.0`), plantilla de pull request, quitar `pwabuilder-sw.js` (plantilla sin usar) y `README.html` (duplicado del README), activar Discussions.

---

## Orden recomendado de trabajo

1. **Esta semana:** 0.2 (escapar texto), 0.3 (README y Release), 0.1 (parámetros 2027 cuando salga el decreto), 0.4.
2. **Enero:** 1.1 (reglas como datos) junto con 1.5 (chat), porque el chat ya necesita hablar de liquidación y prima.
3. **Febrero y marzo:** 1.4, 1.6, 1.2, luego los primeros países de 1.3.
4. **Abril a junio:** 2.1 a 2.5. Antes del **1 de julio de 2027**, comprobar que el recargo dominical y festivo pase a 100 %.

## Lo que no está en esta lista y conviene decidir

- **Licencia.** Hoy "uso libre" sin archivo; sin `LICENSE` nadie tiene permiso explícito de reutilizar el código.
- **Alcance de Vigía.** Mientras Vigía no mueva dinero ni se conecte a bancos, no hay datos financieros de terceros que proteger. Si la Fase 2 del Piloto avanza, hay que revisar con un abogado la custodia de fondos y las reglas contra el lavado de activos antes de escribir una línea.

---

## Actualización 24 dic 2026: qué falta para un asesor que respeten los economistas

Ya existe: proyección en dinero de hoy, clases de instrumento (sin marcas), tasas con fecha y editables, escenarios para ETF. Lo que sigue, por prioridad:

1. **Proceso de datos:** actualizar `MKT` (tasas, inflación, fecha) cada mes, con fuente enlazada y marca de «verificado / supuesto». Idealmente un archivo `mercado.json` separado que se pueda actualizar sin tocar el código.
2. **Perfil de idoneidad:** cuestionario de tolerancia al riesgo y de capacidad de pérdida antes de sugerir cualquier mezcla con renta variable.
3. **Rendimientos netos reales:** impuestos completos por país (retención, renta, GMF), comisiones y tipo de cambio para ETF en otra moneda.
4. **Rangos en vez de un solo número:** simulación de miles de trayectorias (Monte Carlo) y peor caso, no solo un escenario.
5. **Instrumentos indexados a la inflación** (UVR, UDI, UF, CER) con rendimiento real, y bonos de gobierno con tasa verificada.
6. **Validación externa:** pruebas automáticas con casos resueltos a mano, revisión de un contador y de un asesor registrado, y aviso legal claro por país.
7. **Diseño del hábito:** recordatorios de aportes y revisión trimestral; lo que más mejora resultados es la constancia.
