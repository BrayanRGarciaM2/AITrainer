# Historias de usuario de Entrenador 365

Cada HU conserva el número del caso de uso. La situación inicial se refiere a la versión de partida. El tablero de GitHub refleja el avance posterior.

## HU-01 · Consultar la próxima rutina

Como persona que entrena, quiero saber qué rutina sigue y por qué para retomar el ciclo aunque hayan pasado varios días.

### Criterios de aceptación

- [ ] Después de guardar Superior A completa, se recomienda Inferior A aunque pasen días.
- [ ] Se muestra el último registro, el motivo de la sugerencia y los pasos siguientes.
- [ ] Al importar un respaldo se recalcula la recomendación con los registros compatibles.

### Trazabilidad

- Área · Preparación de la sesión
- Caso de uso · CU-01
- Requisitos · RF-02, RF-03, RF-05
- Situación inicial · Por validar en el prototipo

## HU-02 · Iniciar una rutina

Como persona que entrena, quiero abrir una rutina con todos sus ejercicios cargados para empezar a entrenar sin preparar cada serie a mano.

### Criterios de aceptación

- [ ] Al elegir una rutina aparecen todos sus ejercicios y registros previstos sin agregarlos manualmente.
- [ ] Un plan inválido informa el problema y no inicia una sesión incompleta.
- [ ] Dos entrenamientos de una misma rutina tienen IDs diferentes.
- [ ] La sesión conserva sus ejercicios y referencias aunque después se importe otro plan.

### Trazabilidad

- Área · Preparación de la sesión
- Caso de uso · CU-02
- Requisitos · RF-01, RF-06
- Situación inicial · Por validar en el prototipo

## HU-03 · Elegir otra rutina

Como persona que entrena, quiero elegir una rutina distinta de la sugerida para adaptar la sesión de hoy sin perder la continuidad.

### Criterios de aceptación

- [ ] El usuario puede iniciar una rutina diferente de la recomendada; después de guardarla, la siguiente recomendación utiliza lo que realmente realizó.

### Trazabilidad

- Área · Preparación de la sesión
- Caso de uso · CU-03
- Requisitos · RF-04
- Situación inicial · Por validar en el prototipo

## HU-04 · Retomar un borrador

Como persona que entrena, quiero reanudar la sesión después de cerrar la página para continuar desde el ejercicio en que me quedé.

### Criterios de aceptación

- [ ] Después de recargar, el mismo almacenamiento ofrece continuar con los resultados registrados.
- [ ] El borrador también puede incluirse en un respaldo completo.

### Trazabilidad

- Área · Preparación de la sesión
- Caso de uso · CU-04
- Requisitos · RF-07
- Situación inicial · Por validar en el prototipo

## HU-05 · Respaldar y descartar el borrador

Como persona que entrena, quiero descargar una copia antes de descartar el borrador para conservar lo registrado y poder iniciar otra sesión.

### Criterios de aceptación

- [ ] Se presenta una acción explícita de respaldo y descarte.
- [ ] Iniciar una descarga no se describe como confirmación de que el archivo quedó guardado en una ubicación concreta.

### Trazabilidad

- Área · Preparación de la sesión
- Caso de uso · CU-05
- Requisitos · RF-21
- Situación inicial · Por validar en el prototipo

## HU-06 · Temporizar el calentamiento

Como persona que entrena, quiero temporizar el calentamiento o indicar que ya lo hice para pasar a las series de fuerza cuando esté listo.

### Criterios de aceptación

- [ ] Puedo iniciar una cuenta atrás de 6 u 8 minutos o elegir «Ya calenté».
- [ ] El calentamiento no genera series de fuerza ni intervalos de descanso.

### Trazabilidad

- Área · Preparación de la sesión
- Caso de uso · CU-06
- Requisitos · RF-14
- Situación inicial · Por validar en el prototipo

## HU-07 · Ajustar el sonido y la pantalla

