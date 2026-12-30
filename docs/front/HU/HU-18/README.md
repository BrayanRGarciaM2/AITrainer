# HU-18 · Programar revisiones de progreso

[Índice de historias](../../Historias.md) · [Requisitos](../../Requisitos.md) · [Incidencia #18](https://github.com/BrayanRGarciaM2/AITrainer/issues/18)

## Historia de usuario

**Como** persona que entrena, **quiero** elegir cada cuántas sesiones revisar mi progreso **para** recibir recordatorios basados en los entrenamientos que cuentan.

## Interfaz móvil y web

**Programar revisión cada cuatro sesiones** desde [HU-20 · Tu progreso](../../HU/HU-20/README.md).

| [Móvil · 3 toques](mobile.png) | [Web · 3 clics](web.png) |
| --- | --- |
| [<img src="mobile.png" width="184" alt="Vista móvil. Programar revisiones de progreso">](mobile.png) | [<img src="web.png" width="620" alt="Vista web. Programar revisiones de progreso">](web.png) |

**Recorrido** · Programar revisiones → 4 sesiones → Guardar frecuencia

**Profundidad** · 1 en ambos formatos · [Cómo se midió y otras vistas](../../ux/README.md)

Los intervalos usan sesiones como unidad. El selector anuncia la opción elegida.

## Caso de uso CU-18

![Use case · HU-18 · Schedule progress check-ins](caso-de-uso.svg)

[Abrir el diagrama](caso-de-uso.svg) · [Secuencia](secuencia.svg) · [Componentes](componentes.svg) · [Paquetes](paquetes.svg) · [Archivo editable de draw.io](HU-18.drawio)

[Ver criterios funcionales](README.md#criterios-de-aceptación-funcionales) · [Ver criterios no funcionales](README.md#criterios-de-aceptación-no-funcionales)

**Condición previa.** Existe un plan activo y puede haber una revisión anterior.

**Resultado esperado.** Mostrar contador y recordar la revisión al alcanzar el umbral.

**Ruta alternativa.** Aún no hay referencia. Ofrecer un punto de partida opcional.

**Alcance.** Cierre y progreso · CU-18 · RF-28 · RN-02, RN-04, RN-11

**Historias relacionadas.** [HU-15](https://github.com/BrayanRGarciaM2/AITrainer/issues/15) · [HU-17](https://github.com/BrayanRGarciaM2/AITrainer/issues/17) · [HU-19](https://github.com/BrayanRGarciaM2/AITrainer/issues/19) · [HU-21](https://github.com/BrayanRGarciaM2/AITrainer/issues/21)

## Criterios de aceptación y escenarios E2E

Cada criterio define un escenario pendiente de automatizar. Las variantes se comprueban por separado con datos de prueba.

### Criterios de aceptación funcionales

- [ ] **F01** · Ofrecer frecuencia inicial y opciones (RF-28).  
  **Dado** · Abro progreso por primera vez.  
  **Cuando** · Consulto la frecuencia y selecciono sucesivamente 12, 8 y 4.  
  **Entonces** · El valor inicial es 8 y la última selección persiste al volver.  
  Escenario `E2E-18-F01`

- [ ] **F02** · Avisar por sesiones y no por calendario (RF-28).  
  **Dado** · Elegí cuatro y tengo tres sesiones contabilizadas desde la revisión.  
  **Cuando** · Dejo pasar quince días, guardo una parcial sin avanzar y luego una que sí cuenta.  
  **Entonces** · El aviso permanece ausente hasta la cuarta contabilizada y entonces aparece.  
  Escenario `E2E-18-F02`

- [ ] **F03** · Comenzar un intervalo nuevo (RF-28).  
  **Dado** · El aviso ya está activo.  
  **Cuando** · Registro la revisión y vuelvo al inicio.  
  **Entonces** · El contador queda en cero y puedo seguir entrenando.  
  Escenario `E2E-18-F03`

- [ ] **F04** · Evitar avisos retroactivos (RF-28).  
  **Dado** · Mi última revisión es del 10 de enero y llevo tres de cuatro.  
  **Cuando** · Importo un entrenamiento realizado el 5 de enero.  
  **Entonces** · El contador sigue en tres y no aparece el aviso.  
  Escenario `E2E-18-F04`

- [ ] **F05** · Previsualizar la frecuencia antes de guardarla (RF-28).<br>
  **Dado** · Se han completado tres sesiones válidas desde la revisión y la frecuencia actual es ocho.<br>
  **Cuando** · Abro Programar revisiones, elijo cuatro y guardo.<br>
  **Entonces** · La vista confirma cuatro sesiones como frecuencia y queda una sesión válida para el siguiente aviso.<br>
  Escenario `E2E-18-F05`

### Criterios de aceptación no funcionales

- [ ] **N01** · Reproducir el cómputo con historial mixto (RNF-11).  
  **Dado** · Una copia de prueba contiene cuatro sesiones válidas posteriores, una caminata, un borrador y un duplicado.  
  **Cuando** · Restauro la copia dos veces con frecuencia cuatro.  
  **Entonces** · En ambas lecturas hay exactamente cuatro contabilizadas y un solo aviso.  
  Escenario `E2E-18-N01`

- [ ] **N02** · Comunicar el avance sin depender de una barra visual (RNF-04).  
  **Dado** · He completado tres de ocho sesiones.  
  **Cuando** · Consulto el inicio con lector de pantalla.  
  **Entonces** · Puedo identificar el número actual y el umbral de ocho.  
  Escenario `E2E-18-N02`

- [ ] **N03** · Usar lenguaje de entrenamiento en la interfaz (RNF-12).<br>
  **Dado** · Abro la vista para programar revisiones de progreso en móvil y web.<br>
  **Cuando** · Reviso la pantalla, los estados alternativos aplicables, los avisos y los diálogos, incluidos el título, la ruta visible y los nombres accesibles.<br>
  **Entonces** · Los textos propios de la aplicación describen acciones o datos de entrenamiento. No aparecen códigos de historias, casos, requisitos, pruebas, componentes ni paquetes, ni selectores de historias. Se conservan cantidades y posiciones reales.<br>
  Escenario `E2E-18-N03`

- [ ] **N04** · Limitar acciones y profundidad del recorrido (RNF-13).<br>
  **Dado** · Parto de «Tu progreso» con los datos de F05 y los valores propuestos en la ficha.<br>
  **Cuando** · Realizo el recorrido «Programar revisiones → 4 sesiones → Guardar frecuencia» con toque y luego con ratón, en ejecuciones independientes.<br>
  **Entonces** · En cada formato se cumple el resultado de F05 con un máximo de 3 acciones y 1 nivel de profundidad. Se mantienen los avisos y confirmaciones requeridos.<br>
  Escenario `E2E-18-N04`

- [ ] **N05** · Mantener la jerarquía y el acceso a los controles (RNF-14).<br>
  **Dado** · La vista de «Programar revisión cada cuatro sesiones» se presenta a 320, 390, 900 y 1366 px de ancho o su equivalente lógico.<br>
  **Cuando** · Recorro los controles con entrada táctil o ratón y repito con teclado y lector de pantalla en los entornos compatibles.<br>
  **Entonces** · Los valores se leen con la unidad sesiones. La frecuencia elegida y las sesiones restantes están disponibles en texto. Los controles se alcanzan en orden, con nombre y foco visible. Sus áreas activas miden al menos 44 × 44 unidades lógicas, sin recortes ni desplazamiento horizontal de la página.<br>
  Escenario `E2E-18-N05`

## Diseño lógico del frontend

[Catálogo de componentes](../../arquitectura/README.md) · [Definición JSON](../../arquitectura/componentes.json)

**Coordinación.** C05 · Progress Tracking.

**Componentes participantes.** C01 · User Interface, C11 · Progress Rules, C14 · Local Storage.

[Vista general del frontend](../../README.md) · [Catálogo de paquetes](../../arquitectura/paquetes.json)

### Componentes

Las flechas apuntan a las dependencias de cada componente.

![Components · HU-18 · Schedule progress check-ins](componentes.svg)

### Secuencia

Las líneas de vida usan los mismos identificadores del catálogo. El flujo se lee de arriba abajo.

![Sequence · HU-18 · Schedule progress check-ins](secuencia.svg)

### Paquetes

Los paquetes agrupan los componentes por responsabilidad.

![Packages · HU-18 · Schedule progress check-ins](paquetes.svg)
