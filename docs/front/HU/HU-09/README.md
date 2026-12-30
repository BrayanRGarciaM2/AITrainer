# HU-09 · Consultar la técnica

[Índice de historias](../../Historias.md) · [Requisitos](../../Requisitos.md) · [Incidencia #9](https://github.com/BrayanRGarciaM2/AITrainer/issues/9)

## Historia de usuario

**Como** persona que entrena, **quiero** consultar las instrucciones del ejercicio actual **para** repasar la técnica sin perder mi registro.

## Interfaz móvil y web

**Consultar la ejecución** desde [HU-08 · Guía del ejercicio](../../HU/HU-08/README.md).

| [Móvil · 1 toque](mobile.png) | [Web · 1 clic](web.png) |
| --- | --- |
| [<img src="mobile.png" width="184" alt="HU-09 en móvil. Consultar la técnica">](mobile.png) | [<img src="web.png" width="620" alt="HU-09 en web. Consultar la técnica">](web.png) |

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
