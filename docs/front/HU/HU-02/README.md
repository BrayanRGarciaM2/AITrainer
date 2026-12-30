# HU-02 · Iniciar una rutina

[Índice de historias](../../Historias.md) · [Requisitos](../../Requisitos.md) · [Incidencia #2](https://github.com/BrayanRGarciaM2/AITrainer/issues/2)

## Historia de usuario

**Como** persona que entrena, **quiero** abrir una rutina con todos sus ejercicios cargados **para** empezar a entrenar sin preparar cada serie a mano.

## Interfaz móvil y web

**Abrir la preparación de la rutina recomendada** desde [HU-01 · Tu entrenamiento](../../HU/HU-01/README.md).

| [Móvil · 1 toque](mobile.png) | [Web · 1 clic](web.png) |
| --- | --- |
| [<img src="mobile.png" width="184" alt="Vista móvil. Iniciar una rutina">](mobile.png) | [<img src="web.png" width="620" alt="Vista web. Iniciar una rutina">](web.png) |

**Recorrido** · Empezar rutina

**Profundidad** · 1 en ambos formatos · [Cómo se midió y otras vistas](../../ux/README.md)

Se distinguen tres caminos de preparación. Elegir la rutina aún no avanza el ciclo.

## Caso de uso CU-02

![Use case · HU-02 · Start a routine](caso-de-uso.svg)

[Abrir el diagrama](caso-de-uso.svg) · [Secuencia](secuencia.svg) · [Componentes](componentes.svg) · [Paquetes](paquetes.svg) · [Archivo editable de draw.io](HU-02.drawio)

[Ver criterios funcionales](README.md#criterios-de-aceptación-funcionales) · [Ver criterios no funcionales](README.md#criterios-de-aceptación-no-funcionales)

**Condición previa.** Existe una rutina elegida y no hay otro borrador activo.

**Resultado esperado.** Guardar copia en el borrador y abrir la sesión.

**Ruta alternativa.** Plantilla incompleta. Explicar el problema sin iniciar la sesión.

**Alcance.** Preparación de la sesión · CU-02 · RF-01, RF-06 · RN-02, RN-07, RN-08

**Historias relacionadas.** [HU-01](https://github.com/BrayanRGarciaM2/AITrainer/issues/1) · [HU-03](https://github.com/BrayanRGarciaM2/AITrainer/issues/3) · [HU-04](https://github.com/BrayanRGarciaM2/AITrainer/issues/4) · [HU-28](https://github.com/BrayanRGarciaM2/AITrainer/issues/28) · [HU-29](https://github.com/BrayanRGarciaM2/AITrainer/issues/29)

## Criterios de aceptación y escenarios E2E

Cada criterio define un escenario pendiente de automatizar. Las variantes se comprueban por separado con datos de prueba.

### Criterios de aceptación funcionales

- [ ] **F01** · Cargar la rutina completa en una sola acción (RF-01).  
  **Dado** · Superior A con cuatro ejercicios y doce registros previstos.  
  **Cuando** · Inicio la rutina.  
  **Entonces** · Veo cuatro ejercicios en orden y doce registros con objetivos, cargas, unidades y descansos del plan.  
  Escenario `E2E-02-F01`

- [ ] **F02** · Distinguir plantilla y entrenamiento (RF-06).  
  **Dado** · Una sesión terminada de Superior A.  
  **Cuando** · Inicio y guardo otra Superior A con idénticos resultados.  
  **Entonces** · Las dos tienen identificadores diferentes y conservan la referencia a la misma plantilla.  
  Escenario `E2E-02-F02`

- [ ] **F03** · Fijar el plan de la sesión (RF-06).  
  **Dado** · Un borrador creado con la versión A.  
  **Cuando** · Actualizo el plan a B y retomo.  
  **Entonces** · El borrador conserva los ejercicios, la técnica y las referencias de A.  
  Escenario `E2E-02-F03`

- [ ] **F04** · Rechazar una rutina incompleta (RF-01).  
  **Dado** · Un plan con una rutina sin ejercicios.  
  **Cuando** · Intento usarla.  
  **Entonces** · Se explica qué falta y no aparece un borrador vacío.  
  Escenario `E2E-02-F04`

- [ ] **F05** · Elegir cómo preparar la sesión (RF-06).<br>
  **Dado** · Hay una rutina recomendada válida y ningún borrador pendiente.<br>
  **Cuando** · Pulso Empezar rutina.<br>
  **Entonces** · La preparación identifica la rutina y ofrece calentamiento guiado, temporizador y acceso al primer ejercicio si ya calenté. Ningún reloj de calentamiento empieza por sí solo.<br>
  Escenario `E2E-02-F05`

### Criterios de aceptación no funcionales

- [ ] **N01** · Iniciar sin instalar herramientas de desarrollo (RNF-01).  
  **Dado** · La aplicación y el plan están disponibles en un dispositivo compatible.  
  **Cuando** · Inicio la primera sesión sin instalar paquetes ni iniciar sesión en servicios externos.  
  **Entonces** · Puedo recorrer la rutina completa.  
  Escenario `E2E-02-N01`

- [ ] **N02** · Advertir de un borrador sin guardar (RNF-05).  
  **Dado** · El dispositivo no tiene espacio disponible.  
  **Cuando** · Inicio la rutina.  
  **Entonces** · Se indica el fallo y al volver al inicio no se anuncia una copia persistida inexistente.  
  Escenario `E2E-02-N02`

- [ ] **N03** · Usar lenguaje de entrenamiento en la interfaz (RNF-12).<br>
  **Dado** · Abro la vista para iniciar una rutina en móvil y web.<br>
  **Cuando** · Reviso la pantalla, los estados alternativos aplicables, los avisos y los diálogos, incluidos el título, la ruta visible y los nombres accesibles.<br>
  **Entonces** · Los textos propios de la aplicación describen acciones o datos de entrenamiento. No aparecen códigos de historias, casos, requisitos, pruebas, componentes ni paquetes, ni selectores de historias. Se conservan cantidades y posiciones reales.<br>
  Escenario `E2E-02-N03`

- [ ] **N04** · Limitar acciones y profundidad del recorrido (RNF-13).<br>
  **Dado** · Parto de «Tu entrenamiento» con los datos de F05 y los valores propuestos en la ficha.<br>
  **Cuando** · Realizo el recorrido «Empezar rutina» con toque y luego con ratón, en ejecuciones independientes.<br>
  **Entonces** · En cada formato se cumple el resultado de F05 con un máximo de 1 acción y 1 nivel de profundidad. Se mantienen los avisos y confirmaciones requeridos.<br>
  Escenario `E2E-02-N04`

- [ ] **N05** · Mantener la jerarquía y el acceso a los controles (RNF-14).<br>
  **Dado** · La vista de «Abrir la preparación de la rutina recomendada» se presenta a 320, 390, 900 y 1366 px de ancho o su equivalente lógico.<br>
  **Cuando** · Recorro los controles con entrada táctil o ratón y repito con teclado y lector de pantalla en los entornos compatibles.<br>
  **Entonces** · Las tres opciones tienen nombres distintos y reciben foco antes de los ajustes secundarios. Los controles se alcanzan en orden, con nombre y foco visible. Sus áreas activas miden al menos 44 × 44 unidades lógicas, sin recortes ni desplazamiento horizontal de la página.<br>
  Escenario `E2E-02-N05`

## Diseño lógico del frontend

[Catálogo de componentes](../../arquitectura/README.md) · [Definición JSON](../../arquitectura/componentes.json)

**Coordinación.** C03 · Session Management.

**Componentes participantes.** C01 · User Interface, C09 · Session Rules, C14 · Local Storage.

[Vista general del frontend](../../README.md) · [Catálogo de paquetes](../../arquitectura/paquetes.json)

### Componentes

Las flechas apuntan a las dependencias de cada componente.

![Components · HU-02 · Start a routine](componentes.svg)

### Secuencia

Las líneas de vida usan los mismos identificadores del catálogo. El flujo se lee de arriba abajo.

![Sequence · HU-02 · Start a routine](secuencia.svg)

### Paquetes

Los paquetes agrupan los componentes por responsabilidad.

![Packages · HU-02 · Start a routine](paquetes.svg)
