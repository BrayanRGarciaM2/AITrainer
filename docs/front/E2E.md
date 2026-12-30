# Matriz de aceptación E2E

[Frontend](README.md) · [Historias de usuario](Historias.md) · [Requisitos](Requisitos.md)

**Estado inicial.** 306 escenarios especificados. Sin automatizar y sin ejecutar. Los enlaces de escenario llevan a la ficha con las condiciones, las acciones y las comprobaciones. F identifica un criterio funcional y N uno no funcional.

## Cómo verificar una historia

1. Preparar los datos sintéticos descritos en **Dado** en un entorno local aislado. Usar una hora controlada para pruebas de duración y estados de permisos reproducibles para carpeta, sonido y pantalla.
2. Ejecutar **Cuando** a través de las acciones disponibles para la persona que entrena. Repetir con cada variante indicada, con un estado inicial independiente.
3. Comprobar **Entonces** en la vista, el archivo o la sesión recuperada. Registrar por escenario la versión evaluada, el entorno, las variantes, el resultado y la evidencia sin datos personales.
4. Marcar un criterio al aprobar todas sus variantes. Una historia solo pasa a Hecho cuando todas sus comprobaciones funcionales y no funcionales tienen evidencia sobre la nueva aplicación.

Un fallo requiere una ejecución que produzca un resultado contrario al esperado. Si falta la aplicación, el escenario sigue sin ejecutar. Los resultados del prototipo solo describen ese prototipo.

## Validación de interfaz

Cada historia incluye el resultado funcional de su recorrido, una comprobación de lenguaje de usuario, un límite de acciones y profundidad y una prueba de accesibilidad. El [catálogo móvil y web](ux/README.md) fija los puntos de partida, los datos precargados y el método de recuento. La cantidad de acciones es un máximo para ese recorrido concreto. Las entradas manuales, cancelaciones y variantes con permisos se prueban aparte.

Verificar el contenido generado por la interfaz, incluidos los nombres accesibles, indicaciones de error y textos insertados por estilos. Los códigos internos como HU-01, CU-01, RF-01, E2E-01-F01, C01 y P01 se reservan para documentación y pruebas. Los archivos elegidos y las notas introducidas por la persona no se modifican. La posición de un ejercicio o de una serie sigue visible.

## Cobertura

