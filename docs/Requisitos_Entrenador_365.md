# Requisitos de Entrenador 365

**Versión del documento:** 1.1  
**Fecha:** 26 de diciembre de 2026  
**Base revisada:** versión 2 del archivo HTML guardado y sus módulos de datos, secuencia, progreso y temporizadores.  
**Tipo:** especificación funcional y técnica de la aplicación personal con almacenamiento local.  
**Cambio de esta revisión:** se añade RF-33, reiniciar el tiempo total de entrenamiento. Es un requisito pendiente de implementación en el HTML revisado.

## 1. Objetivo del producto

Facilitar que una persona sostenga su entrenamiento: saber qué rutina sigue, recibir una guía de los ejercicios, registrar lo que hizo, controlar sus descansos y consultar su progreso. La continuidad debe depender de entrenamientos realmente registrados, aunque la persona no entrene todos los días.

El historial debe poder recuperarse desde un archivo propio aunque se pierda el almacenamiento del navegador. Google Sheets es el origen del plan y un destino posible para una importación posterior; el funcionamiento diario de esta versión utiliza una copia local.

### Resultados esperados

- Iniciar una rutina con todos sus ejercicios y series cargados.
- Reanudar una sesión incompleta con sus resultados.
- Poder reiniciar el reloj de la sesión cuando el entrenamiento real comience después de haber abierto la rutina, conservando lo registrado (RF-33).
- Conocer el siguiente paso sin depender de lunes, martes u otras fechas previstas.
- Mantener los entrenamientos anteriores al actualizar el plan o la app.
- Guardar los datos en el navegador y respaldarlos en JSON, manualmente o en una carpeta autorizada.
- Disponer de revisiones opcionales de progreso basadas en sesiones contabilizadas.
- Ayudar a mantener entrenamientos de aproximadamente 60 minutos mediante un reloj y un aviso. La versión actual no garantiza que toda rutina se complete dentro de ese tiempo.

## 2. Usuario y alcance

La versión base está dirigida a una sola persona que usa la app desde su computador, teléfono o tableta. No incluye perfiles múltiples ni una base de datos compartida. El usuario puede alternar dispositivos mediante exportación e importación de respaldos; no existe sincronización automática entre ellos.

El HTML descargado debe funcionar sin instalación de paquetes y sin iniciar sesión en Google. La autenticación que pueda exigir una publicación privada corresponde al alojamiento, no al archivo local.

Se preserva el plan actual, con el ciclo **Superior A → Inferior A → Superior B → Inferior B**. El plan y sus versiones son datos: actualizar sus ejercicios no debe modificar retrospectivamente los resultados de entrenamientos anteriores.

## 3. Requisitos funcionales

### 3.1. Plan y recomendación

| ID | Requisito | Criterio de aceptación |
| --- | --- | --- |
| RF-01 | Cargar un plan local con rutinas, ejercicios, series, objetivos, cargas sugeridas, descansos y técnica. | Al elegir una rutina aparecen todos sus ejercicios y registros previstos sin agregarlos manualmente. Un plan inválido informa el problema y no inicia una sesión incompleta. |
| RF-02 | Calcular la próxima rutina desde el historial de sesiones válidas del ciclo. | Guardar Superior A completo propone Inferior A. Dejar pasar varios días conserva el mismo paso. La recomendación se recalcula al recuperar datos. |
| RF-03 | Mostrar el último entrenamiento relevante, el motivo de la recomendación y los siguientes pasos del ciclo. | El inicio permite comprender qué sigue y por qué, con el nombre y la fecha del último registro disponible. |
| RF-04 | Permitir elegir otra rutina manualmente. | El usuario puede iniciar una rutina diferente de la recomendada; después de guardarla, la siguiente recomendación utiliza lo que realmente realizó. |
| RF-05 | Conservar el historial incluido desde Sheets y distinguirlo del historial local pendiente de trasladar. | Los resúmenes de Sheets pueden orientar la secuencia, pero no se exportan como entrenamientos nuevos ni se rellenan con series inventadas. Las rutinas antiguas fuera del ciclo actual permanecen como referencia. |

### 3.2. Sesión y registro de series

