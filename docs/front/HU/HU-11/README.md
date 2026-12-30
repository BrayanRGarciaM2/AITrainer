# HU-11 · Editar u omitir una serie

[Índice de historias](../../Historias.md) · [Requisitos](../../Requisitos.md) · [Incidencia #11](https://github.com/BrayanRGarciaM2/AITrainer/issues/11)

## Historia de usuario

**Como** persona que entrena, **quiero** corregir u omitir una serie del borrador **para** distinguir lo realizado de lo que dejé pendiente.

## Interfaz móvil y web

**Marcar una serie como omitida** desde [HU-08 · Guía del ejercicio](../../HU/HU-08/README.md).

| [Móvil · 2 toques](mobile.png) | [Web · 2 clics](web.png) |
| --- | --- |
| [<img src="mobile.png" width="184" alt="HU-11 en móvil. Editar u omitir una serie">](mobile.png) | [<img src="web.png" width="620" alt="HU-11 en web. Editar u omitir una serie">](web.png) |

**Recorrido** · Editar u omitir → Omitir esta serie

**Profundidad** · 1 en ambos formatos · [Cómo se midió y otras vistas](../../ux/README.md)

Omitir y corregir son acciones distintas. Una omisión se identifica como tal y nunca se representa como cero.

## Caso de uso CU-11

![Use case · HU-11 · Edit or skip a set](caso-de-uso.svg)

[Abrir el diagrama](caso-de-uso.svg) · [Secuencia](secuencia.svg) · [Componentes](componentes.svg) · [Paquetes](paquetes.svg) · [Archivo editable de draw.io](HU-11.drawio)

[Ver criterios funcionales](README.md#criterios-de-aceptación-funcionales) · [Ver criterios no funcionales](README.md#criterios-de-aceptación-no-funcionales)

**Condición previa.** Hay un borrador con series previstas realizadas o pendientes.

**Resultado esperado.** Actualizar resultado u omisión y recalcular avance.

**Ruta alternativa.** Sesión terminada. Mostrar el registro en modo de consulta.

**Alcance.** Ejercicios y tiempos · CU-11 · RF-13 · RN-05, RN-07, RN-10

**Historias relacionadas.** [HU-08](https://github.com/BrayanRGarciaM2/AITrainer/issues/8) · [HU-10](https://github.com/BrayanRGarciaM2/AITrainer/issues/10) · [HU-15](https://github.com/BrayanRGarciaM2/AITrainer/issues/15) · [HU-22](https://github.com/BrayanRGarciaM2/AITrainer/issues/22)

## Criterios de aceptación y escenarios E2E

Cada criterio define un escenario pendiente de automatizar. Las variantes se comprueban por separado con datos de prueba.

### Criterios de aceptación funcionales

- [ ] **F01** · Corregir la serie sin duplicarla (RF-13).  
  **Dado** · Una serie registra diez repeticiones.  
  **Cuando** · La edito y confirmo trece.  
  **Entonces** · Aparece un único resultado de trece y el total de realizadas no aumenta.  
  Escenario `E2E-11-F01`

- [ ] **F02** · Conservar la omisión explícita (RF-13).  
  **Dado** · Una serie prevista sin realizar.  
  **Cuando** · La marco como omitida y guardo otra realizada.  
  **Entonces** · La omitida se distingue en la copia de la sesión y carece de resultado numérico.  
  Escenario `E2E-11-F02`

- [ ] **F03** · Cambiar de opinión antes del cierre (RF-13).  
  **Dado** · Una serie omitida en el borrador.  
  **Cuando** · La edito y registro un resultado válido.  
  **Entonces** · Deja de aparecer como omitida y cuenta una sola vez.  
  Escenario `E2E-11-F03`

- [ ] **F04** · Proteger sesiones cerradas (RF-13).  
  **Dado** · Una sesión ya guardada.  
  **Cuando** · La consulto desde el historial.  
  **Entonces** · No puedo reescribir ni omitir series terminadas.  
  Escenario `E2E-11-F04`

### Criterios de aceptación no funcionales

- [ ] **N01** · Mantener la edición al reanudar (RNF-05).  
  **Dado** · Corrijo la primera serie y omito la segunda.  
  **Cuando** · Vuelvo a abrir la aplicación y continúo el borrador.  
  **Entonces** · Se conserva el nuevo valor y el estado de la segunda serie.  
  Escenario `E2E-11-N01`

- [ ] **N02** · Evitar confundir estados (RNF-10).  
  **Dado** · Hay una serie pendiente, una realizada y una omitida.  
  **Cuando** · Reviso el ejercicio sin depender del color.  
  **Entonces** · Cada estado puede identificarse y solo la realizada aumenta el progreso.  
  Escenario `E2E-11-N02`

## Diseño lógico del frontend

[Catálogo de componentes](../../arquitectura/README.md) · [Definición JSON](../../arquitectura/componentes.json)

**Coordinación.** C03 · Session Management.

**Componentes participantes.** C01 · User Interface, C09 · Session Rules, C14 · Local Storage.

[Vista general del frontend](../../README.md) · [Catálogo de paquetes](../../arquitectura/paquetes.json)

### Componentes

Las flechas apuntan a las dependencias de cada componente.

![Components · HU-11 · Edit or skip a set](componentes.svg)

### Secuencia

Las líneas de vida usan los mismos identificadores del catálogo. El flujo se lee de arriba abajo.

![Sequence · HU-11 · Edit or skip a set](secuencia.svg)

### Paquetes

Los paquetes agrupan los componentes por responsabilidad.

![Packages · HU-11 · Edit or skip a set](paquetes.svg)
