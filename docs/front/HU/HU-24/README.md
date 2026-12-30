# HU-24 · Descargar una copia completa

[Índice de historias](../../Historias.md) · [Requisitos](../../Requisitos.md) · [Incidencia #24](https://github.com/BrayanRGarciaM2/AITrainer/issues/24)

## Historia de usuario

**Como** persona que entrena, **quiero** descargar una copia completa **para** recuperar mi plan, mi progreso y el entrenamiento en curso en otro entorno.

## Interfaz móvil y web

**Solicitar una copia completa** desde [HU-27 · Datos y respaldos](../../HU/HU-27/README.md).

| [Móvil · 2 toques](mobile.png) | [Web · 2 clics](web.png) |
| --- | --- |
| [<img src="mobile.png" width="184" alt="Vista móvil. Descargar una copia completa">](mobile.png) | [<img src="web.png" width="620" alt="Vista web. Descargar una copia completa">](web.png) |

**Recorrido** · Copia completa → Descargar copia

**Profundidad** · 1 en ambos formatos · [Cómo se midió y otras vistas](../../ux/README.md)

El contenido y el carácter privado del archivo se explican antes de la descarga.

## Caso de uso CU-24

![Use case · HU-24 · Download a full backup](caso-de-uso.svg)

[Abrir el diagrama](caso-de-uso.svg) · [Secuencia](secuencia.svg) · [Componentes](componentes.svg) · [Paquetes](paquetes.svg) · [Archivo editable de draw.io](HU-24.drawio)

[Ver criterios funcionales](README.md#criterios-de-aceptación-funcionales) · [Ver criterios no funcionales](README.md#criterios-de-aceptación-no-funcionales)

**Condición previa.** Existen datos locales disponibles y se solicita una copia completa.

**Resultado esperado.** Iniciar la descarga del respaldo completo.

**Ruta alternativa.** No se puede generar la copia. Avisar sin retirar los registros locales.

**Alcance.** Historial y archivos · CU-24 · RF-22, RF-27 · RN-01, RN-08, RN-13, RN-14, RN-15

**Historias relacionadas.** [HU-04](https://github.com/BrayanRGarciaM2/AITrainer/issues/4) · [HU-17](https://github.com/BrayanRGarciaM2/AITrainer/issues/17) · [HU-19](https://github.com/BrayanRGarciaM2/AITrainer/issues/19) · [HU-21](https://github.com/BrayanRGarciaM2/AITrainer/issues/21) · [HU-25](https://github.com/BrayanRGarciaM2/AITrainer/issues/25) · [HU-29](https://github.com/BrayanRGarciaM2/AITrainer/issues/29)

## Criterios de aceptación y escenarios E2E

Cada criterio define un escenario pendiente de automatizar. Las variantes se comprueban por separado con datos de prueba.

### Criterios de aceptación funcionales

- [ ] **F01** · Incluir los datos necesarios para reconstruir la sesión (RF-22, RF-27).  
  **Dado** · Hay plan con músculos por ejercicio, catálogo de calentamiento, referencias, sesiones, una parcial, revisiones, caminata y borrador reiniciado.  
  **Cuando** · Descargo la copia completa.  
  **Entonces** · Contiene la versión del plan, asociaciones musculares, catálogo, guía generada en curso, todos los registros, decisiones, frecuencia de revisión, borrador e inicio efectivo.  
  Escenario `E2E-24-F01`

- [ ] **F02** · Restaurar la continuidad en otro entorno (RF-22).  
  **Dado** · Tengo una copia con una parcial que avanza y un borrador.  
  **Cuando** · La recupero en un dispositivo vacío.  
  **Entonces** · Veo la rutina recalculada, puedo continuar la misma sesión y se conservan sus guías y tiempos.  
  Escenario `E2E-24-F02`

- [ ] **F03** · Mantener el origen de los registros (RF-22, RF-27).  
  **Dado** · El plan contiene resúmenes previos y sesiones locales.  
  **Cuando** · Consulto la copia restaurada.  
  **Entonces** · Las referencias siguen separadas y no se exportan como entrenamientos nuevos.  
  Escenario `E2E-24-F03`

- [ ] **F04** · Conocer el contenido del respaldo antes de descargarlo (RF-22).<br>
  **Dado** · Existen un plan, un borrador, historial y revisiones locales.<br>
  **Cuando** · Abro Copia completa y solicito la descarga.<br>
  **Entonces** · Antes de descargar veo qué datos privados incluye la copia. Se solicita una sola entrega del archivo sin modificar los originales.<br>
  Escenario `E2E-24-F04`

### Criterios de aceptación no funcionales

- [ ] **N01** · Respaldar sin conexión (RNF-02).  
  **Dado** · Los datos están en el dispositivo.  
  **Cuando** · Desactivo la red y solicito la copia.  
  **Entonces** · Obtengo un archivo JSON que puedo recuperar sin conectarme.  
  Escenario `E2E-24-N01`

- [ ] **N02** · Explicar el alcance de la descarga (RNF-10).  
  **Dado** · El dispositivo acepta iniciar la descarga.  
  **Cuando** · Leo la confirmación.  
  **Entonces** · No se afirma que se haya escrito en una carpeta concreta ni que los datos estén en Sheets.  
  Escenario `E2E-24-N02`

- [ ] **N03** · Usar lenguaje de entrenamiento en la interfaz (RNF-12).<br>
  **Dado** · Abro la vista para descargar una copia completa en móvil y web.<br>
  **Cuando** · Reviso la pantalla, los estados alternativos aplicables, los avisos y los diálogos, incluidos el título, la ruta visible y los nombres accesibles.<br>
  **Entonces** · Los textos propios de la aplicación describen acciones o datos de entrenamiento. No aparecen códigos de historias, casos, requisitos, pruebas, componentes ni paquetes, ni selectores de historias. Se conservan cantidades y posiciones reales.<br>
  Escenario `E2E-24-N03`

- [ ] **N04** · Limitar acciones y profundidad del recorrido (RNF-13).<br>
  **Dado** · Parto de «Datos y respaldos» con los datos de F04 y los valores propuestos en la ficha.<br>
  **Cuando** · Realizo el recorrido «Copia completa → Descargar copia» con toque y luego con ratón, en ejecuciones independientes.<br>
  **Entonces** · En cada formato se cumple el resultado de F04 con un máximo de 2 acciones y 1 nivel de profundidad. Se mantienen los avisos y confirmaciones requeridos.<br>
  Escenario `E2E-24-N04`

- [ ] **N05** · Mantener la jerarquía y el acceso a los controles (RNF-14).<br>
  **Dado** · La vista de «Solicitar una copia completa» se presenta a 320, 390, 900 y 1366 px de ancho o su equivalente lógico.<br>
  **Cuando** · Recorro los controles con entrada táctil o ratón y repito con teclado y lector de pantalla en los entornos compatibles.<br>
  **Entonces** · El aviso de privacidad y las categorías incluidas se leen antes de la descarga. El control se distingue de Importar respaldo. Los controles se alcanzan en orden, con nombre y foco visible. Sus áreas activas miden al menos 44 × 44 unidades lógicas, sin recortes ni desplazamiento horizontal de la página.<br>
  Escenario `E2E-24-N05`

## Diseño lógico del frontend

[Catálogo de componentes](../../arquitectura/README.md) · [Definición JSON](../../arquitectura/componentes.json)

**Coordinación.** C06 · Backup Management.

**Componentes participantes.** C01 · User Interface, C12 · Data Exchange Rules, C14 · Local Storage, C16 · Local Files.

[Vista general del frontend](../../README.md) · [Catálogo de paquetes](../../arquitectura/paquetes.json)

### Componentes

Las flechas apuntan a las dependencias de cada componente.

![Components · HU-24 · Download a full backup](componentes.svg)

### Secuencia

Las líneas de vida usan los mismos identificadores del catálogo. El flujo se lee de arriba abajo.

![Sequence · HU-24 · Download a full backup](secuencia.svg)

### Paquetes

Los paquetes agrupan los componentes por responsabilidad.

![Packages · HU-24 · Download a full backup](paquetes.svg)
