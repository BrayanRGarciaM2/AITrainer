# HU-04 · Retomar un borrador

[Índice de historias](../../Historias.md) · [Requisitos](../../Requisitos.md) · [Incidencia #4](https://github.com/BrayanRGarciaM2/AITrainer/issues/4)

## Historia de usuario

**Como** persona que entrena, **quiero** reanudar la sesión después de cerrar la aplicación **para** continuar desde el ejercicio en que me quedé.

## Interfaz móvil y web

**Continuar una sesión pendiente** desde [HU-01 · Tu entrenamiento](../../HU/HU-01/README.md).

| [Móvil · 2 toques](mobile.png) | [Web · 2 clics](web.png) |
| --- | --- |
| [<img src="mobile.png" width="184" alt="Vista móvil. Retomar un borrador">](mobile.png) | [<img src="web.png" width="620" alt="Vista web. Retomar un borrador">](web.png) |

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

- [ ] **F05** · Verificar qué borrador se va a continuar (RF-07).<br>
  **Dado** · Hay un borrador de Superior A en la segunda serie del press de pecho, con un registro guardado.<br>
  **Cuando** · Abro el borrador y pulso Continuar sesión.<br>
  **Entonces** · Antes de continuar veo la rutina, el ejercicio y la serie. Al volver a la sesión coinciden con la vista previa y permanece un único registro.<br>
  Escenario `E2E-04-F05`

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

- [ ] **N03** · Usar lenguaje de entrenamiento en la interfaz (RNF-12).<br>
  **Dado** · Abro la vista para retomar un borrador en móvil y web.<br>
  **Cuando** · Reviso la pantalla, los estados alternativos aplicables, los avisos y los diálogos, incluidos el título, la ruta visible y los nombres accesibles.<br>
  **Entonces** · Los textos propios de la aplicación describen acciones o datos de entrenamiento. No aparecen códigos de historias, casos, requisitos, pruebas, componentes ni paquetes, ni selectores de historias. Se conservan cantidades y posiciones reales.<br>
  Escenario `E2E-04-N03`

- [ ] **N04** · Limitar acciones y profundidad del recorrido (RNF-13).<br>
  **Dado** · Parto de «Tu entrenamiento» con los datos de F05 y los valores propuestos en la ficha.<br>
  **Cuando** · Realizo el recorrido «Retomar un borrador → Continuar sesión» con toque y luego con ratón, en ejecuciones independientes.<br>
  **Entonces** · En cada formato se cumple el resultado de F05 con un máximo de 2 acciones y 1 nivel de profundidad. Se mantienen los avisos y confirmaciones requeridos.<br>
  Escenario `E2E-04-N04`

- [ ] **N05** · Mantener la jerarquía y el acceso a los controles (RNF-14).<br>
  **Dado** · La vista de «Continuar una sesión pendiente» se presenta a 320, 390, 900 y 1366 px de ancho o su equivalente lógico.<br>
  **Cuando** · Recorro los controles con entrada táctil o ratón y repito con teclado y lector de pantalla en los entornos compatibles.<br>
  **Entonces** · La acción de continuar precede a la de descartar. El lector de pantalla identifica la serie actual y el total previsto. Los controles se alcanzan en orden, con nombre y foco visible. Sus áreas activas miden al menos 44 × 44 unidades lógicas, sin recortes ni desplazamiento horizontal de la página.<br>
  Escenario `E2E-04-N05`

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