Como persona que entrena, quiero controlar el sonido y la pantalla encendida para seguir los avisos sin desbloquear continuamente el dispositivo.

### Criterios de aceptación

- [ ] El usuario puede activar o desactivar el aviso al finalizar y solicitar mantener la pantalla encendida si el navegador lo permite.
- [ ] Las restricciones del navegador no impiden registrar la sesión.

### Trazabilidad

- Área · Preparación de la sesión
- Caso de uso · CU-07
- Requisitos · RF-32
- Situación inicial · Por validar en el prototipo

## HU-08 · Seguir la guía de ejercicios

Como persona que entrena, quiero recorrer los ejercicios y ver las series pendientes para saber dónde voy dentro de la sesión.

### Criterios de aceptación

- [ ] Se muestra ejercicio actual, posición, series previstas, progreso y navegación entre ejercicios.
- [ ] Consultar la técnica o el resumen no borra lo registrado.

### Trazabilidad

- Área · Ejercicios y tiempos
- Caso de uso · CU-08
- Requisitos · RF-08
- Situación inicial · Por validar en el prototipo

## HU-09 · Consultar la técnica

Como persona que entrena, quiero consultar las instrucciones del ejercicio actual para repasar la técnica sin perder mi registro.

### Criterios de aceptación

- [ ] Pulsar la ilustración orientativa abre las instrucciones disponibles y permite visitar el enlace externo.
- [ ] Se muestran preparación, ejecución, comprobaciones y adaptaciones cuando constan en el plan.

### Trazabilidad

- Área · Ejercicios y tiempos
- Caso de uso · CU-09
- Requisitos · RF-09
- Situación inicial · Por validar en el prototipo

## HU-10 · Registrar una serie

Como persona que entrena, quiero anotar la carga y el resultado real de cada serie para conservar un registro fiel de mi esfuerzo.

### Criterios de aceptación

- [ ] Se distingue carga total, por mancuerna, de una mancuerna o peso corporal, con el lado cuando corresponda.
- [ ] Para un objetivo de 8 a 12 repeticiones puedo registrar 14. Una plancha lateral admite segundos sin RIR.
- [ ] Se conservan las notas y el RIR opcional cuando procede. Confirmar una serie válida inicia el descanso programado.

### Trazabilidad

- Área · Ejercicios y tiempos
- Caso de uso · CU-10
- Requisitos · RF-10, RF-11, RF-12, RF-15
- Situación inicial · Por validar en el prototipo

## HU-11 · Editar u omitir una serie

Como persona que entrena, quiero corregir u omitir una serie del borrador para distinguir lo realizado de lo que dejé pendiente.

### Criterios de aceptación

- [ ] Una serie omitida permanece identificada como no realizada; no se transforma en una serie con cero repeticiones.
- [ ] Una sesión guardada se consulta sin reescribir sus resultados.

### Trazabilidad

- Área · Ejercicios y tiempos
- Caso de uso · CU-11
- Requisitos · RF-13
- Situación inicial · Por validar en el prototipo

## HU-12 · Controlar el descanso entre series

Como persona que entrena, quiero controlar el descanso entre series para ajustar la cuenta atrás y consultar después el tiempo medido.

### Criterios de aceptación

- [ ] Se utiliza el descanso programado para esa serie.
- [ ] Se puede pausar, continuar, añadir 15 segundos, reiniciar o terminar antes.
- [ ] Cada intervalo registra la serie asociada cuando existe, duración inicial, objetivo tras ampliaciones, inicio, fin, segundos activos, segundos pausados y motivo de cierre.
- [ ] Si el temporizador ya venció, el intervalo termina en su vencimiento.
- [ ] No se cuenta como descanso toda la demora hasta volver a abrir la pestaña.
- [ ] Los calentamientos y temporizadores antiguos sin metadatos no generan descansos retrospectivos.

### Trazabilidad

