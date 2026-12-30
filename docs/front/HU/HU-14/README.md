# HU-14 · Reiniciar el reloj de la sesión

[Índice de historias](../../Historias.md) · [Requisitos](../../Requisitos.md) · [Incidencia #14](https://github.com/BrayanRGarciaM2/AITrainer/issues/14)

## Historia de usuario

**Como** persona que entrena, **quiero** reiniciar el reloj al comenzar a entrenar **para** excluir la preparación previa sin borrar las series ni alterar los descansos.

## Interfaz móvil y web

**Reiniciar el total de sesión** desde [HU-13 · Tiempo de sesión](../../HU/HU-13/README.md).

| [Móvil · 2 toques](mobile.png) | [Web · 2 clics](web.png) |
| --- | --- |
| [<img src="mobile.png" width="184" alt="HU-14 en móvil. Reiniciar el reloj de la sesión">](mobile.png) | [<img src="web.png" width="620" alt="HU-14 en web. Reiniciar el reloj de la sesión">](web.png) |

**Recorrido** · Reiniciar tiempo → Reiniciar tiempo

**Profundidad** · 1 en ambos formatos · [Cómo se midió y otras vistas](../../ux/README.md)

El valor anterior y el nuevo se comparan antes de confirmar. La alternativa conserva el tiempo actual.

## Caso de uso CU-14

![Use case · HU-14 · Reset the session clock](caso-de-uso.svg)

[Abrir el diagrama](caso-de-uso.svg) · [Secuencia](secuencia.svg) · [Componentes](componentes.svg) · [Paquetes](paquetes.svg) · [Archivo editable de draw.io](HU-14.drawio)

[Ver criterios funcionales](README.md#criterios-de-aceptación-funcionales) · [Ver criterios no funcionales](README.md#criterios-de-aceptación-no-funcionales)

**Condición previa.** Existe una sesión en curso y aún sin guardar.

**Resultado esperado.** Persistir el nuevo inicio y mostrar 00:00.

**Ruta alternativa.** Se está revisando o la sesión ya se guardó. Impedir el reinicio desde esa vista.

**Alcance.** Ejercicios y tiempos · CU-14 · RF-33 · RN-02, RN-15

**Historias relacionadas.** [HU-04](https://github.com/BrayanRGarciaM2/AITrainer/issues/4) · [HU-12](https://github.com/BrayanRGarciaM2/AITrainer/issues/12) · [HU-13](https://github.com/BrayanRGarciaM2/AITrainer/issues/13) · [HU-16](https://github.com/BrayanRGarciaM2/AITrainer/issues/16) · [HU-24](https://github.com/BrayanRGarciaM2/AITrainer/issues/24)

## Criterios de aceptación y escenarios E2E

Cada criterio define un escenario pendiente de automatizar. Las variantes se comprueban por separado con datos de prueba.

### Criterios de aceptación funcionales

- [ ] **F01** · Excluir el tiempo previo al reinicio (RF-33).  
  **Dado** · Abro a las 18:00.  
  **Cuando** · Reinicio a las 18:10 y termino a las 18:45.  
  **Entonces** · La cuenta arranca en 00:00, resumen e historial indican 35 minutos y se conserva la apertura a las 18:00.  
  Escenario `E2E-14-F01`

- [ ] **F02** · Preservar sesión y descanso activo (RF-33).  
  **Dado** · Hay una serie realizada, otra omitida y 40 segundos de descanso restantes.  
  **Cuando** · Reinicio el total.  
  **Entonces** · Se mantienen identificador, posición, cargas, notas, RIR, omisiones y vencimiento del descanso.  
  Escenario `E2E-14-F02`

- [ ] **F03** · Tomar como base el último reinicio (RF-33).  
  **Dado** · Ya apareció un aviso de una hora.  
  **Cuando** · Reinicio a las 19:10 y otra vez a las 19:15.  
  **Entonces** · El aviso previo desaparece, no reaparece a las 20:10 y vuelve a las 20:15.  
  Escenario `E2E-14-F03`

- [ ] **F04** · Restringir la acción al entrenamiento activo (RF-33).  
  **Dado** · Estoy en el resumen.  
  **Cuando** · Consulto el resumen, regreso al entrenamiento y finalmente lo guardo.  
  **Entonces** · Solo durante el entrenamiento activo puedo reiniciar y el historial queda inmutable.  
  Escenario `E2E-14-F04`

### Criterios de aceptación no funcionales

- [ ] **N01** · Persistir la nueva base sin perder intervalos (RNF-05).  
  **Dado** · Reinicio a las 18:10 tras un descanso medido.  
  **Cuando** · Restauro la copia en otro entorno a las 18:20 y vuelvo a abrir la sesión original.  
  **Entonces** · Ambos indican 10 minutos, conservan el descanso anterior y mantienen la misma próxima rutina.  
  Escenario `E2E-14-N01`

- [ ] **N02** · Admitir versiones previas y rechazar bases imposibles (RNF-08).  
  **Dado** · Un borrador antiguo carece de inicio efectivo y una copia distinta lo sitúa después del final.  
  **Cuando** · Los recupero por separado.  
  **Entonces** · El antiguo usa la apertura y la copia contradictoria se rechaza sin alterar sesiones guardadas.  
  Escenario `E2E-14-N02`

## Diseño lógico del frontend

[Catálogo de componentes](../../arquitectura/README.md) · [Definición JSON](../../arquitectura/componentes.json)

**Coordinación.** C04 · Time Management.

**Componentes participantes.** C01 · User Interface, C10 · Timing Rules, C14 · Local Storage, C15 · Device Services.

[Vista general del frontend](../../README.md) · [Catálogo de paquetes](../../arquitectura/paquetes.json)

### Componentes

Las flechas apuntan a las dependencias de cada componente.

![Components · HU-14 · Reset the session clock](componentes.svg)

### Secuencia

Las líneas de vida usan los mismos identificadores del catálogo. El flujo se lee de arriba abajo.

![Sequence · HU-14 · Reset the session clock](secuencia.svg)

### Paquetes

Los paquetes agrupan los componentes por responsabilidad.

![Packages · HU-14 · Reset the session clock](paquetes.svg)
