# HU-04 · Retomar un borrador

[Índice de historias](../../Historias.md) · [Requisitos](../../Requisitos.md) · [Incidencia #4](https://github.com/BrayanRGarciaM2/AITrainer/issues/4)

## Historia de usuario

**Como** persona que entrena, **quiero** reanudar la sesión después de cerrar la aplicación **para** continuar desde el ejercicio en que me quedé.

## Interfaz móvil y web

**Continuar una sesión pendiente** desde [HU-01 · Tu entrenamiento](../../HU/HU-01/README.md).

| [Móvil · 2 toques](mobile.png) | [Web · 2 clics](web.png) |
| --- | --- |
| [<img src="mobile.png" width="184" alt="HU-04 en móvil. Retomar un borrador">](mobile.png) | [<img src="web.png" width="620" alt="HU-04 en web. Retomar un borrador">](web.png) |

**Recorrido** · Retomar un borrador → Continuar sesión

**Profundidad** · 1 en ambos formatos · [Cómo se midió y otras vistas](../../ux/README.md)

Mostrar la última posición y el estado de la pausa antes de continuar reduce el esfuerzo de recordar.

## Caso de uso CU-04

![Use case · HU-04 · Resume a draft](caso-de-uso.svg)

[Abrir el diagrama](caso-de-uso.svg) · [Secuencia](secuencia.svg) · [Componentes](componentes.svg) · [Paquetes](paquetes.svg) · [Archivo editable de draw.io](HU-04.drawio)

[Ver criterios funcionales](README.md#criterios-de-aceptación-funcionales) · [Ver criterios no funcionales](README.md#criterios-de-aceptación-no-funcionales)

**Condición previa.** Hay una sesión sin terminar en el dispositivo o en un respaldo compatible.

**Resultado esperado.** Retomar la misma sesión.

**Ruta alternativa.** Borrador incompatible. Avisar y conservar el original sin sustituirlo.

**Alcance.** Preparación de la sesión · CU-04 · RF-07 · RN-02, RN-08, RN-15

**Historias relacionadas.** [HU-02](https://github.com/BrayanRGarciaM2/AITrainer/issues/2) · [HU-05](https://github.com/BrayanRGarciaM2/AITrainer/issues/5) · [HU-12](https://github.com/BrayanRGarciaM2/AITrainer/issues/12) · [HU-14](https://github.com/BrayanRGarciaM2/AITrainer/issues/14) · [HU-24](https://github.com/BrayanRGarciaM2/AITrainer/issues/24)

## Criterios de aceptación y escenarios E2E

Cada criterio define un escenario pendiente de automatizar. Las variantes se comprueban por separado con datos de prueba.

### Criterios de aceptación funcionales

- [ ] **F01** · Retomar el punto exacto (RF-07).  
  **Dado** · Registro 14 repeticiones en el segundo ejercicio y omito la serie siguiente.  
  **Cuando** · Vuelvo a abrir la aplicación y elijo continuar.  
  **Entonces** · Se conservan identidad, ejercicio activo, carga, repeticiones, notas y omisión.  
  Escenario `E2E-04-F01`

- [ ] **F02** · Distinguir pausa y vencimiento (RF-07).  
  **Dado** · Hay un descanso pausado con 40 segundos restantes.  
  **Cuando** · Cierro y vuelvo dos minutos después.  
  **Entonces** · El descanso sigue pausado en 40 segundos y solo continúa al reanudarlo.  
  Escenario `E2E-04-F02`

- [ ] **F03** · Restaurar desde una copia (RF-07).  
  **Dado** · Descargo un respaldo completo durante la sesión.  
  **Cuando** · Lo importo en un entorno vacío y continúo.  
  **Entonces** · El mismo borrador mantiene su versión de plan, resultados e inicio efectivo.  
  Escenario `E2E-04-F03`

- [ ] **F04** · Recuperar un resumen sin duplicados (RF-07).  
  **Dado** · El resumen estaba abierto sin guardar.  
  **Cuando** · Vuelvo a abrir la aplicación y continúo.  
  **Entonces** · Puedo revisar o volver a la sesión y aún no existe un entrenamiento terminado.  
  Escenario `E2E-04-F04`

### Criterios de aceptación no funcionales

- [ ] **N01** · Respetar los borradores antiguos (RNF-08).  
  **Dado** · Una copia compatible registra la apertura y carece de inicio efectivo.  
  **Cuando** · La recupero.  
  **Entonces** · La duración se calcula desde la apertura original.  
  Escenario `E2E-04-N01`

- [ ] **N02** · Proteger un borrador ante conflictos (RNF-05).  
  **Dado** · Un borrador local y otro incompatible en una copia.  
  **Cuando** · Intento restaurar la copia.  
  **Entonces** · Se explica el conflicto y al reabrir la aplicación sigue disponible el borrador original.  
  Escenario `E2E-04-N02`

## Diseño lógico del frontend

[Catálogo de componentes](../../arquitectura/README.md) · [Definición JSON](../../arquitectura/componentes.json)

**Coordinación.** C03 · Session Management.

**Componentes participantes.** C01 · User Interface, C10 · Timing Rules, C14 · Local Storage, C15 · Device Services.

[Vista general del frontend](../../README.md) · [Catálogo de paquetes](../../arquitectura/paquetes.json)

### Componentes

Las flechas apuntan a las dependencias de cada componente.

![Components · HU-04 · Resume a draft](componentes.svg)

### Secuencia

Las líneas de vida usan los mismos identificadores del catálogo. El flujo se lee de arriba abajo.

![Sequence · HU-04 · Resume a draft](secuencia.svg)

### Paquetes

Los paquetes agrupan los componentes por responsabilidad.

![Packages · HU-04 · Resume a draft](paquetes.svg)
