# HU-20 · Comparar medidas y series

[Índice de historias](../../Historias.md) · [Requisitos](../../Requisitos.md) · [Incidencia #20](https://github.com/BrayanRGarciaM2/AITrainer/issues/20)

## Historia de usuario

**Como** persona que entrena, **quiero** comparar medidas y series equivalentes **para** interpretar los cambios con el contexto de cada carga.

## Interfaz móvil y web

**Comparar las últimas revisiones** desde [HU-01 · Tu entrenamiento](../../HU/HU-01/README.md).

| [Móvil · 1 toque](mobile.png) | [Web · 1 clic](web.png) |
| --- | --- |
| [<img src="mobile.png" width="184" alt="Vista móvil. Comparar medidas y series">](mobile.png) | [<img src="web.png" width="620" alt="Vista web. Comparar medidas y series">](web.png) |

**Recorrido** · Progreso

**Profundidad** · 1 en ambos formatos · [Cómo se midió y otras vistas](../../ux/README.md)

Las fechas encabezan columnas alineadas y los valores conservan unidades. No se concluye que una carga mayor sea una mejora.

## Caso de uso CU-20

![Use case · HU-20 · Compare measurements and sets](caso-de-uso.svg)

[Abrir el diagrama](caso-de-uso.svg) · [Secuencia](secuencia.svg) · [Componentes](componentes.svg) · [Paquetes](paquetes.svg) · [Archivo editable de draw.io](HU-20.drawio)

[Ver criterios funcionales](README.md#criterios-de-aceptación-funcionales) · [Ver criterios no funcionales](README.md#criterios-de-aceptación-no-funcionales)

**Condición previa.** Hay revisiones o sesiones de fuerza con datos comparables.

**Resultado esperado.** Mostrar ambos valores con contexto y diferencia.

**Ruta alternativa.** Faltan observaciones compatibles. Mostrar ausencia de comparación sin estimar valores.

**Alcance.** Cierre y progreso · CU-20 · RF-30 · RN-05, RN-06, RN-07, RN-12, RN-13

**Historias relacionadas.** [HU-10](https://github.com/BrayanRGarciaM2/AITrainer/issues/10) · [HU-19](https://github.com/BrayanRGarciaM2/AITrainer/issues/19) · [HU-22](https://github.com/BrayanRGarciaM2/AITrainer/issues/22)

## Criterios de aceptación y escenarios E2E

Cada criterio define un escenario pendiente de automatizar. Las variantes se comprueban por separado con datos de prueba.

### Criterios de aceptación funcionales

- [ ] **F01** · Comparar medidas compartidas por las dos últimas revisiones (RF-30).  
  **Dado** · La primera contiene 77 kg y 81 cm y la segunda solo 75 kg.  
  **Cuando** · Abro la comparación.  
  **Entonces** · Veo una diferencia de −2 kg y ninguna diferencia calculada para cintura.  
  Escenario `E2E-20-F01`

- [ ] **F02** · Distinguir series equivalentes (RF-30).  
  **Dado** · Tengo dos resultados del mismo ejercicio, lado, número, unidad, tipo de carga y origen.  
  **Cuando** · Comparo 10 y 12 repeticiones con 10 kg y RIR 3 y 2.  
  **Entonces** · Veo ambos resultados, la diferencia de dos repeticiones y ambos RIR.  
  Escenario `E2E-20-F02`

- [ ] **F03** · Excluir registros incompatibles (RF-30).  
  **Dado** · Preparo seis pares que difieren solo en ejercicio, lado, número, unidad, tipo de carga u origen respectivamente.  
  **Cuando** · Consulto las comparaciones.  
  **Entonces** · Ninguno de esos seis pares se mezcla.  
  Escenario `E2E-20-F03`

- [ ] **F04** · Mostrar cambios de carga sin inferir mejora (RF-30).  
  **Dado** · Dos series equivalentes usan 12 y 15 kg por mancuerna.  
  **Cuando** · Consulto sus resultados.  
  **Entonces** · Veo ambas cargas y sus repeticiones sin una conclusión automática de mejora.  
  Escenario `E2E-20-F04`

- [ ] **F05** · Interpretar dos revisiones por fecha (RF-30).<br>
  **Dado** · Las dos últimas revisiones tienen 72 kg el 2 de mayo y 71,5 kg el 14 de mayo.<br>
  **Cuando** · Entro en Progreso.<br>
  **Entonces** · Veo ambas fechas con sus respectivos valores y unidades sin que la interfaz califique el cambio como mejora o deterioro.<br>
  Escenario `E2E-20-F05`

### Criterios de aceptación no funcionales

- [ ] **N01** · Distinguir ausencia de cero (RNF-10).  
  **Dado** · Solo hay un resumen histórico sin series y una revisión sin peso.  
  **Cuando** · Consulto el progreso.  
  **Entonces** · Se indica que faltan datos y no se presentan valores ni diferencias de cero.  
  Escenario `E2E-20-N01`

- [ ] **N02** · Comparar sin conexión (RNF-02).  
  **Dado** · Dos entrenamientos detallados están guardados localmente.  
  **Cuando** · Desactivo la red y vuelvo a consultar.  
  **Entonces** · Obtengo los mismos pares, valores y unidades.  
  Escenario `E2E-20-N02`

- [ ] **N03** · Usar lenguaje de entrenamiento en la interfaz (RNF-12).<br>
  **Dado** · Abro la vista para comparar medidas y series en móvil y web.<br>
  **Cuando** · Reviso la pantalla, los estados alternativos aplicables, los avisos y los diálogos, incluidos el título, la ruta visible y los nombres accesibles.<br>
  **Entonces** · Los textos propios de la aplicación describen acciones o datos de entrenamiento. No aparecen códigos de historias, casos, requisitos, pruebas, componentes ni paquetes, ni selectores de historias. Se conservan cantidades y posiciones reales.<br>
  Escenario `E2E-20-N03`

- [ ] **N04** · Limitar acciones y profundidad del recorrido (RNF-13).<br>
  **Dado** · Parto de «Tu entrenamiento» con los datos de F05 y los valores propuestos en la ficha.<br>
  **Cuando** · Realizo el recorrido «Progreso» con toque y luego con ratón, en ejecuciones independientes.<br>
  **Entonces** · En cada formato se cumple el resultado de F05 con un máximo de 1 acción y 1 nivel de profundidad. Se mantienen los avisos y confirmaciones requeridos.<br>
  Escenario `E2E-20-N04`

- [ ] **N05** · Mantener la jerarquía y el acceso a los controles (RNF-14).<br>
  **Dado** · La vista de «Comparar las últimas revisiones» se presenta a 320, 390, 900 y 1366 px de ancho o su equivalente lógico.<br>
  **Cuando** · Recorro los controles con entrada táctil o ratón y repito con teclado y lector de pantalla en los entornos compatibles.<br>
  **Entonces** · Al recorrer cada dato se identifica la medida y su fecha, incluso cuando las columnas se apilan en móvil. Los controles se alcanzan en orden, con nombre y foco visible. Sus áreas activas miden al menos 44 × 44 unidades lógicas, sin recortes ni desplazamiento horizontal de la página.<br>
  Escenario `E2E-20-N05`

## Diseño lógico del frontend

[Catálogo de componentes](../../arquitectura/README.md) · [Definición JSON](../../arquitectura/componentes.json)

**Coordinación.** C05 · Progress Tracking.

**Componentes participantes.** C01 · User Interface, C11 · Progress Rules, C14 · Local Storage.

[Vista general del frontend](../../README.md) · [Catálogo de paquetes](../../arquitectura/paquetes.json)

### Componentes

Las flechas apuntan a las dependencias de cada componente.

![Components · HU-20 · Compare measurements and sets](componentes.svg)

### Secuencia

Las líneas de vida usan los mismos identificadores del catálogo. El flujo se lee de arriba abajo.

![Sequence · HU-20 · Compare measurements and sets](secuencia.svg)

### Paquetes

Los paquetes agrupan los componentes por responsabilidad.

![Packages · HU-20 · Compare measurements and sets](paquetes.svg)
