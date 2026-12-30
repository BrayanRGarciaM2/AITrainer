# HU-23 · Exportar entrenamientos

[Índice de historias](../../Historias.md) · [Requisitos](../../Requisitos.md) · [Incidencia #23](https://github.com/BrayanRGarciaM2/AITrainer/issues/23)

## Historia de usuario

**Como** persona que entrena, **quiero** exportar sesiones individuales o el historial local **para** trasladar resultados a otra herramienta sin duplicarlos.

## Interfaz móvil y web

**Exportar la sesión seleccionada** desde [HU-22 · Historial](../../HU/HU-22/README.md).

| [Móvil · 2 toques](mobile.png) | [Web · 2 clics](web.png) |
| --- | --- |
| [<img src="mobile.png" width="184" alt="Vista móvil. Exportar entrenamientos">](mobile.png) | [<img src="web.png" width="620" alt="Vista web. Exportar entrenamientos">](web.png) |

**Recorrido** · Exportar entrenamientos → Descargar JSON

**Profundidad** · 1 en ambos formatos · [Cómo se midió y otras vistas](../../ux/README.md)

Se distingue la sesión del historial completo. La descarga de ejemplo no confirma una transferencia a Sheets.

## Caso de uso CU-23

![Use case · HU-23 · Export workouts](caso-de-uso.svg)

[Abrir el diagrama](caso-de-uso.svg) · [Secuencia](secuencia.svg) · [Componentes](componentes.svg) · [Paquetes](paquetes.svg) · [Archivo editable de draw.io](HU-23.drawio)

[Ver criterios funcionales](README.md#criterios-de-aceptación-funcionales) · [Ver criterios no funcionales](README.md#criterios-de-aceptación-no-funcionales)

**Condición previa.** Se ha abierto la opción de exportar sesiones locales.

**Resultado esperado.** Ofrecer archivo individual o de historial.

**Ruta alternativa.** No hay sesiones locales. Indicar que no hay resultados que exportar.

**Alcance.** Historial y archivos · CU-23 · RF-20, RF-27 · RN-08, RN-09, RN-14

**Historias relacionadas.** [HU-22](https://github.com/BrayanRGarciaM2/AITrainer/issues/22) · [HU-24](https://github.com/BrayanRGarciaM2/AITrainer/issues/24) · [HU-25](https://github.com/BrayanRGarciaM2/AITrainer/issues/25)

## Criterios de aceptación y escenarios E2E

Cada criterio define un escenario pendiente de automatizar. Las variantes se comprueban por separado con datos de prueba.

### Criterios de aceptación funcionales

- [ ] **F01** · Mantener el identificador al exportar (RF-20).  
  **Dado** · Elijo una sesión guardada con nota y RIR.  
  **Cuando** · La descargo dos veces en JSON.  
  **Entonces** · Ambos archivos contienen el mismo identificador y los mismos resultados que el detalle.  
  Escenario `E2E-23-F01`

- [ ] **F02** · Limitar el historial exportado (RF-20, RF-27).  
  **Dado** · Existen dos sesiones locales, un borrador y cinco resúmenes externos.  
  **Cuando** · Exporto el historial.  
  **Entonces** · El archivo conserva solo las dos sesiones y las decisiones parciales correspondientes.  
  Escenario `E2E-23-F02`

- [ ] **F03** · Preparar el traslado opcional a tabla (RF-27).  
  **Dado** · Un archivo contiene dos series medidas, omisiones, revisiones y descansos.  
  **Cuando** · Solicito la conversión opcional a CSV.  
  **Entonces** · El resultado tiene dos filas de datos con las unidades originales y ninguna fila inventada.  
  Escenario `E2E-23-F03`

- [ ] **F04** · Evitar una exportación vacía engañosa (RF-20).  
  **Dado** · Solo hay referencias importadas.  
  **Cuando** · Consulto la exportación de sesiones locales.  
  **Entonces** · Se indica que no hay sesiones nuevas para trasladar.  
  Escenario `E2E-23-F04`

- [ ] **F05** · Comprobar el alcance de una exportación (RF-20).<br>
  **Dado** · Hay dos sesiones locales y una está seleccionada para exportar.<br>
  **Cuando** · Abro Exportar entrenamientos y solicito el JSON de la sesión seleccionada.<br>
  **Entonces** · Antes de descargar identifico la sesión incluida. El archivo entregado contiene únicamente esa sesión y se indica que la descarga se inició.<br>
  Escenario `E2E-23-F05`

### Criterios de aceptación no funcionales

- [ ] **N01** · Distinguir descarga de importación externa (RNF-10).  
  **Dado** · Inicio una descarga desde el historial.  
  **Cuando** · Reviso su estado.  
  **Entonces** · El mensaje se limita a la descarga y no da por actualizada ninguna hoja externa.  
  Escenario `E2E-23-N01`

- [ ] **N02** · Exportar bajo control del usuario (RNF-06).  
  **Dado** · Conservo una sesión local y observo el tráfico de red.  
  **Cuando** · Descargo la sesión sin abrir servicios externos.  
  **Entonces** · No se envían resultados ni notas y el archivo queda bajo control del usuario.  
  Escenario `E2E-23-N02`

- [ ] **N03** · Usar lenguaje de entrenamiento en la interfaz (RNF-12).<br>
  **Dado** · Abro la vista para exportar entrenamientos en móvil y web.<br>
  **Cuando** · Reviso la pantalla, los estados alternativos aplicables, los avisos y los diálogos, incluidos el título, la ruta visible y los nombres accesibles.<br>
  **Entonces** · Los textos propios de la aplicación describen acciones o datos de entrenamiento. No aparecen códigos de historias, casos, requisitos, pruebas, componentes ni paquetes, ni selectores de historias. Se conservan cantidades y posiciones reales.<br>
  Escenario `E2E-23-N03`

- [ ] **N04** · Limitar acciones y profundidad del recorrido (RNF-13).<br>
  **Dado** · Parto de «Historial» con los datos de F05 y los valores propuestos en la ficha.<br>
  **Cuando** · Realizo el recorrido «Exportar entrenamientos → Descargar JSON» con toque y luego con ratón, en ejecuciones independientes.<br>
  **Entonces** · En cada formato se cumple el resultado de F05 con un máximo de 2 acciones y 1 nivel de profundidad. Se mantienen los avisos y confirmaciones requeridos.<br>
  Escenario `E2E-23-N04`

- [ ] **N05** · Mantener la jerarquía y el acceso a los controles (RNF-14).<br>
  **Dado** · La vista de «Exportar la sesión seleccionada» se presenta a 320, 390, 900 y 1366 px de ancho o su equivalente lógico.<br>
  **Cuando** · Recorro los controles con entrada táctil o ratón y repito con teclado y lector de pantalla en los entornos compatibles.<br>
  **Entonces** · Las opciones de sesión e historial anuncian su alcance y selección. El botón de descarga identifica el formato. Los controles se alcanzan en orden, con nombre y foco visible. Sus áreas activas miden al menos 44 × 44 unidades lógicas, sin recortes ni desplazamiento horizontal de la página.<br>
  Escenario `E2E-23-N05`

## Diseño lógico del frontend

[Catálogo de componentes](../../arquitectura/README.md) · [Definición JSON](../../arquitectura/componentes.json)

**Coordinación.** C06 · Backup Management.

**Componentes participantes.** C01 · User Interface, C12 · Data Exchange Rules, C14 · Local Storage, C16 · Local Files.

[Vista general del frontend](../../README.md) · [Catálogo de paquetes](../../arquitectura/paquetes.json)

### Componentes

Las flechas apuntan a las dependencias de cada componente.

![Components · HU-23 · Export workouts](componentes.svg)

### Secuencia

Las líneas de vida usan los mismos identificadores del catálogo. El flujo se lee de arriba abajo.

![Sequence · HU-23 · Export workouts](secuencia.svg)

### Paquetes

Los paquetes agrupan los componentes por responsabilidad.

![Packages · HU-23 · Export workouts](paquetes.svg)
