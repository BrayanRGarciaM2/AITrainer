# HU-05 · Respaldar y descartar el borrador

[Índice de historias](../../Historias.md) · [Requisitos](../../Requisitos.md) · [Incidencia #5](https://github.com/BrayanRGarciaM2/AITrainer/issues/5)

## Historia de usuario

**Como** persona que entrena, **quiero** descargar una copia antes de descartar el borrador **para** conservar lo registrado y poder iniciar otra sesión.

## Interfaz móvil y web

**Respaldar y descartar** desde [HU-04 · Sesión sin terminar](../../HU/HU-04/README.md).

| [Móvil · 2 toques](mobile.png) | [Web · 2 clics](web.png) |
| --- | --- |
| [<img src="mobile.png" width="184" alt="HU-05 en móvil. Respaldar y descartar el borrador">](mobile.png) | [<img src="web.png" width="620" alt="HU-05 en web. Respaldar y descartar el borrador">](web.png) |

**Recorrido** · Respaldar y descartar → Respaldar y descartar en la confirmación

**Profundidad** · 1 en ambos formatos · [Cómo se midió y otras vistas](../../ux/README.md)

La segunda acción es deliberada. Se explica el riesgo y se conserva una salida segura con texto explícito.

## Caso de uso CU-05

![Use case · HU-05 · Back up and discard a draft](caso-de-uso.svg)

[Abrir el diagrama](caso-de-uso.svg) · [Secuencia](secuencia.svg) · [Componentes](componentes.svg) · [Paquetes](paquetes.svg) · [Archivo editable de draw.io](HU-05.drawio)

[Ver criterios funcionales](README.md#criterios-de-aceptación-funcionales) · [Ver criterios no funcionales](README.md#criterios-de-aceptación-no-funcionales)

**Condición previa.** Hay un borrador disponible para descartar.

**Resultado esperado.** Retirar el borrador sin cambiar la secuencia.

**Ruta alternativa.** Descarga no iniciada. Mantener la sesión recuperable y mostrar el error.

**Alcance.** Preparación de la sesión · CU-05 · RF-21 · RN-02, RN-14

**Historias relacionadas.** [HU-04](https://github.com/BrayanRGarciaM2/AITrainer/issues/4) · [HU-24](https://github.com/BrayanRGarciaM2/AITrainer/issues/24) · [HU-25](https://github.com/BrayanRGarciaM2/AITrainer/issues/25)

## Criterios de aceptación y escenarios E2E

Cada criterio define un escenario pendiente de automatizar. Las variantes se comprueban por separado con datos de prueba.

### Criterios de aceptación funcionales

- [ ] **F01** · Solicitar confirmación explícita (RF-21).  
  **Dado** · Hay series registradas en el borrador.  
  **Cuando** · Solicito el descarte.  
  **Entonces** · Veo qué se descargará y qué se retirará del dispositivo.  
  Escenario `E2E-05-F01`

- [ ] **F02** · Cancelar sin cambios (RF-21).  
  **Dado** · La confirmación está abierta.  
  **Cuando** · Cancelo y vuelvo a la sesión.  
  **Entonces** · Los resultados y el ejercicio activo siguen intactos.  
  Escenario `E2E-05-F02`

- [ ] **F03** · Respaldar antes de retirar (RF-21).  
  **Dado** · Existe un borrador con una serie y un historial previo.  
  **Cuando** · Confirmo la descarga y el descarte.  
  **Entonces** · Se inicia una copia recuperable con ambos y al reabrir la aplicación solo desaparece el borrador local.  
  Escenario `E2E-05-F03`

- [ ] **F04** · Conservar la continuidad (RF-21).  
  **Dado** · Había una recomendación antes de abrir la rutina.  
  **Cuando** · Descarto la sesión.  
  **Entonces** · No se añade un entrenamiento ni cambia la recomendación.  
  Escenario `E2E-05-F04`

### Criterios de aceptación no funcionales

- [ ] **N01** · Conservar una vía de recuperación si falla la descarga (RNF-05).  
  **Dado** · El dispositivo impide iniciar la descarga.  
  **Cuando** · Confirmo el descarte.  
  **Entonces** · Se informa del error, sigo pudiendo continuar y puedo reintentar la copia.  
  Escenario `E2E-05-N01`

- [ ] **N02** · Comunicar solo lo comprobado (RNF-10).  
  **Dado** · El dispositivo acepta iniciar la descarga.  
  **Cuando** · Leo la confirmación.  
  **Entonces** · Se indica que empezó la descarga sin asegurar que el archivo quedó guardado en una ruta.  
  Escenario `E2E-05-N02`

## Diseño lógico del frontend

[Catálogo de componentes](../../arquitectura/README.md) · [Definición JSON](../../arquitectura/componentes.json)

**Coordinación.** C03 · Session Management.

**Componentes participantes.** C01 · User Interface, C14 · Local Storage, C16 · Local Files.

[Vista general del frontend](../../README.md) · [Catálogo de paquetes](../../arquitectura/paquetes.json)

### Componentes

Las flechas apuntan a las dependencias de cada componente.

![Components · HU-05 · Back up and discard a draft](componentes.svg)

### Secuencia

Las líneas de vida usan los mismos identificadores del catálogo. El flujo se lee de arriba abajo.

![Sequence · HU-05 · Back up and discard a draft](secuencia.svg)

### Paquetes

Los paquetes agrupan los componentes por responsabilidad.

![Packages · HU-05 · Back up and discard a draft](paquetes.svg)
