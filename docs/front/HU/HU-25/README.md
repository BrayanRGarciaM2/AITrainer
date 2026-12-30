# HU-25 · Importar y combinar datos

[Índice de historias](../../Historias.md) · [Requisitos](../../Requisitos.md) · [Incidencia #25](https://github.com/BrayanRGarciaM2/AITrainer/issues/25)

## Historia de usuario

**Como** persona que entrena, **quiero** combinar un respaldo con los datos actuales **para** recuperar información sin sobrescribir ni duplicar sesiones.

## Interfaz móvil y web

**Combinar un archivo de ejemplo ya seleccionado** desde [HU-27 · Datos y respaldos](../../HU/HU-27/README.md).

| [Móvil · 2 toques](mobile.png) | [Web · 2 clics](web.png) |
| --- | --- |
| [<img src="mobile.png" width="184" alt="Vista móvil. Importar y combinar datos">](mobile.png) | [<img src="web.png" width="620" alt="Vista web. Importar y combinar datos">](web.png) |

**Recorrido** · Importar respaldo → Combinar datos

**Profundidad** · 1 en ambos formatos · [Cómo se midió y otras vistas](../../ux/README.md)

La vista previa diferencia nuevos, repetidos y conflictos. Una ayuda explica cómo resolver conflictos antes de combinar.

## Caso de uso CU-25

![Use case · HU-25 · Import and merge data](caso-de-uso.svg)

[Abrir el diagrama](caso-de-uso.svg) · [Secuencia](secuencia.svg) · [Componentes](componentes.svg) · [Paquetes](paquetes.svg) · [Archivo editable de draw.io](HU-25.drawio)

[Ver criterios funcionales](README.md#criterios-de-aceptación-funcionales) · [Ver criterios no funcionales](README.md#criterios-de-aceptación-no-funcionales)

**Condición previa.** El usuario elige una copia completa o una sesión compatible.

**Resultado esperado.** Combinar datos y recalcular ciclo y revisiones.

**Ruta alternativa.** Hay un conflicto de identidad u origen. Detener la operación sin modificar el estado previo.

**Alcance.** Historial y archivos · CU-25 · RF-23 · RN-01, RN-08, RN-09, RN-10, RN-11, RN-13

**Historias relacionadas.** [HU-01](https://github.com/BrayanRGarciaM2/AITrainer/issues/1) · [HU-04](https://github.com/BrayanRGarciaM2/AITrainer/issues/4) · [HU-17](https://github.com/BrayanRGarciaM2/AITrainer/issues/17) · [HU-24](https://github.com/BrayanRGarciaM2/AITrainer/issues/24) · [HU-26](https://github.com/BrayanRGarciaM2/AITrainer/issues/26)

## Criterios de aceptación y escenarios E2E

Cada criterio define un escenario pendiente de automatizar. Las variantes se comprueban por separado con datos de prueba.

### Criterios de aceptación funcionales

- [ ] **F01** · Recuperar una copia compatible (RF-23).  
  **Dado** · Un entorno vacío y una copia con sesiones y decisiones.  
  **Cuando** · Importo el archivo.  
  **Entonces** · Se recuperan los registros y la siguiente rutina se calcula desde el historial.  
  Escenario `E2E-25-F01`

- [ ] **F02** · Hacer repetible la importación (RF-23).  
  **Dado** · Un archivo contiene una sesión, una revisión y una caminata.  
  **Cuando** · Lo importo dos veces.  
  **Entonces** · Se conserva una instancia de cada registro y la segunda importación no incrementa contadores.  
  Escenario `E2E-25-F02`

- [ ] **F03** · Rechazar contradicciones sin cambios parciales (RF-23).  
  **Dado** · Una copia contiene un registro nuevo y otro con identidad conocida pero carga diferente.  
  **Cuando** · Intento combinar.  
  **Entonces** · Se indica el conflicto y ninguno de los dos cambios se aplica.  
  Escenario `E2E-25-F03`

- [ ] **F04** · Distinguir sesiones similares con identidad distinta (RF-23).  
  **Dado** · Dos sesiones válidas comparten rutina, fecha y resultados sin vínculo explícito.  
  **Cuando** · Las importo.  
  **Entonces** · Ambas permanecen visibles con sus identidades.  
  Escenario `E2E-25-F04`

- [ ] **F05** · Comprobar los recuentos de la importación (RF-23).<br>
  **Dado** · Está seleccionada una copia compatible con cuatro registros nuevos, dos duplicados exactos y ningún conflicto.<br>
  **Cuando** · Abro la importación, reviso la vista previa y combino los datos.<br>
  **Entonces** · Los tres recuentos coinciden con el archivo. Se incorporan cuatro registros y se informa de los dos duplicados omitidos.<br>
  Escenario `E2E-25-F05`

### Criterios de aceptación no funcionales

- [ ] **N01** · Rechazar una versión desconocida u origen incompatible (RNF-08).  
  **Dado** · Dispongo de una copia con versión desconocida y otra de un libro distinto.  
  **Cuando** · Intento restaurarlas por separado.  
  **Entonces** · Se informa la incompatibilidad correspondiente y el plan activo no cambia.  
  Escenario `E2E-25-N01`

- [ ] **N02** · Recuperarse de falta de espacio (RNF-05).  
  **Dado** · La validación es correcta pero no cabe la copia.  
  **Cuando** · Intento confirmar y vuelvo a abrir.  
  **Entonces** · Permanece el historial anterior sin registros parciales y no se informa éxito.  
  Escenario `E2E-25-N02`

- [ ] **N03** · Validar estructura y enlaces antes de confirmar (RNF-09).  
  **Dado** · La copia incluye una estructura inválida o una referencia peligrosa.  
  **Cuando** · La selecciono.  
  **Entonces** · Se impide cargar contenido inseguro y los datos locales siguen utilizables.  
  Escenario `E2E-25-N03`

- [ ] **N04** · Usar lenguaje de entrenamiento en la interfaz (RNF-12).<br>
  **Dado** · Abro la vista para importar y combinar datos en móvil y web.<br>
  **Cuando** · Reviso la pantalla, los estados alternativos aplicables, los avisos y los diálogos, incluidos el título, la ruta visible y los nombres accesibles.<br>
  **Entonces** · Los textos propios de la aplicación describen acciones o datos de entrenamiento. No aparecen códigos de historias, casos, requisitos, pruebas, componentes ni paquetes, ni selectores de historias. Se conservan cantidades y posiciones reales.<br>
  Escenario `E2E-25-N04`

- [ ] **N05** · Limitar acciones y profundidad del recorrido (RNF-13).<br>
  **Dado** · Parto de «Datos y respaldos» con los datos de F05 y los valores propuestos en la ficha.<br>
  **Cuando** · Realizo el recorrido «Importar respaldo → Combinar datos» con toque y luego con ratón, en ejecuciones independientes.<br>
  **Entonces** · En cada formato se cumple el resultado de F05 con un máximo de 2 acciones y 1 nivel de profundidad. Se mantienen los avisos y confirmaciones requeridos.<br>
  Escenario `E2E-25-N05`

- [ ] **N06** · Mantener la jerarquía y el acceso a los controles (RNF-14).<br>
  **Dado** · La vista de «Combinar un archivo de ejemplo ya seleccionado» se presenta a 320, 390, 900 y 1366 px de ancho o su equivalente lógico.<br>
  **Cuando** · Recorro los controles con entrada táctil o ratón y repito con teclado y lector de pantalla en los entornos compatibles.<br>
  **Entonces** · Cada cantidad se anuncia junto a su categoría. Un conflicto se comunica con texto y deja la confirmación inactiva hasta resolverlo. Los controles se alcanzan en orden, con nombre y foco visible. Sus áreas activas miden al menos 44 × 44 unidades lógicas, sin recortes ni desplazamiento horizontal de la página.<br>
  Escenario `E2E-25-N06`

## Diseño lógico del frontend

[Catálogo de componentes](../../arquitectura/README.md) · [Definición JSON](../../arquitectura/componentes.json)

**Coordinación.** C06 · Backup Management.

**Componentes participantes.** C01 · User Interface, C08 · Cycle Rules, C12 · Data Exchange Rules, C14 · Local Storage, C16 · Local Files.

[Vista general del frontend](../../README.md) · [Catálogo de paquetes](../../arquitectura/paquetes.json)

### Componentes

Las flechas apuntan a las dependencias de cada componente.

![Components · HU-25 · Import and merge data](componentes.svg)

### Secuencia

Las líneas de vida usan los mismos identificadores del catálogo. El flujo se lee de arriba abajo.

![Sequence · HU-25 · Import and merge data](secuencia.svg)

### Paquetes

Los paquetes agrupan los componentes por responsabilidad.

![Packages · HU-25 · Import and merge data](paquetes.svg)
