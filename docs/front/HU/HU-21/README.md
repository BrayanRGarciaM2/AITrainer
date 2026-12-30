# HU-21 · Registrar un descanso o caminata

[Índice de historias](../../Historias.md) · [Requisitos](../../Requisitos.md) · [Incidencia #21](https://github.com/BrayanRGarciaM2/AITrainer/issues/21)

## Historia de usuario

**Como** persona que entrena, **quiero** registrar una caminata o un día de descanso **para** llevar el control de otras actividades sin avanzar en la rutina de fuerza.

## Interfaz móvil y web

**Registrar un día de descanso** desde [HU-20 · Tu progreso](../../HU/HU-20/README.md).

| [Móvil · 3 toques](mobile.png) | [Web · 3 clics](web.png) |
| --- | --- |
| [<img src="mobile.png" width="184" alt="Vista móvil. Registrar un descanso o caminata">](mobile.png) | [<img src="web.png" width="620" alt="Vista web. Registrar un descanso o caminata">](web.png) |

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

- [ ] **F05** · Cambiar de caminata a descanso sin guardar minutos (RF-31).<br>
  **Dado** · La actividad propuesta es una caminata con fecha válida y el campo de duración visible.<br>
  **Cuando** · Abro la actividad, elijo Descanso y guardo.<br>
  **Entonces** · El campo de duración desaparece y queda un descanso fechado sin minutos de caminata. El ciclo de fuerza se mantiene.<br>
  Escenario `E2E-21-F05`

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

- [ ] **N03** · Usar lenguaje de entrenamiento en la interfaz (RNF-12).<br>
  **Dado** · Abro la vista para registrar un descanso o caminata en móvil y web.<br>
  **Cuando** · Reviso la pantalla, los estados alternativos aplicables, los avisos y los diálogos, incluidos el título, la ruta visible y los nombres accesibles.<br>
  **Entonces** · Los textos propios de la aplicación describen acciones o datos de entrenamiento. No aparecen códigos de historias, casos, requisitos, pruebas, componentes ni paquetes, ni selectores de historias. Se conservan cantidades y posiciones reales.<br>
  Escenario `E2E-21-N03`

- [ ] **N04** · Limitar acciones y profundidad del recorrido (RNF-13).<br>
  **Dado** · Parto de «Tu progreso» con los datos de F05 y los valores propuestos en la ficha.<br>
  **Cuando** · Realizo el recorrido «Descanso o caminata → Descanso → Guardar actividad» con toque y luego con ratón, en ejecuciones independientes.<br>
  **Entonces** · En cada formato se cumple el resultado de F05 con un máximo de 3 acciones y 1 nivel de profundidad. Se mantienen los avisos y confirmaciones requeridos.<br>
  Escenario `E2E-21-N04`

- [ ] **N05** · Mantener la jerarquía y el acceso a los controles (RNF-14).<br>
  **Dado** · La vista de «Registrar un día de descanso» se presenta a 320, 390, 900 y 1366 px de ancho o su equivalente lógico.<br>
  **Cuando** · Recorro los controles con entrada táctil o ratón y repito con teclado y lector de pantalla en los entornos compatibles.<br>
  **Entonces** · Al cambiar a descanso, la duración sale del orden de foco y se anuncia la opción elegida. Guardar permanece accesible. Los controles se alcanzan en orden, con nombre y foco visible. Sus áreas activas miden al menos 44 × 44 unidades lógicas, sin recortes ni desplazamiento horizontal de la página.<br>
  Escenario `E2E-21-N05`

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
