# HU-27 · Comprobar el estado del guardado

[Índice de historias](../../Historias.md) · [Requisitos](../../Requisitos.md) · [Incidencia #27](https://github.com/BrayanRGarciaM2/AITrainer/issues/27)

## Historia de usuario

**Como** persona que entrena, **quiero** comprobar dónde se ha guardado cada copia **para** detectar fallos antes de cerrar la aplicación.

## Interfaz móvil y web

**Comprobar el estado del guardado** desde [HU-01 · Tu entrenamiento](../../HU/HU-01/README.md).

| [Móvil · 1 toque](mobile.png) | [Web · 1 clic](web.png) |
| --- | --- |
| [<img src="mobile.png" width="184" alt="Vista móvil. Comprobar el estado del guardado">](mobile.png) | [<img src="web.png" width="620" alt="Vista web. Comprobar el estado del guardado">](web.png) |

**Recorrido** · Datos

**Profundidad** · 1 en ambos formatos · [Cómo se midió y otras vistas](../../ux/README.md)

Cada destino tiene un estado textual independiente. El fallo de una vista permite reintentar sin repetir el guardado local.

## Caso de uso CU-27

![Use case · HU-27 · Check save status](caso-de-uso.svg)

[Abrir el diagrama](caso-de-uso.svg) · [Secuencia](secuencia.svg) · [Componentes](componentes.svg) · [Paquetes](paquetes.svg) · [Archivo editable de draw.io](HU-27.drawio)

[Ver criterios funcionales](README.md#criterios-de-aceptación-funcionales) · [Ver criterios no funcionales](README.md#criterios-de-aceptación-no-funcionales)

**Condición previa.** Se intenta guardar en el dispositivo o en una carpeta conectada.

**Resultado esperado.** Mostrar un estado separado por destino.

**Ruta alternativa.** Falla una escritura. Identificar qué se conservó y la vía de recuperación.

**Alcance.** Historial y archivos · CU-27 · RF-25 · RN-14

**Historias relacionadas.** [HU-15](https://github.com/BrayanRGarciaM2/AITrainer/issues/15) · [HU-24](https://github.com/BrayanRGarciaM2/AITrainer/issues/24) · [HU-26](https://github.com/BrayanRGarciaM2/AITrainer/issues/26)

## Criterios de aceptación y escenarios E2E

Cada criterio define un escenario pendiente de automatizar. Las variantes se comprueban por separado con datos de prueba.

### Criterios de aceptación funcionales

- [ ] **F01** · Separar los destinos durante el guardado (RF-25).  
  **Dado** · Una carpeta conectada aún no termina de escribir.  
  **Cuando** · Registro una revisión y observo los cambios.  
  **Entonces** · Se confirma el dispositivo y la carpeta pasa por pendiente y guardando antes de confirmar su copia.  
  Escenario `E2E-27-F01`

- [ ] **F02** · Diferenciar un fallo del archivo principal (RF-25).  
  **Dado** · Se guardó localmente pero falla el respaldo principal.  
  **Cuando** · Consulto el estado.  
  **Entonces** · El dispositivo sigue guardado, la carpeta indica fallo y puedo descargar una copia.  
  Escenario `E2E-27-F02`

- [ ] **F03** · Informar del fallo de una vista (RF-25).  
  **Dado** · El archivo principal se guardó y falla la vista de progreso.  
  **Cuando** · Abro los detalles.  
  **Entonces** · Se indica que el respaldo completo existe y se identifica la vista de progreso pendiente.  
  Escenario `E2E-27-F03`

- [ ] **F04** · No confirmar un guardado local fallido (RF-25).  
  **Dado** · El almacenamiento local rechaza la operación.  
  **Cuando** · Intento guardar.  
  **Entonces** · Se presenta un fallo local y una alternativa de respaldo sin afirmar éxito.  
  Escenario `E2E-27-F04`

- [ ] **F05** · Identificar qué parte del guardado requiere atención (RF-25).<br>
  **Dado** · El guardado local y la copia principal funcionaron, pero falló una vista de consulta.<br>
  **Cuando** · Entro en Datos.<br>
  **Entonces** · Identifico por separado los dos éxitos y el fallo. La opción de reintentar indica que solo actualizará la vista fallida.<br>
  Escenario `E2E-27-F05`

### Criterios de aceptación no funcionales

- [ ] **N01** · Distinguir éxito parcial y total sin depender del color (RNF-10).  
  **Dado** · Hay una vista pendiente.  
  **Cuando** · Reviso el estado y vuelvo a guardar con éxito.  
  **Entonces** · La descripción pasa de copia parcial a completa únicamente después de actualizar la vista.  
  Escenario `E2E-27-N01`

- [ ] **N02** · Hacer perceptible el error (RNF-04).  
  **Dado** · Uso lector de pantalla durante una escritura fallida.  
  **Cuando** · Se actualiza el estado.  
  **Entonces** · Puedo identificar el destino fallido y alcanzar la acción de recuperación con teclado.  
  Escenario `E2E-27-N02`

- [ ] **N03** · Usar lenguaje de entrenamiento en la interfaz (RNF-12).<br>
  **Dado** · Abro la vista para comprobar el estado del guardado en móvil y web.<br>
  **Cuando** · Reviso la pantalla, los estados alternativos aplicables, los avisos y los diálogos, incluidos el título, la ruta visible y los nombres accesibles.<br>
  **Entonces** · Los textos propios de la aplicación describen acciones o datos de entrenamiento. No aparecen códigos de historias, casos, requisitos, pruebas, componentes ni paquetes, ni selectores de historias. Se conservan cantidades y posiciones reales.<br>
  Escenario `E2E-27-N03`

- [ ] **N04** · Limitar acciones y profundidad del recorrido (RNF-13).<br>
  **Dado** · Parto de «Tu entrenamiento» con los datos de F05 y los valores propuestos en la ficha.<br>
  **Cuando** · Realizo el recorrido «Datos» con toque y luego con ratón, en ejecuciones independientes.<br>
  **Entonces** · En cada formato se cumple el resultado de F05 con un máximo de 1 acción y 1 nivel de profundidad. Se mantienen los avisos y confirmaciones requeridos.<br>
  Escenario `E2E-27-N04`

- [ ] **N05** · Mantener la jerarquía y el acceso a los controles (RNF-14).<br>
  **Dado** · La vista de «Comprobar el estado del guardado» se presenta a 320, 390, 900 y 1366 px de ancho o su equivalente lógico.<br>
  **Cuando** · Recorro los controles con entrada táctil o ratón y repito con teclado y lector de pantalla en los entornos compatibles.<br>
  **Entonces** · Cada destino tiene su propia etiqueta de estado y la acción de reintento anuncia qué destino afecta, incluso sin iconos. Los controles se alcanzan en orden, con nombre y foco visible. Sus áreas activas miden al menos 44 × 44 unidades lógicas, sin recortes ni desplazamiento horizontal de la página.<br>
  Escenario `E2E-27-N05`

## Diseño lógico del frontend

[Catálogo de componentes](../../arquitectura/README.md) · [Definición JSON](../../arquitectura/componentes.json)

**Coordinación.** C06 · Backup Management.

**Componentes participantes.** C01 · User Interface, C14 · Local Storage, C16 · Local Files.

[Vista general del frontend](../../README.md) · [Catálogo de paquetes](../../arquitectura/paquetes.json)

### Componentes

Las flechas apuntan a las dependencias de cada componente.

![Components · HU-27 · Check save status](componentes.svg)

### Secuencia

Las líneas de vida usan los mismos identificadores del catálogo. El flujo se lee de arriba abajo.

![Sequence · HU-27 · Check save status](secuencia.svg)

### Paquetes

Los paquetes agrupan los componentes por responsabilidad.

![Packages · HU-27 · Check save status](paquetes.svg)