| ID | Requisito | Criterio de aceptación |
| --- | --- | --- |
| RF-06 | Crear una sesión con identidad propia y una copia del plan utilizado. | Dos entrenamientos de una misma rutina tienen IDs diferentes. La sesión conserva sus ejercicios y referencias aunque después se importe otro plan. |
| RF-07 | Conservar y recuperar un borrador. | Después de recargar, el mismo almacenamiento ofrece continuar con los resultados registrados. El borrador también puede incluirse en un respaldo completo. |
| RF-08 | Guiar el recorrido del entrenamiento. | Se muestra ejercicio actual, posición, series previstas, progreso y navegación entre ejercicios. Consultar la técnica o el resumen no borra lo registrado. |
| RF-09 | Ofrecer una referencia visual y técnica por ejercicio. | Pulsar la ilustración orientativa abre las instrucciones disponibles y permite visitar el enlace externo. Se muestran preparación, ejecución, comprobaciones y adaptaciones cuando constan en el plan. |
| RF-10 | Registrar resultados reales por serie. | Cada registro admite carga externa, repeticiones o segundos, RIR opcional y notas. El número de series realizadas se calcula a partir de los registros completados, distinguiendo los lados. |
| RF-11 | Mantener explícitas las unidades y el tipo de carga. | La pantalla y el JSON distinguen peso total, peso por mancuerna, una sola mancuerna y peso corporal. Las series unilaterales distinguen izquierda y derecha. |
| RF-12 | Permitir resultados fuera del rango objetivo sin tratarlos como errores por ese motivo. | Si el objetivo es 8–12 repeticiones y se realizan 14, pueden registrarse 14. Los objetivos son una indicación del plan, no un tope para guardar el resultado. |
| RF-13 | Permitir editar una serie del borrador u omitir un registro previsto. | Una serie omitida permanece identificada como no realizada; no se transforma en una serie con cero repeticiones. Una sesión guardada se consulta sin reescribir sus resultados. |

El registro actual parte de las series del plan. Agregar series adicionales con un botón o editar libremente una rutina dentro de la interfaz son ampliaciones posteriores; no deben suponerse incluidas por la expresión «registrar cuántas series hice».

### 3.3. Calentamiento, descansos y duración

| ID | Requisito | Criterio de aceptación |
| --- | --- | --- |
| RF-14 | Ofrecer el calentamiento previsto y un control de duración de sesión. | Se pueden temporizar 6 u 8 minutos de calentamiento o indicar que ya se realizó. El reloj de sesión muestra el tiempo transcurrido y avisa al alcanzar 60 minutos. |
| RF-15 | Iniciar el temporizador de descanso al registrar una serie. | Se utiliza el descanso programado para esa serie. Se puede pausar, continuar, añadir 15 segundos, reiniciar o terminar antes. |
| RF-16 | Conservar los intervalos medidos por el temporizador. | Cada intervalo registra la serie asociada cuando existe, duración inicial, objetivo tras ampliaciones, inicio, fin, segundos activos, segundos pausados y motivo de cierre. |
| RF-17 | Mantener una medida coherente si la pestaña vuelve de segundo plano. | Si el temporizador ya venció, el intervalo termina en su vencimiento. No se cuenta como descanso toda la demora hasta volver a abrir la pestaña. Los calentamientos y temporizadores antiguos sin metadatos no generan descansos retrospectivos. |

El registro de descanso representa el uso del temporizador. No verifica cuánto descansó físicamente la persona ni cuándo comenzó a ejecutar la siguiente serie. El reloj de sesión mide tiempo transcurrido desde su base de cómputo hasta la finalización; incluye descansos y no es una medida exclusiva de tiempo haciendo ejercicio. En la versión actual la base es el inicio de la sesión. RF-33 define cómo reiniciarla cuando la persona empieza a entrenar después de haber abierto la rutina.

### 3.4. Finalización e historial

