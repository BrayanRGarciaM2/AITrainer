# HU-03 · Elegir otra rutina

[Índice de historias](../../Historias.md) · [Requisitos](../../Requisitos.md) · [Incidencia #3](https://github.com/BrayanRGarciaM2/AITrainer/issues/3)

## Historia de usuario

**Como** persona que entrena, **quiero** elegir una rutina distinta de la sugerida **para** adaptar la sesión de hoy sin perder la continuidad.

## Interfaz móvil y web

**Sustituir la recomendación** desde [HU-01 · Tu entrenamiento](../../HU/HU-01/README.md).

| [Móvil · 3 toques](mobile.png) | [Web · 3 clics](web.png) |
| --- | --- |
| [<img src="mobile.png" width="184" alt="HU-03 en móvil. Elegir otra rutina">](mobile.png) | [<img src="web.png" width="620" alt="HU-03 en web. Elegir otra rutina">](web.png) |

**Recorrido** · Cambiar → Inferior A → Usar Inferior A

**Profundidad** · 1 en ambos formatos · [Cómo se midió y otras vistas](../../ux/README.md)

Una selección visible y reversible evita iniciar una rutina por error. Se conserva la sugerencia original.

## Caso de uso CU-03

![Use case · HU-03 · Choose a different routine](caso-de-uso.svg)

[Abrir el diagrama](caso-de-uso.svg) · [Secuencia](secuencia.svg) · [Componentes](componentes.svg) · [Paquetes](paquetes.svg) · [Archivo editable de draw.io](HU-03.drawio)

[Ver criterios funcionales](README.md#criterios-de-aceptación-funcionales) · [Ver criterios no funcionales](README.md#criterios-de-aceptación-no-funcionales)

**Condición previa.** Hay una recomendación y al menos otra rutina válida.

**Resultado esperado.** Iniciar la opción elegida sin adelantar el ciclo.

**Ruta alternativa.** Se cancela el cambio. Restablecer la sugerencia original.

**Alcance.** Preparación de la sesión · CU-03 · RF-04 · RN-01, RN-02, RN-04

**Historias relacionadas.** [HU-01](https://github.com/BrayanRGarciaM2/AITrainer/issues/1) · [HU-02](https://github.com/BrayanRGarciaM2/AITrainer/issues/2) · [HU-15](https://github.com/BrayanRGarciaM2/AITrainer/issues/15) · [HU-17](https://github.com/BrayanRGarciaM2/AITrainer/issues/17)

## Criterios de aceptación y escenarios E2E

Cada criterio define un escenario pendiente de automatizar. Las variantes se comprueban por separado con datos de prueba.

### Criterios de aceptación funcionales

- [ ] **F01** · Permitir una elección distinta (RF-04).  
  **Dado** · Se sugiere Superior A.  
  **Cuando** · Selecciono Inferior B e inicio.  
  **Entonces** · El título y los ejercicios corresponden a Inferior B.  
  Escenario `E2E-03-F01`

- [ ] **F02** · Recuperar la recomendación antes de iniciar (RF-04).  
  **Dado** · He escogido Inferior B en lugar de Superior A.  
  **Cuando** · Vuelvo a la sugerencia.  
  **Entonces** · Veo Superior A y no se ha creado ninguna sesión.  
  Escenario `E2E-03-F02`

- [ ] **F03** · Avanzar desde lo efectivamente realizado (RF-04).  
  **Dado** · Se recomendaba Superior A.  
  **Cuando** · Elijo y guardo Superior B completa.  
  **Entonces** · El inicio propone Inferior B.  
  Escenario `E2E-03-F03`

- [ ] **F04** · Respetar el avance de una parcial manual (RF-04).  
  **Dado** · Elijo Superior B sin completar todas las series.  
  **Cuando** · Guardo con la decisión de mantener.  
  **Entonces** · Superior B queda como siguiente y conserva los resultados parciales.  
  Escenario `E2E-03-F04`

### Criterios de aceptación no funcionales

- [ ] **N01** · Elegir solo con teclado (RNF-04).  
  **Dado** · El selector está cerrado.  
  **Cuando** · Lo abro, cambio de rutina y confirmo usando el teclado.  
  **Entonces** · El foco se ve en cada paso y la sesión corresponde a la opción confirmada.  
  Escenario `E2E-03-N01`

- [ ] **N02** · Diferenciar sugerencia y elección sin depender del color (RNF-10).  
  **Dado** · La opción manual difiere de la sugerencia.  
  **Cuando** · Reviso la selección antes de iniciar.  
  **Entonces** · Un texto identifica la rutina elegida y la acción para recuperar la recomendación.  
  Escenario `E2E-03-N02`

## Diseño lógico del frontend

[Catálogo de componentes](../../arquitectura/README.md) · [Definición JSON](../../arquitectura/componentes.json)

**Coordinación.** C02 · Routine Management.

**Componentes participantes.** C01 · User Interface, C08 · Cycle Rules, C14 · Local Storage.

[Vista general del frontend](../../README.md) · [Catálogo de paquetes](../../arquitectura/paquetes.json)

### Componentes

Las flechas apuntan a las dependencias de cada componente.

![Components · HU-03 · Choose a different routine](componentes.svg)

### Secuencia

Las líneas de vida usan los mismos identificadores del catálogo. El flujo se lee de arriba abajo.

![Sequence · HU-03 · Choose a different routine](secuencia.svg)

### Paquetes

Los paquetes agrupan los componentes por responsabilidad.

![Packages · HU-03 · Choose a different routine](paquetes.svg)
