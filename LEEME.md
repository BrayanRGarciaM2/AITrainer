# Entrenador 365 · tus rutinas y tu historial local

La aplicación contiene tu plan y conserva lo que registras: sesiones de fuerza, series, cargas, repeticiones o segundos, temporizadores, descansos, caminatas y revisiones de progreso. Calcula la siguiente rutina a partir de las sesiones realizadas, aunque pasen días sin entrenar.

El HTML funciona por sí solo, sin instalar paquetes. Esta entrega conserva la secuencia **Superior A → Inferior A → Superior B → Inferior B** y los ejercicios, pesos sugeridos y referencias del plan anterior.

## Empezar o actualizar

1. Antes de cambiar de archivo o navegador, abre la versión anterior y descarga su respaldo JSON si ya registraste entrenamientos allí.
2. Abre `Entrenador_365_Local.html`. Si el navegador conserva el almacenamiento de la versión anterior, la app recupera ese historial automáticamente.
3. En **Mis datos**, importa tu respaldo anterior o tu copia completa si hace falta. La importación reconoce los entrenamientos por su identificador: no duplica una copia idéntica y se detiene si el mismo registro tiene resultados diferentes.
4. Elige una de las dos formas de conservar los datos descritas abajo.
5. Revisa la rutina recomendada e inicia el entrenamiento. Al terminar, guarda la sesión; empezar un entrenamiento o exportar un archivo no hace avanzar la secuencia.

El HTML descargado y la versión alojada tienen almacenamientos distintos. La conexión a una carpeta o la importación del respaldo permite llevar tus datos de uno a otro. Los datos locales no se suben a un servidor al usar esta app.

## Opción A: conectar una carpeta

En un navegador que ofrezca esta función, abre **Mis datos → Conectar carpeta** y elige una carpeta dedicada, por ejemplo `Descargas/Entrenador365/datos`. El navegador te pedirá el permiso para leer y guardar allí. La app no puede elegir ni acceder por sí sola a la carpeta Descargas de tu computador.

Si hay una copia completa en la carpeta, la app la lee, comprueba y combina con el historial de ese navegador antes de guardar. Si la carpeta está vacía, crea los archivos. Si encuentra datos incompatibles, un respaldo corrupto o archivos de consulta sin la copia completa, se detiene y muestra el problema. No cambies manualmente los archivos mientras la app los esté usando.

Después de conectar, la app guarda los cambios en el navegador y programa su copia a los archivos de esa carpeta. Revisa el estado en **Mis datos** antes de cerrar: **guardado en el navegador** y **guardado en la carpeta** son estados diferentes. El respaldo completo se escribe primero; los otros cuatro archivos son vistas de consulta que se actualizan después. Si falla una vista, la app lo informa y el respaldo completo sigue siendo el archivo para restaurar.

Al volver a abrir la app, vuelve a conectar la misma carpeta. La conexión no permanece activa cuando la página está cerrada. Los permisos y la disponibilidad dependen del navegador; Chrome y Edge suelen ofrecer la función. Si no aparece o no está permitida, utiliza la opción B.

No abras simultáneamente dos copias de la app para escribir en la misma carpeta. La app detecta cambios externos al respaldo antes de escribir y pide reconectar; no es un sistema de sincronización entre múltiples usuarios o dispositivos.

## Opción B: descargar e importar un JSON

En **Mis datos**, descarga la copia completa después de entrenar o registrar una revisión. Ese archivo reúne el plan, el historial, el borrador y la información de progreso. Guárdalo donde prefieras; para restaurar todo, usa **Importar JSON**.

Esta opción funciona sin conceder acceso a una carpeta. El navegador puede añadir un número al nombre de descargas repetidas; conserva la copia más reciente. Las descargas no se sobrescriben automáticamente y la app no puede confirmar dónde las guardó tu navegador.

Los respaldos antiguos de tipo `entrenador365.backup.v1` y los entrenamientos individuales `entrenador365.workout.v1` siguen siendo compatibles. Importan los datos que contienen; no pueden recuperar mediciones o descansos que la versión anterior no registraba.

## Qué guarda cada archivo

| Archivo | Contenido | Uso |
| --- | --- | --- |
| `entrenador-datos.json` | Plan completo, historial de referencia de Sheets, sesiones locales, borrador, decisiones de secuencia, progreso y estado calculado | **Copia completa que debes conservar e importar** |
| `rutinas.json` | Ejercicios, series objetivo, pesos sugeridos, descansos, técnica y origen del plan | Consulta del plan |
| `historial.json` | Entrenamientos guardados, resultados por serie y temporizadores; resúmenes de sesiones antiguas en un apartado distinto | Consulta de lo realizado |
| `estado.json` | Próxima rutina calculada, último entrenamiento, borrador y decisiones sobre sesiones parciales | Consulta del estado; la app vuelve a calcularlo al abrir |
| `progreso.json` | Revisiones con medidas opcionales, frecuencia del aviso, descansos y caminatas | Consulta de progreso y actividades |

Los archivos separados son vistas del respaldo completo: **se importa la copia completa**, no cada vista por separado. No son cinco bases de datos que tengas que mantener a mano. Su identificador de instantánea permite reconocer si pertenecen al mismo guardado.

