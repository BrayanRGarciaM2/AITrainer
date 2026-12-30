# AITrainer · Especificación de producto y frontend

**SDD 1.0 · Contrato para desarrollo guiado por especificaciones**
[Requisitos](../Requisitos.md) · [Arquitectura](../arquitectura/README.md) · [Diseño](../ux/README.md) · [Matriz de aceptación](../E2E.md)

## Objetivo y límites

Una persona puede elegir una rutina, preparar sus músculos, registrar el entrenamiento, retomar una interrupción y consultar su progreso con control de los datos en su dispositivo. Las 30 historias, sus 306 criterios y sus variantes se exigen en ambos clientes. No hay backend activo, cuentas, telemetría ni sincronización automática. Un respaldo es la vía de traslado entre dispositivos.

AITrainer mantiene esta especificación, las subespecificaciones, las HU y los diagramas. AITrainer-Web implementará el cliente web con React y TypeScript. AITrainer-Mobile implementará el cliente móvil con React Native y TypeScript. Cada cliente es un repositorio independiente con su propio ciclo de pruebas. La referencia de diseño no es el sistema bajo prueba. No se ha decidido una distribución por tiendas, un proveedor de datos ni un servicio remoto.

## Comportamiento requerido

1. **Continuidad (01–05).** Recomendar desde sesiones válidas, permitir cambio y fijar identidad y copia de plan al iniciar. Recuperar posición y tiempos. Respaldar antes de descartar. El ciclo Superior A → Inferior A → Superior B → Inferior B depende de la sesión efectivamente guardada.
2. **Preparación (06, 07, 29, 30).** Derivar músculos de los ejercicios del plan de la sesión. Unir zonas, elegir ejercicios de calentamiento guardados con cobertura y orden reproducibles y conservar la posición. Explicar cobertura incompleta. El atlas frontal y posterior y la lista usan esa misma relación. Ni el calentamiento ni sus cuentas suman series o descansos.
3. **Ejecución (08–14).** Conservar carga y unidad, lado, resultado real, esfuerzo opcional y omisiones. Una confirmación válida registra una vez. Separar duración total y descanso. Conservar instantes, objetivo y pausas para reconstruirlos al volver. Reiniciar el total conserva la sesión.
4. **Cierre (15–17).** Validar la fecha real y exigir al menos un resultado válido. Revisar antes de guardar. Una parcial exige una decisión explícita de avance. Un cierre repetido no duplica la sesión. Un fallo local conserva el borrador.
5. **Seguimiento (18–22).** Revisar por sesiones elegibles. Separar caminatas y descansos, comparar datos equivalentes y distinguir ausencia de cero. Respetar origen e inmutabilidad de la historia guardada.
6. **Datos (23–28).** Validar formato, versión, referencias e identidad antes de escribir. Un duplicado idéntico es idempotente. Un conflicto impide una importación parcial. Separar el éxito local, la copia principal y las vistas auxiliares. Ante permiso denegado sigue disponible la vía manual. Una actualización afecta sesiones futuras.

## Contrato de datos y pruebas

El plan versionado relaciona rutinas ordenadas, ejercicios, objetivos, unidades, lateralidad, músculos y catálogo de calentamiento. El borrador mantiene identidad, copia del plan, posición, resultados, intervalos y guía. El historial conserva decisiones y procedencia. Revisión y actividad son registros independientes. Las fechas de realización son YYYY-MM-DD en America/Bogota y los instantes son ISO 8601. Probar un respaldo web en móvil y viceversa con el mismo conjunto de datos sintéticos antes de dar por válidas las historias de intercambio. El esquema físico y la migración versionada se concretarán antes de implementar la persistencia.

## Paquetes y fronteras

Cada directorio packages contiene un paquete privado por capa. El nombre de la columna es el que usará el manifiesto. No hay importaciones entre repositorios. P01 depende de P02, P02 coordina P03 y P04. P03 y P04 no se importan entre sí. La reserva BE-EXT permanece inactiva.

| Capa | AITrainer-Web | AITrainer-Mobile | Responsabilidad |
| --- | --- | --- | --- |
| P01 | `@aitrainer/web-presentation` | `@aitrainer/mobile-presentation` | Presenta la información del entrenamiento, recoge las acciones de la persona y comunica el resultado. |
| P02 | `@aitrainer/web-application` | `@aitrainer/mobile-application` | Coordina las acciones de cada historia, solicita decisiones al dominio y gestiona los recursos locales necesarios. |
| P03 | `@aitrainer/web-domain` | `@aitrainer/mobile-domain` | Determina las reglas del ciclo, las sesiones, el tiempo, el progreso, el intercambio de datos y la preparación muscular. |
| P04 | `@aitrainer/web-local` | `@aitrainer/mobile-local` | Proporciona almacenamiento, acceso a archivos, capacidades del dispositivo y datos del atlas corporal. |

## Calidad y evidencia

La interfaz usa español y conserva el orden Hoy, Sesión, Progreso, Historial y Datos. Los identificadores internos quedan fuera de la experiencia y los nombres accesibles. Reproducir las acciones y profundidad desde el origen de cada recorrido. Verificar objetivos de 44 × 44, foco, etiquetas, contraste y reflujo a 320, 390, 900 y 1366 unidades lógicas. En móvil usar un dispositivo, emulador o superficie de prueba equivalente y validar los permisos reales en Android e iOS. La vista móvil de un navegador cuenta como web.

