# HU-26 · Guardar en una carpeta autorizada

[Índice de historias](../../Historias.md) · [Requisitos](../../Requisitos.md) · [Incidencia #26](https://github.com/BrayanRGarciaM2/AITrainer/issues/26)

## Historia de usuario

**Como** persona que entrena, **quiero** elegir una carpeta de respaldo **para** guardar mis cambios fuera del almacenamiento privado de la aplicación mientras uso la aplicación.

## Caso de uso CU-26

![Caso de uso de HU-26 · Guardar en una carpeta autorizada](caso-de-uso.svg)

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

## Diseño lógico del frontend

[Catálogo de componentes](../../arquitectura/README.md) · [Definición JSON](../../arquitectura/componentes.json)

**Coordinación.** C06 · Gestión de respaldos.

**Componentes participantes.** C01 · Interfaz de usuario, C12 · Reglas de intercambio, C14 · Almacén local, C16 · Archivos locales.

[Vista general del frontend](../../README.md) · [Catálogo de paquetes](../../arquitectura/paquetes.json)

### Componentes

Las flechas apuntan a las dependencias de cada componente.

![Componentes de HU-26 · Guardar en una carpeta autorizada](componentes.svg)

### Secuencia

Las líneas de vida usan los mismos identificadores del catálogo. El flujo se lee de arriba abajo.

![Secuencia de HU-26 · Guardar en una carpeta autorizada](secuencia.svg)

### Paquetes

Los paquetes agrupan los componentes por responsabilidad.

![Paquetes de HU-26 · Guardar en una carpeta autorizada](paquetes.svg)