El repositorio incluye un plan de demostración sin historial. Guarda tus respaldos privados en una carpeta distinta del proyecto.

## Cómo sabe qué entrenamiento sigue

La app sigue el ciclo continuo **Superior A → Inferior A → Superior B → Inferior B → Superior A**. Las fechas ordenan lo que hiciste; no asignan entrenamientos a los días de la semana. Si pasan varios días sin entrenar, se conserva el siguiente paso y no se acumula una deuda de sesiones.

Una sesión completa avanza al guardarla. Al guardar una sesión parcial, eliges si cuenta para avanzar o si prefieres mantener esa rutina como siguiente. En ambos casos se conservan sus resultados. Si existe un borrador abierto, la app ofrece retomarlo.

Descansar, caminar o completar una revisión de progreso no cambia el siguiente entrenamiento de fuerza. También puedes elegir otra rutina manualmente; la secuencia posterior sigue lo que realmente guardaste. La recomendación indica el orden, no obliga a entrenar fuerza todos los días.

Sin historial, el ciclo empieza en Superior A. Los entrenamientos compatibles que guardes o importes actualizan la recomendación.

## Durante el entrenamiento

Cada rutina carga sus ejercicios, series, pesos sugeridos y descansos. Toca la vista del ejercicio para consultar las indicaciones y abrir su referencia de técnica. Los enlaces externos requieren internet; el registro local funciona sin esa conexión.

Registra las repeticiones realizadas, incluso si superan el rango del plan. La app distingue peso total, peso por mancuerna y una sola mancuerna. En la plancha lateral registra **segundos**. Las series unilaterales separan cada lado y el RIR es opcional.

El temporizador comienza al registrar una serie. Puedes pausarlo, añadir tiempo, reiniciarlo o terminar antes. Las sesiones nuevas guardan el descanso programado y los intervalos **medidos por el temporizador**, diferenciando tiempo de cuenta atrás y tiempo en pausa. Si el navegador se reactiva después de que haya vencido, el intervalo termina en su hora de vencimiento, no en la hora de reapertura.

Ese registro no demuestra cuánto descansaste fisiológicamente ni cuándo empezaste a ejecutar la siguiente serie. Tampoco rellena descansos que no se midieron en sesiones antiguas. El calentamiento se mantiene separado de estos intervalos.

## Revisar progreso sin depender del calendario

Puedes registrar un punto de partida opcional. Después, la app recuerda una revisión cada **8 sesiones de fuerza contabilizadas**, con opciones de **4, 8 o 12**. Es una frecuencia organizativa ajustable, no un intervalo clínico ni una condición para poder entrenar.

En una revisión puedes guardar peso corporal, perímetro de cintura, energía percibida de 1 a 5 y notas. No hace falta completar todo; basta con un dato o una nota. No se precargan medidas antiguas como si fueran actuales. El registro de descanso o caminata permite indicar fecha, minutos opcionales y notas sin avanzar la fuerza.

Cuando existen dos registros locales del mismo ejercicio, lado, tipo de carga, unidad y número de serie, se muestran juntos los resultados y sus diferencias. A igual carga puedes comparar repeticiones o segundos junto con el RIR registrado. Si cambia la carga, se presentan ambos resultados sin etiquetar automáticamente una mejora. Los resúmenes iniciales de Sheets no aportan los detalles necesarios para esa comparación.

Las revisiones no exigen pruebas máximas, no cambian los pesos del plan y no deducen ganancia muscular o pérdida de grasa a partir de una sola medida. El conteo depende de entrenamientos que avanzan el ciclo; las sesiones parciales que decidiste no contar, los borradores y las actividades de descanso no adelantan el aviso. Importar sesiones anteriores a tu última revisión no crea un aviso falso.

## Pasar los resultados a Google Sheets

Si decides trasladar resultados a una hoja privada, revisa primero los identificadores para evitar duplicados. Mantén tus archivos personales fuera de GitHub.

La app guarda localmente: descargar o guardar un JSON **no equivale a haberlo importado a Sheets**. La copia del plan tampoco se actualiza en vivo con la hoja. La preparación y las pruebas de esta versión no han modificado Google Sheets.

El paquete incluye un conversor Python a CSV para revisar los resultados o preparar una importación manual. Consulta `IMPORTAR_A_SHEETS.md`. El CSV no tiene la misma distribución que las sesiones del libro y no debe pegarse encima del historial sin revisar el destino.

## Archivos técnicos

El HTML incluye los módulos necesarios para funcionar solo. Los archivos `progression-engine.js`, `local-data.js`, `progress-reviews.js` y `rest-log.js` se incluyen también por separado para mantenimiento. `plan.json` documenta el plan de origen, `tests/` contiene las comprobaciones y `convertir_entrenamiento.py` convierte registros utilizando únicamente Python 3.

El guardado del navegador puede perderse al borrar sus datos o usar navegación privada. Una copia completa guardada en tu carpeta o descargada permite reconstruir el estado aunque el almacenamiento del navegador ya no exista. Elige una carpeta propia y conserva ese respaldo.
