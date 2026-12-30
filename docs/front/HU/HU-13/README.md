# HU-13 · Consultar el tiempo total

[Índice de historias](../../Historias.md) · [Requisitos](../../Requisitos.md) · [Incidencia #13](https://github.com/BrayanRGarciaM2/AITrainer/issues/13)

## Historia de usuario

**Como** persona que entrena, **quiero** ver cuánto tiempo llevo entrenando **para** organizar la sesión alrededor de una hora.

## Caso de uso CU-13

![Caso de uso de HU-13 · Consultar el tiempo total](caso-de-uso.svg)

[Abrir el diagrama](caso-de-uso.svg) · [Secuencia](secuencia.svg) · [Componentes](componentes.svg) · [Paquetes](paquetes.svg) · [Archivo editable de draw.io](HU-13.drawio)

[Ver criterios funcionales](README.md#criterios-de-aceptación-funcionales) · [Ver criterios no funcionales](README.md#criterios-de-aceptación-no-funcionales)

**Condición previa.** Una sesión en curso tiene hora de apertura e inicio efectivo.

**Resultado esperado.** Mostrar la duración y permitir seguir registrando.

**Ruta alternativa.** Se alcanza una hora. Mostrar el aviso sin finalizar la sesión.

**Alcance.** Ejercicios y tiempos · CU-13 · RF-14 · RN-02, RN-15

**Historias relacionadas.** [HU-12](https://github.com/BrayanRGarciaM2/AITrainer/issues/12) · [HU-14](https://github.com/BrayanRGarciaM2/AITrainer/issues/14) · [HU-16](https://github.com/BrayanRGarciaM2/AITrainer/issues/16)

## Criterios de aceptación y escenarios E2E

Cada criterio define un escenario pendiente de automatizar. Las variantes se comprueban por separado con datos de prueba.

### Criterios de aceptación funcionales

- [ ] **F01** · Contar desde el inicio vigente (RF-14).  
  **Dado** · Abro la sesión a las 18:00 sin reinicios.  
  **Cuando** · Consulto a las 18:15 tras dos minutos de descanso.  
  **Entonces** · El reloj muestra 15 minutos incluidos los descansos.  
  Escenario `E2E-13-F01`

- [ ] **F02** · Avisar a los sesenta minutos (RF-14).  
  **Dado** · Han transcurrido 59 minutos y 59 segundos.  
  **Cuando** · Transcurre un segundo.  
  **Entonces** · El aviso aparece por primera vez y puedo registrar otra serie.  
  Escenario `E2E-13-F02`

- [ ] **F03** · Detener la duración al finalizar (RF-14).  
  **Dado** · Reviso el resumen en el minuto 61.  
  **Cuando** · Espero dos minutos antes de guardar.  
  **Entonces** · El resumen y la sesión guardada siguen indicando 61 minutos.  
  Escenario `E2E-13-F03`

### Criterios de aceptación no funcionales

- [ ] **N01** · Recuperar el tiempo real al volver (RNF-11).  
  **Dado** · El reloj lleva 55 minutos.  
  **Cuando** · Dejo la vista inactiva diez minutos y regreso.  
  **Entonces** · Se muestran 65 minutos y el aviso correspondiente.  
  Escenario `E2E-13-N01`

- [ ] **N02** · Distinguir la duración del descanso (RNF-10).  
  **Dado** · La duración es 10 minutos y quedan 30 segundos de descanso.  
  **Cuando** · Consulto ambos contadores.  
  **Entonces** · Cada contador tiene una etiqueta inequívoca y terminar el descanso no reinicia el total.  
  Escenario `E2E-13-N02`

## Diseño lógico del frontend

[Catálogo de componentes](../../arquitectura/README.md) · [Definición JSON](../../arquitectura/componentes.json)

**Coordinación.** C04 · Gestión del tiempo.

**Componentes participantes.** C01 · Interfaz de usuario, C10 · Reglas de tiempo, C14 · Almacén local, C15 · Servicios del dispositivo.

[Vista general del frontend](../../README.md) · [Catálogo de paquetes](../../arquitectura/paquetes.json)

### Componentes

Las flechas apuntan a las dependencias de cada componente.

![Componentes de HU-13 · Consultar el tiempo total](componentes.svg)

### Secuencia

Las líneas de vida usan los mismos identificadores del catálogo. El flujo se lee de arriba abajo.

![Secuencia de HU-13 · Consultar el tiempo total](secuencia.svg)

### Paquetes

Los paquetes agrupan los componentes por responsabilidad.

![Paquetes de HU-13 · Consultar el tiempo total](paquetes.svg)
