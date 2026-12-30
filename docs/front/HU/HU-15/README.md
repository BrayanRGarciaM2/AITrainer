# HU-15 · Guardar el entrenamiento

[Índice de historias](../../Historias.md) · [Requisitos](../../Requisitos.md) · [Incidencia #15](https://github.com/BrayanRGarciaM2/AITrainer/issues/15)

## Historia de usuario

**Como** persona que entrena, **quiero** guardar un entrenamiento completo o parcial **para** conservar los resultados y dar continuidad al ciclo.

## Interfaz móvil y web

**Guardar una sesión completa revisada** desde [HU-16 · Resumen y fecha](../../HU/HU-16/README.md).

| [Móvil · 2 toques](mobile.png) | [Web · 2 clics](web.png) |
| --- | --- |
| [<img src="mobile.png" width="184" alt="HU-15 en móvil. Guardar el entrenamiento">](mobile.png) | [<img src="web.png" width="620" alt="HU-15 en web. Guardar el entrenamiento">](web.png) |

**Recorrido** · Confirmar resumen → Guardar entrenamiento

**Profundidad** · 1 en ambos formatos · [Cómo se midió y otras vistas](../../ux/README.md)

Se anticipa la siguiente rutina y se distingue la confirmación de la acción de guardar.

## Caso de uso CU-15

![Use case · HU-15 · Save a workout](caso-de-uso.svg)

[Abrir el diagrama](caso-de-uso.svg) · [Secuencia](secuencia.svg) · [Componentes](componentes.svg) · [Paquetes](paquetes.svg) · [Archivo editable de draw.io](HU-15.drawio)

[Ver criterios funcionales](README.md#criterios-de-aceptación-funcionales) · [Ver criterios no funcionales](README.md#criterios-de-aceptación-no-funcionales)

**Condición previa.** Hay una sesión abierta con resultados por revisar.

**Resultado esperado.** Guardar sesión, retirar borrador y actualizar ciclo.

**Ruta alternativa.** Sin resultados o falta una decisión. Conservar el borrador y explicar qué se requiere.

**Alcance.** Cierre y progreso · CU-15 · RF-19 · RN-01, RN-02, RN-04, RN-08, RN-10

**Historias relacionadas.** [HU-01](https://github.com/BrayanRGarciaM2/AITrainer/issues/1) · [HU-16](https://github.com/BrayanRGarciaM2/AITrainer/issues/16) · [HU-17](https://github.com/BrayanRGarciaM2/AITrainer/issues/17) · [HU-22](https://github.com/BrayanRGarciaM2/AITrainer/issues/22)

## Criterios de aceptación y escenarios E2E

Cada criterio define un escenario pendiente de automatizar. Las variantes se comprueban por separado con datos de prueba.

### Criterios de aceptación funcionales

- [ ] **F01** · Rechazar sesiones vacías (RF-19).  
  **Dado** · Todas las series están pendientes u omitidas.  
  **Cuando** · Intento finalizar.  
  **Entonces** · Se solicita al menos una serie realizada, no se crea historial ni avanza el ciclo.  
  Escenario `E2E-15-F01`

- [ ] **F02** · Validar la fecha antes de guardar (RF-19).  
  **Dado** · Hay una serie realizada.  
  **Cuando** · Confirmo sin fecha o con una fecha imposible.  
  **Entonces** · El resumen sigue disponible para corregir y no se guarda la sesión.  
  Escenario `E2E-15-F02`

- [ ] **F03** · Guardar una sesión completa (RF-19).  
  **Dado** · Completo todos los registros de Superior A.  
  **Cuando** · Reviso fecha y resumen y confirmo.  
  **Entonces** · Hay un registro con el identificador de la sesión, desaparece el borrador y sigue Inferior A.  
  Escenario `E2E-15-F03`

- [ ] **F04** · Aplicar la decisión parcial (RF-19).  
  **Dado** · Una sesión parcial tiene al menos un resultado.  
  **Cuando** · Elijo mantener y guardo.  
  **Entonces** · La sesión conserva resultados y decisión y se vuelve a proponer la rutina.  
  Escenario `E2E-15-F04`

### Criterios de aceptación no funcionales

- [ ] **N01** · Proteger el cierre ante un fallo de almacenamiento (RNF-05).  
  **Dado** · El dispositivo rechaza la escritura.  
  **Cuando** · Confirmo el guardado.  
  **Entonces** · No hay confirmación de éxito, sigue disponible la sesión para reintentar o exportar y el historial previo queda intacto.  
  Escenario `E2E-15-N01`

- [ ] **N02** · Evitar duplicados por doble confirmación (RNF-05).  
  **Dado** · Tengo un resumen válido.  
  **Cuando** · Confirmo dos veces y vuelvo a abrir el historial.  
  **Entonces** · Existe un único entrenamiento con la misma identidad y el ciclo solo avanzó un paso.  
  Escenario `E2E-15-N02`

## Diseño lógico del frontend

[Catálogo de componentes](../../arquitectura/README.md) · [Definición JSON](../../arquitectura/componentes.json)

**Coordinación.** C03 · Session Management.

**Componentes participantes.** C01 · User Interface, C08 · Cycle Rules, C09 · Session Rules, C14 · Local Storage.

[Vista general del frontend](../../README.md) · [Catálogo de paquetes](../../arquitectura/paquetes.json)

### Componentes

Las flechas apuntan a las dependencias de cada componente.

![Components · HU-15 · Save a workout](componentes.svg)

### Secuencia

Las líneas de vida usan los mismos identificadores del catálogo. El flujo se lee de arriba abajo.

![Sequence · HU-15 · Save a workout](secuencia.svg)

### Paquetes

Los paquetes agrupan los componentes por responsabilidad.

![Packages · HU-15 · Save a workout](paquetes.svg)
