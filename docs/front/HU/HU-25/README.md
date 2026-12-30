# HU-25 · Importar y combinar datos

[Índice de historias](../../Historias.md) · [Requisitos](../../Requisitos.md) · [Incidencia #25](https://github.com/BrayanRGarciaM2/AITrainer/issues/25)

## Historia de usuario

**Como** persona que entrena, **quiero** combinar un respaldo con los datos actuales **para** recuperar información sin sobrescribir ni duplicar sesiones.

## Interfaz móvil y web

**Combinar un archivo de ejemplo ya seleccionado** desde [HU-27 · Datos y respaldos](../../HU/HU-27/README.md).

| [Móvil · 2 toques](mobile.png) | [Web · 2 clics](web.png) |
| --- | --- |
| [<img src="mobile.png" width="184" alt="HU-25 en móvil. Importar y combinar datos">](mobile.png) | [<img src="web.png" width="620" alt="HU-25 en web. Importar y combinar datos">](web.png) |

**Recorrido** · Importar respaldo → Combinar datos

**Profundidad** · 1 en ambos formatos · [Cómo se midió y otras vistas](../../ux/README.md)

La vista previa diferencia nuevos, repetidos y conflictos. El ejemplo de conflicto muestra cómo se detiene la operación.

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
