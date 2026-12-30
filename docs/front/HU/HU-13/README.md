# HU-13 · Consultar el tiempo total

[Índice de historias](../../Historias.md) · [Requisitos](../../Requisitos.md) · [Incidencia #13](https://github.com/BrayanRGarciaM2/AITrainer/issues/13)

## Historia de usuario

**Como** persona que entrena, **quiero** ver cuánto tiempo llevo entrenando **para** organizar la sesión alrededor de una hora.

## Interfaz móvil y web

**Consultar el tiempo total** desde [HU-08 · Guía del ejercicio](../../HU/HU-08/README.md).

| [Móvil · 1 toque](mobile.png) | [Web · 1 clic](web.png) |
| --- | --- |
| [<img src="mobile.png" width="184" alt="Vista móvil. Consultar el tiempo total">](mobile.png) | [<img src="web.png" width="620" alt="Vista web. Consultar el tiempo total">](web.png) |

**Recorrido** · Tiempo de sesión

**Profundidad** · 1 en ambos formatos · [Cómo se midió y otras vistas](../../ux/README.md)

El reloj total se diferencia de la cuenta de descanso. El aviso no debe interrumpir el registro.

## Caso de uso CU-13

![Use case · HU-13 · Check total workout time](caso-de-uso.svg)

[Abrir el diagrama](caso-de-uso.svg) · [Secuencia](secuencia.svg) · [Componentes](componentes.svg) · [Paquetes](paquetes.svg) · [Archivo editable de draw.io](HU-13.drawio)

[Ver criterios funcionales](README.md#criterios-de-aceptación-funcionales) · [Ver criterios no funcionales](README.md#criterios-de-aceptación-no-funcionales)

**Condición previa.** Una sesión en curso tiene hora de apertura e inicio efectivo.

**Resultado esperado.** Mostrar la duración y permitir seguir registrando.

**Ruta alternativa.** Se alcanza una hora. Mostrar el aviso sin finalizar la sesión.

**Alcance.** Ejercicios y tiempos · CU-13 · RF-14 · RN-02, RN-15

**Historias relacionadas.** [HU-12](https://github.com/BrayanRGarciaM2/AITrainer/issues/12) · [HU-14](https://github.com/BrayanRGarciaM2/AITrainer/issues/14) · [HU-16](https://github.com/BrayanRGarciaM2/AITrainer/issues/16)

## Criterios de aceptación y escenarios E2E

Cada criterio define un escenario pendiente de automatizar. Las variantes se comprueban por separado con datos de prueba.

### Criterios de aceptación funcionales

- [ ] **F01** · Contar desde el inicio vigente (RF-14).  
  **Dado** · Abro la sesión a las 18:00 sin reinicios.  
  **Cuando** · Consulto a las 18:15 tras dos minutos de descanso.  
  **Entonces** · El reloj muestra 15 minutos incluidos los descansos.  
  Escenario `E2E-13-F01`

- [ ] **F02** · Avisar a los sesenta minutos (RF-14).  
  **Dado** · Han transcurrido 59 minutos y 59 segundos.  
  **Cuando** · Transcurre un segundo.  
  **Entonces** · El aviso aparece por primera vez y puedo registrar otra serie.  
  Escenario `E2E-13-F02`

- [ ] **F03** · Detener la duración al finalizar (RF-14).  
  **Dado** · Reviso el resumen en el minuto 61.  
  **Cuando** · Espero dos minutos antes de guardar.  
  **Entonces** · El resumen y la sesión guardada siguen indicando 61 minutos.  
  Escenario `E2E-13-F03`

- [ ] **F04** · Consultar la duración sin interrumpir el registro (RF-14).<br>
  **Dado** · Han transcurrido 18 minutos y 24 segundos de sesión y quedan 40 segundos de descanso.<br>
  **Cuando** · Abro Tiempo de sesión con el instante de prueba fijo.<br>
  **Entonces** · Leo 18:24 como tiempo total y encuentro cómo volver al ejercicio sin reiniciar el descanso.<br>
  Escenario `E2E-13-F04`

### Criterios de aceptación no funcionales

- [ ] **N01** · Recuperar el tiempo real al volver (RNF-11).  
  **Dado** · El reloj lleva 55 minutos.  
  **Cuando** · Dejo la vista inactiva diez minutos y regreso.  
  **Entonces** · Se muestran 65 minutos y el aviso correspondiente.  
  Escenario `E2E-13-N01`

- [ ] **N02** · Distinguir la duración del descanso (RNF-10).  
  **Dado** · La duración es 10 minutos y quedan 30 segundos de descanso.  
  **Cuando** · Consulto ambos contadores.  
  **Entonces** · Cada contador tiene una etiqueta inequívoca y terminar el descanso no reinicia el total.  
  Escenario `E2E-13-N02`

- [ ] **N03** · Usar lenguaje de entrenamiento en la interfaz (RNF-12).<br>
  **Dado** · Abro la vista para consultar el tiempo total en móvil y web.<br>
  **Cuando** · Reviso la pantalla, los estados alternativos aplicables, los avisos y los diálogos, incluidos el título, la ruta visible y los nombres accesibles.<br>
  **Entonces** · Los textos propios de la aplicación describen acciones o datos de entrenamiento. No aparecen códigos de historias, casos, requisitos, pruebas, componentes ni paquetes, ni selectores de historias. Se conservan cantidades y posiciones reales.<br>
  Escenario `E2E-13-N03`

- [ ] **N04** · Limitar acciones y profundidad del recorrido (RNF-13).<br>
  **Dado** · Parto de «Guía del ejercicio» con los datos de F04 y los valores propuestos en la ficha.<br>
  **Cuando** · Realizo el recorrido «Tiempo de sesión» con toque y luego con ratón, en ejecuciones independientes.<br>
  **Entonces** · En cada formato se cumple el resultado de F04 con un máximo de 1 acción y 1 nivel de profundidad. Se mantienen los avisos y confirmaciones requeridos.<br>
  Escenario `E2E-13-N04`

- [ ] **N05** · Mantener la jerarquía y el acceso a los controles (RNF-14).<br>
  **Dado** · La vista de «Consultar el tiempo total» se presenta a 320, 390, 900 y 1366 px de ancho o su equivalente lógico.<br>
  **Cuando** · Recorro los controles con entrada táctil o ratón y repito con teclado y lector de pantalla en los entornos compatibles.<br>
  **Entonces** · El indicador del total y la acción de reinicio usan nombres distintos. El aviso de una hora no captura el foco de un campo en edición. Los controles se alcanzan en orden, con nombre y foco visible. Sus áreas activas miden al menos 44 × 44 unidades lógicas, sin recortes ni desplazamiento horizontal de la página.<br>
  Escenario `E2E-13-N05`

## Diseño lógico del frontend

[Catálogo de componentes](../../arquitectura/README.md) · [Definición JSON](../../arquitectura/componentes.json)

**Coordinación.** C04 · Time Management.

**Componentes participantes.** C01 · User Interface, C10 · Timing Rules, C14 · Local Storage, C15 · Device Services.

[Vista general del frontend](../../README.md) · [Catálogo de paquetes](../../arquitectura/paquetes.json)

### Componentes

Las flechas apuntan a las dependencias de cada componente.

![Components · HU-13 · Check total workout time](componentes.svg)

### Secuencia

Las líneas de vida usan los mismos identificadores del catálogo. El flujo se lee de arriba abajo.

![Sequence · HU-13 · Check total workout time](secuencia.svg)

### Paquetes

Los paquetes agrupan los componentes por responsabilidad.

![Packages · HU-13 · Check total workout time](paquetes.svg)
