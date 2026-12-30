# HU-06 · Temporizar el calentamiento

[Índice de historias](../../Historias.md) · [Requisitos](../../Requisitos.md) · [Incidencia #6](https://github.com/BrayanRGarciaM2/AITrainer/issues/6)

## Historia de usuario

**Como** persona que entrena, **quiero** temporizar el calentamiento o indicar que ya lo hice **para** pasar a las series de fuerza cuando esté listo.

## Caso de uso CU-06

![Caso de uso de HU-06 · Temporizar el calentamiento](caso-de-uso.svg)

[Abrir el diagrama](caso-de-uso.svg) · [Secuencia](secuencia.svg) · [Componentes](componentes.svg) · [Paquetes](paquetes.svg) · [Archivo editable de draw.io](HU-06.drawio)

[Ver criterios funcionales](README.md#criterios-de-aceptación-funcionales) · [Ver criterios no funcionales](README.md#criterios-de-aceptación-no-funcionales)

**Condición previa.** Una sesión activa ofrece el calentamiento antes de las series.

**Resultado esperado.** Mostrar cuenta y habilitar el paso a fuerza.

**Ruta alternativa.** Ya se calentó. Pasar al ejercicio sin iniciar un intervalo.

**Alcance.** Preparación de la sesión · CU-06 · RF-14 · RN-02, RN-15

**Historias relacionadas.** [HU-02](https://github.com/BrayanRGarciaM2/AITrainer/issues/2) · [HU-12](https://github.com/BrayanRGarciaM2/AITrainer/issues/12) · [HU-29](https://github.com/BrayanRGarciaM2/AITrainer/issues/29)

## Criterios de aceptación y escenarios E2E

Cada criterio define un escenario pendiente de automatizar. Las variantes se comprueban por separado con datos de prueba.

### Criterios de aceptación funcionales

- [ ] **F01** · Ofrecer las dos duraciones previstas (RF-14).  
  **Dado** · Abro dos sesiones de prueba.  
  **Cuando** · Elijo seis minutos en una y ocho en otra.  
  **Entonces** · Las cuentas parten de 06:00 y 08:00 y a los diez segundos indican 05:50 y 07:50.  
  Escenario `E2E-06-F01`

- [ ] **F02** · Permitir que el usuario ya haya calentado (RF-14).  
  **Dado** · No hay cuenta activa.  
  **Cuando** · Indico que ya calenté.  
  **Entonces** · Puedo comenzar la fuerza sin esperar un temporizador.  
  Escenario `E2E-06-F02`

- [ ] **F03** · Cerrar la cuenta sin alterar la fuerza (RF-14).  
  **Dado** · Hay un calentamiento en curso.  
  **Cuando** · Espero su vencimiento o lo termino antes.  
  **Entonces** · La cuenta concluye y el primer ejercicio queda disponible con cero series realizadas.  
  Escenario `E2E-06-F03`

- [ ] **F04** · Separar los intervalos de descanso (RF-14).  
  **Dado** · Completo el calentamiento y una serie.  
  **Cuando** · Guardo y reviso el historial.  
  **Entonces** · Solo hay un intervalo de descanso, asociado a la serie.  
  Escenario `E2E-06-F04`

### Criterios de aceptación no funcionales

- [ ] **N01** · Identificar el tipo de reloj (RNF-10).  
  **Dado** · Están visibles la duración total y la cuenta de calentamiento.  
  **Cuando** · Reviso ambas indicaciones.  
  **Entonces** · Los textos diferencian tiempo transcurrido y calentamiento restante.  
  Escenario `E2E-06-N01`

- [ ] **N02** · Mantener la cuenta sin red (RNF-02).  
  **Dado** · Inicio seis minutos con la red desactivada.  
  **Cuando** · Transcurre un minuto.  
  **Entonces** · Quedan cinco minutos y puedo terminar antes.  
  Escenario `E2E-06-N02`

## Diseño lógico del frontend

[Catálogo de componentes](../../arquitectura/README.md) · [Definición JSON](../../arquitectura/componentes.json)

**Coordinación.** C04 · Gestión del tiempo.

**Componentes participantes.** C01 · Interfaz de usuario, C10 · Reglas de tiempo, C14 · Almacén local, C15 · Servicios del dispositivo.

[Vista general del frontend](../../README.md) · [Catálogo de paquetes](../../arquitectura/paquetes.json)

### Componentes

Las flechas apuntan a las dependencias de cada componente.

![Componentes de HU-06 · Temporizar el calentamiento](componentes.svg)

### Secuencia

Las líneas de vida usan los mismos identificadores del catálogo. El flujo se lee de arriba abajo.

![Secuencia de HU-06 · Temporizar el calentamiento](secuencia.svg)

### Paquetes

Los paquetes agrupan los componentes por responsabilidad.

![Paquetes de HU-06 · Temporizar el calentamiento](paquetes.svg)
