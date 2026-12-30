# HU-07 · Ajustar el sonido y la pantalla

[Índice de historias](../../Historias.md) · [Requisitos](../../Requisitos.md) · [Incidencia #7](https://github.com/BrayanRGarciaM2/AITrainer/issues/7)

## Historia de usuario

**Como** persona que entrena, **quiero** controlar el sonido y la pantalla encendida **para** seguir los avisos sin desbloquear continuamente el dispositivo.

## Interfaz móvil y web

**Silenciar el aviso** desde [HU-01 · Tu entrenamiento](../../HU/HU-01/README.md).

| [Móvil · 3 toques](mobile.png) | [Web · 3 clics](web.png) |
| --- | --- |
| [<img src="mobile.png" width="184" alt="Vista móvil. Ajustar el sonido y la pantalla">](mobile.png) | [<img src="web.png" width="620" alt="Vista web. Ajustar el sonido y la pantalla">](web.png) |

**Recorrido** · Sonido y pantalla → Aviso sonoro → Guardar preferencias

**Profundidad** · 1 en ambos formatos · [Cómo se midió y otras vistas](../../ux/README.md)

Un interruptor con estado anunciado acompaña a cada preferencia. El sonido es opcional.

## Caso de uso CU-07

![Use case · HU-07 · Adjust sound and display](caso-de-uso.svg)

[Abrir el diagrama](caso-de-uso.svg) · [Secuencia](secuencia.svg) · [Componentes](componentes.svg) · [Paquetes](paquetes.svg) · [Archivo editable de draw.io](HU-07.drawio)

[Ver criterios funcionales](README.md#criterios-de-aceptación-funcionales) · [Ver criterios no funcionales](README.md#criterios-de-aceptación-no-funcionales)

**Condición previa.** El usuario dispone de ajustes de sesión, con capacidades del dispositivo variables.

**Resultado esperado.** Mostrar ajustes y conservar preferencias.

**Ruta alternativa.** Permiso rechazado. Informar de la limitación y permitir el registro.

**Alcance.** Preparación de la sesión · CU-07 · RF-32 · RN-02

**Historias relacionadas.** [HU-06](https://github.com/BrayanRGarciaM2/AITrainer/issues/6) · [HU-12](https://github.com/BrayanRGarciaM2/AITrainer/issues/12) · [HU-13](https://github.com/BrayanRGarciaM2/AITrainer/issues/13)

## Criterios de aceptación y escenarios E2E

Cada criterio define un escenario pendiente de automatizar. Las variantes se comprueban por separado con datos de prueba.

### Criterios de aceptación funcionales

- [ ] **F01** · Activar o silenciar los avisos (RF-32).  
  **Dado** · El dispositivo permite sonido y el volumen es audible.  
  **Cuando** · Completo una cuenta con sonido activado y otra desactivado.  
  **Entonces** · Solo la primera genera aviso sonoro y ambas muestran el final.  
  Escenario `E2E-07-F01`

- [ ] **F02** · Solicitar mantener la pantalla encendida (RF-32).  
  **Dado** · El dispositivo admite la función.  
  **Cuando** · La activo durante una sesión y luego la desactivo.  
  **Entonces** · Se solicita mantener la pantalla activa y se libera la solicitud al apagar la opción.  
  Escenario `E2E-07-F02`

- [ ] **F03** · Recordar preferencias (RF-32).  
  **Dado** · Activo sonido y desactivo pantalla encendida.  
  **Cuando** · Cierro y abro la aplicación.  
  **Entonces** · Ambos controles conservan la elección sin dar por concedidos permisos nuevos.  
  Escenario `E2E-07-F03`

- [ ] **F04** · Confirmar que el sonido quedó desactivado (RF-32).<br>
  **Dado** · Los avisos están activos y mantener la pantalla encendida está desactivado.<br>
  **Cuando** · Abro Sonido y pantalla, desactivo Aviso sonoro y guardo.<br>
  **Entonces** · Veo la confirmación y al volver encuentro solo el aviso desactivado. El fin de la cuenta se sigue mostrando en pantalla.<br>
  Escenario `E2E-07-F04`

### Criterios de aceptación no funcionales

- [ ] **N01** · Mantener operativo el registro con funciones restringidas (RNF-03).  
  **Dado** · Un dispositivo rechaza mantener la pantalla encendida y silencia el audio.  
  **Cuando** · Registro una serie y guardo.  
  **Entonces** · El resultado figura en el historial y el temporizador tiene indicación visual.  
  Escenario `E2E-07-N01`

- [ ] **N02** · Exponer el estado de cada ajuste (RNF-04).  
  **Dado** · Navego con teclado y lector de pantalla.  
  **Cuando** · Cambio cada ajuste.  
  **Entonces** · Se anuncian su nombre y estado y el foco sigue visible.  
  Escenario `E2E-07-N02`

- [ ] **N03** · Usar lenguaje de entrenamiento en la interfaz (RNF-12).<br>
  **Dado** · Abro la vista para ajustar el sonido y la pantalla en móvil y web.<br>
  **Cuando** · Reviso la pantalla, los estados alternativos aplicables, los avisos y los diálogos, incluidos el título, la ruta visible y los nombres accesibles.<br>
  **Entonces** · Los textos propios de la aplicación describen acciones o datos de entrenamiento. No aparecen códigos de historias, casos, requisitos, pruebas, componentes ni paquetes, ni selectores de historias. Se conservan cantidades y posiciones reales.<br>
  Escenario `E2E-07-N03`

- [ ] **N04** · Limitar acciones y profundidad del recorrido (RNF-13).<br>
  **Dado** · Parto de «Tu entrenamiento» con los datos de F04 y los valores propuestos en la ficha.<br>
  **Cuando** · Realizo el recorrido «Sonido y pantalla → Aviso sonoro → Guardar preferencias» con toque y luego con ratón, en ejecuciones independientes.<br>
  **Entonces** · En cada formato se cumple el resultado de F04 con un máximo de 3 acciones y 1 nivel de profundidad. Se mantienen los avisos y confirmaciones requeridos.<br>
  Escenario `E2E-07-N04`

- [ ] **N05** · Mantener la jerarquía y el acceso a los controles (RNF-14).<br>
  **Dado** · La vista de «Silenciar el aviso» se presenta a 320, 390, 900 y 1366 px de ancho o su equivalente lógico.<br>
  **Cuando** · Recorro los controles con entrada táctil o ratón y repito con teclado y lector de pantalla en los entornos compatibles.<br>
  **Entonces** · Cada interruptor anuncia nombre y estado de manera independiente. El mensaje de confirmación es perceptible sin mover el foco. Los controles se alcanzan en orden, con nombre y foco visible. Sus áreas activas miden al menos 44 × 44 unidades lógicas, sin recortes ni desplazamiento horizontal de la página.<br>
  Escenario `E2E-07-N05`

## Diseño lógico del frontend

[Catálogo de componentes](../../arquitectura/README.md) · [Definición JSON](../../arquitectura/componentes.json)

**Coordinación.** C04 · Time Management.

**Componentes participantes.** C01 · User Interface, C14 · Local Storage, C15 · Device Services.

[Vista general del frontend](../../README.md) · [Catálogo de paquetes](../../arquitectura/paquetes.json)

### Componentes

Las flechas apuntan a las dependencias de cada componente.

![Components · HU-07 · Adjust sound and display](componentes.svg)

### Secuencia

Las líneas de vida usan los mismos identificadores del catálogo. El flujo se lee de arriba abajo.

![Sequence · HU-07 · Adjust sound and display](secuencia.svg)

### Paquetes

Los paquetes agrupan los componentes por responsabilidad.

![Packages · HU-07 · Adjust sound and display](paquetes.svg)
