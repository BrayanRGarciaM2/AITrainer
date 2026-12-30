# HU-01 · Consultar la próxima rutina

[Índice de historias](../../Historias.md) · [Requisitos](../../Requisitos.md) · [Incidencia #1](https://github.com/BrayanRGarciaM2/AITrainer/issues/1)

## Historia de usuario

**Como** persona que entrena, **quiero** saber qué rutina sigue y por qué **para** retomar el ciclo aunque hayan pasado varios días.

## Interfaz móvil y web

**Leer la próxima rutina** desde [HU-01 · Tu entrenamiento](../../HU/HU-01/README.md).

| [Móvil · 0 toques](mobile.png) | [Web · 0 clics](web.png) |
| --- | --- |
| [<img src="mobile.png" width="184" alt="Vista móvil. Consultar la próxima rutina">](mobile.png) | [<img src="web.png" width="620" alt="Vista web. Consultar la próxima rutina">](web.png) |

**Recorrido** · Leer la recomendación

**Profundidad** · 0 en ambos formatos · [Cómo se midió y otras vistas](../../ux/README.md)

La recomendación y su motivo están visibles sin abrir un menú. El orden del ciclo también se expresa con texto.

## Caso de uso CU-01

![Use case · HU-01 · View the next routine](caso-de-uso.svg)

[Abrir el diagrama](caso-de-uso.svg) · [Secuencia](secuencia.svg) · [Componentes](componentes.svg) · [Paquetes](paquetes.svg) · [Archivo editable de draw.io](HU-01.drawio)

[Ver criterios funcionales](README.md#criterios-de-aceptación-funcionales) · [Ver criterios no funcionales](README.md#criterios-de-aceptación-no-funcionales)

**Condición previa.** Hay un plan activo con un ciclo ordenado.

**Resultado esperado.** Mostrar próxima rutina y motivo.

**Ruta alternativa.** Sin historial válido. Ofrecer el primer paso del ciclo.

**Alcance.** Preparación de la sesión · CU-01 · RF-02, RF-03, RF-05 · RN-01, RN-02, RN-03, RN-04, RN-09, RN-13

**Historias relacionadas.** [HU-02](https://github.com/BrayanRGarciaM2/AITrainer/issues/2) · [HU-03](https://github.com/BrayanRGarciaM2/AITrainer/issues/3) · [HU-17](https://github.com/BrayanRGarciaM2/AITrainer/issues/17) · [HU-25](https://github.com/BrayanRGarciaM2/AITrainer/issues/25)

## Criterios de aceptación y escenarios E2E

Cada criterio define un escenario pendiente de automatizar. Las variantes se comprueban por separado con datos de prueba.

### Criterios de aceptación funcionales

- [ ] **F01** · Proponer el inicio del ciclo cuando falta historial (RF-02).  
  **Dado** · Un plan nuevo sin sesiones.  
  **Cuando** · Abro el inicio.  
  **Entonces** · Veo Superior A y la indicación de que todavía no hay sesiones previas.  
  Escenario `E2E-01-F01`

- [ ] **F02** · Explicar la recomendación y anticipar el ciclo (RF-02, RF-03).  
  **Dado** · Superior A completa guardada el 5 de enero.  
  **Cuando** · Vuelvo el 15 de enero.  
  **Entonces** · Veo el último registro con su fecha, el motivo de avance e Inferior A seguida de Superior B, Inferior B y Superior A.  
  Escenario `E2E-01-F02`

- [ ] **F03** · Recalcular al recuperar datos (RF-02).  
  **Dado** · Un respaldo con Inferior A completa y una sugerencia obsoleta.  
  **Cuando** · Lo restauro y vuelvo al inicio.  
  **Entonces** · La recomendación es Superior B aunque el archivo sugiera otro paso.  
  Escenario `E2E-01-F03`

- [ ] **F04** · Descartar registros ajenos al ciclo para el cálculo (RF-02, RF-05).  
  **Dado** · Una sesión válida de Superior A y otra posterior fuera del ciclo.  
  **Cuando** · Consulto el inicio.  
  **Entonces** · Sigue correspondiendo Inferior A y la sesión antigua se conserva en el historial.  
  Escenario `E2E-01-F04`

- [ ] **F05** · Identificar qué entrenar hoy (RF-03).<br>
  **Dado** · El último entrenamiento válido fue Inferior B y el ciclo vuelve a Superior A.<br>
  **Cuando** · Leo la pantalla Hoy sin abrir un menú.<br>
  **Entonces** · Veo Superior A, el motivo de la recomendación y las opciones de empezar o cambiar de rutina.<br>
  Escenario `E2E-01-F05`

### Criterios de aceptación no funcionales

- [ ] **N01** · Consultar la recomendación sin conexión (RNF-02).  
  **Dado** · El plan ya está disponible en el dispositivo.  
  **Cuando** · Desactivo la red y vuelvo a abrir el inicio.  
  **Entonces** · La rutina y la explicación coinciden con las obtenidas con conexión.  
  Escenario `E2E-01-N01`

- [ ] **N02** · Reproducir la decisión con datos de prueba (RNF-11).  
  **Dado** · Dos copias del mismo historial sintético en orden de importación inverso.  
  **Cuando** · Consulto ambas.  
  **Entonces** · La rutina coincide y los registros con solo fecha no adquieren horas inventadas.  
  Escenario `E2E-01-N02`

- [ ] **N03** · Usar lenguaje de entrenamiento en la interfaz (RNF-12).<br>
  **Dado** · Abro la vista para consultar la próxima rutina en móvil y web.<br>
  **Cuando** · Reviso la pantalla, los estados alternativos aplicables, los avisos y los diálogos, incluidos el título, la ruta visible y los nombres accesibles.<br>
  **Entonces** · Los textos propios de la aplicación describen acciones o datos de entrenamiento. No aparecen códigos de historias, casos, requisitos, pruebas, componentes ni paquetes, ni selectores de historias. Se conservan cantidades y posiciones reales.<br>
  Escenario `E2E-01-N03`

- [ ] **N04** · Limitar acciones y profundidad del recorrido (RNF-13).<br>
  **Dado** · Parto de «Tu entrenamiento» con los datos de F05 y los valores propuestos en la ficha.<br>
  **Cuando** · Realizo el recorrido «Leer la recomendación» con toque y luego con ratón, en ejecuciones independientes.<br>
  **Entonces** · En cada formato se cumple el resultado de F05 con un máximo de 0 acciones y 0 niveles de profundidad. Se mantienen los avisos y confirmaciones requeridos.<br>
  Escenario `E2E-01-N04`

- [ ] **N05** · Mantener la jerarquía y el acceso a los controles (RNF-14).<br>
  **Dado** · La vista de «Leer la próxima rutina» se presenta a 320, 390, 900 y 1366 px de ancho o su equivalente lógico.<br>
  **Cuando** · Recorro los controles con entrada táctil o ratón y repito con teclado y lector de pantalla en los entornos compatibles.<br>
  **Entonces** · El nombre de la próxima rutina y la explicación se leen antes de la lista de ejercicios. El orden del ciclo se entiende sin las barras de color. Los controles se alcanzan en orden, con nombre y foco visible. Sus áreas activas miden al menos 44 × 44 unidades lógicas, sin recortes ni desplazamiento horizontal de la página.<br>
  Escenario `E2E-01-N05`

## Diseño lógico del frontend

[Catálogo de componentes](../../arquitectura/README.md) · [Definición JSON](../../arquitectura/componentes.json)

**Coordinación.** C02 · Routine Management.

**Componentes participantes.** C01 · User Interface, C08 · Cycle Rules, C14 · Local Storage.

[Vista general del frontend](../../README.md) · [Catálogo de paquetes](../../arquitectura/paquetes.json)

### Componentes

Las flechas apuntan a las dependencias de cada componente.

![Components · HU-01 · View the next routine](componentes.svg)

### Secuencia

Las líneas de vida usan los mismos identificadores del catálogo. El flujo se lee de arriba abajo.

![Sequence · HU-01 · View the next routine](secuencia.svg)

### Paquetes

Los paquetes agrupan los componentes por responsabilidad.

![Packages · HU-01 · View the next routine](paquetes.svg)