| ID | Requisito | Criterio de aceptación |
| --- | --- | --- |
| RF-18 | Mostrar un resumen antes de guardar y conservar la fecha real de realización. | El resumen contiene rutina, duración, ejercicios y series realizados. El usuario puede revisar la fecha y volver al borrador antes del guardado. |
| RF-19 | Guardar sesiones completas y parciales con una regla explícita de avance. | Una sesión completa avanza al guardarse. Si es parcial, el usuario elige contarla para avanzar o mantener esa rutina como siguiente. Guardar sin ninguna serie realizada no produce un entrenamiento. |
| RF-20 | Ofrecer un historial de consulta con exportación individual. | Se puede abrir una sesión guardada y consultar sus resultados, decisión de avance e intervalos de descanso disponibles. Exportarla mantiene su mismo ID. |
| RF-21 | Proteger el borrador al descartarlo. | Se presenta una acción explícita de respaldo y descarte. Iniciar una descarga no se describe como confirmación de que el archivo quedó guardado en una ubicación concreta. |

### 3.5. Archivos, recuperación y Google Sheets

| ID | Requisito | Criterio de aceptación |
| --- | --- | --- |
| RF-22 | Descargar un respaldo completo de la aplicación. | El JSON incluye plan, historial de referencia, sesiones locales, borrador, decisiones sobre sesiones parciales y progreso. Debe permitir reconstruir la recomendación. |
| RF-23 | Importar y combinar respaldos compatibles sin duplicar ni sobrescribir silenciosamente. | Importar dos veces el mismo registro mantiene una sola copia. Un ID con resultados diferentes detiene la combinación y conserva los datos anteriores. |
| RF-24 | Permitir conectar una carpeta elegida por el usuario en un navegador compatible. | La app solicita acceso, lee y valida el archivo completo existente y combina sus registros antes de escribir. Con la página abierta guarda los cambios en esa carpeta y permite desconectarla. |
| RF-25 | Comunicar por separado el resultado del guardado local y del guardado en carpeta. | La interfaz distingue navegador guardado, carpeta pendiente, guardando, guardado completo, fallo del archivo principal y fallo de vistas de consulta. Un fallo no aparece como un guardado exitoso. |
| RF-26 | Actualizar el plan mediante un JSON compatible conservando los resultados existentes. | Cambiar el plan no altera las sesiones terminadas ni la copia del plan utilizada por el borrador. Se mantiene la referencia a la versión del plan. |
| RF-27 | Facilitar el traslado posterior de resultados a Sheets mediante archivos. | Se exportan entrenamientos individuales o respaldos. El conversor opcional produce CSV con resultados medidos; no convierte revisiones, descansos, borradores o resúmenes históricos en entrenamientos nuevos. La app no escribe automáticamente en Sheets. |

### 3.6. Progreso y actividad diaria

| ID | Requisito | Criterio de aceptación |
| --- | --- | --- |
| RF-28 | Ofrecer una referencia inicial y revisiones opcionales por número de sesiones. | Se puede elegir revisar cada 4, 8 o 12 sesiones contabilizadas, con 8 como valor inicial. El aviso depende de sesiones que avanzan el ciclo, no de días transcurridos. |
| RF-29 | Registrar medidas y percepción de progreso. | Una revisión admite fecha, peso corporal en kg, cintura en cm, energía de 1 a 5 y notas. Basta con al menos un dato o una nota; los campos sin registrar permanecen ausentes. |
| RF-30 | Mostrar comparaciones de medidas y series equivalentes. | Las medidas se comparan entre las dos últimas revisiones cuando ambas contienen el dato. Las series se comparan por ejercicio, lado, número, unidad, tipo de carga y origen; se presentan ambas cargas y los RIR disponibles. |
| RF-31 | Registrar un descanso o una caminata como actividad independiente. | Se guardan fecha, tipo, minutos opcionales y notas. La actividad no añade un entrenamiento de fuerza ni cambia la próxima rutina o el contador para revisión. |
| RF-32 | Permitir ajustes opcionales de sonido y pantalla encendida. | El usuario puede activar o desactivar el aviso al finalizar y solicitar mantener la pantalla encendida si el navegador lo permite. Las restricciones del navegador no impiden registrar la sesión. |

La revisión de progreso actual registra y compara información. No genera una sesión especial de evaluación física, no calcula automáticamente la composición corporal ni modifica las cargas del plan.

