# HU-29 · Hacer el calentamiento guiado

[Índice de historias](../../Historias.md) · [Requisitos](../../Requisitos.md) · [Incidencia #29](https://github.com/BrayanRGarciaM2/AITrainer/issues/29)

## Historia de usuario

**Como** persona que entrena, **quiero** que la aplicación identifique los músculos que voy a trabajar y genere un calentamiento con los ejercicios guardados **para** prepararme para los ejercicios de la sesión que elegí.

## Interfaz móvil y web

**Comenzar el calentamiento según los músculos** desde [HU-02 · Preparar sesión](../../HU/HU-02/README.md).

| [Móvil · 1 toque](mobile.png) | [Web · 1 clic](web.png) |
| --- | --- |
| [<img src="mobile.png" width="184" alt="Vista móvil. Hacer el calentamiento guiado">](mobile.png) | [<img src="web.png" width="620" alt="Vista web. Hacer el calentamiento guiado">](web.png) |

**Recorrido** · Calentamiento guiado

**Profundidad** · 1 en ambos formatos · [Cómo se midió y otras vistas](../../ux/README.md)

El calentamiento parte de los músculos previstos en la rutina elegida. Se muestra un paso cada vez, con posición, cantidad y control de avance. El temporizador es opcional.

## Caso de uso CU-29

![Use case · HU-29 · Follow a guided warm-up](caso-de-uso.svg)

[Abrir el diagrama](caso-de-uso.svg) · [Secuencia](secuencia.svg) · [Componentes](componentes.svg) · [Paquetes](paquetes.svg) · [Archivo editable de draw.io](HU-29.drawio)

[Ver criterios funcionales](README.md#criterios-de-aceptación-funcionales) · [Ver criterios no funcionales](README.md#criterios-de-aceptación-no-funcionales)

**Condición previa.** Se eligió una sesión con ejercicios de fuerza. El plan identifica qué músculos trabaja cada ejercicio y el catálogo local vincula cada ejercicio de calentamiento con los músculos que prepara.

**Resultado esperado.** Generar la guía con el catálogo local y conservarla en el borrador.

**Ruta alternativa.** Faltan asociaciones o cobertura. Indicar qué falta y ofrecer temporizador o «Ya calenté».

### Cómo se genera la guía

1. Leer los ejercicios de fuerza de la sesión elegida y reunir los músculos que trabajan. Una serie adicional no añade un músculo nuevo.
2. Buscar en el catálogo local los ejercicios de calentamiento asociados a esos músculos. Como propuesta inicial, incluir cada coincidencia una vez por identificador y respetar el orden del catálogo.
3. Comprobar la cobertura de cada músculo y las instrucciones de cada paso antes de ofrecer la guía completa. Guardar la guía generada y la posición en el borrador.

**Ejemplo con datos ficticios.** E1 trabaja pecho y tríceps. E2 trabaja hombros y tríceps. C1 cubre pecho y tríceps, C2 cubre hombros y C3 cubre piernas. Para E1 y E2 se generan C1 y C2. Si en otra sesión de igual nombre solo está E1, se genera solo C1.

**Por definir.** El catálogo real, el mapa de músculos por ejercicio, las prioridades entre alternativas y las cantidades de cada paso quedan abiertos. El ejemplo sirve para verificar la selección.

**Alcance.** Preparación de la sesión · CU-29 · RF-34 · RN-02, RN-16

**Historias relacionadas.** [HU-02](https://github.com/BrayanRGarciaM2/AITrainer/issues/2) · [HU-03](https://github.com/BrayanRGarciaM2/AITrainer/issues/3) · [HU-04](https://github.com/BrayanRGarciaM2/AITrainer/issues/4) · [HU-06](https://github.com/BrayanRGarciaM2/AITrainer/issues/6) · [HU-08](https://github.com/BrayanRGarciaM2/AITrainer/issues/8) · [HU-24](https://github.com/BrayanRGarciaM2/AITrainer/issues/24) · [HU-28](https://github.com/BrayanRGarciaM2/AITrainer/issues/28) · [HU-30](https://github.com/BrayanRGarciaM2/AITrainer/issues/30)

## Criterios de aceptación y escenarios E2E

Cada criterio define un escenario pendiente de automatizar. Las variantes se comprueban por separado con datos de prueba.

### Criterios de aceptación funcionales

- [ ] **F01** · Identificar los músculos de la sesión elegida (RF-34).  
  **Dado** · La sugerencia trabaja piernas y la sesión elegida contiene E1 para pecho y tríceps y E2 para hombros y tríceps.  
  **Cuando** · Solicito el calentamiento.  
  **Entonces** · La guía se basa en pecho, tríceps y hombros, sin incluir pasos exclusivos de piernas.  
  Escenario `E2E-29-F01`

- [ ] **F02** · Generar el calentamiento a partir de los músculos (RF-34).  
  **Dado** · El catálogo de prueba incluye C1 para pecho y tríceps, C2 para hombros y C3 para piernas.  
  **Cuando** · Inicio la guía de E1 y E2.  
  **Entonces** · Aparecen C1 y C2 una sola vez cada uno, en el orden del catálogo, con nombre, instrucciones y duración o repeticiones.  
  Escenario `E2E-29-F02`

- [ ] **F03** · Regenerar ante cambios en los ejercicios (RF-34).  
  **Dado** · Dos versiones de «Superior A» comparten nombre y E1, pero solo la primera incluye E2.  
  **Cuando** · Inicio una sesión nueva con cada versión.  
  **Entonces** · Con E1 y E2 obtengo C1 y C2. Con E1 solamente obtengo C1 y desaparece C2.  
  Escenario `E2E-29-F03`

- [ ] **F04** · Evitar repeticiones por músculo o por serie (RF-34).  
  **Dado** · E1 y E2 tienen tres series cada uno y comparten tríceps. C1 cubre pecho y tríceps.  
  **Cuando** · Genero la guía.  
  **Entonces** · C1 aparece una sola vez aunque lo justifiquen varios músculos, ejercicios y series.  
  Escenario `E2E-29-F04`

- [ ] **F05** · Detectar datos o cobertura insuficientes (RF-34).  
  **Dado** · Pruebo por separado E2 sin músculos, un catálogo sin C2 y un C2 sin instrucciones ni cantidad.  
  **Cuando** · Solicito generar el calentamiento de E1 y E2.  
  **Entonces** · Veo qué ejercicio o músculo falta cubrir. No se ofrece una guía como completa ni se sustituye por otra. Siguen disponibles el temporizador y «Ya calenté».  
  Escenario `E2E-29-F05`

- [ ] **F06** · Pasar a fuerza sin registrar series ficticias (RF-34).  
  **Dado** · La guía está disponible.  
  **Cuando** · La completo sin reloj, con cuenta de 6 u 8 minutos o elijo «Ya calenté» en sesiones independientes.  
  **Entonces** · Llego al primer ejercicio de fuerza sin series realizadas, descansos añadidos ni avance del ciclo.  
  Escenario `E2E-29-F06`

- [ ] **F07** · Relacionar el primer paso con los músculos previstos (RF-34).<br>
  **Dado** · La rutina elegida contiene pecho y tríceps y hay calentamientos guardados que cubren ambos.<br>
  **Cuando** · Abro Calentamiento guiado desde la preparación.<br>
  **Entonces** · Veo los músculos previstos sin duplicados y el primer paso aplicable del catálogo con su posición y duración o repeticiones. Puedo avanzar sin iniciar un reloj obligatorio.<br>
  Escenario `E2E-29-F07`

### Criterios de aceptación no funcionales

- [ ] **N01** · Conservar la guía generada al reanudar (RNF-05).  
  **Dado** · La guía contiene C1 y C2 y estoy en C2 cuando cambia el catálogo del plan.  
  **Cuando** · Vuelvo a abrir la aplicación y continúo el borrador.  
  **Entonces** · Retomo C2 con las instrucciones originales, sin recalcular con el nuevo catálogo ni perder el progreso.  
  Escenario `E2E-29-N01`

- [ ] **N02** · Generar sin conexión (RNF-02).  
  **Dado** · El plan y el catálogo están en el dispositivo y aún no se ha generado la guía.  
  **Cuando** · Desactivo la red e inicio la guía de E1 y E2.  
  **Entonces** · Obtengo C1 y C2 y puedo completarlos sin solicitar servicios externos.  
  Escenario `E2E-29-N02`

- [ ] **N03** · Facilitar el seguimiento en pantalla pequeña (RNF-03).  
  **Dado** · C1 se mide en segundos y C2 en repeticiones.  
  **Cuando** · Recorro la guía en una pantalla pequeña.  
  **Entonces** · Puedo leer instrucciones y unidades y pasar de un ejercicio al siguiente mediante toque sin depender del puntero.  
  Escenario `E2E-29-N03`

- [ ] **N04** · Obtener resultados reproducibles (RNF-11).  
  **Dado** · Dos sesiones tienen nombres distintos, los mismos músculos y la misma versión del catálogo.  
  **Cuando** · Genero ambas guías.  
  **Entonces** · Los identificadores, el orden y las cantidades de los pasos coinciden.  
  Escenario `E2E-29-N04`

- [ ] **N05** · Usar lenguaje de entrenamiento en la interfaz (RNF-12).<br>
  **Dado** · Abro la vista para hacer el calentamiento guiado en móvil y web.<br>
  **Cuando** · Reviso la pantalla, los estados alternativos aplicables, los avisos y los diálogos, incluidos el título, la ruta visible y los nombres accesibles.<br>
  **Entonces** · Los textos propios de la aplicación describen acciones o datos de entrenamiento. No aparecen códigos de historias, casos, requisitos, pruebas, componentes ni paquetes, ni selectores de historias. Se conservan cantidades y posiciones reales.<br>
  Escenario `E2E-29-N05`

- [ ] **N06** · Limitar acciones y profundidad del recorrido (RNF-13).<br>
  **Dado** · Parto de «Preparar sesión» con los datos de F07 y los valores propuestos en la ficha.<br>
  **Cuando** · Realizo el recorrido «Calentamiento guiado» con toque y luego con ratón, en ejecuciones independientes.<br>
  **Entonces** · En cada formato se cumple el resultado de F07 con un máximo de 1 acción y 1 nivel de profundidad. Se mantienen los avisos y confirmaciones requeridos.<br>
  Escenario `E2E-29-N06`

- [ ] **N07** · Mantener la jerarquía y el acceso a los controles (RNF-14).<br>
  **Dado** · La vista de «Comenzar el calentamiento según los músculos» se presenta a 320, 390, 900 y 1366 px de ancho o su equivalente lógico.<br>
  **Cuando** · Recorro los controles con entrada táctil o ratón y repito con teclado y lector de pantalla en los entornos compatibles.<br>
  **Entonces** · El paso, su posición y la cantidad se anuncian juntos. El nombre de cada músculo está disponible en texto y el avance es operable por teclado. Los controles se alcanzan en orden, con nombre y foco visible. Sus áreas activas miden al menos 44 × 44 unidades lógicas, sin recortes ni desplazamiento horizontal de la página.<br>
  Escenario `E2E-29-N07`

## Diseño lógico del frontend

[Catálogo de componentes](../../arquitectura/README.md) · [Definición JSON](../../arquitectura/componentes.json)

**Coordinación.** C07 · Muscle Preparation.

**Componentes participantes.** C01 · User Interface, C13 · Muscle Model, C14 · Local Storage.

[Vista general del frontend](../../README.md) · [Catálogo de paquetes](../../arquitectura/paquetes.json)

### Componentes

Las flechas apuntan a las dependencias de cada componente.

![Components · HU-29 · Follow a guided warm-up](componentes.svg)

### Secuencia

Las líneas de vida usan los mismos identificadores del catálogo. El flujo se lee de arriba abajo.

![Sequence · HU-29 · Follow a guided warm-up](secuencia.svg)

### Paquetes

Los paquetes agrupan los componentes por responsabilidad.

![Packages · HU-29 · Follow a guided warm-up](paquetes.svg)
