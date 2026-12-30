# HU-28 · Actualizar el plan desde JSON

[Índice de historias](../../Historias.md) · [Requisitos](../../Requisitos.md) · [Incidencia #28](https://github.com/BrayanRGarciaM2/AITrainer/issues/28)

## Historia de usuario

**Como** persona que entrena, **quiero** cargar una nueva versión del plan **para** cambiar mis próximas rutinas sin reescribir el pasado.

## Caso de uso CU-28

![Caso de uso de HU-28 · Actualizar el plan desde JSON](caso-de-uso.svg)

[Abrir el diagrama](caso-de-uso.svg) · [Secuencia](secuencia.svg) · [Componentes](componentes.svg) · [Paquetes](paquetes.svg) · [Archivo editable de draw.io](HU-28.drawio)

[Ver criterios funcionales](README.md#criterios-de-aceptación-funcionales) · [Ver criterios no funcionales](README.md#criterios-de-aceptación-no-funcionales)

**Condición previa.** Hay un plan activo y se selecciona una versión de reemplazo.

**Resultado esperado.** Activar la nueva versión solo para sesiones futuras.

**Ruta alternativa.** Plan no compatible. Conservar versión anterior y explicar el motivo.

**Alcance.** Historial y archivos · CU-28 · RF-26 · RN-08, RN-10, RN-13

**Historias relacionadas.** [HU-02](https://github.com/BrayanRGarciaM2/AITrainer/issues/2) · [HU-04](https://github.com/BrayanRGarciaM2/AITrainer/issues/4) · [HU-22](https://github.com/BrayanRGarciaM2/AITrainer/issues/22) · [HU-29](https://github.com/BrayanRGarciaM2/AITrainer/issues/29)

## Criterios de aceptación y escenarios E2E

Cada criterio define un escenario pendiente de automatizar. Las variantes se comprueban por separado con datos de prueba.

### Criterios de aceptación funcionales

- [ ] **F01** · Aplicar el nuevo plan a sesiones futuras (RF-26).  
  **Dado** · El plan A incluye un ejercicio y B lo sustituye.  
  **Cuando** · Cargo el plan compatible B e inicio una nueva sesión.  
  **Entonces** · Veo el ejercicio de B y la sesión identifica esa versión.  
  Escenario `E2E-28-F01`

- [ ] **F02** · Respetar los resultados históricos (RF-26).  
  **Dado** · Hay una sesión cerrada con la versión A.  
  **Cuando** · Activo B y vuelvo a exportar la sesión cerrada.  
  **Entonces** · Resultados, identificador, fecha, duración y referencia a A coinciden con el original.  
  Escenario `E2E-28-F02`

- [ ] **F03** · Respetar la copia del borrador (RF-26).  
  **Dado** · Un borrador conserva las cargas y la guía generada con el catálogo de A.  
  **Cuando** · Actualizo a B y reanudo.  
  **Entonces** · Se mantienen los ejercicios, la guía, las cargas y la posición de A hasta terminar.  
  Escenario `E2E-28-F03`

### Criterios de aceptación no funcionales

- [ ] **N01** · Rechazar versiones desconocidas sin pérdida (RNF-08).  
  **Dado** · El archivo declara una versión no admitida.  
  **Cuando** · Intento activar el nuevo plan.  
  **Entonces** · Se indica la incompatibilidad y al volver a abrir permanece el anterior con sus sesiones.  
  Escenario `E2E-28-N01`

- [ ] **N02** · Validar el archivo antes de activarlo (RNF-09).  
  **Dado** · Una rutina tiene ejercicios incompletos o referencias inseguras.  
  **Cuando** · Intento actualizar el plan.  
  **Entonces** · La aplicación identifica el problema y no sustituye silenciosamente el plan válido.  
  Escenario `E2E-28-N02`

## Diseño lógico del frontend

[Catálogo de componentes](../../arquitectura/README.md) · [Definición JSON](../../arquitectura/componentes.json)

**Coordinación.** C02 · Gestión de rutinas.

**Componentes participantes.** C01 · Interfaz de usuario, C12 · Reglas de intercambio, C14 · Almacén local, C16 · Archivos locales.

[Vista general del frontend](../../README.md) · [Catálogo de paquetes](../../arquitectura/paquetes.json)

### Componentes

Las flechas apuntan a las dependencias de cada componente.

![Componentes de HU-28 · Actualizar el plan desde JSON](componentes.svg)

### Secuencia

Las líneas de vida usan los mismos identificadores del catálogo. El flujo se lee de arriba abajo.

![Secuencia de HU-28 · Actualizar el plan desde JSON](secuencia.svg)

### Paquetes

Los paquetes agrupan los componentes por responsabilidad.

![Paquetes de HU-28 · Actualizar el plan desde JSON](paquetes.svg)