### 3.7. Reinicio del tiempo total de entrenamiento — nuevo requisito

| ID | Requisito | Criterio de aceptación |
| --- | --- | --- |
| RF-33 | Permitir reiniciar el tiempo total de entrenamiento durante una sesión en curso y todavía sin guardar. | Al pulsar **Reiniciar tiempo de entrenamiento**, el contador vuelve a **00:00** y empieza a contar desde ese instante. Se conserva la misma sesión y sus resultados; el descanso en curso no se modifica. La nueva base se conserva en el borrador y el respaldo y se utiliza para el resumen, la duración guardada y el aviso de 60 minutos. |

**Motivo:** abrir la rutina no implica haber comenzado a entrenar físicamente. El usuario puede necesitar preparar las mancuernas, consultar ejercicios o atender otra cosa antes de empezar.

**Comportamiento definido:**

- Mostrar la acción junto al reloj total mientras la sesión siga en curso. Si se está revisando el resumen, primero se vuelve a la sesión para reiniciar el reloj.
- Usar la hora del reinicio como nueva base de cálculo y continuar la cuenta inmediatamente desde cero.
- Conservar el identificador, la rutina, las series realizadas y omitidas, cargas, repeticiones, segundos, RIR, notas y posición dentro del entrenamiento.
- Mantener el temporizador de descanso, su vencimiento, pausas y registros anteriores. Los descansos medidos antes del reinicio se conservan como tales, aunque queden fuera de la nueva duración total.
- Recalcular el aviso de una hora y la duración mostrada en el resumen desde esa nueva base. Si había transcurrido una hora antes del reinicio, el aviso vuelve a corresponder a una hora desde el nuevo inicio.
- Conservar por separado la apertura original y el inicio efectivo utilizado para medir la sesión. Cada reinicio posterior reemplaza la base de duración por su nuevo instante; no crea otro entrenamiento ni avanza la secuencia.
- Persistir la nueva base al guardar el borrador y exportar el respaldo. Recargar o recuperar la sesión debe continuar contando desde ella, no volver al inicio original ni comenzar de cero otra vez.
- Aplicar el cambio sólo a la sesión en curso. Las sesiones ya guardadas conservan sus fechas, duraciones y resultados.

**Compatibilidad de datos propuesta:** incorporar un campo opcional `clockStartedAt` como base del reloj total, diferenciándolo del instante de apertura original. Al recuperar un borrador antiguo que no tenga ese campo, se utiliza su inicio existente. Los entrenamientos históricos no se recalculan retrospectivamente. La validación debe comprobar que la nueva base sea un instante válido y no posterior al final al guardar.

**Ejemplo de aceptación:** se abre la rutina a las 18:00, se reinicia el reloj al empezar a entrenar a las 18:10 y se termina a las 18:45. La duración registrada debe ser **35 minutos**, conservando la apertura original de las 18:00. La duración final excluye todo el tiempo previo al último reinicio, aunque se conserven resultados introducidos antes.

**Estado:** requisito especificado a partir de la corrección del usuario; aún no implementado en el HTML tomado como base de este documento.

## 4. Reglas de negocio

