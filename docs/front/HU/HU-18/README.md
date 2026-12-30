# HU-18 · Programar revisiones de progreso

[Índice de historias](../../Historias.md) · [Requisitos](../../Requisitos.md) · [Incidencia #18](https://github.com/BrayanRGarciaM2/AITrainer/issues/18)

## Historia de usuario

**Como** persona que entrena, **quiero** elegir cada cuántas sesiones revisar mi progreso **para** recibir recordatorios basados en los entrenamientos que cuentan.

## Interfaz móvil y web

**Programar revisión cada cuatro sesiones** desde [HU-20 · Tu progreso](../../HU/HU-20/README.md).

| [Móvil · 3 toques](mobile.png) | [Web · 3 clics](web.png) |
| --- | --- |
| [<img src="mobile.png" width="184" alt="HU-18 en móvil. Programar revisiones de progreso">](mobile.png) | [<img src="web.png" width="620" alt="HU-18 en web. Programar revisiones de progreso">](web.png) |

**Recorrido** · Programar revisiones → 4 sesiones → Guardar frecuencia

**Profundidad** · 1 en ambos formatos · [Cómo se midió y otras vistas](../../ux/README.md)

Los intervalos usan sesiones como unidad. El selector anuncia la opción elegida.

## Caso de uso CU-18

![Use case · HU-18 · Schedule progress check-ins](caso-de-uso.svg)

[Abrir el diagrama](caso-de-uso.svg) · [Secuencia](secuencia.svg) · [Componentes](componentes.svg) · [Paquetes](paquetes.svg) · [Archivo editable de draw.io](HU-18.drawio)

[Ver criterios funcionales](README.md#criterios-de-aceptación-funcionales) · [Ver criterios no funcionales](README.md#criterios-de-aceptación-no-funcionales)

**Condición previa.** Existe un plan activo y puede haber una revisión anterior.

**Resultado esperado.** Mostrar contador y recordar la revisión al alcanzar el umbral.

**Ruta alternativa.** Aún no hay referencia. Ofrecer un punto de partida opcional.

**Alcance.** Cierre y progreso · CU-18 · RF-28 · RN-02, RN-04, RN-11

**Historias relacionadas.** [HU-15](https://github.com/BrayanRGarciaM2/AITrainer/issues/15) · [HU-17](https://github.com/BrayanRGarciaM2/AITrainer/issues/17) · [HU-19](https://github.com/BrayanRGarciaM2/AITrainer/issues/19) · [HU-21](https://github.com/BrayanRGarciaM2/AITrainer/issues/21)

## Criterios de aceptación y escenarios E2E

Cada criterio define un escenario pendiente de automatizar. Las variantes se comprueban por separado con datos de prueba.

### Criterios de aceptación funcionales

- [ ] **F01** · Ofrecer frecuencia inicial y opciones (RF-28).  
  **Dado** · Abro progreso por primera vez.  
  **Cuando** · Consulto la frecuencia y selecciono sucesivamente 12, 8 y 4.  
  **Entonces** · El valor inicial es 8 y la última selección persiste al volver.  
  Escenario `E2E-18-F01`

- [ ] **F02** · Avisar por sesiones y no por calendario (RF-28).  
  **Dado** · Elegí cuatro y tengo tres sesiones contabilizadas desde la revisión.  
  **Cuando** · Dejo pasar quince días, guardo una parcial sin avanzar y luego una que sí cuenta.  
  **Entonces** · El aviso permanece ausente hasta la cuarta contabilizada y entonces aparece.  
  Escenario `E2E-18-F02`

- [ ] **F03** · Comenzar un intervalo nuevo (RF-28).  
  **Dado** · El aviso ya está activo.  
  **Cuando** · Registro la revisión y vuelvo al inicio.  
  **Entonces** · El contador queda en cero y puedo seguir entrenando.  
  Escenario `E2E-18-F03`

- [ ] **F04** · Evitar avisos retroactivos (RF-28).  
  **Dado** · Mi última revisión es del 10 de enero y llevo tres de cuatro.  
  **Cuando** · Importo un entrenamiento realizado el 5 de enero.  
  **Entonces** · El contador sigue en tres y no aparece el aviso.  
  Escenario `E2E-18-F04`

### Criterios de aceptación no funcionales

- [ ] **N01** · Reproducir el cómputo con historial mixto (RNF-11).  
  **Dado** · Una copia de prueba contiene cuatro sesiones válidas posteriores, una caminata, un borrador y un duplicado.  
  **Cuando** · Restauro la copia dos veces con frecuencia cuatro.  
  **Entonces** · En ambas lecturas hay exactamente cuatro contabilizadas y un solo aviso.  
  Escenario `E2E-18-N01`

- [ ] **N02** · Comunicar el avance sin depender de una barra visual (RNF-04).  
  **Dado** · He completado tres de ocho sesiones.  
  **Cuando** · Consulto el inicio con lector de pantalla.  
  **Entonces** · Puedo identificar el número actual y el umbral de ocho.  
  Escenario `E2E-18-N02`

## Diseño lógico del frontend

[Catálogo de componentes](../../arquitectura/README.md) · [Definición JSON](../../arquitectura/componentes.json)

**Coordinación.** C05 · Progress Tracking.

**Componentes participantes.** C01 · User Interface, C11 · Progress Rules, C14 · Local Storage.

[Vista general del frontend](../../README.md) · [Catálogo de paquetes](../../arquitectura/paquetes.json)

### Componentes

Las flechas apuntan a las dependencias de cada componente.

![Components · HU-18 · Schedule progress check-ins](componentes.svg)

### Secuencia

Las líneas de vida usan los mismos identificadores del catálogo. El flujo se lee de arriba abajo.

![Sequence · HU-18 · Schedule progress check-ins](secuencia.svg)

### Paquetes

Los paquetes agrupan los componentes por responsabilidad.

![Packages · HU-18 · Schedule progress check-ins](paquetes.svg)
