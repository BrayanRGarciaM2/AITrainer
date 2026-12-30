# HU-07 · Ajustar el sonido y la pantalla

[Índice de historias](../../Historias.md) · [Requisitos](../../Requisitos.md) · [Incidencia #7](https://github.com/BrayanRGarciaM2/AITrainer/issues/7)

## Historia de usuario

**Como** persona que entrena, **quiero** controlar el sonido y la pantalla encendida **para** seguir los avisos sin desbloquear continuamente el dispositivo.

## Interfaz móvil y web

**Silenciar el aviso** desde [HU-01 · Tu entrenamiento](../../HU/HU-01/README.md).

| [Móvil · 3 toques](mobile.png) | [Web · 3 clics](web.png) |
| --- | --- |
| [<img src="mobile.png" width="184" alt="HU-07 en móvil. Ajustar el sonido y la pantalla">](mobile.png) | [<img src="web.png" width="620" alt="HU-07 en web. Ajustar el sonido y la pantalla">](web.png) |

**Recorrido** · Sonido y pantalla → Aviso sonoro → Guardar preferencias

**Profundidad** · 1 en ambos formatos · [Cómo se midió y otras vistas](../../ux/README.md)

Un interruptor con estado anunciado acompaña a cada preferencia. El sonido es opcional.

## Caso de uso CU-07

![Use case · HU-07 · Adjust sound and display](caso-de-uso.svg)

[Abrir el diagrama](caso-de-uso.svg) · [Secuencia](secuencia.svg) · [Componentes](componentes.svg) · [Paquetes](paquetes.svg) · [Archivo editable de draw.io](HU-07.drawio)

[Ver criterios funcionales](README.md#criterios-de-aceptación-funcionales) · [Ver criterios no funcionales](README.md#criterios-de-aceptación-no-funcionales)

**Condición previa.** El usuario dispone de ajustes de sesión, con capacidades del dispositivo variables.

**Resultado esperado.** Mostrar ajustes y conservar preferencias.

**Ruta alternativa.** Permiso rechazado. Informar de la limitación y permitir el registro.

**Alcance.** Preparación de la sesión · CU-07 · RF-32 · RN-02

**Historias relacionadas.** [HU-06](https://github.com/BrayanRGarciaM2/AITrainer/issues/6) · [HU-12](https://github.com/BrayanRGarciaM2/AITrainer/issues/12) · [HU-13](https://github.com/BrayanRGarciaM2/AITrainer/issues/13)

## Criterios de aceptación y escenarios E2E

Cada criterio define un escenario pendiente de automatizar. Las variantes se comprueban por separado con datos de prueba.

### Criterios de aceptación funcionales

- [ ] **F01** · Activar o silenciar los avisos (RF-32).  
  **Dado** · El dispositivo permite sonido y el volumen es audible.  
  **Cuando** · Completo una cuenta con sonido activado y otra desactivado.  
  **Entonces** · Solo la primera genera aviso sonoro y ambas muestran el final.  
  Escenario `E2E-07-F01`

- [ ] **F02** · Solicitar mantener la pantalla encendida (RF-32).  
  **Dado** · El dispositivo admite la función.  
  **Cuando** · La activo durante una sesión y luego la desactivo.  
  **Entonces** · Se solicita mantener la pantalla activa y se libera la solicitud al apagar la opción.  
  Escenario `E2E-07-F02`

- [ ] **F03** · Recordar preferencias (RF-32).  
  **Dado** · Activo sonido y desactivo pantalla encendida.  
  **Cuando** · Cierro y abro la aplicación.  
  **Entonces** · Ambos controles conservan la elección sin dar por concedidos permisos nuevos.  
  Escenario `E2E-07-F03`

### Criterios de aceptación no funcionales

- [ ] **N01** · Mantener operativo el registro con funciones restringidas (RNF-03).  
  **Dado** · Un dispositivo rechaza mantener la pantalla encendida y silencia el audio.  
  **Cuando** · Registro una serie y guardo.  
  **Entonces** · El resultado figura en el historial y el temporizador tiene indicación visual.  
  Escenario `E2E-07-N01`

- [ ] **N02** · Exponer el estado de cada ajuste (RNF-04).  
  **Dado** · Navego con teclado y lector de pantalla.  
  **Cuando** · Cambio cada ajuste.  
  **Entonces** · Se anuncian su nombre y estado y el foco sigue visible.  
  Escenario `E2E-07-N02`

## Diseño lógico del frontend

[Catálogo de componentes](../../arquitectura/README.md) · [Definición JSON](../../arquitectura/componentes.json)

**Coordinación.** C04 · Time Management.

**Componentes participantes.** C01 · User Interface, C14 · Local Storage, C15 · Device Services.

[Vista general del frontend](../../README.md) · [Catálogo de paquetes](../../arquitectura/paquetes.json)

### Componentes

Las flechas apuntan a las dependencias de cada componente.

![Components · HU-07 · Adjust sound and display](componentes.svg)

### Secuencia

Las líneas de vida usan los mismos identificadores del catálogo. El flujo se lee de arriba abajo.

![Sequence · HU-07 · Adjust sound and display](secuencia.svg)

### Paquetes

Los paquetes agrupan los componentes por responsabilidad.

![Packages · HU-07 · Adjust sound and display](paquetes.svg)