| Historia | Criterio | Origen | Comprobación | Escenario |
| --- | --- | --- | --- | --- |
| HU-01 | F01 | RF-02 | Proponer el inicio del ciclo cuando falta historial | [E2E-01-F01](HU/HU-01/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-01 | F02 | RF-02, RF-03 | Explicar la recomendación y anticipar el ciclo | [E2E-01-F02](HU/HU-01/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-01 | F03 | RF-02 | Recalcular al recuperar datos | [E2E-01-F03](HU/HU-01/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-01 | F04 | RF-02, RF-05 | Descartar registros ajenos al ciclo para el cálculo | [E2E-01-F04](HU/HU-01/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-01 | F05 | RF-03 | Identificar qué entrenar hoy | [E2E-01-F05](HU/HU-01/README.md#criterios-de-aceptación-funcionales) |
| HU-01 | N01 | RNF-02 | Consultar la recomendación sin conexión | [E2E-01-N01](HU/HU-01/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-01 | N02 | RNF-11 | Reproducir la decisión con datos de prueba | [E2E-01-N02](HU/HU-01/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-01 | N03 | RNF-12 | Usar lenguaje de entrenamiento en la interfaz | [E2E-01-N03](HU/HU-01/README.md#criterios-de-aceptación-no-funcionales) |
| HU-01 | N04 | RNF-13 | Limitar acciones y profundidad del recorrido | [E2E-01-N04](HU/HU-01/README.md#criterios-de-aceptación-no-funcionales) |
| HU-01 | N05 | RNF-14 | Mantener la jerarquía y el acceso a los controles | [E2E-01-N05](HU/HU-01/README.md#criterios-de-aceptación-no-funcionales) |
| HU-02 | F01 | RF-01 | Cargar la rutina completa en una sola acción | [E2E-02-F01](HU/HU-02/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-02 | F02 | RF-06 | Distinguir plantilla y entrenamiento | [E2E-02-F02](HU/HU-02/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-02 | F03 | RF-06 | Fijar el plan de la sesión | [E2E-02-F03](HU/HU-02/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-02 | F04 | RF-01 | Rechazar una rutina incompleta | [E2E-02-F04](HU/HU-02/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-02 | F05 | RF-06 | Elegir cómo preparar la sesión | [E2E-02-F05](HU/HU-02/README.md#criterios-de-aceptación-funcionales) |
| HU-02 | N01 | RNF-01 | Iniciar sin instalar herramientas de desarrollo | [E2E-02-N01](HU/HU-02/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-02 | N02 | RNF-05 | Advertir de un borrador sin guardar | [E2E-02-N02](HU/HU-02/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-02 | N03 | RNF-12 | Usar lenguaje de entrenamiento en la interfaz | [E2E-02-N03](HU/HU-02/README.md#criterios-de-aceptación-no-funcionales) |
| HU-02 | N04 | RNF-13 | Limitar acciones y profundidad del recorrido | [E2E-02-N04](HU/HU-02/README.md#criterios-de-aceptación-no-funcionales) |
| HU-02 | N05 | RNF-14 | Mantener la jerarquía y el acceso a los controles | [E2E-02-N05](HU/HU-02/README.md#criterios-de-aceptación-no-funcionales) |
| HU-03 | F01 | RF-04 | Permitir una elección distinta | [E2E-03-F01](HU/HU-03/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-03 | F02 | RF-04 | Recuperar la recomendación antes de iniciar | [E2E-03-F02](HU/HU-03/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-03 | F03 | RF-04 | Avanzar desde lo efectivamente realizado | [E2E-03-F03](HU/HU-03/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-03 | F04 | RF-04 | Respetar el avance de una parcial manual | [E2E-03-F04](HU/HU-03/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-03 | F05 | RF-04 | Distinguir la rutina elegida de la recomendada | [E2E-03-F05](HU/HU-03/README.md#criterios-de-aceptación-funcionales) |
| HU-03 | N01 | RNF-04 | Elegir solo con teclado | [E2E-03-N01](HU/HU-03/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-03 | N02 | RNF-10 | Diferenciar sugerencia y elección sin depender del color | [E2E-03-N02](HU/HU-03/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-03 | N03 | RNF-12 | Usar lenguaje de entrenamiento en la interfaz | [E2E-03-N03](HU/HU-03/README.md#criterios-de-aceptación-no-funcionales) |
| HU-03 | N04 | RNF-13 | Limitar acciones y profundidad del recorrido | [E2E-03-N04](HU/HU-03/README.md#criterios-de-aceptación-no-funcionales) |
| HU-03 | N05 | RNF-14 | Mantener la jerarquía y el acceso a los controles | [E2E-03-N05](HU/HU-03/README.md#criterios-de-aceptación-no-funcionales) |
| HU-04 | F01 | RF-07 | Retomar el punto exacto | [E2E-04-F01](HU/HU-04/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-04 | F02 | RF-07 | Distinguir pausa y vencimiento | [E2E-04-F02](HU/HU-04/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-04 | F03 | RF-07 | Restaurar desde una copia | [E2E-04-F03](HU/HU-04/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-04 | F04 | RF-07 | Recuperar un resumen sin duplicados | [E2E-04-F04](HU/HU-04/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-04 | F05 | RF-07 | Verificar qué borrador se va a continuar | [E2E-04-F05](HU/HU-04/README.md#criterios-de-aceptación-funcionales) |
| HU-04 | N01 | RNF-08 | Respetar los borradores antiguos | [E2E-04-N01](HU/HU-04/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-04 | N02 | RNF-05 | Proteger un borrador ante conflictos | [E2E-04-N02](HU/HU-04/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-04 | N03 | RNF-12 | Usar lenguaje de entrenamiento en la interfaz | [E2E-04-N03](HU/HU-04/README.md#criterios-de-aceptación-no-funcionales) |
| HU-04 | N04 | RNF-13 | Limitar acciones y profundidad del recorrido | [E2E-04-N04](HU/HU-04/README.md#criterios-de-aceptación-no-funcionales) |
| HU-04 | N05 | RNF-14 | Mantener la jerarquía y el acceso a los controles | [E2E-04-N05](HU/HU-04/README.md#criterios-de-aceptación-no-funcionales) |
| HU-05 | F01 | RF-21 | Solicitar confirmación explícita | [E2E-05-F01](HU/HU-05/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-05 | F02 | RF-21 | Cancelar sin cambios | [E2E-05-F02](HU/HU-05/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-05 | F03 | RF-21 | Respaldar antes de retirar | [E2E-05-F03](HU/HU-05/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-05 | F04 | RF-21 | Conservar la continuidad | [E2E-05-F04](HU/HU-05/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-05 | F05 | RF-21 | Reconocer el alcance del descarte | [E2E-05-F05](HU/HU-05/README.md#criterios-de-aceptación-funcionales) |
| HU-05 | N01 | RNF-05 | Conservar una vía de recuperación si falla la descarga | [E2E-05-N01](HU/HU-05/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-05 | N02 | RNF-10 | Comunicar solo lo comprobado | [E2E-05-N02](HU/HU-05/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-05 | N03 | RNF-12 | Usar lenguaje de entrenamiento en la interfaz | [E2E-05-N03](HU/HU-05/README.md#criterios-de-aceptación-no-funcionales) |
| HU-05 | N04 | RNF-13 | Limitar acciones y profundidad del recorrido | [E2E-05-N04](HU/HU-05/README.md#criterios-de-aceptación-no-funcionales) |
| HU-05 | N05 | RNF-14 | Mantener la jerarquía y el acceso a los controles | [E2E-05-N05](HU/HU-05/README.md#criterios-de-aceptación-no-funcionales) |
| HU-06 | F01 | RF-14 | Ofrecer las dos duraciones previstas | [E2E-06-F01](HU/HU-06/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-06 | F02 | RF-14 | Permitir que el usuario ya haya calentado | [E2E-06-F02](HU/HU-06/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-06 | F03 | RF-14 | Cerrar la cuenta sin alterar la fuerza | [E2E-06-F03](HU/HU-06/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-06 | F04 | RF-14 | Separar los intervalos de descanso | [E2E-06-F04](HU/HU-06/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-06 | F05 | RF-14 | Iniciar el calentamiento con la duración visible | [E2E-06-F05](HU/HU-06/README.md#criterios-de-aceptación-funcionales) |
| HU-06 | N01 | RNF-10 | Identificar el tipo de reloj | [E2E-06-N01](HU/HU-06/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-06 | N02 | RNF-02 | Mantener la cuenta sin red | [E2E-06-N02](HU/HU-06/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-06 | N03 | RNF-12 | Usar lenguaje de entrenamiento en la interfaz | [E2E-06-N03](HU/HU-06/README.md#criterios-de-aceptación-no-funcionales) |
| HU-06 | N04 | RNF-13 | Limitar acciones y profundidad del recorrido | [E2E-06-N04](HU/HU-06/README.md#criterios-de-aceptación-no-funcionales) |
| HU-06 | N05 | RNF-14 | Mantener la jerarquía y el acceso a los controles | [E2E-06-N05](HU/HU-06/README.md#criterios-de-aceptación-no-funcionales) |
| HU-07 | F01 | RF-32 | Activar o silenciar los avisos | [E2E-07-F01](HU/HU-07/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-07 | F02 | RF-32 | Solicitar mantener la pantalla encendida | [E2E-07-F02](HU/HU-07/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-07 | F03 | RF-32 | Recordar preferencias | [E2E-07-F03](HU/HU-07/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-07 | F04 | RF-32 | Confirmar que el sonido quedó desactivado | [E2E-07-F04](HU/HU-07/README.md#criterios-de-aceptación-funcionales) |
| HU-07 | N01 | RNF-03 | Mantener operativo el registro con funciones restringidas | [E2E-07-N01](HU/HU-07/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-07 | N02 | RNF-04 | Exponer el estado de cada ajuste | [E2E-07-N02](HU/HU-07/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-07 | N03 | RNF-12 | Usar lenguaje de entrenamiento en la interfaz | [E2E-07-N03](HU/HU-07/README.md#criterios-de-aceptación-no-funcionales) |
| HU-07 | N04 | RNF-13 | Limitar acciones y profundidad del recorrido | [E2E-07-N04](HU/HU-07/README.md#criterios-de-aceptación-no-funcionales) |
| HU-07 | N05 | RNF-14 | Mantener la jerarquía y el acceso a los controles | [E2E-07-N05](HU/HU-07/README.md#criterios-de-aceptación-no-funcionales) |
| HU-08 | F01 | RF-08 | Ubicar el ejercicio en la rutina | [E2E-08-F01](HU/HU-08/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-08 | F02 | RF-08 | Navegar conservando los resultados | [E2E-08-F02](HU/HU-08/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-08 | F03 | RF-08 | Distinguir lados y omisiones | [E2E-08-F03](HU/HU-08/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-08 | F04 | RF-08 | Permitir consultas durante la sesión | [E2E-08-F04](HU/HU-08/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-08 | F05 | RF-08 | Retomar el registro desde la navegación principal | [E2E-08-F05](HU/HU-08/README.md#criterios-de-aceptación-funcionales) |
| HU-08 | N01 | RNF-03 | Permitir la navegación con los controles disponibles | [E2E-08-N01](HU/HU-08/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-08 | N02 | RNF-04 | Identificar el ejercicio actual con teclado | [E2E-08-N02](HU/HU-08/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-08 | N03 | RNF-12 | Usar lenguaje de entrenamiento en la interfaz | [E2E-08-N03](HU/HU-08/README.md#criterios-de-aceptación-no-funcionales) |
| HU-08 | N04 | RNF-13 | Limitar acciones y profundidad del recorrido | [E2E-08-N04](HU/HU-08/README.md#criterios-de-aceptación-no-funcionales) |
| HU-08 | N05 | RNF-14 | Mantener la jerarquía y el acceso a los controles | [E2E-08-N05](HU/HU-08/README.md#criterios-de-aceptación-no-funcionales) |
| HU-09 | F01 | RF-09 | Abrir la técnica desde la ilustración | [E2E-09-F01](HU/HU-09/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-09 | F02 | RF-09 | Gestionar fichas parciales | [E2E-09-F02](HU/HU-09/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-09 | F03 | RF-09 | Permitir una demostración externa voluntaria | [E2E-09-F03](HU/HU-09/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-09 | F04 | RF-09 | Consultar instrucciones del ejercicio activo | [E2E-09-F04](HU/HU-09/README.md#criterios-de-aceptación-funcionales) |
| HU-09 | N01 | RNF-02 | Consultar las instrucciones sin red | [E2E-09-N01](HU/HU-09/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-09 | N02 | RNF-09 | Impedir navegación insegura | [E2E-09-N02](HU/HU-09/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-09 | N03 | RNF-04 | Devolver el foco al cerrar | [E2E-09-N03](HU/HU-09/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-09 | N04 | RNF-12 | Usar lenguaje de entrenamiento en la interfaz | [E2E-09-N04](HU/HU-09/README.md#criterios-de-aceptación-no-funcionales) |
| HU-09 | N05 | RNF-13 | Limitar acciones y profundidad del recorrido | [E2E-09-N05](HU/HU-09/README.md#criterios-de-aceptación-no-funcionales) |
| HU-09 | N06 | RNF-14 | Mantener la jerarquía y el acceso a los controles | [E2E-09-N06](HU/HU-09/README.md#criterios-de-aceptación-no-funcionales) |
| HU-10 | F01 | RF-10, RF-12 | Aceptar repeticiones reales fuera del objetivo | [E2E-10-F01](HU/HU-10/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-10 | F02 | RF-10, RF-11 | Registrar ejercicios por tiempo | [E2E-10-F02](HU/HU-10/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-10 | F03 | RF-10, RF-11 | Validar resultados y cargas | [E2E-10-F03](HU/HU-10/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-10 | F04 | RF-10, RF-11 | Distinguir registros por lado | [E2E-10-F04](HU/HU-10/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-10 | F05 | RF-10 | Permitir campos opcionales | [E2E-10-F05](HU/HU-10/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-10 | F06 | RF-10 | Confirmar valores precargados sin abrir opciones | [E2E-10-F06](HU/HU-10/README.md#criterios-de-aceptación-funcionales) |
| HU-10 | N01 | RNF-10 | Conservar el significado de la carga | [E2E-10-N01](HU/HU-10/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-10 | N02 | RNF-05 | Evitar la doble contabilización | [E2E-10-N02](HU/HU-10/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-10 | N03 | RNF-12 | Usar lenguaje de entrenamiento en la interfaz | [E2E-10-N03](HU/HU-10/README.md#criterios-de-aceptación-no-funcionales) |
| HU-10 | N04 | RNF-13 | Limitar acciones y profundidad del recorrido | [E2E-10-N04](HU/HU-10/README.md#criterios-de-aceptación-no-funcionales) |
| HU-10 | N05 | RNF-14 | Mantener la jerarquía y el acceso a los controles | [E2E-10-N05](HU/HU-10/README.md#criterios-de-aceptación-no-funcionales) |
| HU-11 | F01 | RF-13 | Corregir la serie sin duplicarla | [E2E-11-F01](HU/HU-11/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-11 | F02 | RF-13 | Conservar la omisión explícita | [E2E-11-F02](HU/HU-11/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-11 | F03 | RF-13 | Cambiar de opinión antes del cierre | [E2E-11-F03](HU/HU-11/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-11 | F04 | RF-13 | Proteger sesiones cerradas | [E2E-11-F04](HU/HU-11/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-11 | F05 | RF-13 | Comprobar qué serie se omite | [E2E-11-F05](HU/HU-11/README.md#criterios-de-aceptación-funcionales) |
| HU-11 | N01 | RNF-05 | Mantener la edición al reanudar | [E2E-11-N01](HU/HU-11/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-11 | N02 | RNF-10 | Evitar confundir estados | [E2E-11-N02](HU/HU-11/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-11 | N03 | RNF-12 | Usar lenguaje de entrenamiento en la interfaz | [E2E-11-N03](HU/HU-11/README.md#criterios-de-aceptación-no-funcionales) |
| HU-11 | N04 | RNF-13 | Limitar acciones y profundidad del recorrido | [E2E-11-N04](HU/HU-11/README.md#criterios-de-aceptación-no-funcionales) |
| HU-11 | N05 | RNF-14 | Mantener la jerarquía y el acceso a los controles | [E2E-11-N05](HU/HU-11/README.md#criterios-de-aceptación-no-funcionales) |
| HU-12 | F01 | RF-15 | Iniciar el descanso asociado a la serie | [E2E-12-F01](HU/HU-12/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-12 | F02 | RF-15 | Pausar, ampliar y continuar | [E2E-12-F02](HU/HU-12/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-12 | F03 | RF-15, RF-16 | Reiniciar y terminar antes | [E2E-12-F03](HU/HU-12/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-12 | F04 | RF-16 | Registrar lo medido | [E2E-12-F04](HU/HU-12/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-12 | F05 | RF-17 | Excluir los calentamientos | [E2E-12-F05](HU/HU-12/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-12 | F06 | RF-15 | Ver el efecto de ampliar el descanso | [E2E-12-F06](HU/HU-12/README.md#criterios-de-aceptación-funcionales) |
| HU-12 | N01 | RNF-11, RF-17 | Medir el vencimiento tras inactividad | [E2E-12-N01](HU/HU-12/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-12 | N02 | RNF-08 | Respetar temporizadores antiguos | [E2E-12-N02](HU/HU-12/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-12 | N03 | RNF-12 | Usar lenguaje de entrenamiento en la interfaz | [E2E-12-N03](HU/HU-12/README.md#criterios-de-aceptación-no-funcionales) |
| HU-12 | N04 | RNF-13 | Limitar acciones y profundidad del recorrido | [E2E-12-N04](HU/HU-12/README.md#criterios-de-aceptación-no-funcionales) |
| HU-12 | N05 | RNF-14 | Mantener la jerarquía y el acceso a los controles | [E2E-12-N05](HU/HU-12/README.md#criterios-de-aceptación-no-funcionales) |
| HU-13 | F01 | RF-14 | Contar desde el inicio vigente | [E2E-13-F01](HU/HU-13/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-13 | F02 | RF-14 | Avisar a los sesenta minutos | [E2E-13-F02](HU/HU-13/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-13 | F03 | RF-14 | Detener la duración al finalizar | [E2E-13-F03](HU/HU-13/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-13 | F04 | RF-14 | Consultar la duración sin interrumpir el registro | [E2E-13-F04](HU/HU-13/README.md#criterios-de-aceptación-funcionales) |
| HU-13 | N01 | RNF-11 | Recuperar el tiempo real al volver | [E2E-13-N01](HU/HU-13/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-13 | N02 | RNF-10 | Distinguir la duración del descanso | [E2E-13-N02](HU/HU-13/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-13 | N03 | RNF-12 | Usar lenguaje de entrenamiento en la interfaz | [E2E-13-N03](HU/HU-13/README.md#criterios-de-aceptación-no-funcionales) |
| HU-13 | N04 | RNF-13 | Limitar acciones y profundidad del recorrido | [E2E-13-N04](HU/HU-13/README.md#criterios-de-aceptación-no-funcionales) |
| HU-13 | N05 | RNF-14 | Mantener la jerarquía y el acceso a los controles | [E2E-13-N05](HU/HU-13/README.md#criterios-de-aceptación-no-funcionales) |
| HU-14 | F01 | RF-33 | Excluir el tiempo previo al reinicio | [E2E-14-F01](HU/HU-14/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-14 | F02 | RF-33 | Preservar sesión y descanso activo | [E2E-14-F02](HU/HU-14/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-14 | F03 | RF-33 | Tomar como base el último reinicio | [E2E-14-F03](HU/HU-14/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-14 | F04 | RF-33 | Restringir la acción al entrenamiento activo | [E2E-14-F04](HU/HU-14/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-14 | F05 | RF-33 | Anticipar el efecto de reiniciar el total | [E2E-14-F05](HU/HU-14/README.md#criterios-de-aceptación-funcionales) |
| HU-14 | N01 | RNF-05 | Persistir la nueva base sin perder intervalos | [E2E-14-N01](HU/HU-14/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-14 | N02 | RNF-08 | Admitir versiones previas y rechazar bases imposibles | [E2E-14-N02](HU/HU-14/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-14 | N03 | RNF-12 | Usar lenguaje de entrenamiento en la interfaz | [E2E-14-N03](HU/HU-14/README.md#criterios-de-aceptación-no-funcionales) |
| HU-14 | N04 | RNF-13 | Limitar acciones y profundidad del recorrido | [E2E-14-N04](HU/HU-14/README.md#criterios-de-aceptación-no-funcionales) |
| HU-14 | N05 | RNF-14 | Mantener la jerarquía y el acceso a los controles | [E2E-14-N05](HU/HU-14/README.md#criterios-de-aceptación-no-funcionales) |
| HU-15 | F01 | RF-19 | Rechazar sesiones vacías | [E2E-15-F01](HU/HU-15/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-15 | F02 | RF-19 | Validar la fecha antes de guardar | [E2E-15-F02](HU/HU-15/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-15 | F03 | RF-19 | Guardar una sesión completa | [E2E-15-F03](HU/HU-15/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-15 | F04 | RF-19 | Aplicar la decisión parcial | [E2E-15-F04](HU/HU-15/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-15 | F05 | RF-19 | Revisar el cierre antes de guardar | [E2E-15-F05](HU/HU-15/README.md#criterios-de-aceptación-funcionales) |
| HU-15 | N01 | RNF-05 | Proteger el cierre ante un fallo de almacenamiento | [E2E-15-N01](HU/HU-15/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-15 | N02 | RNF-05 | Evitar duplicados por doble confirmación | [E2E-15-N02](HU/HU-15/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-15 | N03 | RNF-12 | Usar lenguaje de entrenamiento en la interfaz | [E2E-15-N03](HU/HU-15/README.md#criterios-de-aceptación-no-funcionales) |
| HU-15 | N04 | RNF-13 | Limitar acciones y profundidad del recorrido | [E2E-15-N04](HU/HU-15/README.md#criterios-de-aceptación-no-funcionales) |
| HU-15 | N05 | RNF-14 | Mantener la jerarquía y el acceso a los controles | [E2E-15-N05](HU/HU-15/README.md#criterios-de-aceptación-no-funcionales) |
| HU-16 | F01 | RF-18 | Resumir solo lo realizado | [E2E-16-F01](HU/HU-16/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-16 | F02 | RF-18 | Conservar la fecha real | [E2E-16-F02](HU/HU-16/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-16 | F03 | RF-18 | Permitir una corrección antes de confirmar | [E2E-16-F03](HU/HU-16/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-16 | F04 | RF-18 | Encontrar la fecha y los totales antes de confirmar | [E2E-16-F04](HU/HU-16/README.md#criterios-de-aceptación-funcionales) |
| HU-16 | N01 | RNF-10 | Presentar unidades y lateralidad | [E2E-16-N01](HU/HU-16/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-16 | N02 | RNF-04 | Facilitar corrección por teclado | [E2E-16-N02](HU/HU-16/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-16 | N03 | RNF-12 | Usar lenguaje de entrenamiento en la interfaz | [E2E-16-N03](HU/HU-16/README.md#criterios-de-aceptación-no-funcionales) |
| HU-16 | N04 | RNF-13 | Limitar acciones y profundidad del recorrido | [E2E-16-N04](HU/HU-16/README.md#criterios-de-aceptación-no-funcionales) |
| HU-16 | N05 | RNF-14 | Mantener la jerarquía y el acceso a los controles | [E2E-16-N05](HU/HU-16/README.md#criterios-de-aceptación-no-funcionales) |
| HU-17 | F01 | RF-19 | Evitar una elección implícita | [E2E-17-F01](HU/HU-17/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-17 | F02 | RF-19 | Contabilizar una parcial | [E2E-17-F02](HU/HU-17/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-17 | F03 | RF-19 | Conservar sin avanzar | [E2E-17-F03](HU/HU-17/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-17 | F04 | RF-19 | No pedir decisión en una sesión completa | [E2E-17-F04](HU/HU-17/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-17 | F05 | RF-19 | Previsualizar la próxima rutina de una sesión parcial | [E2E-17-F05](HU/HU-17/README.md#criterios-de-aceptación-funcionales) |
| HU-17 | N01 | RNF-05 | Recuperar ambas decisiones | [E2E-17-N01](HU/HU-17/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-17 | N02 | RNF-10 | Explicar el efecto de elegir | [E2E-17-N02](HU/HU-17/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-17 | N03 | RNF-12 | Usar lenguaje de entrenamiento en la interfaz | [E2E-17-N03](HU/HU-17/README.md#criterios-de-aceptación-no-funcionales) |
| HU-17 | N04 | RNF-13 | Limitar acciones y profundidad del recorrido | [E2E-17-N04](HU/HU-17/README.md#criterios-de-aceptación-no-funcionales) |
| HU-17 | N05 | RNF-14 | Mantener la jerarquía y el acceso a los controles | [E2E-17-N05](HU/HU-17/README.md#criterios-de-aceptación-no-funcionales) |
| HU-18 | F01 | RF-28 | Ofrecer frecuencia inicial y opciones | [E2E-18-F01](HU/HU-18/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-18 | F02 | RF-28 | Avisar por sesiones y no por calendario | [E2E-18-F02](HU/HU-18/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-18 | F03 | RF-28 | Comenzar un intervalo nuevo | [E2E-18-F03](HU/HU-18/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-18 | F04 | RF-28 | Evitar avisos retroactivos | [E2E-18-F04](HU/HU-18/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-18 | F05 | RF-28 | Previsualizar la frecuencia antes de guardarla | [E2E-18-F05](HU/HU-18/README.md#criterios-de-aceptación-funcionales) |
| HU-18 | N01 | RNF-11 | Reproducir el cómputo con historial mixto | [E2E-18-N01](HU/HU-18/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-18 | N02 | RNF-04 | Comunicar el avance sin depender de una barra visual | [E2E-18-N02](HU/HU-18/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-18 | N03 | RNF-12 | Usar lenguaje de entrenamiento en la interfaz | [E2E-18-N03](HU/HU-18/README.md#criterios-de-aceptación-no-funcionales) |
| HU-18 | N04 | RNF-13 | Limitar acciones y profundidad del recorrido | [E2E-18-N04](HU/HU-18/README.md#criterios-de-aceptación-no-funcionales) |
| HU-18 | N05 | RNF-14 | Mantener la jerarquía y el acceso a los controles | [E2E-18-N05](HU/HU-18/README.md#criterios-de-aceptación-no-funcionales) |
| HU-19 | F01 | RF-28, RF-29 | Permitir una referencia opcional | [E2E-19-F01](HU/HU-19/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-19 | F02 | RF-29 | Registrar una revisión completa | [E2E-19-F02](HU/HU-19/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-19 | F03 | RF-29 | Aceptar datos parciales | [E2E-19-F03](HU/HU-19/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-19 | F04 | RF-29 | Rechazar revisiones sin información útil | [E2E-19-F04](HU/HU-19/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-19 | F05 | RF-29 | Registrar solo la energía del día | [E2E-19-F05](HU/HU-19/README.md#criterios-de-aceptación-funcionales) |
| HU-19 | N01 | RNF-06 | Restringir las medidas al dispositivo | [E2E-19-N01](HU/HU-19/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-19 | N02 | RNF-04 | Identificar campos, unidades y errores | [E2E-19-N02](HU/HU-19/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-19 | N03 | RNF-12 | Usar lenguaje de entrenamiento en la interfaz | [E2E-19-N03](HU/HU-19/README.md#criterios-de-aceptación-no-funcionales) |
| HU-19 | N04 | RNF-13 | Limitar acciones y profundidad del recorrido | [E2E-19-N04](HU/HU-19/README.md#criterios-de-aceptación-no-funcionales) |
| HU-19 | N05 | RNF-14 | Mantener la jerarquía y el acceso a los controles | [E2E-19-N05](HU/HU-19/README.md#criterios-de-aceptación-no-funcionales) |
| HU-20 | F01 | RF-30 | Comparar medidas compartidas por las dos últimas revisiones | [E2E-20-F01](HU/HU-20/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-20 | F02 | RF-30 | Distinguir series equivalentes | [E2E-20-F02](HU/HU-20/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-20 | F03 | RF-30 | Excluir registros incompatibles | [E2E-20-F03](HU/HU-20/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-20 | F04 | RF-30 | Mostrar cambios de carga sin inferir mejora | [E2E-20-F04](HU/HU-20/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-20 | F05 | RF-30 | Interpretar dos revisiones por fecha | [E2E-20-F05](HU/HU-20/README.md#criterios-de-aceptación-funcionales) |
| HU-20 | N01 | RNF-10 | Distinguir ausencia de cero | [E2E-20-N01](HU/HU-20/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-20 | N02 | RNF-02 | Comparar sin conexión | [E2E-20-N02](HU/HU-20/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-20 | N03 | RNF-12 | Usar lenguaje de entrenamiento en la interfaz | [E2E-20-N03](HU/HU-20/README.md#criterios-de-aceptación-no-funcionales) |
| HU-20 | N04 | RNF-13 | Limitar acciones y profundidad del recorrido | [E2E-20-N04](HU/HU-20/README.md#criterios-de-aceptación-no-funcionales) |
| HU-20 | N05 | RNF-14 | Mantener la jerarquía y el acceso a los controles | [E2E-20-N05](HU/HU-20/README.md#criterios-de-aceptación-no-funcionales) |
| HU-21 | F01 | RF-31 | Registrar una caminata con duración | [E2E-21-F01](HU/HU-21/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-21 | F02 | RF-31 | Aceptar un día de descanso sin minutos | [E2E-21-F02](HU/HU-21/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-21 | F03 | RF-31 | Aislar el contador de fuerza | [E2E-21-F03](HU/HU-21/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-21 | F04 | RF-31 | Rechazar una fecha inválida | [E2E-21-F04](HU/HU-21/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-21 | F05 | RF-31 | Cambiar de caminata a descanso sin guardar minutos | [E2E-21-F05](HU/HU-21/README.md#criterios-de-aceptación-funcionales) |
| HU-21 | N01 | RNF-05 | Recuperar las actividades sin duplicarlas | [E2E-21-N01](HU/HU-21/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-21 | N02 | RNF-06 | Mantener las notas de actividad en local | [E2E-21-N02](HU/HU-21/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-21 | N03 | RNF-12 | Usar lenguaje de entrenamiento en la interfaz | [E2E-21-N03](HU/HU-21/README.md#criterios-de-aceptación-no-funcionales) |
| HU-21 | N04 | RNF-13 | Limitar acciones y profundidad del recorrido | [E2E-21-N04](HU/HU-21/README.md#criterios-de-aceptación-no-funcionales) |
| HU-21 | N05 | RNF-14 | Mantener la jerarquía y el acceso a los controles | [E2E-21-N05](HU/HU-21/README.md#criterios-de-aceptación-no-funcionales) |
| HU-22 | F01 | RF-20 | Mostrar la decisión dentro del detalle | [E2E-22-F01](HU/HU-22/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-22 | F02 | RF-20 | Mostrar descansos disponibles | [E2E-22-F02](HU/HU-22/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-22 | F03 | RF-05 | Diferenciar referencias externas | [E2E-22-F03](HU/HU-22/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-22 | F04 | RF-05, RF-20 | Ordenar por realización y manejar un historial vacío | [E2E-22-F04](HU/HU-22/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-22 | F05 | RF-20 | Identificar la sesión elegida al abrir su detalle | [E2E-22-F05](HU/HU-22/README.md#criterios-de-aceptación-funcionales) |
| HU-22 | N01 | RNF-05 | Proteger el historial frente a cambios | [E2E-22-N01](HU/HU-22/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-22 | N02 | RNF-09 | Tratar las notas importadas como texto | [E2E-22-N02](HU/HU-22/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-22 | N03 | RNF-12 | Usar lenguaje de entrenamiento en la interfaz | [E2E-22-N03](HU/HU-22/README.md#criterios-de-aceptación-no-funcionales) |
| HU-22 | N04 | RNF-13 | Limitar acciones y profundidad del recorrido | [E2E-22-N04](HU/HU-22/README.md#criterios-de-aceptación-no-funcionales) |
| HU-22 | N05 | RNF-14 | Mantener la jerarquía y el acceso a los controles | [E2E-22-N05](HU/HU-22/README.md#criterios-de-aceptación-no-funcionales) |
| HU-23 | F01 | RF-20 | Mantener el identificador al exportar | [E2E-23-F01](HU/HU-23/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-23 | F02 | RF-20, RF-27 | Limitar el historial exportado | [E2E-23-F02](HU/HU-23/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-23 | F03 | RF-27 | Preparar el traslado opcional a tabla | [E2E-23-F03](HU/HU-23/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-23 | F04 | RF-20 | Evitar una exportación vacía engañosa | [E2E-23-F04](HU/HU-23/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-23 | F05 | RF-20 | Comprobar el alcance de una exportación | [E2E-23-F05](HU/HU-23/README.md#criterios-de-aceptación-funcionales) |
| HU-23 | N01 | RNF-10 | Distinguir descarga de importación externa | [E2E-23-N01](HU/HU-23/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-23 | N02 | RNF-06 | Exportar bajo control del usuario | [E2E-23-N02](HU/HU-23/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-23 | N03 | RNF-12 | Usar lenguaje de entrenamiento en la interfaz | [E2E-23-N03](HU/HU-23/README.md#criterios-de-aceptación-no-funcionales) |
| HU-23 | N04 | RNF-13 | Limitar acciones y profundidad del recorrido | [E2E-23-N04](HU/HU-23/README.md#criterios-de-aceptación-no-funcionales) |
| HU-23 | N05 | RNF-14 | Mantener la jerarquía y el acceso a los controles | [E2E-23-N05](HU/HU-23/README.md#criterios-de-aceptación-no-funcionales) |
| HU-24 | F01 | RF-22, RF-27 | Incluir los datos necesarios para reconstruir la sesión | [E2E-24-F01](HU/HU-24/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-24 | F02 | RF-22 | Restaurar la continuidad en otro entorno | [E2E-24-F02](HU/HU-24/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-24 | F03 | RF-22, RF-27 | Mantener el origen de los registros | [E2E-24-F03](HU/HU-24/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-24 | F04 | RF-22 | Conocer el contenido del respaldo antes de descargarlo | [E2E-24-F04](HU/HU-24/README.md#criterios-de-aceptación-funcionales) |
| HU-24 | N01 | RNF-02 | Respaldar sin conexión | [E2E-24-N01](HU/HU-24/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-24 | N02 | RNF-10 | Explicar el alcance de la descarga | [E2E-24-N02](HU/HU-24/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-24 | N03 | RNF-12 | Usar lenguaje de entrenamiento en la interfaz | [E2E-24-N03](HU/HU-24/README.md#criterios-de-aceptación-no-funcionales) |
| HU-24 | N04 | RNF-13 | Limitar acciones y profundidad del recorrido | [E2E-24-N04](HU/HU-24/README.md#criterios-de-aceptación-no-funcionales) |
| HU-24 | N05 | RNF-14 | Mantener la jerarquía y el acceso a los controles | [E2E-24-N05](HU/HU-24/README.md#criterios-de-aceptación-no-funcionales) |
| HU-25 | F01 | RF-23 | Recuperar una copia compatible | [E2E-25-F01](HU/HU-25/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-25 | F02 | RF-23 | Hacer repetible la importación | [E2E-25-F02](HU/HU-25/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-25 | F03 | RF-23 | Rechazar contradicciones sin cambios parciales | [E2E-25-F03](HU/HU-25/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-25 | F04 | RF-23 | Distinguir sesiones similares con identidad distinta | [E2E-25-F04](HU/HU-25/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-25 | F05 | RF-23 | Comprobar los recuentos de la importación | [E2E-25-F05](HU/HU-25/README.md#criterios-de-aceptación-funcionales) |
| HU-25 | N01 | RNF-08 | Rechazar una versión desconocida u origen incompatible | [E2E-25-N01](HU/HU-25/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-25 | N02 | RNF-05 | Recuperarse de falta de espacio | [E2E-25-N02](HU/HU-25/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-25 | N03 | RNF-09 | Validar estructura y enlaces antes de confirmar | [E2E-25-N03](HU/HU-25/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-25 | N04 | RNF-12 | Usar lenguaje de entrenamiento en la interfaz | [E2E-25-N04](HU/HU-25/README.md#criterios-de-aceptación-no-funcionales) |
| HU-25 | N05 | RNF-13 | Limitar acciones y profundidad del recorrido | [E2E-25-N05](HU/HU-25/README.md#criterios-de-aceptación-no-funcionales) |
| HU-25 | N06 | RNF-14 | Mantener la jerarquía y el acceso a los controles | [E2E-25-N06](HU/HU-25/README.md#criterios-de-aceptación-no-funcionales) |
| HU-26 | F01 | RF-24 | Combinar antes de escribir | [E2E-26-F01](HU/HU-26/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-26 | F02 | RF-24 | Iniciar y actualizar una carpeta vacía | [E2E-26-F02](HU/HU-26/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-26 | F03 | RF-24 | Respetar la desconexión | [E2E-26-F03](HU/HU-26/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-26 | F04 | RF-24 | Detener la escritura ante un cambio externo | [E2E-26-F04](HU/HU-26/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-26 | F05 | RF-24 | Entender qué carpeta se autoriza | [E2E-26-F05](HU/HU-26/README.md#criterios-de-aceptación-funcionales) |
| HU-26 | N01 | RNF-07 | Exigir autorización explícita y limitada | [E2E-26-N01](HU/HU-26/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-26 | N02 | RNF-05 | Proteger una copia dañada | [E2E-26-N02](HU/HU-26/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-26 | N03 | RNF-12 | Usar lenguaje de entrenamiento en la interfaz | [E2E-26-N03](HU/HU-26/README.md#criterios-de-aceptación-no-funcionales) |
| HU-26 | N04 | RNF-13 | Limitar acciones y profundidad del recorrido | [E2E-26-N04](HU/HU-26/README.md#criterios-de-aceptación-no-funcionales) |
| HU-26 | N05 | RNF-14 | Mantener la jerarquía y el acceso a los controles | [E2E-26-N05](HU/HU-26/README.md#criterios-de-aceptación-no-funcionales) |
| HU-27 | F01 | RF-25 | Separar los destinos durante el guardado | [E2E-27-F01](HU/HU-27/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-27 | F02 | RF-25 | Diferenciar un fallo del archivo principal | [E2E-27-F02](HU/HU-27/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-27 | F03 | RF-25 | Informar del fallo de una vista | [E2E-27-F03](HU/HU-27/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-27 | F04 | RF-25 | No confirmar un guardado local fallido | [E2E-27-F04](HU/HU-27/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-27 | F05 | RF-25 | Identificar qué parte del guardado requiere atención | [E2E-27-F05](HU/HU-27/README.md#criterios-de-aceptación-funcionales) |
| HU-27 | N01 | RNF-10 | Distinguir éxito parcial y total sin depender del color | [E2E-27-N01](HU/HU-27/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-27 | N02 | RNF-04 | Hacer perceptible el error | [E2E-27-N02](HU/HU-27/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-27 | N03 | RNF-12 | Usar lenguaje de entrenamiento en la interfaz | [E2E-27-N03](HU/HU-27/README.md#criterios-de-aceptación-no-funcionales) |
| HU-27 | N04 | RNF-13 | Limitar acciones y profundidad del recorrido | [E2E-27-N04](HU/HU-27/README.md#criterios-de-aceptación-no-funcionales) |
| HU-27 | N05 | RNF-14 | Mantener la jerarquía y el acceso a los controles | [E2E-27-N05](HU/HU-27/README.md#criterios-de-aceptación-no-funcionales) |
| HU-28 | F01 | RF-26 | Aplicar el nuevo plan a sesiones futuras | [E2E-28-F01](HU/HU-28/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-28 | F02 | RF-26 | Respetar los resultados históricos | [E2E-28-F02](HU/HU-28/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-28 | F03 | RF-26 | Respetar la copia del borrador | [E2E-28-F03](HU/HU-28/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-28 | F04 | RF-26 | Comparar versiones antes de activar un plan | [E2E-28-F04](HU/HU-28/README.md#criterios-de-aceptación-funcionales) |
| HU-28 | N01 | RNF-08 | Rechazar versiones desconocidas sin pérdida | [E2E-28-N01](HU/HU-28/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-28 | N02 | RNF-09 | Validar el archivo antes de activarlo | [E2E-28-N02](HU/HU-28/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-28 | N03 | RNF-12 | Usar lenguaje de entrenamiento en la interfaz | [E2E-28-N03](HU/HU-28/README.md#criterios-de-aceptación-no-funcionales) |
| HU-28 | N04 | RNF-13 | Limitar acciones y profundidad del recorrido | [E2E-28-N04](HU/HU-28/README.md#criterios-de-aceptación-no-funcionales) |
| HU-28 | N05 | RNF-14 | Mantener la jerarquía y el acceso a los controles | [E2E-28-N05](HU/HU-28/README.md#criterios-de-aceptación-no-funcionales) |
| HU-29 | F01 | RF-34 | Identificar los músculos de la sesión elegida | [E2E-29-F01](HU/HU-29/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-29 | F02 | RF-34 | Generar el calentamiento a partir de los músculos | [E2E-29-F02](HU/HU-29/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-29 | F03 | RF-34 | Regenerar ante cambios en los ejercicios | [E2E-29-F03](HU/HU-29/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-29 | F04 | RF-34 | Evitar repeticiones por músculo o por serie | [E2E-29-F04](HU/HU-29/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-29 | F05 | RF-34 | Detectar datos o cobertura insuficientes | [E2E-29-F05](HU/HU-29/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-29 | F06 | RF-34 | Pasar a fuerza sin registrar series ficticias | [E2E-29-F06](HU/HU-29/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-29 | F07 | RF-34 | Relacionar el primer paso con los músculos previstos | [E2E-29-F07](HU/HU-29/README.md#criterios-de-aceptación-funcionales) |
| HU-29 | N01 | RNF-05 | Conservar la guía generada al reanudar | [E2E-29-N01](HU/HU-29/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-29 | N02 | RNF-02 | Generar sin conexión | [E2E-29-N02](HU/HU-29/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-29 | N03 | RNF-03 | Facilitar el seguimiento en móvil | [E2E-29-N03](HU/HU-29/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-29 | N04 | RNF-11 | Obtener resultados reproducibles | [E2E-29-N04](HU/HU-29/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-29 | N05 | RNF-12 | Usar lenguaje de entrenamiento en la interfaz | [E2E-29-N05](HU/HU-29/README.md#criterios-de-aceptación-no-funcionales) |
| HU-29 | N06 | RNF-13 | Limitar acciones y profundidad del recorrido | [E2E-29-N06](HU/HU-29/README.md#criterios-de-aceptación-no-funcionales) |
| HU-29 | N07 | RNF-14 | Mantener la jerarquía y el acceso a los controles | [E2E-29-N07](HU/HU-29/README.md#criterios-de-aceptación-no-funcionales) |
| HU-30 | F01 | RF-35 | Mostrar la vista anterior y posterior del ejercicio | [E2E-30-F01](HU/HU-30/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-30 | F02 | RF-35 | Actualizar el mapa al cambiar de ejercicio | [E2E-30-F02](HU/HU-30/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-30 | F03 | RF-35 | Resumir la rutina elegida sin repetir músculos | [E2E-30-F03](HU/HU-30/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-30 | F04 | RF-35 | Explicar por qué se destaca una zona | [E2E-30-F04](HU/HU-30/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-30 | F05 | RF-35 | Distinguir información parcial y ausente | [E2E-30-F05](HU/HU-30/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-30 | F06 | RF-35 | Respetar el plan de la sesión al reanudar | [E2E-30-F06](HU/HU-30/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-30 | F07 | RF-35 | Cambiar del mapa del ejercicio al de la rutina | [E2E-30-F07](HU/HU-30/README.md#criterios-de-aceptación-funcionales) |
| HU-30 | N01 | RNF-02 | Consultar el mapa sin conexión | [E2E-30-N01](HU/HU-30/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-30 | N02 | RNF-04 | Ofrecer una alternativa accesible al color y al toque | [E2E-30-N02](HU/HU-30/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-30 | N03 | RNF-03 | Mantener las etiquetas legibles en móvil | [E2E-30-N03](HU/HU-30/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-30 | N04 | RNF-05 | Consultar sin alterar la sesión | [E2E-30-N04](HU/HU-30/README.md#criterios-de-aceptación-y-escenarios-e2e) |
| HU-30 | N05 | RNF-12 | Usar lenguaje de entrenamiento en la interfaz | [E2E-30-N05](HU/HU-30/README.md#criterios-de-aceptación-no-funcionales) |
| HU-30 | N06 | RNF-13 | Limitar acciones y profundidad del recorrido | [E2E-30-N06](HU/HU-30/README.md#criterios-de-aceptación-no-funcionales) |
| HU-30 | N07 | RNF-14 | Mantener la jerarquía y el acceso a los controles | [E2E-30-N07](HU/HU-30/README.md#criterios-de-aceptación-no-funcionales) |
