# HU-20 · Comparar medidas y series

[Índice de historias](../../Historias.md) · [Requisitos](../../Requisitos.md) · [Incidencia #20](https://github.com/BrayanRGarciaM2/AITrainer/issues/20)

## Historia de usuario

**Como** persona que entrena, **quiero** comparar medidas y series equivalentes **para** interpretar los cambios con el contexto de cada carga.

## Interfaz móvil y web

**Comparar las últimas revisiones** desde [HU-01 · Tu entrenamiento](../../HU/HU-01/README.md).

| [Móvil · 1 toque](mobile.png) | [Web · 1 clic](web.png) |
| --- | --- |
| [<img src="mobile.png" width="184" alt="HU-20 en móvil. Comparar medidas y series">](mobile.png) | [<img src="web.png" width="620" alt="HU-20 en web. Comparar medidas y series">](web.png) |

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
