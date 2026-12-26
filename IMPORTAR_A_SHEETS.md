# Guardar tus entrenamientos y pasarlos a Google Sheets

La app guarda cada entrenamiento en el navegador y permite descargarlo como JSON. También puedes usar `entrenador-datos.json`, el respaldo completo que reúne el plan, el historial local, la siguiente rutina calculada, el borrador y los registros de progreso y descanso. Los archivos conservan las series que realmente hiciste, sus unidades y la referencia de la rutina. **Guardar en el dispositivo y exportar el JSON no significa que ya se haya guardado en Google Sheets.**

## El flujo que puedes usar

1. Entrena y registra las series en la app. Al terminar, guarda el entrenamiento.
2. Descarga el JSON del entrenamiento, un respaldo con varios entrenamientos o el respaldo completo `entrenador-datos.json`.
3. Revisa el JSON localmente. Si prefieres una tabla, genera el CSV con el conversor de este repositorio. El plan de demostración no está vinculado a una hoja real.
4. La importación deberá leer la hoja actual, verificar el destino y registrar solamente los entrenamientos pendientes. Espera la confirmación de las celdas guardadas antes de considerarlos trasladados.

No necesitas instalar Python para compartir el JSON. El conversor incluido es opcional: sirve para revisar los datos en formato de tabla antes de importarlos.

El almacenamiento del navegador depende del dispositivo, navegador y dirección desde la que abres la app. Borrar los datos del sitio, usar navegación privada o cambiar de dirección puede dejarte sin ese historial local. Conserva el JSON descargado como respaldo. Si el navegador no consigue guardar y la app te ofrece descargar un archivo de rescate, hazlo antes de cerrar la página.

La rutina incluida en la app es una copia del plan indicada en el archivo. La app local no vuelve a leer automáticamente los cambios posteriores del Sheets.

La app utiliza ese historial y los entrenamientos locales para recomendar la siguiente sesión de fuerza. Los resúmenes históricos ya registrados en Sheets se conservan aparte de los resultados locales. Los respaldos pueden incluir `progressionDecisions`, un mapa separado de decisiones sobre sesiones parciales: `advance` para avanzar o `keep` para mantener esa rutina como siguiente. Este mapa no cambia las series realizadas ni se interpreta como un resultado que haya que escribir en Sheets; se utiliza al restaurar la app. El conversor conserva el JSON original y convierte únicamente `workout`, `workouts` o `store.workouts`, según el formato del archivo.

En un respaldo completo, **`plan.history` contiene resúmenes y no se vuelve a convertir en entrenamientos**. Tampoco generan filas los borradores, las revisiones de progreso, los días de descanso o caminata ni los intervalos del temporizador. El CSV puede incluir entrenamientos locales que ya se hayan trasladado antes: quien importe debe comprobar sus ID en la hoja y omitir los que ya estén registrados.

## Conversión opcional a CSV

Con Python 3.10 o posterior, ejecuta desde la carpeta que contiene el conversor:

```bash
python convertir_entrenamiento.py mi_entrenamiento.json
```

Para revisar las series de tu respaldo completo:

```bash
python convertir_entrenamiento.py entrenador-datos.json
```

También puedes indicar otra carpeta:

```bash
python convertir_entrenamiento.py mi_entrenamiento.json --output-dir revision
```

El programa genera dos archivos junto al JSON, o en la carpeta elegida:

- `mi_entrenamiento.csv`: una fila por serie completada, con su fecha, rutina, ejercicio, lado, carga, unidad y resultado.
- `mi_entrenamiento_revision.md`: resumen de entrenamientos únicos y comprobaciones necesarias antes de registrarlos en la hoja.

El conversor no necesita conexión a Internet, no inicia sesión y no modifica Google Sheets. Conserva el JSON original. Si ya existe un archivo de salida, se detiene; utiliza otra carpeta o añade `--force` solamente si quieres reemplazar ese CSV y su revisión.

Si el respaldo todavía contiene solo el plan, resúmenes de Sheets, un entrenamiento en curso o revisiones sin entrenamientos terminados, el programa indica que no hay series medidas para convertir y no crea un CSV vacío. El respaldo sigue siendo válido para conservar tus datos en la app. El límite de lectura es de 20 MiB por archivo.

