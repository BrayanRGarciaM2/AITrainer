# HU-26 · Guardar en una carpeta autorizada

[Índice de historias](../../Historias.md) · [Requisitos](../../Requisitos.md) · [Incidencia #26](https://github.com/BrayanRGarciaM2/AITrainer/issues/26)

## Historia de usuario

**Como** persona que entrena, **quiero** elegir una carpeta de respaldo **para** guardar mis cambios fuera del almacenamiento privado de la aplicación mientras uso la aplicación.

## Interfaz móvil y web

**Autorizar una carpeta de ejemplo** desde [HU-27 · Datos y respaldos](../../HU/HU-27/README.md).

| [Móvil · 3 toques](mobile.png) | [Web · 3 clics](web.png) |
| --- | --- |
| [<img src="mobile.png" width="184" alt="Vista móvil. Guardar en una carpeta autorizada">](mobile.png) | [<img src="web.png" width="620" alt="Vista web. Guardar en una carpeta autorizada">](web.png) |

**Recorrido** · Carpeta de respaldo → Elegir carpeta → Autorizar carpeta

**Profundidad** · 2 en ambos formatos · [Cómo se midió y otras vistas](../../ux/README.md)

El segundo nivel corresponde al permiso simulado. Se mantiene disponible el respaldo manual.

## Caso de uso CU-26

![Use case · HU-26 · Save to an authorized folder](caso-de-uso.svg)

[Abrir el diagrama](caso-de-uso.svg) · [Secuencia](secuencia.svg) · [Componentes](componentes.svg) · [Paquetes](paquetes.svg) · [Archivo editable de draw.io](HU-26.drawio)

[Ver criterios funcionales](README.md#criterios-de-aceptación-funcionales) · [Ver criterios no funcionales](README.md#criterios-de-aceptación-no-funcionales)

**Condición previa.** El usuario abre la gestión de datos en un entorno con o sin acceso a carpetas.

**Resultado esperado.** Guardar primero el respaldo completo y después las vistas.

**Ruta alternativa.** Permiso denegado o copia incompatible. No escribir y ofrecer descarga o reconexión.

**Alcance.** Historial y archivos · CU-26 · RF-24 · RN-10, RN-13, RN-14

**Historias relacionadas.** [HU-24](https://github.com/BrayanRGarciaM2/AITrainer/issues/24) · [HU-25](https://github.com/BrayanRGarciaM2/AITrainer/issues/25) · [HU-27](https://github.com/BrayanRGarciaM2/AITrainer/issues/27)

## Criterios de aceptación y escenarios E2E

Cada criterio define un escenario pendiente de automatizar. Las variantes se comprueban por separado con datos de prueba.

### Criterios de aceptación funcionales

- [ ] **F01** · Combinar antes de escribir (RF-24).  
  **Dado** · La carpeta contiene una sesión diferente de la que está guardada en el dispositivo.  
  **Cuando** · Autorizo la conexión.  
  **Entonces** · Se valida la copia y tanto la carpeta como el dispositivo conservan ambas sesiones.  
  Escenario `E2E-26-F01`

- [ ] **F02** · Iniciar y actualizar una carpeta vacía (RF-24).  
  **Dado** · Autorizo una carpeta vacía.  
  **Cuando** · Guardo una revisión con la aplicación abierta.  
  **Entonces** · Encuentro el respaldo completo actualizado y las vistas de plan, historial, estado y progreso con la misma identidad de copia.  
  Escenario `E2E-26-F02`

- [ ] **F03** · Respetar la desconexión (RF-24).  
  **Dado** · He conectado una carpeta.  
  **Cuando** · La desconecto y guardo otra actividad.  
  **Entonces** · La actividad queda en el dispositivo y la carpeta no cambia ni se reconecta sola al abrir de nuevo.  
  Escenario `E2E-26-F03`

- [ ] **F04** · Detener la escritura ante un cambio externo (RF-24).  
  **Dado** · Otro proceso modifica la copia principal después de conectar.  
  **Cuando** · Solicito guardar de nuevo.  
  **Entonces** · Se pide reconectar y revisar los cambios y se conserva el archivo modificado externamente.  
  Escenario `E2E-26-F04`

- [ ] **F05** · Entender qué carpeta se autoriza (RF-24).<br>
  **Dado** · La carpeta de prueba es compatible, el dispositivo admite acceso y no existe una autorización previa.<br>
  **Cuando** · Abro Carpeta de respaldo, elijo la carpeta y autorizo el acceso.<br>
  **Entonces** · La solicitud indica qué se leerá y escribirá. Tras la autorización veo el nombre de la carpeta conectada y cómo desconectarla.<br>
  Escenario `E2E-26-F05`

### Criterios de aceptación no funcionales

- [ ] **N01** · Exigir autorización explícita y limitada (RNF-07).  
  **Dado** · No he seleccionado una carpeta.  
  **Cuando** · Abro la gestión de datos y rechazo el permiso o uso un entorno sin esa capacidad.  
  **Entonces** · No se lee ni escribe en ninguna carpeta y siguen disponibles descarga e importación manuales.  
  Escenario `E2E-26-N01`

- [ ] **N02** · Proteger una copia dañada (RNF-05).  
  **Dado** · La carpeta existente tiene una copia ilegible o solo vistas sin el respaldo principal.  
  **Cuando** · Intento conectarla.  
  **Entonces** · Se avisa del problema y no se modifica ningún archivo ni el historial previo.  
  Escenario `E2E-26-N02`

- [ ] **N03** · Usar lenguaje de entrenamiento en la interfaz (RNF-12).<br>
  **Dado** · Abro la vista para guardar en una carpeta autorizada en móvil y web.<br>
  **Cuando** · Reviso la pantalla, los estados alternativos aplicables, los avisos y los diálogos, incluidos el título, la ruta visible y los nombres accesibles.<br>
  **Entonces** · Los textos propios de la aplicación describen acciones o datos de entrenamiento. No aparecen códigos de historias, casos, requisitos, pruebas, componentes ni paquetes, ni selectores de historias. Se conservan cantidades y posiciones reales.<br>
  Escenario `E2E-26-N03`

- [ ] **N04** · Limitar acciones y profundidad del recorrido (RNF-13).<br>
  **Dado** · Parto de «Datos y respaldos» con los datos de F05 y los valores propuestos en la ficha.<br>
  **Cuando** · Realizo el recorrido «Carpeta de respaldo → Elegir carpeta → Autorizar carpeta» con toque y luego con ratón, en ejecuciones independientes.<br>
  **Entonces** · En cada formato se cumple el resultado de F05 con un máximo de 3 acciones y 2 niveles de profundidad. Se mantienen los avisos y confirmaciones requeridos.<br>
  Escenario `E2E-26-N04`

- [ ] **N05** · Mantener la jerarquía y el acceso a los controles (RNF-14).<br>
  **Dado** · La vista de «Autorizar una carpeta de ejemplo» se presenta a 320, 390, 900 y 1366 px de ancho o su equivalente lógico.<br>
  **Cuando** · Recorro los controles con entrada táctil o ratón y repito con teclado y lector de pantalla en los entornos compatibles.<br>
  **Entonces** · El permiso explica su finalidad antes de aceptarlo. Si se rechaza, el foco retorna al control de carpeta y la descarga manual queda disponible. Los controles se alcanzan en orden, con nombre y foco visible. Sus áreas activas miden al menos 44 × 44 unidades lógicas, sin recortes ni desplazamiento horizontal de la página.<br>
  Escenario `E2E-26-N05`

## Diseño lógico del frontend

[Catálogo de componentes](../../arquitectura/README.md) · [Definición JSON](../../arquitectura/componentes.json)

**Coordinación.** C06 · Backup Management.

**Componentes participantes.** C01 · User Interface, C12 · Data Exchange Rules, C14 · Local Storage, C16 · Local Files.

[Vista general del frontend](../../README.md) · [Catálogo de paquetes](../../arquitectura/paquetes.json)

### Componentes

Las flechas apuntan a las dependencias de cada componente.

![Components · HU-26 · Save to an authorized folder](componentes.svg)

### Secuencia

Las líneas de vida usan los mismos identificadores del catálogo. El flujo se lee de arriba abajo.

![Sequence · HU-26 · Save to an authorized folder](secuencia.svg)

### Paquetes

Los paquetes agrupan los componentes por responsabilidad.

![Packages · HU-26 · Save to an authorized folder](paquetes.svg)
