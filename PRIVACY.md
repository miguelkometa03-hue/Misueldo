# Política de privacidad de MiSueldo y Vigía

Última revisión: 24 de diciembre de 2026.

## En una frase

MiSueldo y Vigía **no tienen cuentas, no tienen servidor propio y no recopilan tus datos**. Lo que escribes se guarda en tu dispositivo y solo sale de él si tú lo decides.

## Qué se guarda y dónde

Todo se guarda en el almacenamiento local de tu navegador o de la app (`localStorage`), en tu teléfono o computador:

| Dato | Clave | Para qué |
|---|---|---|
| Cálculos guardados (país, periodo, salario, nombre que escribas) | `calcHistory`, `nominas-v1` | Historial de desprendibles |
| Análisis de liquidación | `liquidaciones-v1` | Consultar liquidaciones calculadas |
| Último neto calculado | `misueldo-neto-v1` | Que Vigía lo use como punto de partida |
| Idioma | `lang`, `vigia-lang` | Recordar tu preferencia |
| Respuestas del cuestionario de Vigía | `vigia-v1` | Calcular tu radar y tu plan |
| Conversaciones con Vigía | `vigia-chat-v1`, `vigia-conv-v1`, `vigia-h`, `vigia-emo` | Seguir donde quedaste |
| Gastos y plan de distribución | `vigia-expenses-v1`, `vigia-pilot-v1` | Piloto automático y consejos |
| Supuestos de la proyección (monto, años, tasas editadas) | `vigia-proj-v1` | Proyección frente a la inflación; se borra con «Borrar todos mis datos» |
| Clave de tu proveedor de IA (opcional) | `vigia-ai` | Solo si tú la pones |

Esos datos **no se envían a nadie** desde nuestra parte. Si borras los datos del sitio o desinstalas la app, desaparecen.

## Lo que no hacemos

- No pedimos nombre, correo, teléfono ni documento de identidad.
- No usamos cookies de seguimiento, analítica ni publicidad.
- No vendemos ni compartimos datos, porque no los tenemos.
- No nos conectamos a tu banco ni a tus billeteras. El Piloto automático solo te indica qué mover; las transferencias las haces tú.

## Qué puede salir de tu dispositivo

1. **Al abrir la página.** Quien aloja el sitio recibe lo que recibe cualquier servidor web: tu dirección IP y el tipo de navegador. El sitio se publica en Cloudflare y el código en GitHub; cada uno tiene sus propias políticas de privacidad.
2. **Fuentes de Google (hoy).** `index.html` y `vigia.html` cargan tipografías desde `fonts.googleapis.com`, así que Google recibe tu IP al abrir cualquiera de las dos. Está en la hoja de ruta alojarlas dentro del propio sitio.
3. **Asesor con IA (opcional).** Si en Vigía > Historial y datos pones tu propia clave de Anthropic u OpenAI, tus preguntas se envían directamente desde tu navegador a ese proveedor. Tus cifras exactas solo se incluyen si marcas la casilla "Enviar mis cifras exactas" (viene desmarcada). La clave se guarda solo en tu dispositivo y nosotros nunca la vemos. Si no pones clave, nada de esto ocurre.
4. **Respaldo.** Si exportas un respaldo, el archivo queda donde tú lo guardes. Nunca incluye tu clave de IA.
5. **Compartir.** Cuando compartes o imprimes un desprendible o una conversación, el contenido sale hacia donde tú lo envíes.

## Tus controles

- **Ver y llevarte tus datos:** Vigía > Historial y datos > Exportar respaldo.
- **Borrar:** Vigía > Historial y datos > Borrar todos mis datos, y *Borrar datos del sitio* en la configuración de tu navegador o de la app.
- **Cortar la IA:** quita tu clave en Mis datos.

## Seguridad de lo que guardas

Los datos locales no están cifrados: quien tenga acceso desbloqueado a tu teléfono o a tu navegador podría verlos. Usa el bloqueo de pantalla y no uses estas herramientas en equipos compartidos sin borrar los datos al terminar. Detalles técnicos en [SECURITY.md](SECURITY.md).

## Menores de edad

Las herramientas no están dirigidas a menores de 18 años y no recopilan edad ni identidad.

## Cambios en esta política

Si algún día se añade algo que recopile datos (cuentas, analítica, conexión a bancos), se actualizará este documento **antes** de activarlo y se pedirá tu autorización expresa conforme a la normativa de cada país (en Colombia, la Ley 1581 de 2012).

## Aviso

Esta política describe cómo funciona el software y no es asesoría legal. Las herramientas son de planificación y no reemplazan a un asesor financiero, legal o de salud.

## Contacto

Preguntas o inquietudes: abre un [issue](https://github.com/miguelkometa03-hue/Misueldo/issues) en el repositorio. No publiques allí datos personales.
