# HU-17 · Decidir si una sesión parcial cuenta

[Índice de historias](../../Historias.md) · [Requisitos](../../Requisitos.md) · [Incidencia #17](https://github.com/BrayanRGarciaM2/AITrainer/issues/17)

## Historia de usuario

**Como** persona que entrena, **quiero** decidir si una sesión parcial cuenta en el ciclo **para** conservar lo realizado y elegir si repito la rutina o avanzo.

## Interfaz móvil y web

**Guardar una sesión parcial sin avanzar** desde [HU-16 · Resumen y fecha](../../HU/HU-16/README.md).

| [Móvil · 3 toques](mobile.png) | [Web · 3 clics](web.png) |
| --- | --- |
| [<img src="mobile.png" width="184" alt="Vista móvil. Decidir si una sesión parcial cuenta">](mobile.png) | [<img src="web.png" width="620" alt="Vista web. Decidir si una sesión parcial cuenta">](web.png) |

**Recorrido** · Revisar sesión parcial → Repetir esta rutina → Guardar mi decisión

**Profundidad** · 1 en ambos formatos · [Cómo se midió y otras vistas](../../ux/README.md)

Ninguna decisión viene preseleccionada. Ambas opciones explican la próxima rutina antes de confirmar.

## Caso de uso CU-17

![Use case · HU-17 · Decide if a partial workout counts](caso-de-uso.svg)

[Abrir el diagrama](caso-de-uso.svg) · [Secuencia](secuencia.svg) · [Componentes](componentes.svg) · [Paquetes](paquetes.svg) · [Archivo editable de draw.io](HU-17.drawio)

[Ver criterios funcionales](README.md#criterios-de-aceptación-funcionales) · [Ver criterios no funcionales](README.md#criterios-de-aceptación-no-funcionales)

**Condición previa.** Se realizó al menos una serie y quedó otra sin realizar.

**Resultado esperado.** Asociar la elección al entrenamiento al confirmar.

**Ruta alternativa.** No se elige una opción. Solicitar la decisión antes de guardar.

**Alcance.** Cierre y progreso · CU-17 · RF-19 · RN-01, RN-02, RN-04, RN-11

**Historias relacionadas.** [HU-01](https://github.com/BrayanRGarciaM2/AITrainer/issues/1) · [HU-15](https://github.com/BrayanRGarciaM2/AITrainer/issues/15) · [HU-16](https://github.com/BrayanRGarciaM2/AITrainer/issues/16) · [HU-22](https://github.com/BrayanRGarciaM2/AITrainer/issues/22) · [HU-25](https://github.com/BrayanRGarciaM2/AITrainer/issues/25)

## Criterios de aceptación y escenarios E2E

Cada criterio define un escenario pendiente de automatizar. Las variantes se comprueban por separado con datos de prueba.

### Criterios de aceptación funcionales

- [ ] **F01** · Evitar una elección implícita (RF-19).  
  **Dado** · Hay una realizada de doce.  
  **Cuando** · Intento guardar sin decidir.  
  **Entonces** · Se solicita avanzar o mantener y todavía no existe un entrenamiento guardado.  
  Escenario `E2E-17-F01`

- [ ] **F02** · Contabilizar una parcial (RF-19).  
  **Dado** · La sesión parcial corresponde a Superior A.  
  **Cuando** · Elijo avanzar y guardo.  
  **Entonces** · Inferior A queda a continuación y la revisión suma una sesión.  
  Escenario `E2E-17-F02`

- [ ] **F03** · Conservar sin avanzar (RF-19).  
  **Dado** · La sesión parcial corresponde a Superior A.  
  **Cuando** · Elijo mantener y guardo.  
  **Entonces** · Superior A queda como siguiente y el contador de revisión no aumenta.  
  Escenario `E2E-17-F03`

- [ ] **F04** · No pedir decisión en una sesión completa (RF-19).  
  **Dado** · Todos los registros previstos están realizados.  
  **Cuando** · Abro el resumen.  
  **Entonces** · No se exige decisión y al guardar se avanza una vez.  
  Escenario `E2E-17-F04`

- [ ] **F05** · Previsualizar la próxima rutina de una sesión parcial (RF-19).<br>
  **Dado** · Faltan tres de los doce registros de Superior A y aún no decidí si debe avanzar el ciclo.<br>
  **Cuando** · Abro la decisión parcial, elijo repetir y guardo la decisión.<br>
  **Entonces** · Antes de guardar se anticipa Superior A y después se confirma que la sesión parcial no avanzó el ciclo.<br>
  Escenario `E2E-17-F05`

### Criterios de aceptación no funcionales

- [ ] **N01** · Recuperar ambas decisiones (RNF-05).  
  **Dado** · Tengo dos copias independientes, una por cada decisión.  
  **Cuando** · Restauro cada una en un entorno vacío.  
  **Entonces** · Cada resultado y su decisión permanecen unidos por la identidad de la sesión y reproducen el paso esperado.  
  Escenario `E2E-17-N01`

- [ ] **N02** · Explicar el efecto de elegir (RNF-10).  
  **Dado** · Se muestra una sesión parcial.  
  **Cuando** · Reviso las dos opciones antes de confirmar.  
  **Entonces** · Se entiende qué rutina seguirá en cada caso y que ambas opciones conservan los resultados.  
  Escenario `E2E-17-N02`

- [ ] **N03** · Usar lenguaje de entrenamiento en la interfaz (RNF-12).<br>
  **Dado** · Abro la vista para decidir si una sesión parcial cuenta en móvil y web.<br>
  **Cuando** · Reviso la pantalla, los estados alternativos aplicables, los avisos y los diálogos, incluidos el título, la ruta visible y los nombres accesibles.<br>
  **Entonces** · Los textos propios de la aplicación describen acciones o datos de entrenamiento. No aparecen códigos de historias, casos, requisitos, pruebas, componentes ni paquetes, ni selectores de historias. Se conservan cantidades y posiciones reales.<br>
  Escenario `E2E-17-N03`

- [ ] **N04** · Limitar acciones y profundidad del recorrido (RNF-13).<br>
  **Dado** · Parto de «Resumen y fecha» con los datos de F05 y los valores propuestos en la ficha.<br>
  **Cuando** · Realizo el recorrido «Revisar sesión parcial → Repetir esta rutina → Guardar mi decisión» con toque y luego con ratón, en ejecuciones independientes.<br>
  **Entonces** · En cada formato se cumple el resultado de F05 con un máximo de 3 acciones y 1 nivel de profundidad. Se mantienen los avisos y confirmaciones requeridos.<br>
  Escenario `E2E-17-N04`

- [ ] **N05** · Mantener la jerarquía y el acceso a los controles (RNF-14).<br>
  **Dado** · La vista de «Guardar una sesión parcial sin avanzar» se presenta a 320, 390, 900 y 1366 px de ancho o su equivalente lógico.<br>
  **Cuando** · Recorro los controles con entrada táctil o ratón y repito con teclado y lector de pantalla en los entornos compatibles.<br>
  **Entonces** · El grupo anuncia las alternativas, su efecto en la próxima rutina y la opción elegida. La decisión se entiende sin depender del color. Los controles se alcanzan en orden, con nombre y foco visible. Sus áreas activas miden al menos 44 × 44 unidades lógicas, sin recortes ni desplazamiento horizontal de la página.<br>
  Escenario `E2E-17-N05`

## Diseño lógico del frontend

[Catálogo de componentes](../../arquitectura/README.md) · [Definición JSON](../../arquitectura/componentes.json)

**Coordinación.** C03 · Session Management.

**Componentes participantes.** C01 · User Interface, C08 · Cycle Rules, C14 · Local Storage.

[Vista general del frontend](../../README.md) · [Catálogo de paquetes](../../arquitectura/paquetes.json)

### Componentes

Las flechas apuntan a las dependencias de cada componente.

![Components · HU-17 · Decide if a partial workout counts](componentes.svg)

### Secuencia

Las líneas de vida usan los mismos identificadores del catálogo. El flujo se lee de arriba abajo.

![Sequence · HU-17 · Decide if a partial workout counts](secuencia.svg)

### Paquetes

Los paquetes agrupan los componentes por responsabilidad.

![Packages · HU-17 · Decide if a partial workout counts](paquetes.svg)
