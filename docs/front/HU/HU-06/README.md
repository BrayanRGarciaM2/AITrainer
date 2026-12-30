# HU-06 · Temporizar el calentamiento

[Índice de historias](../../Historias.md) · [Requisitos](../../Requisitos.md) · [Incidencia #6](https://github.com/BrayanRGarciaM2/AITrainer/issues/6)

## Historia de usuario

**Como** persona que entrena, **quiero** temporizar el calentamiento o indicar que ya lo hice **para** pasar a las series de fuerza cuando esté listo.

## Interfaz móvil y web

**Iniciar la cuenta de seis minutos** desde [HU-02 · Preparar sesión](../../HU/HU-02/README.md).

| [Móvil · 2 toques](mobile.png) | [Web · 2 clics](web.png) |
| --- | --- |
| [<img src="mobile.png" width="184" alt="Vista móvil. Temporizar el calentamiento">](mobile.png) | [<img src="web.png" width="620" alt="Vista web. Temporizar el calentamiento">](web.png) |

**Recorrido** · Solo temporizador → Iniciar cuenta

**Profundidad** · 1 en ambos formatos · [Cómo se midió y otras vistas](../../ux/README.md)

El valor inicial se ve en cifras. Elegir ocho minutos añade una activación. Se puede omitir el temporizador.

## Caso de uso CU-06

![Use case · HU-06 · Time the warm-up](caso-de-uso.svg)

[Abrir el diagrama](caso-de-uso.svg) · [Secuencia](secuencia.svg) · [Componentes](componentes.svg) · [Paquetes](paquetes.svg) · [Archivo editable de draw.io](HU-06.drawio)

[Ver criterios funcionales](README.md#criterios-de-aceptación-funcionales) · [Ver criterios no funcionales](README.md#criterios-de-aceptación-no-funcionales)

**Condición previa.** Una sesión activa ofrece el calentamiento antes de las series.

**Resultado esperado.** Mostrar cuenta y habilitar el paso a fuerza.

**Ruta alternativa.** Ya se calentó. Pasar al ejercicio sin iniciar un intervalo.

**Alcance.** Preparación de la sesión · CU-06 · RF-14 · RN-02, RN-15

**Historias relacionadas.** [HU-02](https://github.com/BrayanRGarciaM2/AITrainer/issues/2) · [HU-12](https://github.com/BrayanRGarciaM2/AITrainer/issues/12) · [HU-29](https://github.com/BrayanRGarciaM2/AITrainer/issues/29)

## Criterios de aceptación y escenarios E2E

Cada criterio define un escenario pendiente de automatizar. Las variantes se comprueban por separado con datos de prueba.

### Criterios de aceptación funcionales

- [ ] **F01** · Ofrecer las dos duraciones previstas (RF-14).  
  **Dado** · Abro dos sesiones de prueba.  
  **Cuando** · Elijo seis minutos en una y ocho en otra.  
  **Entonces** · Las cuentas parten de 06:00 y 08:00 y a los diez segundos indican 05:50 y 07:50.  
  Escenario `E2E-06-F01`

- [ ] **F02** · Permitir que el usuario ya haya calentado (RF-14).  
  **Dado** · No hay cuenta activa.  
  **Cuando** · Indico que ya calenté.  
  **Entonces** · Puedo comenzar la fuerza sin esperar un temporizador.  
  Escenario `E2E-06-F02`

- [ ] **F03** · Cerrar la cuenta sin alterar la fuerza (RF-14).  
  **Dado** · Hay un calentamiento en curso.  
  **Cuando** · Espero su vencimiento o lo termino antes.  
  **Entonces** · La cuenta concluye y el primer ejercicio queda disponible con cero series realizadas.  
  Escenario `E2E-06-F03`

- [ ] **F04** · Separar los intervalos de descanso (RF-14).  
  **Dado** · Completo el calentamiento y una serie.  
  **Cuando** · Guardo y reviso el historial.  
  **Entonces** · Solo hay un intervalo de descanso, asociado a la serie.  
  Escenario `E2E-06-F04`

- [ ] **F05** · Iniciar el calentamiento con la duración visible (RF-14).<br>
  **Dado** · En la preparación están elegidos seis minutos y el reloj de prueba está detenido.<br>
  **Cuando** · Abro Solo temporizador e inicio la cuenta. Avanzo un segundo en el reloj de prueba.<br>
  **Entonces** · La cuenta pasa de 06:00 a 05:59 e indica que corresponde al calentamiento. Ningún intervalo se añade al descanso entre series.<br>
  Escenario `E2E-06-F05`

### Criterios de aceptación no funcionales

- [ ] **N01** · Identificar el tipo de reloj (RNF-10).  
  **Dado** · Están visibles la duración total y la cuenta de calentamiento.  
  **Cuando** · Reviso ambas indicaciones.  
  **Entonces** · Los textos diferencian tiempo transcurrido y calentamiento restante.  
  Escenario `E2E-06-N01`

- [ ] **N02** · Mantener la cuenta sin red (RNF-02).  
  **Dado** · Inicio seis minutos con la red desactivada.  
  **Cuando** · Transcurre un minuto.  
  **Entonces** · Quedan cinco minutos y puedo terminar antes.  
  Escenario `E2E-06-N02`

- [ ] **N03** · Usar lenguaje de entrenamiento en la interfaz (RNF-12).<br>
  **Dado** · Abro la vista para temporizar el calentamiento en móvil y web.<br>
  **Cuando** · Reviso la pantalla, los estados alternativos aplicables, los avisos y los diálogos, incluidos el título, la ruta visible y los nombres accesibles.<br>
  **Entonces** · Los textos propios de la aplicación describen acciones o datos de entrenamiento. No aparecen códigos de historias, casos, requisitos, pruebas, componentes ni paquetes, ni selectores de historias. Se conservan cantidades y posiciones reales.<br>
  Escenario `E2E-06-N03`

- [ ] **N04** · Limitar acciones y profundidad del recorrido (RNF-13).<br>
  **Dado** · Parto de «Preparar sesión» con los datos de F05 y los valores propuestos en la ficha.<br>
  **Cuando** · Realizo el recorrido «Solo temporizador → Iniciar cuenta» con toque y luego con ratón, en ejecuciones independientes.<br>
  **Entonces** · En cada formato se cumple el resultado de F05 con un máximo de 2 acciones y 1 nivel de profundidad. Se mantienen los avisos y confirmaciones requeridos.<br>
  Escenario `E2E-06-N04`

- [ ] **N05** · Mantener la jerarquía y el acceso a los controles (RNF-14).<br>
  **Dado** · La vista de «Iniciar la cuenta de seis minutos» se presenta a 320, 390, 900 y 1366 px de ancho o su equivalente lógico.<br>
  **Cuando** · Recorro los controles con entrada táctil o ratón y repito con teclado y lector de pantalla en los entornos compatibles.<br>
  **Entonces** · La duración elegida y el estado de la cuenta tienen etiquetas. Al terminar se informa sin depender del sonido ni anunciar cada segundo. Los controles se alcanzan en orden, con nombre y foco visible. Sus áreas activas miden al menos 44 × 44 unidades lógicas, sin recortes ni desplazamiento horizontal de la página.<br>
  Escenario `E2E-06-N05`

## Diseño lógico del frontend

[Catálogo de componentes](../../arquitectura/README.md) · [Definición JSON](../../arquitectura/componentes.json)

**Coordinación.** C04 · Time Management.

**Componentes participantes.** C01 · User Interface, C10 · Timing Rules, C14 · Local Storage, C15 · Device Services.

[Vista general del frontend](../../README.md) · [Catálogo de paquetes](../../arquitectura/paquetes.json)

### Componentes

Las flechas apuntan a las dependencias de cada componente.

![Components · HU-06 · Time the warm-up](componentes.svg)

### Secuencia

Las líneas de vida usan los mismos identificadores del catálogo. El flujo se lee de arriba abajo.

![Sequence · HU-06 · Time the warm-up](secuencia.svg)

### Paquetes

Los paquetes agrupan los componentes por responsabilidad.

![Packages · HU-06 · Time the warm-up](paquetes.svg)
