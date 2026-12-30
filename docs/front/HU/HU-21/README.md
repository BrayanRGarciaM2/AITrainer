# HU-21 · Registrar un descanso o caminata

[Índice de historias](../../Historias.md) · [Requisitos](../../Requisitos.md) · [Incidencia #21](https://github.com/BrayanRGarciaM2/AITrainer/issues/21)

## Historia de usuario

**Como** persona que entrena, **quiero** registrar una caminata o un día de descanso **para** llevar el control de otras actividades sin avanzar en la rutina de fuerza.

## Interfaz móvil y web

**Registrar un día de descanso** desde [HU-20 · Tu progreso](../../HU/HU-20/README.md).

| [Móvil · 3 toques](mobile.png) | [Web · 3 clics](web.png) |
| --- | --- |
| [<img src="mobile.png" width="184" alt="HU-21 en móvil. Registrar un descanso o caminata">](mobile.png) | [<img src="web.png" width="620" alt="HU-21 en web. Registrar un descanso o caminata">](web.png) |

**Recorrido** · Descanso o caminata → Descanso → Guardar actividad

**Profundidad** · 1 en ambos formatos · [Cómo se midió y otras vistas](../../ux/README.md)

Se oculta la duración cuando no corresponde. La actividad se diferencia del ciclo de fuerza.

## Caso de uso CU-21

![Use case · HU-21 · Log a rest day or walk](caso-de-uso.svg)

[Abrir el diagrama](caso-de-uso.svg) · [Secuencia](secuencia.svg) · [Componentes](componentes.svg) · [Paquetes](paquetes.svg) · [Archivo editable de draw.io](HU-21.drawio)

[Ver criterios funcionales](README.md#criterios-de-aceptación-funcionales) · [Ver criterios no funcionales](README.md#criterios-de-aceptación-no-funcionales)

**Condición previa.** Se desea registrar actividad independiente del entrenamiento de fuerza.

**Resultado esperado.** Guardar y mostrar la actividad sin cambiar la secuencia.

**Ruta alternativa.** Falta una fecha válida. Solicitar corrección sin crear actividad.

**Alcance.** Cierre y progreso · CU-21 · RF-31 · RN-02, RN-11

**Historias relacionadas.** [HU-01](https://github.com/BrayanRGarciaM2/AITrainer/issues/1) · [HU-18](https://github.com/BrayanRGarciaM2/AITrainer/issues/18) · [HU-24](https://github.com/BrayanRGarciaM2/AITrainer/issues/24)

## Criterios de aceptación y escenarios E2E

Cada criterio define un escenario pendiente de automatizar. Las variantes se comprueban por separado con datos de prueba.

### Criterios de aceptación funcionales

- [ ] **F01** · Registrar una caminata con duración (RF-31).  
  **Dado** · Elijo caminata para el 5 de enero.  
  **Cuando** · Indico 23 minutos, añado una nota y guardo.  
  **Entonces** · El diario conserva tipo, fecha, 23 minutos y nota.  
  Escenario `E2E-21-F01`

- [ ] **F02** · Aceptar un día de descanso sin minutos (RF-31).  
  **Dado** · Elijo descanso y una fecha válida.  
  **Cuando** · Guardo sin duración ni nota.  
  **Entonces** · Se muestra un descanso con duración sin registrar.  
  Escenario `E2E-21-F02`

- [ ] **F03** · Aislar el contador de fuerza (RF-31).  
  **Dado** · Tengo tres de cuatro sesiones y sigue Inferior A.  
  **Cuando** · Registro una caminata y un descanso.  
  **Entonces** · No se añade ninguna sesión de fuerza, sigue Inferior A y el contador permanece en tres.  
  Escenario `E2E-21-F03`

- [ ] **F04** · Rechazar una fecha inválida (RF-31).  
  **Dado** · No he indicado una fecha válida.  
  **Cuando** · Intento guardar.  
  **Entonces** · Se solicita corregirla y el diario conserva el número de actividades anterior.  
  Escenario `E2E-21-F04`

### Criterios de aceptación no funcionales

- [ ] **N01** · Recuperar las actividades sin duplicarlas (RNF-05).  
  **Dado** · Guardo una caminata y un descanso.  
  **Cuando** · Restauro dos veces el mismo respaldo.  
  **Entonces** · Hay una sola copia de cada actividad y se conserva la duración omitida.  
  Escenario `E2E-21-N01`

- [ ] **N02** · Mantener las notas de actividad en local (RNF-06).  
  **Dado** · Introduzco una nota de prueba sin solicitar una exportación.  
  **Cuando** · Guardo y vuelvo a abrir el diario.  
  **Entonces** · La nota se recupera sin enviarse a un servicio externo.  
  Escenario `E2E-21-N02`

## Diseño lógico del frontend

[Catálogo de componentes](../../arquitectura/README.md) · [Definición JSON](../../arquitectura/componentes.json)

**Coordinación.** C05 · Progress Tracking.

**Componentes participantes.** C01 · User Interface, C11 · Progress Rules, C14 · Local Storage.

[Vista general del frontend](../../README.md) · [Catálogo de paquetes](../../arquitectura/paquetes.json)

### Componentes

Las flechas apuntan a las dependencias de cada componente.

![Components · HU-21 · Log a rest day or walk](componentes.svg)

### Secuencia

Las líneas de vida usan los mismos identificadores del catálogo. El flujo se lee de arriba abajo.

![Sequence · HU-21 · Log a rest day or walk](secuencia.svg)

### Paquetes

Los paquetes agrupan los componentes por responsabilidad.

![Packages · HU-21 · Log a rest day or walk](paquetes.svg)