- Área · Ejercicios y tiempos
- Caso de uso · CU-12
- Requisitos · RF-15, RF-16, RF-17
- Situación inicial · Por validar en el prototipo

## HU-13 · Consultar el tiempo total

Como persona que entrena, quiero ver cuánto tiempo llevo entrenando para organizar la sesión alrededor de una hora.

### Criterios de aceptación

- [ ] El reloj muestra el tiempo transcurrido desde el inicio efectivo e incluye los descansos.
- [ ] A los 60 minutos aparece un aviso que permite continuar entrenando.

### Trazabilidad

- Área · Ejercicios y tiempos
- Caso de uso · CU-13
- Requisitos · RF-14
- Situación inicial · Por validar en el prototipo

## HU-14 · Reiniciar el reloj de la sesión

Como persona que entrena, quiero reiniciar el reloj al comenzar a entrenar para excluir la preparación previa sin borrar las series ni alterar los descansos.

### Criterios de aceptación

- [ ] Si abro a las 18:00, reinicio a las 18:10 y termino a las 18:45, el resumen y el historial muestran 35 minutos.
- [ ] El reloj vuelve a 00:00 sin alterar el identificador, la apertura original, la posición, las series o el descanso activo.
- [ ] El último reinicio se conserva al recuperar el borrador desde el navegador o el respaldo y recalcula el aviso de 60 minutos.
- [ ] La acción solo está disponible durante el entrenamiento activo. Las sesiones terminadas conservan su duración.

### Trazabilidad

- Área · Ejercicios y tiempos
- Caso de uso · CU-14
- Requisitos · RF-33
- Situación inicial · Por implementar

## HU-15 · Guardar el entrenamiento

Como persona que entrena, quiero guardar un entrenamiento completo o parcial para conservar los resultados y dar continuidad al ciclo.

### Criterios de aceptación

- [ ] Guardar requiere una serie realizada como mínimo y una fecha válida.
- [ ] Una sesión completa avanza al paso siguiente. Una parcial respeta la decisión de HU-17.
- [ ] El historial conserva el resultado con su identificador y al guardar se retira el borrador.

### Trazabilidad

- Área · Cierre y progreso
- Caso de uso · CU-15
- Requisitos · RF-19
- Situación inicial · Por validar en el prototipo

## HU-16 · Revisar el resumen y la fecha

Como persona que entrena, quiero revisar el resumen y la fecha antes de guardar para corregir cualquier error a tiempo.

### Criterios de aceptación

- [ ] El resumen contiene rutina, duración, ejercicios y series realizados.
- [ ] El usuario puede revisar la fecha y volver al borrador antes del guardado.

### Trazabilidad

- Área · Cierre y progreso
- Caso de uso · CU-16
- Requisitos · RF-18
- Situación inicial · Por validar en el prototipo

## HU-17 · Decidir si una sesión parcial cuenta

Como persona que entrena, quiero decidir si una sesión parcial cuenta para avanzar para elegir entre repetir la rutina o pasar a la siguiente.

### Criterios de aceptación

- [ ] Si la sesión está incompleta, el guardado requiere una decisión explícita.
- [ ] Con «Avanzar» se propone el paso siguiente. Con «Mantener» se propone repetir la rutina.
- [ ] Ambas decisiones conservan las series realizadas y se recuperan al importar el respaldo.

### Trazabilidad

- Área · Cierre y progreso
- Caso de uso · CU-17
- Requisitos · RF-19
- Situación inicial · Por validar en el prototipo

## HU-18 · Programar revisiones de progreso

Como persona que entrena, quiero elegir cada cuántas sesiones revisar mi progreso para recibir recordatorios basados en los entrenamientos que cuentan.

### Criterios de aceptación

- [ ] Se puede elegir revisar cada 4, 8 o 12 sesiones contabilizadas, con 8 como valor inicial.
- [ ] El aviso depende de sesiones que avanzan el ciclo, no de días transcurridos.