Puedes abrir el CSV en una hoja nueva para revisarlo. **No uses «reemplazar hoja» ni lo pegues sobre la pestaña Entrenamientos del libro original:** sus columnas no coinciden y esa pestaña contiene fórmulas e histórico. La importación correcta usa el JSON para localizar las celdas que correspondan.

## Qué significan los datos

| Campo | Significado |
|---|---|
| `id` del entrenamiento | Identidad permanente de ese entrenamiento. Descargarlo dos veces conserva el mismo ID. |
| `performedOn` | Fecha real del entrenamiento, en formato `AAAA-MM-DD`. |
| `routine` | Nombre de la rutina realizada. |
| `source.spreadsheetId` | Libro del que se tomó el plan. Se debe verificar al importar. |
| `source.templateSessionId` | Sesión usada como referencia para armar la rutina. No obliga a escribir en esa misma sesión. |
| `source.planVersion` | Versión de la copia del plan incluida en la app. |
| `sets` | Series completadas con sus resultados reales. |
| `skippedSets` | Series que se omitieron. No se convierten en series realizadas ni en ceros. |
| `savedAt` | Momento del guardado local. Puede ser `null` o faltar en un archivo de rescate. |
| `restIntervals` | Intervalos registrados por el temporizador. Permanecen en el JSON; no se añaden como series ni columnas del CSV. |

Cada serie completada tiene `id`, `exercise`, `side`, `number`, `loadType`, `unit`, `weightKg`, `count`, `rir` y `note`. El lado es `Ambos`, `Izquierdo` o `Derecho`.

| Tipo de carga | Cómo interpretar `weightKg` |
|---|---|
| `perDumbbell` | Kilogramos de **cada** una de las dos mancuernas. Un registro de 10 significa 10 kg por mancuerna. |
| `single` | Kilogramos de la única mancuerna usada. |
| `total` | Kilogramos totales de carga externa. |
| `bodyweight` | Carga externa de 0 kg. No se introduce aquí tu peso corporal. |

`unit: "reps"` indica repeticiones; `unit: "seconds"`, segundos. En la plancha lateral de este plan se registra tiempo y `rir` queda `null`. En Dead bug se registran repeticiones por lado. Una cifra sin su unidad no se debe reinterpretar automáticamente.

`rir: null` significa que no se registró RIR; `rir: 0` es un valor registrado y diferente. El conversor conserva esa diferencia. No limita las repeticiones a diez. Rechaza valores vacíos tratados como números, cargas negativas, fechas inexistentes y series duplicadas.

Las observaciones se conservan literalmente en el JSON. En el CSV se antepone un apóstrofo a textos que una hoja podría interpretar como fórmulas, incluidos los que empiezan por `=`, `+`, `-` o `@`. Por eso el JSON original es la fuente para transferir las observaciones sin perder contenido.

## Formatos admitidos

Un entrenamiento individual usa este envoltorio:

```json
{"schema":"entrenador365.workout.v1","workout":{}}
```

Un respaldo usa este otro:

```json
{"schema":"entrenador365.backup.v1","exportedAt":"2026-12-21T18:00:00Z","workouts":[]}
```

El respaldo completo `entrenador-datos.json` tiene esta estructura general:

```json
{
  "schema": "entrenador365.data.v1",
  "snapshotId": "identificador-del-respaldo",
  "exportedAt": "2026-12-26T18:00:00Z",
  "plan": {},
  "store": {
    "schema": "entrenador365.store.v2",
    "workouts": [],
    "draft": null,
    "progressionDecisions": {},
    "exportedIds": {},
    "progress": {"reviewEverySessions": 8, "checkins": [], "restDays": []}
  },
  "derivedState": {}
}
```

Los objetos vacíos de estos ejemplos muestran solamente la estructura; no son archivos completos listos para convertir. La app rellena los campos y la copia real del plan. Para obtener filas de CSV debe existir al menos un entrenamiento con series registradas. El conversor valida el envoltorio del respaldo y los resultados de `store.workouts`; no calcula ni interpreta tus medidas corporales.

Los archivos separados `rutinas.json`, `historial.json`, `estado.json` y `progreso.json` sirven para consultar los datos. Para esta conversión usa **`entrenador-datos.json`**, que conserva su contexto común. Los archivos no incluyen direcciones de celdas con autoridad para sobrescribir la hoja.