| ID | Regla |
| --- | --- |
| RN-01 | La próxima rutina se calcula desde las sesiones válidas. El estado exportado es una referencia calculada, no una instrucción que prevalece sobre el historial. |
| RN-02 | Empezar un entrenamiento, consultar el resumen, exportar un archivo, descansar o revisar progreso no avanza por sí solo la secuencia. |
| RN-03 | La fecha de realización ordena el historial; la hora de finalización permite ordenar registros del mismo día cuando existe. No se inventan horas para resúmenes que sólo tienen fecha. |
| RN-04 | Una sesión parcial sólo cuenta para avanzar si existe una decisión explícita. Los resultados se conservan tanto si se decide avanzar como si se mantiene la rutina. |
| RN-05 | Se necesitan resultados positivos para las series realizadas. El peso corporal se representa con cero kg de carga externa; un resultado ausente no se transforma en cero. |
| RN-06 | Las series por tiempo utilizan segundos. En la plancha lateral se registra la duración; el RIR no se utiliza en esos registros. |
| RN-07 | Dos series por lado equivalen a cuatro registros laterales. El número de registros debe mostrarse de manera que no se confunda con cuatro series para cada lado. |
| RN-08 | El ID de la plantilla identifica el plan, no una sesión realizada. Dos entrenamientos distintos pueden utilizar la misma plantilla y tener resultados iguales sin ser duplicados. |
| RN-09 | Los duplicados entre Sheets y el historial local requieren una identidad o vínculo explícito. Coincidir en fecha o rutina no basta para eliminar un registro. |
| RN-10 | Los registros terminados son históricos. Importar una variante contradictoria del mismo ID produce un conflicto, no una corrección automática. |
| RN-11 | Las revisiones cuentan sólo sesiones que avanzan el ciclo después de la última revisión. Importar entrenamientos anteriores no debe disparar artificialmente un aviso pendiente. |
| RN-12 | La comparación presenta los datos registrados. Cambiar la carga no implica automáticamente haber mejorado; faltantes y resúmenes sin detalle no se convierten en resultados estimados. |
| RN-13 | Los archivos de diferentes libros de origen no se fusionan automáticamente en el respaldo completo. La recomendación sólo utiliza sesiones compatibles con el origen y el ciclo activos. |
| RN-14 | «Guardado en el navegador», «guardado en carpeta», «exportado» e «importado en Sheets» representan estados distintos. La app sólo confirma las operaciones que realmente ejecuta. |
| RN-15 | Reiniciar el reloj total sólo cambia la base de cálculo de la duración de la sesión en curso y su aviso de una hora. No crea otra sesión, no avanza la rutina y no modifica resultados, descansos ni entrenamientos guardados. |

## 5. Modelo de datos requerido

| Entidad | Datos principales |
| --- | --- |
| Plan | Esquema, versión, fecha de captura, origen y última modificación conocida, rutinas, orden del ciclo e historial de referencia. |
| Rutina | ID, nombre, descripción, plantilla de origen y ejercicios ordenados. |
| Ejercicio | ID o identidad de referencia, nombre, músculos, unidad, tipo de carga, rango objetivo, RIR objetivo, descanso, técnica y series previstas. |
| Serie prevista | ID, número, lado, carga sugerida y descanso programado. |
| Sesión | ID propio, rutina, fecha de realización, apertura original, inicio efectivo del reloj (RF-33), fin, duración calculada, origen y versión del plan, series realizadas y omitidas. |
| Resultado de serie | ID, ejercicio, número, lado, unidad, tipo de carga, peso, repeticiones o segundos, RIR opcional, nota y descanso programado cuando se conoce. |
| Borrador | Identidad de sesión, copia de la rutina, resultados parciales, ejercicio actual, base del reloj total (RF-33), estado del temporizador de descanso y estado de finalización. |
| Intervalo del temporizador | ID, serie asociada, inicio y fin, duración inicial, objetivo, tiempo activo, pausado y transcurrido, y motivo del cierre. |
| Revisión de progreso | ID, fecha de realización y creación, sesiones abarcadas, peso, cintura, energía y notas. |
| Actividad de descanso | ID, fecha de realización y creación, tipo descanso/caminata, minutos opcionales y notas. |
| Estado de continuidad | Decisiones de avance, marcas de exportación, borrador y próxima rutina calculada. |

Las fechas de realización se almacenan como `YYYY-MM-DD`; los instantes como fechas ISO 8601. La presentación de fechas de la app usa **America/Bogota**. La fecha de creación o importación no sustituye la fecha en que se realizó una actividad.

### 5.1. Organización de archivos

| Archivo | Responsabilidad |
| --- | --- |
| `entrenador-datos.json` | Respaldo completo y archivo de restauración. Incluye `schema`, `snapshotId`, `exportedAt`, `plan`, `store` y `derivedState`. |
| `rutinas.json` | Vista del plan. |
| `historial.json` | Vista de sesiones locales y resúmenes de Sheets, diferenciados. |
| `estado.json` | Vista del estado calculado, borrador, decisiones y marcas de exportación. |
| `progreso.json` | Vista de revisiones, frecuencia, descansos y caminatas. |