1. Cambiar primero la subespecificación, su HU y los catálogos si cambia una regla. Conservar los IDs vigentes y revisar las dos copias Gherkin contra la revisión de referencia.
2. Cada criterio tiene dos ejecuciones independientes. Usar el mismo Dado, Cuando y Entonces, con adaptadores de navegador y dispositivo. Registrar proyecto, commit, plataforma, navegador o sistema, datos, resultado y evidencia por variante.
3. Antes del código, escribir una prueba unitaria que falle por la regla ausente. Implementar el mínimo, ejecutar en verde y refactorizar. Mantener afectación y regresiones separadas por cliente.
4. Diferenciar fallo de comportamiento, entorno bloqueado y automatización pendiente. Una comprobación de estructura no acredita la funcionalidad. Cerrar solo con ambos clientes aprobados, pruebas unitarias y de aceptación en verde, comprobaciones de accesibilidad y trazabilidad completas.

## Subespecificaciones

| Historia | Flujo y criterios | Web | Móvil |
| --- | --- | ---: | ---: |
| [HU-01 · Consultar la próxima rutina](../HU/HU-01/README.md) | [Subespecificación](HU-01.md) | 10 | 10 |
| [HU-02 · Iniciar una rutina](../HU/HU-02/README.md) | [Subespecificación](HU-02.md) | 10 | 10 |
| [HU-03 · Elegir otra rutina](../HU/HU-03/README.md) | [Subespecificación](HU-03.md) | 10 | 10 |
| [HU-04 · Retomar un borrador](../HU/HU-04/README.md) | [Subespecificación](HU-04.md) | 10 | 10 |
| [HU-05 · Respaldar y descartar el borrador](../HU/HU-05/README.md) | [Subespecificación](HU-05.md) | 10 | 10 |
| [HU-06 · Temporizar el calentamiento](../HU/HU-06/README.md) | [Subespecificación](HU-06.md) | 10 | 10 |
| [HU-07 · Ajustar el sonido y la pantalla](../HU/HU-07/README.md) | [Subespecificación](HU-07.md) | 9 | 9 |
| [HU-08 · Seguir la guía de ejercicios](../HU/HU-08/README.md) | [Subespecificación](HU-08.md) | 10 | 10 |
| [HU-09 · Consultar la técnica](../HU/HU-09/README.md) | [Subespecificación](HU-09.md) | 10 | 10 |
| [HU-10 · Registrar una serie](../HU/HU-10/README.md) | [Subespecificación](HU-10.md) | 11 | 11 |
| [HU-11 · Editar u omitir una serie](../HU/HU-11/README.md) | [Subespecificación](HU-11.md) | 10 | 10 |
| [HU-12 · Controlar el descanso entre series](../HU/HU-12/README.md) | [Subespecificación](HU-12.md) | 11 | 11 |
| [HU-13 · Consultar el tiempo total](../HU/HU-13/README.md) | [Subespecificación](HU-13.md) | 9 | 9 |
| [HU-14 · Reiniciar el reloj de la sesión](../HU/HU-14/README.md) | [Subespecificación](HU-14.md) | 10 | 10 |
| [HU-15 · Guardar el entrenamiento](../HU/HU-15/README.md) | [Subespecificación](HU-15.md) | 10 | 10 |
| [HU-16 · Revisar el resumen y la fecha](../HU/HU-16/README.md) | [Subespecificación](HU-16.md) | 9 | 9 |
| [HU-17 · Decidir si una sesión parcial cuenta](../HU/HU-17/README.md) | [Subespecificación](HU-17.md) | 10 | 10 |
| [HU-18 · Programar revisiones de progreso](../HU/HU-18/README.md) | [Subespecificación](HU-18.md) | 10 | 10 |
| [HU-19 · Registrar una revisión de progreso](../HU/HU-19/README.md) | [Subespecificación](HU-19.md) | 10 | 10 |
| [HU-20 · Comparar medidas y series](../HU/HU-20/README.md) | [Subespecificación](HU-20.md) | 10 | 10 |
| [HU-21 · Registrar un descanso o caminata](../HU/HU-21/README.md) | [Subespecificación](HU-21.md) | 10 | 10 |
| [HU-22 · Consultar el historial](../HU/HU-22/README.md) | [Subespecificación](HU-22.md) | 10 | 10 |
| [HU-23 · Exportar entrenamientos](../HU/HU-23/README.md) | [Subespecificación](HU-23.md) | 10 | 10 |
| [HU-24 · Descargar una copia completa](../HU/HU-24/README.md) | [Subespecificación](HU-24.md) | 9 | 9 |
| [HU-25 · Importar y combinar datos](../HU/HU-25/README.md) | [Subespecificación](HU-25.md) | 11 | 11 |
| [HU-26 · Guardar en una carpeta autorizada](../HU/HU-26/README.md) | [Subespecificación](HU-26.md) | 10 | 10 |
| [HU-27 · Comprobar el estado del guardado](../HU/HU-27/README.md) | [Subespecificación](HU-27.md) | 10 | 10 |
| [HU-28 · Actualizar el plan desde JSON](../HU/HU-28/README.md) | [Subespecificación](HU-28.md) | 9 | 9 |
| [HU-29 · Hacer el calentamiento guiado](../HU/HU-29/README.md) | [Subespecificación](HU-29.md) | 14 | 14 |
| [HU-30 · Consultar el mapa muscular](../HU/HU-30/README.md) | [Subespecificación](HU-30.md) | 14 | 14 |
