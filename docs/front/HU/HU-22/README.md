# HU-22 · Consultar el historial

[Índice de historias](../../Historias.md) · [Requisitos](../../Requisitos.md) · [Incidencia #22](https://github.com/BrayanRGarciaM2/AITrainer/issues/22)

## Historia de usuario

**Como** persona que entrena, **quiero** consultar sesiones anteriores y sus descansos **para** revisar qué hice y qué sesiones contaron para el ciclo.

## Interfaz móvil y web

**Abrir el detalle de una sesión** desde [HU-01 · Tu entrenamiento](../../HU/HU-01/README.md).

| [Móvil · 2 toques](mobile.png) | [Web · 2 clics](web.png) |
| --- | --- |
| [<img src="mobile.png" width="184" alt="HU-22 en móvil. Consultar el historial">](mobile.png) | [<img src="web.png" width="620" alt="HU-22 en web. Consultar el historial">](web.png) |

**Recorrido** · Historial → Inferior B

**Profundidad** · 1 en ambos formatos · [Cómo se midió y otras vistas](../../ux/README.md)

Cada registro muestra fecha, origen y estado. El detalle en modo de lectura protege los datos guardados.

## Caso de uso CU-22

![Use case · HU-22 · View workout history](caso-de-uso.svg)

[Abrir el diagrama](caso-de-uso.svg) · [Secuencia](secuencia.svg) · [Componentes](componentes.svg) · [Paquetes](paquetes.svg) · [Archivo editable de draw.io](HU-22.drawio)

[Ver criterios funcionales](README.md#criterios-de-aceptación-funcionales) · [Ver criterios no funcionales](README.md#criterios-de-aceptación-no-funcionales)

**Condición previa.** Se abre el historial con o sin sesiones guardadas.

**Resultado esperado.** Mostrar detalle de solo lectura con la decisión de avance.

**Ruta alternativa.** Solo existe un resumen externo. Presentar los datos de referencia sin inventar series.

**Alcance.** Historial y archivos · CU-22 · RF-05, RF-20 · RN-03, RN-04, RN-09, RN-10, RN-12

**Historias relacionadas.** [HU-15](https://github.com/BrayanRGarciaM2/AITrainer/issues/15) · [HU-17](https://github.com/BrayanRGarciaM2/AITrainer/issues/17) · [HU-23](https://github.com/BrayanRGarciaM2/AITrainer/issues/23)

## Criterios de aceptación y escenarios E2E

Cada criterio define un escenario pendiente de automatizar. Las variantes se comprueban por separado con datos de prueba.

### Criterios de aceptación funcionales

- [ ] **F01** · Mostrar la decisión dentro del detalle (RF-20).  
  **Dado** · Guardo una parcial de Superior A eligiendo mantener.  
  **Cuando** · Abro su ficha y después el detalle.  
  **Entonces** · Ambos indican que no avanzó y el detalle muestra fecha, rutina, duración y series realizadas.  
  Escenario `E2E-22-F01`

- [ ] **F02** · Mostrar descansos disponibles (RF-20).  
  **Dado** · Una sesión incluye un intervalo programado de 90 segundos terminado a los 50.  
  **Cuando** · Consulto los descansos del registro.  
  **Entonces** · Identifico la serie, objetivo 90, duración medida 50 y final anticipado.  
  Escenario `E2E-22-F02`

- [ ] **F03** · Diferenciar referencias externas (RF-05).  
  **Dado** · Existe un resumen importado y una sesión local con la misma fecha y rutina sin vínculo explícito.  
  **Cuando** · Consulto el historial.  
  **Entonces** · Ambos se conservan diferenciados y el resumen no muestra series ni descansos ficticios.  
  Escenario `E2E-22-F03`

- [ ] **F04** · Ordenar por realización y manejar un historial vacío (RF-05, RF-20).  
  **Dado** · No hay registros inicialmente.  
  **Cuando** · Abro el historial y después importo sesiones de distintas fechas en orden inverso.  
  **Entonces** · Primero se explica que no hay datos y luego aparecen por realización, usando la hora de fin solo cuando existe.  
  Escenario `E2E-22-F04`

### Criterios de aceptación no funcionales

- [ ] **N01** · Proteger el historial frente a cambios (RNF-05).  
  **Dado** · Hay una sesión terminada.  
  **Cuando** · Abro el detalle, lo cierro y vuelvo a exportarla.  
  **Entonces** · No existe edición de resultados en la consulta y los datos e identidad coinciden con los originales.  
  Escenario `E2E-22-N01`

- [ ] **N02** · Tratar las notas importadas como texto (RNF-09).  
  **Dado** · Una sesión compatible contiene una nota con etiquetas de marcado.  
  **Cuando** · Abro su ficha.  
  **Entonces** · La nota se muestra como texto sin ejecutar contenido.  
  Escenario `E2E-22-N02`

## Diseño lógico del frontend

[Catálogo de componentes](../../arquitectura/README.md) · [Definición JSON](../../arquitectura/componentes.json)

**Coordinación.** C03 · Session Management.

**Componentes participantes.** C01 · User Interface, C09 · Session Rules, C14 · Local Storage.

[Vista general del frontend](../../README.md) · [Catálogo de paquetes](../../arquitectura/paquetes.json)

### Componentes

Las flechas apuntan a las dependencias de cada componente.

![Components · HU-22 · View workout history](componentes.svg)

### Secuencia

Las líneas de vida usan los mismos identificadores del catálogo. El flujo se lee de arriba abajo.

![Sequence · HU-22 · View workout history](secuencia.svg)

### Paquetes

Los paquetes agrupan los componentes por responsabilidad.

![Packages · HU-22 · View workout history](paquetes.svg)