Las cuatro vistas se regeneran desde el respaldo completo y comparten su `snapshotId`. Editar o importar una vista individual no forma parte del contrato de restauración actual. La app guarda primero el archivo completo y después las vistas; los cinco archivos no se actualizan como una transacción única.

### 5.2. Compatibilidad y validación

Los formatos actuales son `entrenador.plan.v1` para planes, `entrenador365.store.v2` para almacenamiento, `entrenador365.data.v1` para el respaldo completo, `entrenador365.workout.v1` para una sesión y `entrenador365.backup.v1` para respaldos anteriores.

Se deben validar esquema, identidad, origen, fechas, unidades, números y duplicados antes de confirmar una importación. El lector actual admite archivos de hasta **20 MiB**; ese límite no garantiza que el navegador tenga espacio suficiente para guardarlos. Si falta espacio, se informa el problema y no se sustituye el historial anterior con una importación parcial.

Los formatos antiguos recuperan los campos que realmente contienen. La migración puede inicializar listas vacías y preferencias predeterminadas, pero no inventar tiempos de descanso, medidas corporales o entrenamientos omitidos.

## 6. Requisitos no funcionales

| ID | Requisito | Condición verificable |
| --- | --- | --- |
| RNF-01 | Portabilidad. | El archivo HTML contiene el código y el plan necesarios para el flujo principal; no requiere instalar dependencias para entrenar. |
| RNF-02 | Funcionamiento sin conexión del archivo descargado. | Iniciar, registrar, consultar lo guardado y exportar datos no dependen de una llamada a un servidor. Las referencias externas y Sheets sí requieren conexión. |
| RNF-03 | Adaptación a dispositivos. | La interfaz debe ser usable en móvil y escritorio, con controles legibles, campos identificados y sin depender de pasar el mouse para acciones esenciales. |
| RNF-04 | Accesibilidad básica. | Los controles deben tener nombres comprensibles, uso por teclado, foco visible y mensajes de error asociados al flujo correspondiente. Una certificación formal de accesibilidad requeriría una auditoría adicional. |
| RNF-05 | Integridad y recuperación. | Guardados e importaciones mantienen identidades estables. No se indica éxito si falla la persistencia. La app permite descargar una copia de los datos disponibles antes de cerrar. |
| RNF-06 | Privacidad del almacenamiento. | Los resultados permanecen en el navegador y en los archivos que el usuario guarda. No se implementa envío automático de entrenamientos a un servidor. Los JSON son legibles y no tienen cifrado propio. |
| RNF-07 | Permisos explícitos de carpeta. | El acceso comienza con una acción del usuario y se limita a la carpeta seleccionada. Sin esa capacidad, permanece el flujo de descarga e importación. |
| RNF-08 | Compatibilidad del dato. | Cambiar la versión de la app no debe eliminar entrenamientos compatibles. Las versiones desconocidas o contradictorias deben rechazarse con un mensaje útil. |
| RNF-09 | Protección frente a contenido importado. | El contenido de notas y nombres debe tratarse como texto; los enlaces y las estructuras importadas deben validarse antes de utilizarse. |
| RNF-10 | Claridad de unidades y estados. | Se muestran kg totales o por mancuerna, repeticiones o segundos, lateralidad, borrador, sesión guardada y estado real del respaldo. |
| RNF-11 | Comportamiento verificable. | La secuencia, fusión de respaldos, revisiones y temporizadores deben poder probarse con datos sintéticos sin escribir en Sheets ni alterar registros reales. |

## 7. Requisitos técnicos mínimos

### Para utilizar la app

- Navegador con JavaScript habilitado y soporte para almacenamiento local y lectura/descarga de archivos.
- Espacio disponible para el historial en ese navegador o un respaldo exportado si la persistencia falla.
- Para guardar directamente en carpeta: capacidad `showDirectoryPicker` y permiso de lectura/escritura sobre la carpeta seleccionada. La app debe detectar esta función, no asumir que existe.
- Conexión a internet para abrir demostraciones externas, visitar Sheets o cargar inicialmente una publicación alojada. El HTML descargado conserva el flujo principal sin conexión.
- Python 3.10 o posterior únicamente si se utiliza el conversor opcional a CSV; no es necesario para entrenar ni para exportar/importar JSON en la app.

