# HU-10 · Registrar una serie

[Índice de historias](../../Historias.md) · [Requisitos](../../Requisitos.md) · [Incidencia #10](https://github.com/BrayanRGarciaM2/AITrainer/issues/10)

## Historia de usuario

**Como** persona que entrena, **quiero** anotar la carga y el resultado real de cada serie **para** conservar un registro fiel de mi esfuerzo.

## Caso de uso CU-10

![Caso de uso de HU-10 · Registrar una serie](caso-de-uso.svg)

[Abrir el diagrama](caso-de-uso.svg) · [Secuencia](secuencia.svg) · [Componentes](componentes.svg) · [Paquetes](paquetes.svg) · [Archivo editable de draw.io](HU-10.drawio)

[Ver criterios funcionales](README.md#criterios-de-aceptación-funcionales) · [Ver criterios no funcionales](README.md#criterios-de-aceptación-no-funcionales)

**Condición previa.** La sesión está activa y hay una serie prevista sin completar.

**Resultado esperado.** Guardar la serie en el borrador e iniciar descanso.

**Ruta alternativa.** Resultado inválido. Señalar el dato y conservar la edición sin iniciar descanso.

**Alcance.** Ejercicios y tiempos · CU-10 · RF-10, RF-11, RF-12, RF-15 · RN-05, RN-06, RN-07

**Historias relacionadas.** [HU-08](https://github.com/BrayanRGarciaM2/AITrainer/issues/8) · [HU-11](https://github.com/BrayanRGarciaM2/AITrainer/issues/11) · [HU-12](https://github.com/BrayanRGarciaM2/AITrainer/issues/12) · [HU-15](https://github.com/BrayanRGarciaM2/AITrainer/issues/15)

## Criterios de aceptación y escenarios E2E

Cada criterio define un escenario pendiente de automatizar. Las variantes se comprueban por separado con datos de prueba.

### Criterios de aceptación funcionales

- [ ] **F01** · Aceptar repeticiones reales fuera del objetivo (RF-10, RF-12).  
  **Dado** · La meta es de 8 a 12 repeticiones.  
  **Cuando** · Registro 14, dos repeticiones en reserva y una nota.  
  **Entonces** · Se conservan 14, RIR 2 y la nota y se inicia el descanso de esa serie.  
  Escenario `E2E-10-F01`

- [ ] **F02** · Registrar ejercicios por tiempo (RF-10, RF-11).  
  **Dado** · Una plancha lateral de peso corporal.  
  **Cuando** · Registro 25 segundos del lado izquierdo.  
  **Entonces** · Se conservan 25 segundos, lado izquierdo y cero kg externos sin solicitar RIR.  
  Escenario `E2E-10-F02`

- [ ] **F03** · Validar resultados y cargas (RF-10, RF-11).  
  **Dado** · Una serie pendiente.  
  **Cuando** · Intento registrar cero repeticiones, una cantidad vacía o peso negativo.  
  **Entonces** · Se identifica el campo incorrecto y el avance y los descansos permanecen iguales.  
  Escenario `E2E-10-F03`

- [ ] **F04** · Distinguir registros por lado (RF-10, RF-11).  
  **Dado** · Dos series por lado.  
  **Cuando** · Registro 10 a la izquierda y 11 a la derecha en la primera serie.  
  **Entonces** · Hay dos de cuatro registros y cada valor queda en su lado.  
  Escenario `E2E-10-F04`

- [ ] **F05** · Permitir campos opcionales (RF-10).  
  **Dado** · Una serie de repeticiones válida.  
  **Cuando** · La registro sin nota ni RIR.  
  **Entonces** · Se guarda sin asignar un valor de esfuerzo inexistente.  
  Escenario `E2E-10-F05`

### Criterios de aceptación no funcionales

- [ ] **N01** · Conservar el significado de la carga (RNF-10).  
  **Dado** · El plan contiene peso total, por mancuerna, una mancuerna y peso corporal.  
  **Cuando** · Registro y exporto un ejemplo de cada tipo.  
  **Entonces** · La vista y la copia distinguen los cuatro tipos y no multiplican ni dividen los kg introducidos.  
  Escenario `E2E-10-N01`

- [ ] **N02** · Evitar la doble contabilización (RNF-05).  
  **Dado** · Una sola serie válida pendiente.  
  **Cuando** · Confirmo dos veces seguidas y recargo.  
  **Entonces** · Permanece un resultado para esa serie y no aparecen dos intervalos por la misma confirmación.  
  Escenario `E2E-10-N02`

## Diseño lógico propuesto

**Entrenamiento.** Validar el resultado real sin limitarlo al objetivo. Guardar la serie en el borrador e iniciar descanso.

### Secuencia

Interacción principal y alternativa. Las flechas discontinuas representan respuestas.

![Secuencia de HU-10 · Registrar una serie](secuencia.svg)

### Componentes

El componente central coordina la operación y utiliza las capacidades indicadas.

![Componentes de HU-10 · Registrar una serie](componentes.svg)

### Paquetes

Las flechas indican dependencias entre grupos lógicos. La organización física queda abierta.

![Paquetes de HU-10 · Registrar una serie](paquetes.svg)