El conversor agrupa copias del mismo ID con el mismo contenido y conserva la primera. Una diferencia únicamente en `savedAt` se admite: un archivo de rescate y su copia guardada siguen siendo el mismo entrenamiento. Si encuentra ese ID con resultados diferentes, se detiene para que se revise el conflicto. Dos entrenamientos distintos pueden haberse basado en la misma `templateSessionId`: eso es válido y no permite fusionarlos ni sobrescribir uno con otro.

## Procedimiento para una futura importación

Esta sección describe lo que debe verificar quien haga la transferencia. **El conversor incluido no ejecuta estos pasos ni produce solicitudes de escritura a ciegas.**

1. **Confirmar la petición y validar el JSON.** Una petición de analizar un entrenamiento no autoriza modificar la hoja. Una petición expresa de registrarlo sí define la operación. Mantener el archivo original como registro de origen.
2. **Leer el libro actual.** Comprobar que coincide con `source.spreadsheetId` y leer la estructura, las fórmulas y el estado de las sesiones candidatas en la pestaña `Entrenamientos`. Comparar la versión del plan con la rutina vigente; una copia antigua exige revisar diferencias.
3. **Comprobar duplicados por ID de entrenamiento.** La identidad es `workout.id`, independientemente de la plantilla de origen. Si ya existe una confirmación de ese ID, verificar que el contenido y las celdas corresponden. Si el contenido difiere, resolver el conflicto antes de escribir.
4. **Asignar una sesión verdaderamente pendiente.** Coincidir por rutina y por cada combinación de ejercicio, lado y número de serie. Verificar también el tipo de carga y la unidad. Usar las filas reales de la sesión, porque una plantilla general puede diferir de las rutinas ya preparadas en el libro. Nunca calcular el destino solamente con el ID de plantilla exportado.
5. **Proteger los datos existentes.** En la estructura actual, las columnas H, I, M, N y O de la sesión candidata deben estar vacías; un cero es un dato existente. G puede contener una carga sugerida. Una celda con fórmula no se considera vacía, aunque muestre una cadena vacía. Una sesión parcialmente registrada no se reutiliza automáticamente. Si faltan series, sobran series o cambió un ejercicio, resolver la correspondencia antes de registrar.
6. **Escribir solamente lo necesario y como valores literales.** En la estructura actual, G recibe la carga, H recibe repeticiones o segundos según el ejercicio, I recibe el RIR cuando exista y O recibe observaciones cuando corresponda. La fecha real se registra en A en la cabecera de la sesión. Verificar estos encabezados en la lectura actual antes de preparar cambios. No convertir RIR ausente en cero ni rellenar series omitidas. Conservar las columnas de técnica, dolor, descansos, fórmulas y referencias.
7. **Registrar la identidad sin añadir columnas.** Se puede usar un recibo en metadatos del libro, bajo una clave específica como `ENTRENADOR_LOCAL_V1`, que relacione el ID estable con la sesión de destino y el contenido importado. Si el conector permite una operación atómica, guardar recibo y celdas juntos. Si no se puede garantizar esa coordinación, explicitar la limitación y verificar cuidadosamente antes de reintentar.
8. **Leer de nuevo y confirmar.** Comprobar los valores guardados y el recibo. Si una llamada pierde la respuesta, consultar primero el estado actual: repetirla sin comprobarlo puede duplicar un entrenamiento. Informar cuáles se registraron, cuáles ya estaban y cuáles requieren aclaración. La app solo debe considerarlos importados después de esta confirmación.

La fecha, el ID de sesión o la similitud entre resultados por sí solos no demuestran que un entrenamiento ya se importó. El JSON y un recibo verificable permiten conservar esa relación sin alterar el diseño de la hoja.

## Pruebas del conversor

Los tests usan datos sintéticos, nunca entrenamientos reales:

```bash
python -m unittest discover -s tests -v
```

Cubren la validación de unidades y números, fechas reales, RIR vacío frente a cero, duplicados, series omitidas, protección de textos en CSV y conservación del archivo original. También comprueban la lectura del respaldo completo, el rechazo de envoltorios malformados y la separación entre resultados medidos, resúmenes históricos, borradores, revisiones e intervalos de descanso.