### Para mantener la implementación actual

La base es HTML, CSS y JavaScript, con `localStorage` y archivos JSON. No requiere un backend propio para su alcance local. Los módulos separan secuencia, respaldo/fusión, progreso y registro de temporizadores. El HTML de entrega incluye esos módulos para conservar la ejecución en un único archivo.

El guardado en carpeta requiere elegirla otra vez al abrir una nueva sesión de la app. Los permisos pueden solicitarse nuevamente. La escritura automática ocurre con la página abierta; no es una tarea de fondo que continúe con el navegador cerrado.

El sonido y mantener la pantalla encendida son capacidades opcionales. No se garantiza una alarma con el teléfono bloqueado o el navegador cerrado. La aplicación alojada no debe presentarse como una PWA con instalación y disponibilidad sin conexión garantizadas: esa capacidad no está implementada en esta versión.

## 8. Pantallas y flujo principal

| Vista | Contenido esencial |
| --- | --- |
| Inicio | Último entrenamiento, próxima rutina y explicación, próximos pasos, continuar borrador, inicio de sesión, descanso/caminata y aviso de progreso. |
| Entrenamiento | Ejercicio actual, ilustración, técnica, series, unidades, resultados, reloj total con acción de reinicio (RF-33), temporizador de descanso y recorrido. |
| Técnica | Indicaciones del ejercicio y enlace externo disponible. |
| Resumen | Fecha, duración, resultados, series omitidas, decisión para una sesión parcial y confirmación de guardado. |
| Historial | Sesiones locales consultables, resultados, descansos medidos, exportación y resúmenes de Sheets diferenciados. |
| Mis datos | Estado de persistencia, conectar/desconectar carpeta, guardar ahora, descargar copia completa e importar. |
| Progreso | Frecuencia de revisión, medidas, energía, notas, comparaciones y actividades de descanso. |
| Ajustes | Sonido y solicitud de mantener la pantalla encendida. |

Flujo habitual: abrir la app, recuperar los datos disponibles, consultar la recomendación o retomar el borrador, iniciar la rutina, registrar series con descansos, revisar el resumen, guardar y comprobar el respaldo. La siguiente sesión vuelve a calcularse desde el historial guardado.

## 9. Criterios de aceptación de extremo a extremo

| Caso | Resultado esperado |
| --- | --- |
| Se guarda Superior A completo y se vuelve a abrir días después. | Se propone Inferior A y no se crean entrenamientos ficticios para los días transcurridos. |
| Se guarda una sesión parcial y se elige mantener la rutina. | El historial conserva sus resultados y la misma rutina permanece como siguiente. |
| Se guarda una sesión parcial y se elige avanzar. | Se conserva la decisión y se propone el paso posterior del ciclo. |
| Se recarga durante una sesión. | Se puede retomar el borrador con los resultados y el estado del temporizador disponibles. |
| Se abre la rutina antes de empezar y luego se reinicia el reloj total. | Vuelve a 00:00; resumen y duración guardada se calculan desde el reinicio, conservando la apertura original. |
| Se reinicia el reloj después de registrar una serie y con un descanso activo. | La serie, sus datos, el ID de sesión y el temporizador de descanso permanecen iguales. Sólo cambia la base del reloj total. |
| Se reinicia el reloj, se recarga o se recupera el respaldo y se continúa. | El contador usa la última base guardada y el aviso de 60 minutos se calcula a partir de ella. |
| Se recupera un borrador antiguo o se consulta una sesión ya guardada. | El borrador sin nueva base mantiene el inicio anterior; las sesiones terminadas no cambian su duración ni habilitan un reinicio retrospectivo. |
| Se exporta la copia completa y se importa en un navegador vacío. | Se recuperan plan, historial, revisiones, actividades, borrador compatible y la siguiente rutina recalculada. |
| Se importa dos veces el mismo respaldo. | No se duplican entrenamientos, revisiones ni actividades. |
| Un archivo contiene un entrenamiento con el mismo ID y resultados diferentes. | Se informa el conflicto y se mantiene el historial previo. |
| No hay espacio para confirmar una importación. | No se confirma el guardado ni se sustituye el plan y el historial parcialmente. |
| Se conecta una carpeta con un respaldo válido más reciente. | Se lee y combina antes de escribir; las sesiones existentes en esa carpeta se conservan. |
| El respaldo de la carpeta cambia fuera de la app antes del siguiente guardado. | Se detiene la escritura y se indica que hay que reconectar y revisar los cambios. |
| Se guarda el archivo completo, pero falla una vista separada. | Se comunica que la copia completa existe y se identifica la vista que falta actualizar. |
| Un temporizador de 90 segundos vence mientras la pestaña está inactiva. | Se registra su vencimiento, sin convertir toda la ausencia en tiempo de descanso. |
| Se registra una caminata o una revisión. | Se conserva la próxima rutina de fuerza y no se añade una sesión de entrenamiento. |
| Se contabilizan ocho sesiones posteriores a una revisión con frecuencia ocho. | Aparece el aviso de nueva revisión; importar una sesión anterior no altera ese conteo. |
| Se registran 25 segundos de plancha y 14 repeticiones para un objetivo 8–12. | La plancha conserva segundos y la otra serie conserva las 14 repeticiones reales. |
| Se modifica el plan mediante importación. | Los resultados y la copia del plan de los entrenamientos anteriores permanecen sin reescritura. |
| Se descarga un JSON o se convierte a CSV. | No se presentan los resultados como ya importados en Google Sheets. |

