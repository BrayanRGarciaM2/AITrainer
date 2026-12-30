# HU-24 · Descargar una copia completa

[Índice de historias](../../Historias.md) · [Requisitos](../../Requisitos.md) · [Incidencia #24](https://github.com/BrayanRGarciaM2/AITrainer/issues/24)

## Historia de usuario

**Como** persona que entrena, **quiero** descargar una copia completa **para** recuperar mi plan, mi progreso y el entrenamiento en curso en otro entorno.

## Caso de uso CU-24

![Caso de uso de HU-24 · Descargar una copia completa](caso-de-uso.svg)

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

## Diseño lógico del frontend

[Catálogo de componentes](../../arquitectura/README.md) · [Definición JSON](../../arquitectura/componentes.json)

**Coordinación.** C06 · Gestión de respaldos.

**Componentes participantes.** C01 · Interfaz de usuario, C12 · Reglas de intercambio, C14 · Almacén local, C16 · Archivos locales.

[Vista general del frontend](../../README.md) · [Catálogo de paquetes](../../arquitectura/paquetes.json)

### Componentes

Las flechas apuntan a las dependencias de cada componente.

![Componentes de HU-24 · Descargar una copia completa](componentes.svg)

### Secuencia

Las líneas de vida usan los mismos identificadores del catálogo. El flujo se lee de arriba abajo.

![Secuencia de HU-24 · Descargar una copia completa](secuencia.svg)

### Paquetes

Los paquetes agrupan los componentes por responsabilidad.

![Paquetes de HU-24 · Descargar una copia completa](paquetes.svg)