### Trazabilidad

- Área · Cierre y progreso
- Caso de uso · CU-18
- Requisitos · RF-28
- Situación inicial · Por validar en el prototipo

## HU-19 · Registrar una revisión de progreso

Como persona que entrena, quiero registrar medidas y sensaciones desde el punto de partida para tener una referencia para revisiones futuras.

### Criterios de aceptación

- [ ] La primera revisión puede servir de referencia inicial. Las revisiones son opcionales.
- [ ] Una revisión admite fecha, peso corporal en kg, cintura en cm, energía de 1 a 5 y notas. Basta con al menos un dato o una nota; los campos sin registrar permanecen ausentes.
- [ ] Una revisión no modifica la rutina de fuerza ni los pesos del plan.

### Trazabilidad

- Área · Cierre y progreso
- Caso de uso · CU-19
- Requisitos · RF-28, RF-29
- Situación inicial · Por validar en el prototipo

## HU-20 · Comparar medidas y series

Como persona que entrena, quiero comparar medidas y series equivalentes para interpretar los cambios con el contexto de cada carga.

### Criterios de aceptación

- [ ] Las medidas se comparan entre las dos últimas revisiones cuando ambas contienen el dato.
- [ ] Las series se comparan por ejercicio, lado, número, unidad, tipo de carga y origen; se presentan ambas cargas y los RIR disponibles.

### Trazabilidad

- Área · Cierre y progreso
- Caso de uso · CU-20
- Requisitos · RF-30
- Situación inicial · Por validar en el prototipo

## HU-21 · Registrar un descanso o caminata

Como persona que entrena, quiero registrar una caminata o un día de descanso para llevar el control de otras actividades sin avanzar en la rutina de fuerza.

### Criterios de aceptación

- [ ] Se guardan fecha, tipo, minutos opcionales y notas.
- [ ] La actividad no añade un entrenamiento de fuerza ni cambia la próxima rutina o el contador para revisión.

### Trazabilidad

- Área · Cierre y progreso
- Caso de uso · CU-21
- Requisitos · RF-31
- Situación inicial · Por validar en el prototipo

## HU-22 · Consultar el historial

Como persona que entrena, quiero consultar sesiones anteriores y sus descansos para revisar qué hice y qué sesiones contaron para el ciclo.

### Criterios de aceptación

- [ ] Al abrir una sesión se muestran resultados, decisión de avance e intervalos de descanso disponibles.
- [ ] Los resúmenes de Sheets se distinguen de los entrenamientos locales sin inventar series.
- [ ] Consultar una sesión guardada no permite modificar sus resultados.

### Trazabilidad

- Área · Historial y archivos
- Caso de uso · CU-22
- Requisitos · RF-05, RF-20
- Situación inicial · Por validar en el prototipo

## HU-23 · Exportar entrenamientos

Como persona que entrena, quiero exportar sesiones individuales o el historial local para trasladar resultados a otra herramienta sin duplicarlos.

### Criterios de aceptación

- [ ] La descarga individual mantiene el identificador de la sesión.
- [ ] La exportación del historial incluye solo entrenamientos locales y sus decisiones.
- [ ] El conversor opcional genera CSV con resultados medidos. La interfaz no afirma que se hayan escrito en Sheets.

### Trazabilidad

- Área · Historial y archivos
- Caso de uso · CU-23
- Requisitos · RF-20, RF-27
- Situación inicial · Por validar en el prototipo

## HU-24 · Descargar una copia completa

Como persona que entrena, quiero descargar una copia completa para recuperar mi plan, mi progreso y el entrenamiento en curso en otro navegador.

### Criterios de aceptación

- [ ] El JSON incluye plan, historial de referencia, sesiones locales, borrador, decisiones sobre sesiones parciales y progreso. Debe permitir reconstruir la recomendación.
- [ ] Al restaurar en un navegador vacío, se recuperan los registros y se calcula la próxima rutina.
- [ ] Iniciar la descarga no confirma que el archivo se haya importado a Sheets.

