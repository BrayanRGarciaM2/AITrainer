# HU-19 · Registrar una revisión de progreso

[Índice de historias](../../Historias.md) · [Requisitos](../../Requisitos.md) · [Incidencia #19](https://github.com/BrayanRGarciaM2/AITrainer/issues/19)

## Historia de usuario

**Como** persona que entrena, **quiero** registrar medidas y sensaciones desde el punto de partida **para** tener una referencia para revisiones futuras.

## Interfaz móvil y web

**Registrar una revisión con energía** desde [HU-20 · Tu progreso](../../HU/HU-20/README.md).

| [Móvil · 3 toques](mobile.png) | [Web · 3 clics](web.png) |
| --- | --- |
| [<img src="mobile.png" width="184" alt="HU-19 en móvil. Registrar una revisión de progreso">](mobile.png) | [<img src="web.png" width="620" alt="HU-19 en web. Registrar una revisión de progreso">](web.png) |

**Recorrido** · Registrar revisión → 4 → Guardar revisión

**Profundidad** · 1 en ambos formatos · [Cómo se midió y otras vistas](../../ux/README.md)

Se puede registrar solo un dato. Los extremos de la escala tienen una explicación textual.

## Caso de uso CU-19

![Use case · HU-19 · Record a progress check-in](caso-de-uso.svg)

[Abrir el diagrama](caso-de-uso.svg) · [Secuencia](secuencia.svg) · [Componentes](componentes.svg) · [Paquetes](paquetes.svg) · [Archivo editable de draw.io](HU-19.drawio)

[Ver criterios funcionales](README.md#criterios-de-aceptación-funcionales) · [Ver criterios no funcionales](README.md#criterios-de-aceptación-no-funcionales)

**Condición previa.** El usuario decide registrar una referencia o una revisión opcional.

**Resultado esperado.** Guardar una revisión sin alterar el plan.

**Ruta alternativa.** Faltan datos o hay valores inválidos. Señalar la corrección y mantener los datos introducidos.

**Alcance.** Cierre y progreso · CU-19 · RF-28, RF-29 · RN-02, RN-11, RN-12

**Historias relacionadas.** [HU-18](https://github.com/BrayanRGarciaM2/AITrainer/issues/18) · [HU-20](https://github.com/BrayanRGarciaM2/AITrainer/issues/20) · [HU-24](https://github.com/BrayanRGarciaM2/AITrainer/issues/24)

## Criterios de aceptación y escenarios E2E

Cada criterio define un escenario pendiente de automatizar. Las variantes se comprueban por separado con datos de prueba.

### Criterios de aceptación funcionales

- [ ] **F01** · Permitir una referencia opcional (RF-28, RF-29).  
  **Dado** · No hay revisiones.  
  **Cuando** · Inicio una rutina sin completar el formulario.  
  **Entonces** · Puedo entrenar y la referencia sigue disponible.  
  Escenario `E2E-19-F01`

- [ ] **F02** · Registrar una revisión completa (RF-29).  
  **Dado** · Elijo una fecha válida.  
  **Cuando** · Guardo 75 kg, 83 cm, energía 4 de 5 y una nota.  
  **Entonces** · La revisión muestra la fecha elegida y los cuatro datos sin cambiar rutina ni cargas.  
  Escenario `E2E-19-F02`

- [ ] **F03** · Aceptar datos parciales (RF-29).  
  **Dado** · Ya existe una revisión con medidas.  
  **Cuando** · Guardo otra solo con una nota.  
  **Entonces** · La nueva revisión no rellena peso, cintura ni energía con ceros o valores anteriores.  
  Escenario `E2E-19-F03`

- [ ] **F04** · Rechazar revisiones sin información útil (RF-29).  
  **Dado** · El formulario está vacío o contiene energía fuera de 1 a 5.  
  **Cuando** · Intento guardar.  
  **Entonces** · No se crea una revisión ni se reinicia el contador y se explica el error.  
  Escenario `E2E-19-F04`

### Criterios de aceptación no funcionales

- [ ] **N01** · Restringir las medidas al dispositivo (RNF-06).  
  **Dado** · Uso valores sintéticos con la red monitorizada.  
  **Cuando** · Registro y consulto una revisión sin exportarla.  
  **Entonces** · No se transmite ninguna medida, nota o energía a servicios externos.  
  Escenario `E2E-19-N01`

- [ ] **N02** · Identificar campos, unidades y errores (RNF-04).  
  **Dado** · Uso solo teclado y lector de pantalla.  
  **Cuando** · Introduzco una medida inválida y corrijo el formulario.  
  **Entonces** · Se anuncia el campo, su unidad y el error y puedo guardar sin perder los demás valores.  
  Escenario `E2E-19-N02`

## Diseño lógico del frontend

[Catálogo de componentes](../../arquitectura/README.md) · [Definición JSON](../../arquitectura/componentes.json)

**Coordinación.** C05 · Progress Tracking.

**Componentes participantes.** C01 · User Interface, C11 · Progress Rules, C14 · Local Storage.

[Vista general del frontend](../../README.md) · [Catálogo de paquetes](../../arquitectura/paquetes.json)

### Componentes

Las flechas apuntan a las dependencias de cada componente.

![Components · HU-19 · Record a progress check-in](componentes.svg)

### Secuencia

Las líneas de vida usan los mismos identificadores del catálogo. El flujo se lee de arriba abajo.

![Sequence · HU-19 · Record a progress check-in](secuencia.svg)

### Paquetes

Los paquetes agrupan los componentes por responsabilidad.

![Packages · HU-19 · Record a progress check-in](paquetes.svg)
