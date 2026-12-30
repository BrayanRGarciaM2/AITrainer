# HU-12 · Controlar el descanso entre series

[Índice de historias](../../Historias.md) · [Requisitos](../../Requisitos.md) · [Incidencia #12](https://github.com/BrayanRGarciaM2/AITrainer/issues/12)

## Historia de usuario

**Como** persona que entrena, **quiero** controlar el descanso entre series **para** ajustar la cuenta atrás y consultar después el tiempo medido.

## Caso de uso CU-12

![Caso de uso de HU-12 · Controlar el descanso entre series](caso-de-uso.svg)

[Abrir el diagrama](caso-de-uso.svg) · [Secuencia](secuencia.svg) · [Componentes](componentes.svg) · [Paquetes](paquetes.svg) · [Archivo editable de draw.io](HU-12.drawio)

[Ver criterios funcionales](README.md#criterios-de-aceptación-funcionales) · [Ver criterios no funcionales](README.md#criterios-de-aceptación-no-funcionales)

**Condición previa.** Se confirma una serie válida con descanso programado.

**Resultado esperado.** Cerrar el intervalo con su serie y motivo.

**Ruta alternativa.** La vista vuelve tras el vencimiento. Cerrar en la hora prevista sin contar la demora.

**Alcance.** Ejercicios y tiempos · CU-12 · RF-15, RF-16, RF-17 · RN-02, RN-15

**Historias relacionadas.** [HU-06](https://github.com/BrayanRGarciaM2/AITrainer/issues/6) · [HU-10](https://github.com/BrayanRGarciaM2/AITrainer/issues/10) · [HU-13](https://github.com/BrayanRGarciaM2/AITrainer/issues/13) · [HU-14](https://github.com/BrayanRGarciaM2/AITrainer/issues/14) · [HU-22](https://github.com/BrayanRGarciaM2/AITrainer/issues/22)

## Criterios de aceptación y escenarios E2E

Cada criterio define un escenario pendiente de automatizar. Las variantes se comprueban por separado con datos de prueba.

### Criterios de aceptación funcionales

- [ ] **F01** · Iniciar el descanso asociado a la serie (RF-15).  
  **Dado** · La serie indica 90 segundos.  
  **Cuando** · Confirmo el resultado.  
  **Entonces** · Comienza una cuenta de 01:30 vinculada al registro correcto.  
  Escenario `E2E-12-F01`

- [ ] **F02** · Pausar, ampliar y continuar (RF-15).  
  **Dado** · Un descanso de 120 segundos lleva 10 activos.  
  **Cuando** · Pauso 8 segundos, añado 15 y reanudo durante 5.  
  **Entonces** · Quedan 120 segundos y el objetivo es 135, con 15 activos y 8 en pausa.  
  Escenario `E2E-12-F02`

- [ ] **F03** · Reiniciar y terminar antes (RF-15, RF-16).  
  **Dado** · El descanso inicial de 120 segundos se amplió a 135.  
  **Cuando** · Reinicio y finalizo manualmente tras 6 segundos.  
  **Entonces** · El intervalo anterior cierra por reinicio y el siguiente tiene objetivo 120, seis segundos activos y cierre anticipado.  
  Escenario `E2E-12-F03`

- [ ] **F04** · Registrar lo medido (RF-16).  
  **Dado** · Una sesión con un descanso ya cerrado.  
  **Cuando** · Guardo y exporto.  
  **Entonces** · Veo serie asociada cuando existe, tiempos inicial y final, duración inicial, objetivo ajustado, actividad, pausa y motivo.  
  Escenario `E2E-12-F04`

- [ ] **F05** · Excluir los calentamientos (RF-17).  
  **Dado** · Termino un calentamiento y guardo una sesión con una sola serie.  
  **Cuando** · Reviso los intervalos.  
  **Entonces** · No se atribuye al calentamiento ningún descanso entre series.  
  Escenario `E2E-12-F05`

### Criterios de aceptación no funcionales

- [ ] **N01** · Medir el vencimiento tras inactividad (RNF-11, RF-17).  
  **Dado** · Inicio una cuenta de 90 segundos.  
  **Cuando** · La vista permanece inactiva diez minutos y regreso.  
  **Entonces** · El intervalo termina a los 90 segundos, sin añadir los 510 restantes.  
  Escenario `E2E-12-N01`

- [ ] **N02** · Respetar temporizadores antiguos (RNF-08).  
  **Dado** · Un borrador antiguo solo conserva una cuenta sin mediciones.  
  **Cuando** · Lo retomo y espero el vencimiento.  
  **Entonces** · No se genera un intervalo histórico inventado.  
  Escenario `E2E-12-N02`

## Diseño lógico del frontend

[Catálogo de componentes](../../arquitectura/README.md) · [Definición JSON](../../arquitectura/componentes.json)

**Coordinación.** C04 · Gestión del tiempo.

**Componentes participantes.** C01 · Interfaz de usuario, C10 · Reglas de tiempo, C14 · Almacén local, C15 · Servicios del dispositivo.

[Vista general del frontend](../../README.md) · [Catálogo de paquetes](../../arquitectura/paquetes.json)

### Componentes

Las flechas apuntan a las dependencias de cada componente.

![Componentes de HU-12 · Controlar el descanso entre series](componentes.svg)

### Secuencia

Las líneas de vida usan los mismos identificadores del catálogo. El flujo se lee de arriba abajo.

![Secuencia de HU-12 · Controlar el descanso entre series](secuencia.svg)

### Paquetes

Los paquetes agrupan los componentes por responsabilidad.

![Paquetes de HU-12 · Controlar el descanso entre series](paquetes.svg)