### Trazabilidad

- Área · Historial y archivos
- Caso de uso · CU-24
- Requisitos · RF-22, RF-27
- Situación inicial · Por validar en el prototipo

## HU-25 · Importar y combinar datos

Como persona que entrena, quiero combinar un respaldo con los datos actuales para recuperar información sin sobrescribir ni duplicar sesiones.

### Criterios de aceptación

- [ ] Importar dos veces el mismo registro mantiene una sola copia.
- [ ] Un ID con resultados diferentes detiene la combinación y conserva los datos anteriores.

### Trazabilidad

- Área · Historial y archivos
- Caso de uso · CU-25
- Requisitos · RF-23
- Situación inicial · Por validar en el prototipo

## HU-26 · Guardar en una carpeta autorizada

Como persona que entrena, quiero elegir una carpeta para las copias de seguridad para conservar los cambios fuera del navegador mientras uso la app.

### Criterios de aceptación

- [ ] La app solicita acceso, lee y valida el archivo completo existente y combina sus registros antes de escribir.
- [ ] Con la página abierta guarda los cambios en esa carpeta y permite desconectarla.

### Trazabilidad

- Área · Historial y archivos
- Caso de uso · CU-26
- Requisitos · RF-24
- Situación inicial · Por validar en el prototipo

## HU-27 · Comprobar el estado del guardado

Como persona que entrena, quiero comprobar dónde se ha guardado cada copia para detectar fallos antes de cerrar la aplicación.

### Criterios de aceptación

- [ ] La interfaz distingue navegador guardado, carpeta pendiente, guardando, guardado completo, fallo del archivo principal y fallo de vistas de consulta.
- [ ] Un fallo no aparece como un guardado exitoso.

### Trazabilidad

- Área · Historial y archivos
- Caso de uso · CU-27
- Requisitos · RF-25
- Situación inicial · Por validar en el prototipo

## HU-28 · Actualizar el plan desde JSON

Como persona que entrena, quiero cargar una nueva versión del plan para cambiar mis próximas rutinas sin reescribir el pasado.

### Criterios de aceptación

- [ ] Cambiar el plan no altera las sesiones terminadas ni la copia del plan utilizada por el borrador.
- [ ] Se mantiene la referencia a la versión del plan.

### Trazabilidad

- Área · Historial y archivos
- Caso de uso · CU-28
- Requisitos · RF-26
- Situación inicial · Por validar en el prototipo

## HU-29 · Hacer el calentamiento guiado

Como persona que entrena, quiero seguir el calentamiento que corresponde a la rutina que elegí para preparar los ejercicios de esa sesión sin buscar instrucciones por mi cuenta.

### Criterios de aceptación

- [ ] El plan local guarda para Superior A, Inferior A, Superior B e Inferior B una lista completa y ordenada de ejercicios de calentamiento, con indicaciones y duración o repeticiones.
- [ ] Si se recomienda Superior A y elijo Inferior B, se muestran únicamente los ejercicios de calentamiento de Inferior B, en el orden guardado.
- [ ] Puedo seguir la guía con el temporizador opcional de HU-06 o elegir «Ya calenté» y pasar a la primera serie de fuerza.
- [ ] Al reanudar un borrador se conserva el calentamiento asociado a la copia original de la rutina.
- [ ] Si falta la secuencia o está incompleta, la app avisa y conserva los controles de tiempo sin mostrar ejercicios de otra rutina.
- [ ] El calentamiento no añade series de fuerza ni hace avanzar el ciclo.

### Trazabilidad

- Área · Preparación de la sesión
- Caso de uso · CU-29
- Requisitos · RF-34
- Situación inicial · Por implementar

**Contenido pendiente.** Definir y cargar los ejercicios de calentamiento de las cuatro rutinas. Ver la página 2 del diagrama y la propuesta RF-34.
