# HU-16 · Revisar el resumen y la fecha

[Índice de historias](../../Historias.md) · [Requisitos](../../Requisitos.md) · [Incidencia #16](https://github.com/BrayanRGarciaM2/AITrainer/issues/16)

## Historia de usuario

**Como** persona que entrena, **quiero** revisar el resumen y la fecha antes de guardar **para** corregir cualquier error a tiempo.

## Interfaz móvil y web

**Revisar resultados y fecha** desde [HU-08 · Guía del ejercicio](../../HU/HU-08/README.md).

| [Móvil · 1 toque](mobile.png) | [Web · 1 clic](web.png) |
| --- | --- |
| [<img src="mobile.png" width="184" alt="Vista móvil. Revisar el resumen y la fecha">](mobile.png) | [<img src="web.png" width="620" alt="Vista web. Revisar el resumen y la fecha">](web.png) |

**Recorrido** · Revisar sesión

**Profundidad** · 1 en ambos formatos · [Cómo se midió y otras vistas](../../ux/README.md)

El resumen agrupa cantidades y fecha. Volver al ejercicio permite corregir antes de guardar.

## Caso de uso CU-16

![Use case · HU-16 · Review the summary and date](caso-de-uso.svg)

[Abrir el diagrama](caso-de-uso.svg) · [Secuencia](secuencia.svg) · [Componentes](componentes.svg) · [Paquetes](paquetes.svg) · [Archivo editable de draw.io](HU-16.drawio)

[Ver criterios funcionales](README.md#criterios-de-aceptación-funcionales) · [Ver criterios no funcionales](README.md#criterios-de-aceptación-no-funcionales)

**Condición previa.** El borrador contiene al menos una serie realizada.

**Resultado esperado.** Presentar resultados y permitir revisar la fecha.

**Ruta alternativa.** Se solicita volver al entrenamiento. Reabrir el mismo borrador sin avanzar el ciclo.

**Alcance.** Cierre y progreso · CU-16 · RF-18 · RN-02, RN-03, RN-15

**Historias relacionadas.** [HU-08](https://github.com/BrayanRGarciaM2/AITrainer/issues/8) · [HU-13](https://github.com/BrayanRGarciaM2/AITrainer/issues/13) · [HU-14](https://github.com/BrayanRGarciaM2/AITrainer/issues/14) · [HU-15](https://github.com/BrayanRGarciaM2/AITrainer/issues/15) · [HU-17](https://github.com/BrayanRGarciaM2/AITrainer/issues/17)

## Criterios de aceptación y escenarios E2E

Cada criterio define un escenario pendiente de automatizar. Las variantes se comprueban por separado con datos de prueba.

### Criterios de aceptación funcionales

- [ ] **F01** · Resumir solo lo realizado (RF-18).  
  **Dado** · Registro una serie de 14 repeticiones y omito la siguiente.  
  **Cuando** · Abro el resumen.  
  **Entonces** · Veo rutina, duración, ejercicio, carga, 14 repeticiones y una realizada, con las omisiones diferenciadas.  
  Escenario `E2E-16-F01`

- [ ] **F02** · Conservar la fecha real (RF-18).  
  **Dado** · Entrené ayer y termino el registro hoy.  
  **Cuando** · Cambio la fecha en el resumen y guardo.  
  **Entonces** · La sesión aparece ordenada por la fecha elegida y no por la de creación.  
  Escenario `E2E-16-F02`

- [ ] **F03** · Permitir una corrección antes de confirmar (RF-18).  
  **Dado** · Hay series sin completar.  
  **Cuando** · Acepto revisar, regreso al borrador y completo otra.  
  **Entonces** · No había avanzado el ciclo y el nuevo resumen incluye ambas series sin duplicarlas.  
  Escenario `E2E-16-F03`

- [ ] **F04** · Encontrar la fecha y los totales antes de confirmar (RF-18).<br>
  **Dado** · La sesión contiene cuatro ejercicios terminados, doce registros válidos y una fecha de realización.<br>
  **Cuando** · Abro Revisar sesión.<br>
  **Entonces** · Veo juntos fecha, ejercicios, registros y tiempo. Puedo corregir la fecha o volver al ejercicio sin que consultar guarde la sesión.<br>
  Escenario `E2E-16-F04`

### Criterios de aceptación no funcionales

- [ ] **N01** · Presentar unidades y lateralidad (RNF-10).  
  **Dado** · Hay una serie unilateral de tiempo y otra con peso por mancuerna.  
  **Cuando** · Reviso los resultados.  
  **Entonces** · Veo lado, segundos y kg por mancuerna junto a los valores correspondientes.  
  Escenario `E2E-16-N01`

- [ ] **N02** · Facilitar corrección por teclado (RNF-04).  
  **Dado** · Tengo una fecha inválida en el resumen.  
  **Cuando** · Intento guardar usando el teclado.  
  **Entonces** · El error se asocia a la fecha y puedo corregirla o volver al borrador con el foco visible.  
  Escenario `E2E-16-N02`

- [ ] **N03** · Usar lenguaje de entrenamiento en la interfaz (RNF-12).<br>
  **Dado** · Abro la vista para revisar el resumen y la fecha en móvil y web.<br>
  **Cuando** · Reviso la pantalla, los estados alternativos aplicables, los avisos y los diálogos, incluidos el título, la ruta visible y los nombres accesibles.<br>
  **Entonces** · Los textos propios de la aplicación describen acciones o datos de entrenamiento. No aparecen códigos de historias, casos, requisitos, pruebas, componentes ni paquetes, ni selectores de historias. Se conservan cantidades y posiciones reales.<br>
  Escenario `E2E-16-N03`

- [ ] **N04** · Limitar acciones y profundidad del recorrido (RNF-13).<br>
  **Dado** · Parto de «Guía del ejercicio» con los datos de F04 y los valores propuestos en la ficha.<br>
  **Cuando** · Realizo el recorrido «Revisar sesión» con toque y luego con ratón, en ejecuciones independientes.<br>
  **Entonces** · En cada formato se cumple el resultado de F04 con un máximo de 1 acción y 1 nivel de profundidad. Se mantienen los avisos y confirmaciones requeridos.<br>
  Escenario `E2E-16-N04`

- [ ] **N05** · Mantener la jerarquía y el acceso a los controles (RNF-14).<br>
  **Dado** · La vista de «Revisar resultados y fecha» se presenta a 320, 390, 900 y 1366 px de ancho o su equivalente lógico.<br>
  **Cuando** · Recorro los controles con entrada táctil o ratón y repito con teclado y lector de pantalla en los entornos compatibles.<br>
  **Entonces** · El campo de fecha tiene nombre y formato identificables. El lector de pantalla asocia cada cifra con su unidad o categoría. Los controles se alcanzan en orden, con nombre y foco visible. Sus áreas activas miden al menos 44 × 44 unidades lógicas, sin recortes ni desplazamiento horizontal de la página.<br>
  Escenario `E2E-16-N05`

## Diseño lógico del frontend

[Catálogo de componentes](../../arquitectura/README.md) · [Definición JSON](../../arquitectura/componentes.json)

**Coordinación.** C03 · Session Management.

**Componentes participantes.** C01 · User Interface, C09 · Session Rules, C14 · Local Storage.

[Vista general del frontend](../../README.md) · [Catálogo de paquetes](../../arquitectura/paquetes.json)

### Componentes

Las flechas apuntan a las dependencias de cada componente.

![Components · HU-16 · Review the summary and date](componentes.svg)

### Secuencia

Las líneas de vida usan los mismos identificadores del catálogo. El flujo se lee de arriba abajo.

![Sequence · HU-16 · Review the summary and date](secuencia.svg)

### Paquetes

Los paquetes agrupan los componentes por responsabilidad.

![Packages · HU-16 · Review the summary and date](paquetes.svg)
