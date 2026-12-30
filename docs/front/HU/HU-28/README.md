# HU-28 · Actualizar el plan desde JSON

[Índice de historias](../../Historias.md) · [Requisitos](../../Requisitos.md) · [Incidencia #28](https://github.com/BrayanRGarciaM2/AITrainer/issues/28)

## Historia de usuario

**Como** persona que entrena, **quiero** cargar una nueva versión del plan **para** cambiar mis próximas rutinas sin reescribir el pasado.

## Interfaz móvil y web

**Activar una versión compatible ya seleccionada** desde [HU-27 · Datos y respaldos](../../HU/HU-27/README.md).

| [Móvil · 2 toques](mobile.png) | [Web · 2 clics](web.png) |
| --- | --- |
| [<img src="mobile.png" width="184" alt="Vista móvil. Actualizar el plan desde JSON">](mobile.png) | [<img src="web.png" width="620" alt="Vista web. Actualizar el plan desde JSON">](web.png) |

**Recorrido** · Actualizar plan → Activar nueva versión

**Profundidad** · 1 en ambos formatos · [Cómo se midió y otras vistas](../../ux/README.md)

Se comparan ambas versiones y se destaca qué ocurrirá con el borrador y las sesiones anteriores.

## Caso de uso CU-28

![Use case · HU-28 · Update the plan from JSON](caso-de-uso.svg)

[Abrir el diagrama](caso-de-uso.svg) · [Secuencia](secuencia.svg) · [Componentes](componentes.svg) · [Paquetes](paquetes.svg) · [Archivo editable de draw.io](HU-28.drawio)

[Ver criterios funcionales](README.md#criterios-de-aceptación-funcionales) · [Ver criterios no funcionales](README.md#criterios-de-aceptación-no-funcionales)

**Condición previa.** Hay un plan activo y se selecciona una versión de reemplazo.

**Resultado esperado.** Activar la nueva versión solo para sesiones futuras.

**Ruta alternativa.** Plan no compatible. Conservar versión anterior y explicar el motivo.

**Alcance.** Historial y archivos · CU-28 · RF-26 · RN-08, RN-10, RN-13

**Historias relacionadas.** [HU-02](https://github.com/BrayanRGarciaM2/AITrainer/issues/2) · [HU-04](https://github.com/BrayanRGarciaM2/AITrainer/issues/4) · [HU-22](https://github.com/BrayanRGarciaM2/AITrainer/issues/22) · [HU-29](https://github.com/BrayanRGarciaM2/AITrainer/issues/29)

## Criterios de aceptación y escenarios E2E

Cada criterio define un escenario pendiente de automatizar. Las variantes se comprueban por separado con datos de prueba.

### Criterios de aceptación funcionales

- [ ] **F01** · Aplicar el nuevo plan a sesiones futuras (RF-26).  
  **Dado** · El plan A incluye un ejercicio y B lo sustituye.  
  **Cuando** · Cargo el plan compatible B e inicio una nueva sesión.  
  **Entonces** · Veo el ejercicio de B y la sesión identifica esa versión.  
  Escenario `E2E-28-F01`

- [ ] **F02** · Respetar los resultados históricos (RF-26).  
  **Dado** · Hay una sesión cerrada con la versión A.  
  **Cuando** · Activo B y vuelvo a exportar la sesión cerrada.  
  **Entonces** · Resultados, identificador, fecha, duración y referencia a A coinciden con el original.  
  Escenario `E2E-28-F02`

- [ ] **F03** · Respetar la copia del borrador (RF-26).  
  **Dado** · Un borrador conserva las cargas y la guía generada con el catálogo de A.  
  **Cuando** · Actualizo a B y reanudo.  
  **Entonces** · Se mantienen los ejercicios, la guía, las cargas y la posición de A hasta terminar.  
  Escenario `E2E-28-F03`

- [ ] **F04** · Comparar versiones antes de activar un plan (RF-26).<br>
  **Dado** · La versión 1 tiene una sesión en borrador y la versión 2 ya está seleccionada y validada.<br>
  **Cuando** · Abro Actualizar plan y activo la nueva versión.<br>
  **Entonces** · Antes de confirmar veo la versión actual, la propuesta y el efecto sobre el borrador. Se confirma la versión 2 para la próxima sesión.<br>
  Escenario `E2E-28-F04`

### Criterios de aceptación no funcionales

- [ ] **N01** · Rechazar versiones desconocidas sin pérdida (RNF-08).  
  **Dado** · El archivo declara una versión no admitida.  
  **Cuando** · Intento activar el nuevo plan.  
  **Entonces** · Se indica la incompatibilidad y al volver a abrir permanece el anterior con sus sesiones.  
  Escenario `E2E-28-N01`

- [ ] **N02** · Validar el archivo antes de activarlo (RNF-09).  
  **Dado** · Una rutina tiene ejercicios incompletos o referencias inseguras.  
  **Cuando** · Intento actualizar el plan.  
  **Entonces** · La aplicación identifica el problema y no sustituye silenciosamente el plan válido.  
  Escenario `E2E-28-N02`

- [ ] **N03** · Usar lenguaje de entrenamiento en la interfaz (RNF-12).<br>
  **Dado** · Abro la vista para actualizar el plan desde JSON en móvil y web.<br>
  **Cuando** · Reviso la pantalla, los estados alternativos aplicables, los avisos y los diálogos, incluidos el título, la ruta visible y los nombres accesibles.<br>
  **Entonces** · Los textos propios de la aplicación describen acciones o datos de entrenamiento. No aparecen códigos de historias, casos, requisitos, pruebas, componentes ni paquetes, ni selectores de historias. Se conservan cantidades y posiciones reales.<br>
  Escenario `E2E-28-N03`

- [ ] **N04** · Limitar acciones y profundidad del recorrido (RNF-13).<br>
  **Dado** · Parto de «Datos y respaldos» con los datos de F04 y los valores propuestos en la ficha.<br>
  **Cuando** · Realizo el recorrido «Actualizar plan → Activar nueva versión» con toque y luego con ratón, en ejecuciones independientes.<br>
  **Entonces** · En cada formato se cumple el resultado de F04 con un máximo de 2 acciones y 1 nivel de profundidad. Se mantienen los avisos y confirmaciones requeridos.<br>
  Escenario `E2E-28-N04`

- [ ] **N05** · Mantener la jerarquía y el acceso a los controles (RNF-14).<br>
  **Dado** · La vista de «Activar una versión compatible ya seleccionada» se presenta a 320, 390, 900 y 1366 px de ancho o su equivalente lógico.<br>
  **Cuando** · Recorro los controles con entrada táctil o ratón y repito con teclado y lector de pantalla en los entornos compatibles.<br>
  **Entonces** · Las versiones tienen etiquetas de actual y propuesta. La explicación del efecto sobre el historial se lee antes del botón de activación. Los controles se alcanzan en orden, con nombre y foco visible. Sus áreas activas miden al menos 44 × 44 unidades lógicas, sin recortes ni desplazamiento horizontal de la página.<br>
  Escenario `E2E-28-N05`

## Diseño lógico del frontend

[Catálogo de componentes](../../arquitectura/README.md) · [Definición JSON](../../arquitectura/componentes.json)

**Coordinación.** C02 · Routine Management.

**Componentes participantes.** C01 · User Interface, C12 · Data Exchange Rules, C14 · Local Storage, C16 · Local Files.

[Vista general del frontend](../../README.md) · [Catálogo de paquetes](../../arquitectura/paquetes.json)

### Componentes

Las flechas apuntan a las dependencias de cada componente.

![Components · HU-28 · Update the plan from JSON](componentes.svg)

### Secuencia

Las líneas de vida usan los mismos identificadores del catálogo. El flujo se lee de arriba abajo.

![Sequence · HU-28 · Update the plan from JSON](secuencia.svg)

### Paquetes

Los paquetes agrupan los componentes por responsabilidad.

![Packages · HU-28 · Update the plan from JSON](paquetes.svg)
