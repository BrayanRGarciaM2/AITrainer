# HU-08 · Seguir la guía de ejercicios

[Índice de historias](../../Historias.md) · [Requisitos](../../Requisitos.md) · [Incidencia #8](https://github.com/BrayanRGarciaM2/AITrainer/issues/8)

## Historia de usuario

**Como** persona que entrena, **quiero** recorrer los ejercicios y ver las series pendientes **para** saber dónde voy dentro de la sesión.

## Interfaz móvil y web

**Abrir el ejercicio de la sesión** desde [HU-01 · Tu entrenamiento](../../HU/HU-01/README.md).

| [Móvil · 1 toque](mobile.png) | [Web · 1 clic](web.png) |
| --- | --- |
| [<img src="mobile.png" width="184" alt="Vista móvil. Seguir la guía de ejercicios">](mobile.png) | [<img src="web.png" width="620" alt="Vista web. Seguir la guía de ejercicios">](web.png) |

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

- [ ] **F05** · Retomar el registro desde la navegación principal (RF-08).<br>
  **Dado** · Una sesión de Superior A está en la segunda serie del press de pecho.<br>
  **Cuando** · Entro en Sesión desde Hoy.<br>
  **Entonces** · Veo el ejercicio, la serie, la carga con su unidad, el objetivo y el descanso antes de registrar. Puedo consultar técnica y músculos desde ahí.<br>
  Escenario `E2E-08-F05`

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

- [ ] **N03** · Usar lenguaje de entrenamiento en la interfaz (RNF-12).<br>
  **Dado** · Abro la vista para seguir la guía de ejercicios en móvil y web.<br>
  **Cuando** · Reviso la pantalla, los estados alternativos aplicables, los avisos y los diálogos, incluidos el título, la ruta visible y los nombres accesibles.<br>
  **Entonces** · Los textos propios de la aplicación describen acciones o datos de entrenamiento. No aparecen códigos de historias, casos, requisitos, pruebas, componentes ni paquetes, ni selectores de historias. Se conservan cantidades y posiciones reales.<br>
  Escenario `E2E-08-N03`

- [ ] **N04** · Limitar acciones y profundidad del recorrido (RNF-13).<br>
  **Dado** · Parto de «Tu entrenamiento» con los datos de F05 y los valores propuestos en la ficha.<br>
  **Cuando** · Realizo el recorrido «Sesión» con toque y luego con ratón, en ejecuciones independientes.<br>
  **Entonces** · En cada formato se cumple el resultado de F05 con un máximo de 1 acción y 1 nivel de profundidad. Se mantienen los avisos y confirmaciones requeridos.<br>
  Escenario `E2E-08-N04`

- [ ] **N05** · Mantener la jerarquía y el acceso a los controles (RNF-14).<br>
  **Dado** · La vista de «Abrir el ejercicio de la sesión» se presenta a 320, 390, 900 y 1366 px de ancho o su equivalente lógico.<br>
  **Cuando** · Recorro los controles con entrada táctil o ratón y repito con teclado y lector de pantalla en los entornos compatibles.<br>
  **Entonces** · El título del ejercicio y la posición de la serie se anuncian antes de los controles. Registrar serie precede a las consultas secundarias. Los controles se alcanzan en orden, con nombre y foco visible. Sus áreas activas miden al menos 44 × 44 unidades lógicas, sin recortes ni desplazamiento horizontal de la página.<br>
  Escenario `E2E-08-N05`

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
