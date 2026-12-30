# HU-09 · Consultar la técnica

[Índice de historias](../../Historias.md) · [Requisitos](../../Requisitos.md) · [Incidencia #9](https://github.com/BrayanRGarciaM2/AITrainer/issues/9)

## Historia de usuario

**Como** persona que entrena, **quiero** consultar las instrucciones del ejercicio actual **para** repasar la técnica sin perder mi registro.

## Interfaz móvil y web

**Consultar la ejecución** desde [HU-08 · Guía del ejercicio](../../HU/HU-08/README.md).

| [Móvil · 1 toque](mobile.png) | [Web · 1 clic](web.png) |
| --- | --- |
| [<img src="mobile.png" width="184" alt="Vista móvil. Consultar la técnica">](mobile.png) | [<img src="web.png" width="620" alt="Vista web. Consultar la técnica">](web.png) |

**Recorrido** · Técnica

**Profundidad** · 1 en ambos formatos · [Cómo se midió y otras vistas](../../ux/README.md)

Las instrucciones acompañan a la ilustración. Las comprobaciones secundarias se despliegan bajo demanda.

## Caso de uso CU-09

![Use case · HU-09 · View exercise technique](caso-de-uso.svg)

[Abrir el diagrama](caso-de-uso.svg) · [Secuencia](secuencia.svg) · [Componentes](componentes.svg) · [Paquetes](paquetes.svg) · [Archivo editable de draw.io](HU-09.drawio)

[Ver criterios funcionales](README.md#criterios-de-aceptación-funcionales) · [Ver criterios no funcionales](README.md#criterios-de-aceptación-no-funcionales)

**Condición previa.** La rutina incluye una ficha técnica con ilustración y datos opcionales.

**Resultado esperado.** Presentar la técnica sin modificar la serie.

**Ruta alternativa.** Enlace ausente o no seguro. Mantener la guía local sin ofrecer navegación insegura.

**Alcance.** Ejercicios y tiempos · CU-09 · RF-09 · RN-02

**Historias relacionadas.** [HU-08](https://github.com/BrayanRGarciaM2/AITrainer/issues/8) · [HU-28](https://github.com/BrayanRGarciaM2/AITrainer/issues/28) · [HU-30](https://github.com/BrayanRGarciaM2/AITrainer/issues/30)

## Criterios de aceptación y escenarios E2E

Cada criterio define un escenario pendiente de automatizar. Las variantes se comprueban por separado con datos de prueba.

### Criterios de aceptación funcionales

- [ ] **F01** · Abrir la técnica desde la ilustración (RF-09).  
  **Dado** · Estoy en un ejercicio con guía completa.  
  **Cuando** · Activo la ilustración.  
  **Entonces** · Veo la preparación, ejecución, comprobaciones, errores y adaptaciones del ejercicio correcto.  
  Escenario `E2E-09-F01`

- [ ] **F02** · Gestionar fichas parciales (RF-09).  
  **Dado** · El plan solo tiene preparación y ejecución.  
  **Cuando** · Abro la técnica.  
  **Entonces** · Aparecen las secciones presentes sin instrucciones inventadas.  
  Escenario `E2E-09-F02`

- [ ] **F03** · Permitir una demostración externa voluntaria (RF-09).  
  **Dado** · La guía tiene una referencia segura.  
  **Cuando** · Elijo abrirla y regreso.  
  **Entonces** · El destino coincide con el plan y la serie en edición conserva sus valores.  
  Escenario `E2E-09-F03`

- [ ] **F04** · Consultar instrucciones del ejercicio activo (RF-09).<br>
  **Dado** · Estoy en el press de pecho y existe una ficha local con instrucciones.<br>
  **Cuando** · Abro Técnica desde la guía.<br>
  **Entonces** · Se identifica el mismo ejercicio y se muestran preparación y ejecución sin abrir contenido externo automáticamente.<br>
  Escenario `E2E-09-F04`

### Criterios de aceptación no funcionales

- [ ] **N01** · Consultar las instrucciones sin red (RNF-02).  
  **Dado** · He descargado el plan y no tengo conexión.  
  **Cuando** · Abro la ilustración.  
  **Entonces** · La guía local es legible y puedo volver a la serie sin requerir el enlace.  
  Escenario `E2E-09-N01`

- [ ] **N02** · Impedir navegación insegura (RNF-09).  
  **Dado** · Una ficha importada contiene un enlace ejecutable o texto con marcado.  
  **Cuando** · Intento consultar la referencia.  
  **Entonces** · No se ejecuta contenido ni se ofrece el enlace peligroso y el texto aceptado es inerte.  
  Escenario `E2E-09-N02`

- [ ] **N03** · Devolver el foco al cerrar (RNF-04).  
  **Dado** · Abro la ficha desde el teclado.  
  **Cuando** · Cierro la ficha.  
  **Entonces** · El foco vuelve al control del mismo ejercicio.  
  Escenario `E2E-09-N03`

- [ ] **N04** · Usar lenguaje de entrenamiento en la interfaz (RNF-12).<br>
  **Dado** · Abro la vista para consultar la técnica en móvil y web.<br>
  **Cuando** · Reviso la pantalla, los estados alternativos aplicables, los avisos y los diálogos, incluidos el título, la ruta visible y los nombres accesibles.<br>
  **Entonces** · Los textos propios de la aplicación describen acciones o datos de entrenamiento. No aparecen códigos de historias, casos, requisitos, pruebas, componentes ni paquetes, ni selectores de historias. Se conservan cantidades y posiciones reales.<br>
  Escenario `E2E-09-N04`

- [ ] **N05** · Limitar acciones y profundidad del recorrido (RNF-13).<br>
  **Dado** · Parto de «Guía del ejercicio» con los datos de F04 y los valores propuestos en la ficha.<br>
  **Cuando** · Realizo el recorrido «Técnica» con toque y luego con ratón, en ejecuciones independientes.<br>
  **Entonces** · En cada formato se cumple el resultado de F04 con un máximo de 1 acción y 1 nivel de profundidad. Se mantienen los avisos y confirmaciones requeridos.<br>
  Escenario `E2E-09-N05`

- [ ] **N06** · Mantener la jerarquía y el acceso a los controles (RNF-14).<br>
  **Dado** · La vista de «Consultar la ejecución» se presenta a 320, 390, 900 y 1366 px de ancho o su equivalente lógico.<br>
  **Cuando** · Recorro los controles con entrada táctil o ratón y repito con teclado y lector de pantalla en los entornos compatibles.<br>
  **Entonces** · La descripción textual permite seguir el movimiento sin ver la ilustración. Los detalles indican si están expandidos o contraídos. Los controles se alcanzan en orden, con nombre y foco visible. Sus áreas activas miden al menos 44 × 44 unidades lógicas, sin recortes ni desplazamiento horizontal de la página.<br>
  Escenario `E2E-09-N06`

## Diseño lógico del frontend

[Catálogo de componentes](../../arquitectura/README.md) · [Definición JSON](../../arquitectura/componentes.json)

**Coordinación.** C03 · Session Management.

**Componentes participantes.** C01 · User Interface, C12 · Data Exchange Rules, C14 · Local Storage, C15 · Device Services.

[Vista general del frontend](../../README.md) · [Catálogo de paquetes](../../arquitectura/paquetes.json)

### Componentes

Las flechas apuntan a las dependencias de cada componente.

![Components · HU-09 · View exercise technique](componentes.svg)

### Secuencia

Las líneas de vida usan los mismos identificadores del catálogo. El flujo se lee de arriba abajo.

![Sequence · HU-09 · View exercise technique](secuencia.svg)

### Paquetes

Los paquetes agrupan los componentes por responsabilidad.

![Packages · HU-09 · View exercise technique](paquetes.svg)
