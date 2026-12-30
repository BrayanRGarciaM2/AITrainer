# HU-16 · Revisar el resumen y la fecha

[Índice de historias](../../Historias.md) · [Requisitos](../../Requisitos.md) · [Incidencia #16](https://github.com/BrayanRGarciaM2/AITrainer/issues/16)

## Historia de usuario

**Como** persona que entrena, **quiero** revisar el resumen y la fecha antes de guardar **para** corregir cualquier error a tiempo.

## Interfaz móvil y web

**Revisar resultados y fecha** desde [HU-08 · Guía del ejercicio](../../HU/HU-08/README.md).

| [Móvil · 1 toque](mobile.png) | [Web · 1 clic](web.png) |
| --- | --- |
| [<img src="mobile.png" width="184" alt="HU-16 en móvil. Revisar el resumen y la fecha">](mobile.png) | [<img src="web.png" width="620" alt="HU-16 en web. Revisar el resumen y la fecha">](web.png) |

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