## 10. Límites actuales y posibles ampliaciones

Esta sección distingue el comportamiento disponible de capacidades que necesitarían trabajo adicional. Las ampliaciones no se consideran implementadas ni se activan por este documento.

| Tema | Alcance actual | Ampliación posible |
| --- | --- | --- |
| Inicio efectivo del entrenamiento | El reloj total comienza al iniciar la sesión; no dispone de reinicio independiente. | Implementar RF-33 para reiniciar el reloj sin borrar resultados ni modificar los descansos. |
| Duración máxima | Reloj y aviso a los 60 minutos. | Estimar duración del plan y adaptar volumen para cumplir un presupuesto de tiempo. |
| Series y rutinas | Registros previstos en el plan; actualización mediante JSON. | Añadir series extra y editar rutinas desde la interfaz. |
| Progresión de cargas | Comparaciones de datos registrados. | Recomendaciones explicables de peso o repeticiones que el usuario revise antes de aplicar. |
| Evaluación periódica | Medidas, sensaciones, notas y comparación de series. | Una sesión específica de evaluación con un protocolo definido. |
| Medidas corporales | Peso, cintura, energía y notas. | Otros perímetros con definiciones y procedimientos consistentes. |
| Técnica | Ilustración estática, instrucciones y enlaces. | Demostraciones integradas o evaluación por otra herramienta con un alcance definido. |
| Sheets | Origen copiado y traslado posterior por archivos. | Integración autenticada y sincronización con controles de duplicados y conflictos. |
| Varios dispositivos | Exportar e importar respaldos. | Sincronización automática con cuenta y almacenamiento compartido. |
| Uso sin conexión desde una URL | Flujo local en el HTML descargado. | PWA con caché e instalación verificadas por dispositivo. |
| Conflictos y concurrencia | Detección y detención; un escritor por instancia. | Resolución interactiva y coordinación de varios escritores. |

## 11. Fuentes y trazabilidad

La especificación se deriva de las solicitudes de esta conversación y de la revisión del código vigente: interfaz HTML, guía de uso, guía de importación, motor de secuencia, módulo de respaldo, módulo de progreso, módulo de temporizadores y conversor. No prescribe cambios de ejercicios, cargas o alimentación.

Fuente guardada revisada: `Entrenador_365_Local.html`, versión de archivo 2, modificada el 26 de diciembre de 2026. Los módulos correspondientes están incluidos en el paquete de entrega y en el repositorio del proyecto. Los requisitos de esta especificación no implican una nueva edición de la app o de Google Sheets.
