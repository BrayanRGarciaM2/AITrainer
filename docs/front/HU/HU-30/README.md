# HU-30 · Consultar el mapa muscular

[Índice de historias](../../Historias.md) · [Requisitos](../../Requisitos.md) · [Incidencia #30](https://github.com/BrayanRGarciaM2/AITrainer/issues/30)

## Historia de usuario

**Como** persona que entrena, **quiero** ver en un mapa corporal qué músculos trabaja cada ejercicio y cuáles incluye la rutina completa **para** saber qué zonas voy a entrenar y con qué movimientos.

## Interfaz móvil y web

**Consultar los músculos de la rutina** desde [HU-08 · Guía del ejercicio](../../HU/HU-08/README.md).

| [Móvil · 2 toques](mobile.png) | [Web · 2 clics](web.png) |
| --- | --- |
| [<img src="mobile.png" width="184" alt="Vista móvil. Consultar el mapa muscular">](mobile.png) | [<img src="web.png" width="620" alt="Vista web. Consultar el mapa muscular">](web.png) |

**Recorrido** · Músculos → Rutina

**Profundidad** · 1 en ambos formatos · [Cómo se midió y otras vistas](../../ux/README.md)

Las figuras incluyen una lista textual seleccionable. El cambio de alcance mantiene visibles el título y la opción activa.

<details>
<summary>Referencia anatómica inicial y modos del mapa</summary>

![Press de pecho en suelo. Pecho señalado en la vista frontal y tríceps en la vista posterior](mapa-muscular.png)

Maqueta estática con datos de Superior A del plan de ejemplo. El resaltado identifica los músculos previstos en el plan. No mide la activación, la intensidad ni el trabajo completado.

| Modo | Qué se muestra |
| --- | --- |
| **Ejercicio** | Los músculos del ejercicio seleccionado. Al pasar del press al remo cambian tanto las zonas como los nombres. |
| **Rutina** | Todos los músculos de los ejercicios de fuerza de la sesión elegida, sin duplicados. Seleccionar un músculo muestra qué ejercicios lo trabajan. |

</details>

## Caso de uso CU-30

![Use case · HU-30 · View the muscle map](caso-de-uso.svg)

[Abrir el diagrama](caso-de-uso.svg) · [Secuencia](secuencia.svg) · [Componentes](componentes.svg) · [Paquetes](paquetes.svg) · [Archivo editable de draw.io](HU-30.drawio)

[Ver criterios funcionales](README.md#criterios-de-aceptación-funcionales) · [Ver criterios no funcionales](README.md#criterios-de-aceptación-no-funcionales)

**Condición previa.** Hay una rutina elegida o una sesión en curso con su propia copia del plan.

**Resultado esperado.** La persona puede identificar las zonas en las caras anterior y posterior del cuerpo, consultar sus nombres y volver al mismo punto del entrenamiento.

**Ruta alternativa.** Si un músculo no tiene representación gráfica, su nombre permanece en la lista. Si falta la asociación de un ejercicio, se identifica el dato faltante sin deducirlo del nombre de la rutina.

**Alcance.** Ejercicios y tiempos · CU-30 · RF-35 · RN-02, RN-16, RN-17

**Historias relacionadas.** [HU-02](https://github.com/BrayanRGarciaM2/AITrainer/issues/2) · [HU-08](https://github.com/BrayanRGarciaM2/AITrainer/issues/8) · [HU-09](https://github.com/BrayanRGarciaM2/AITrainer/issues/9) · [HU-28](https://github.com/BrayanRGarciaM2/AITrainer/issues/28) · [HU-29](https://github.com/BrayanRGarciaM2/AITrainer/issues/29)

## Criterios de aceptación y escenarios E2E

Cada criterio define un escenario pendiente de automatización y ejecución. Las variantes se prueban por separado.

### Criterios de aceptación funcionales

- [ ] **F01** · Mostrar la vista anterior y posterior del ejercicio (RF-35).  
  **Dado** · El plan asocia el press de pecho en suelo con pecho y tríceps.  
  **Cuando** · Abro el mapa en modo Ejercicio.  
  **Entonces** · Veo pecho señalado por delante y tríceps por detrás. Ambos nombres aparecen en texto y las demás zonas quedan neutras.  
  Escenario `E2E-30-F01`

- [ ] **F02** · Actualizar el mapa al cambiar de ejercicio (RF-35).  
  **Dado** · Estoy viendo el press de pecho en suelo.  
  **Cuando** · Paso al remo unilateral apoyado, asociado a espalda y bíceps.  
  **Entonces** · El título, las zonas y la lista cambian a espalda y bíceps. Desaparecen las marcas de pecho y tríceps.  
  Escenario `E2E-30-F02`

- [ ] **F03** · Resumir la rutina elegida sin repetir músculos (RF-35).  
  **Dado** · Elijo Superior A del ejemplo con press, remo, elevaciones laterales y curl.  
  **Cuando** · Selecciono Rutina.  
  **Entonces** · Aparecen una sola vez pecho, tríceps, espalda, bíceps y deltoides lateral. El conjunto coincide con los músculos que usa HU-29 para preparar el calentamiento.  
  Escenario `E2E-30-F03`

- [ ] **F04** · Explicar por qué se destaca una zona (RF-35).  
  **Dado** · En Superior A, tanto el remo como el curl trabajan bíceps según el plan.  
  **Cuando** · Selecciono bíceps en la figura o en la lista.  
  **Entonces** · Veo Remo unilateral apoyado y Curl unilateral de bíceps, sin repeticiones por serie ni ejercicios ajenos.  
  Escenario `E2E-30-F04`

- [ ] **F05** · Distinguir información parcial y ausente (RF-35).  
  **Dado** · Pruebo una rutina con un ejercicio sin músculos, otro con un nombre sin zona gráfica y otra rutina sin asociaciones.  
  **Cuando** · Abro cada mapa.  
  **Entonces** · Conservo las zonas conocidas, el nombre sin correspondencia en la lista y el aviso del ejercicio incompleto. Si faltan todos los datos, se muestran las figuras neutras y un mensaje de información no disponible.  
  Escenario `E2E-30-F05`

- [ ] **F06** · Respetar el plan de la sesión al reanudar (RF-35).  
  **Dado** · El borrador utiliza la versión A y el plan actual B cambió los músculos de un ejercicio.  
  **Cuando** · Retomo la sesión y consulto su mapa.  
  **Entonces** · El mapa y el calentamiento utilizan A. Una sesión nueva utiliza B.  
  Escenario `E2E-30-F06`

- [ ] **F07** · Cambiar del mapa del ejercicio al de la rutina (RF-35).<br>
  **Dado** · El ejercicio elegido trabaja pecho y tríceps y otro ejercicio de la rutina añade espalda.<br>
  **Cuando** · Abro Músculos y cambio a Rutina.<br>
  **Entonces** · Se actualizan el título, las vistas corporales y la lista. Aparece espalda junto a pecho y tríceps y cada zona enlaza con los ejercicios que la trabajan.<br>
  Escenario `E2E-30-F07`

### Criterios de aceptación no funcionales

- [ ] **N01** · Consultar el mapa sin conexión (RNF-02).  
  **Dado** · El plan y las figuras están disponibles en el dispositivo.  
  **Cuando** · Desactivo la red y alterno entre Ejercicio y Rutina.  
  **Entonces** · Veo las dos figuras, los nombres y los ejercicios asociados sin descargar recursos externos.  
  Escenario `E2E-30-N01`

- [ ] **N02** · Ofrecer una alternativa accesible al color y al toque (RNF-04).  
  **Dado** · Navego con teclado y lector de pantalla sin distinguir los colores.  
  **Cuando** · Cambio de vista y selecciono un músculo desde la lista.  
  **Entonces** · Se anuncian el modo, el músculo y los ejercicios asociados. El foco permanece visible y al cerrar vuelve al control de origen.  
  Escenario `E2E-30-N02`

- [ ] **N03** · Mantener las etiquetas legibles en pantalla pequeña (RNF-03).  
  **Dado** · La pantalla tiene 360 píxeles de ancho y el plan contiene nombres largos.  
  **Cuando** · Recorro las dos vistas con el dedo.  
  **Entonces** · Puedo leer cada nombre y seleccionar cada zona desde la lista sin desplazamiento horizontal, textos superpuestos ni acciones que exijan pasar el puntero.  
  Escenario `E2E-30-N03`

- [ ] **N04** · Consultar sin alterar la sesión (RNF-05).  
  **Dado** · He registrado una serie y queda un descanso activo.  
  **Cuando** · Abro el mapa, cambio de modo, selecciono una zona y vuelvo.  
  **Entonces** · Se conservan el ejercicio, la serie, el borrador y la hora de vencimiento del descanso. El ciclo permanece en el mismo paso.  
  Escenario `E2E-30-N04`

- [ ] **N05** · Usar lenguaje de entrenamiento en la interfaz (RNF-12).<br>
  **Dado** · Abro la vista para consultar el mapa muscular en móvil y web.<br>
  **Cuando** · Reviso la pantalla, los estados alternativos aplicables, los avisos y los diálogos, incluidos el título, la ruta visible y los nombres accesibles.<br>
  **Entonces** · Los textos propios de la aplicación describen acciones o datos de entrenamiento. No aparecen códigos de historias, casos, requisitos, pruebas, componentes ni paquetes, ni selectores de historias. Se conservan cantidades y posiciones reales.<br>
  Escenario `E2E-30-N05`

- [ ] **N06** · Limitar acciones y profundidad del recorrido (RNF-13).<br>
  **Dado** · Parto de «Guía del ejercicio» con los datos de F07 y los valores propuestos en la ficha.<br>
  **Cuando** · Realizo el recorrido «Músculos → Rutina» con toque y luego con ratón, en ejecuciones independientes.<br>
  **Entonces** · En cada formato se cumple el resultado de F07 con un máximo de 2 acciones y 1 nivel de profundidad. Se mantienen los avisos y confirmaciones requeridos.<br>
  Escenario `E2E-30-N06`

- [ ] **N07** · Mantener la jerarquía y el acceso a los controles (RNF-14).<br>
  **Dado** · La vista de «Consultar los músculos de la rutina» se presenta a 320, 390, 900 y 1366 px de ancho o su equivalente lógico.<br>
  **Cuando** · Recorro los controles con entrada táctil o ratón y repito con teclado y lector de pantalla en los entornos compatibles.<br>
  **Entonces** · El cambio de alcance mantiene el foco y anuncia la selección. La lista permite explorar los mismos músculos y ejercicios sin tocar la silueta. Los controles se alcanzan en orden, con nombre y foco visible. Sus áreas activas miden al menos 44 × 44 unidades lógicas, sin recortes ni desplazamiento horizontal de la página.<br>
  Escenario `E2E-30-N07`

## Diseño lógico del frontend

[Catálogo de componentes](../../arquitectura/README.md) · [Definición JSON](../../arquitectura/componentes.json)

**Coordinación.** C07 · Muscle Preparation.

**Componentes participantes.** C01 · User Interface, C13 · Muscle Model, C14 · Local Storage, C17 · Anatomical Atlas.

[Vista general del frontend](../../README.md) · [Catálogo de paquetes](../../arquitectura/paquetes.json)

### Componentes

Las flechas apuntan a las dependencias de cada componente.

![Components · HU-30 · View the muscle map](componentes.svg)

### Secuencia

Las líneas de vida usan los mismos identificadores del catálogo. El flujo se lee de arriba abajo.

![Sequence · HU-30 · View the muscle map](secuencia.svg)

### Paquetes

Los paquetes agrupan los componentes por responsabilidad.

![Packages · HU-30 · View the muscle map](paquetes.svg)
