# HU-08 · Seguir la guía de ejercicios

[Índice de historias](../../Historias.md) · [Requisitos](../../Requisitos.md) · [Incidencia #8](https://github.com/BrayanRGarciaM2/AITrainer/issues/8)

## Historia de usuario

**Como** persona que entrena, **quiero** recorrer los ejercicios y ver las series pendientes **para** saber dónde voy dentro de la sesión.

## Interfaz móvil y web

**Abrir el ejercicio de la sesión** desde [HU-01 · Tu entrenamiento](../../HU/HU-01/README.md).

| [Móvil · 1 toque](mobile.png) | [Web · 1 clic](web.png) |
| --- | --- |
| [<img src="mobile.png" width="184" alt="HU-08 en móvil. Seguir la guía de ejercicios">](mobile.png) | [<img src="web.png" width="620" alt="HU-08 en web. Seguir la guía de ejercicios">](web.png) |

**Recorrido** · Sesión

**Profundidad** · 1 en ambos formatos · [Cómo se midió y otras vistas](../../ux/README.md)

Se presenta primero la serie actual y luego los accesos a técnica y músculos. El avance se indica también con cifras.

## Caso de uso CU-08

![Use case · HU-08 · Follow the exercise guide](caso-de-uso.svg)

[Abrir el diagrama](caso-de-uso.svg) · [Secuencia](secuencia.svg) · [Componentes](componentes.svg) · [Paquetes](paquetes.svg) · [Archivo editable de draw.io](HU-08.drawio)

[Ver criterios funcionales](README.md#criterios-de-aceptación-funcionales) · [Ver criterios no funcionales](README.md#criterios-de-aceptación-no-funcionales)

**Condición previa.** Hay una sesión con ejercicios ordenados y series previstas.

**Resultado esperado.** Mostrar ejercicio elegido y progreso actualizado.

**Ruta alternativa.** Fin del recorrido. Ofrecer revisión sin guardar automáticamente.

**Alcance.** Ejercicios y tiempos · CU-08 · RF-08 · RN-02, RN-07

**Historias relacionadas.** [HU-02](https://github.com/BrayanRGarciaM2/AITrainer/issues/2) · [HU-09](https://github.com/BrayanRGarciaM2/AITrainer/issues/9) · [HU-10](https://github.com/BrayanRGarciaM2/AITrainer/issues/10) · [HU-11](https://github.com/BrayanRGarciaM2/AITrainer/issues/11) · [HU-16](https://github.com/BrayanRGarciaM2/AITrainer/issues/16) · [HU-30](https://github.com/BrayanRGarciaM2/AITrainer/issues/30)

## Criterios de aceptación y escenarios E2E

Cada criterio define un escenario pendiente de automatizar. Las variantes se comprueban por separado con datos de prueba.

### Criterios de aceptación funcionales

- [ ] **F01** · Ubicar el ejercicio en la rutina (RF-08).  
  **Dado** · Una sesión con cuatro ejercicios.  
  **Cuando** · Avanzo al segundo.  
  **Entonces** · Veo su nombre, posición 2 de 4, objetivos y series previstas.  
  Escenario `E2E-08-F01`

- [ ] **F02** · Navegar conservando los resultados (RF-08).  
  **Dado** · Registro una de doce series previstas.  
  **Cuando** · Avanzo, salto al cuarto ejercicio y vuelvo al primero.  
  **Entonces** · Veo la serie registrada y el avance sigue en 1 de 12.  
  Escenario `E2E-08-F02`

- [ ] **F03** · Distinguir lados y omisiones (RF-08).  
  **Dado** · Un ejercicio prevé dos series por lado.  
  **Cuando** · Completo un lado y omito el otro del primer par.  
  **Entonces** · Veo dos series por lado, cuatro registros previstos y solo uno realizado.  
  Escenario `E2E-08-F03`

- [ ] **F04** · Permitir consultas durante la sesión (RF-08).  
  **Dado** · Hay una serie con nota.  
  **Cuando** · Consulto la técnica, paso al resumen y regreso.  
  **Entonces** · La nota y el ejercicio activo se conservan sin guardar la sesión.  
  Escenario `E2E-08-F04`

### Criterios de aceptación no funcionales

- [ ] **N01** · Permitir la navegación con los controles disponibles (RNF-03).  
  **Dado** · La misma rutina está disponible en el dispositivo de prueba.  
  **Cuando** · Recorro los ejercicios con cada método de entrada disponible, como toque, teclado o puntero.  
  **Entonces** · Puedo acceder a cada ejercicio y a su progreso sin depender de pasar el puntero.  
  Escenario `E2E-08-N01`

- [ ] **N02** · Identificar el ejercicio actual con teclado (RNF-04).  
  **Dado** · La lista contiene varios ejercicios.  
  **Cuando** · Selecciono otro con el teclado.  
  **Entonces** · El foco es visible y se identifica el elemento activo también sin color.  
  Escenario `E2E-08-N02`

## Diseño lógico del frontend

[Catálogo de componentes](../../arquitectura/README.md) · [Definición JSON](../../arquitectura/componentes.json)

**Coordinación.** C03 · Session Management.

**Componentes participantes.** C01 · User Interface, C09 · Session Rules, C14 · Local Storage.

[Vista general del frontend](../../README.md) · [Catálogo de paquetes](../../arquitectura/paquetes.json)

### Componentes

Las flechas apuntan a las dependencias de cada componente.

![Components · HU-08 · Follow the exercise guide](componentes.svg)

### Secuencia

Las líneas de vida usan los mismos identificadores del catálogo. El flujo se lee de arriba abajo.

![Sequence · HU-08 · Follow the exercise guide](secuencia.svg)

### Paquetes

Los paquetes agrupan los componentes por responsabilidad.

![Packages · HU-08 · Follow the exercise guide](paquetes.svg)
