# HU-17 · Decidir si una sesión parcial cuenta

[Índice de historias](../../Historias.md) · [Requisitos](../../Requisitos.md) · [Incidencia #17](https://github.com/BrayanRGarciaM2/AITrainer/issues/17)

## Historia de usuario

**Como** persona que entrena, **quiero** decidir si una sesión parcial cuenta en el ciclo **para** conservar lo realizado y elegir si repito la rutina o avanzo.

## Caso de uso CU-17

![Caso de uso de HU-17 · Decidir si una sesión parcial cuenta](caso-de-uso.svg)

[Abrir el diagrama](caso-de-uso.svg) · [Secuencia](secuencia.svg) · [Componentes](componentes.svg) · [Paquetes](paquetes.svg) · [Archivo editable de draw.io](HU-17.drawio)

[Ver criterios funcionales](README.md#criterios-de-aceptación-funcionales) · [Ver criterios no funcionales](README.md#criterios-de-aceptación-no-funcionales)

**Condición previa.** Se realizó al menos una serie y quedó otra sin realizar.

**Resultado esperado.** Asociar la elección al entrenamiento al confirmar.

**Ruta alternativa.** No se elige una opción. Solicitar la decisión antes de guardar.

**Alcance.** Cierre y progreso · CU-17 · RF-19 · RN-01, RN-02, RN-04, RN-11

**Historias relacionadas.** [HU-01](https://github.com/BrayanRGarciaM2/AITrainer/issues/1) · [HU-15](https://github.com/BrayanRGarciaM2/AITrainer/issues/15) · [HU-16](https://github.com/BrayanRGarciaM2/AITrainer/issues/16) · [HU-22](https://github.com/BrayanRGarciaM2/AITrainer/issues/22) · [HU-25](https://github.com/BrayanRGarciaM2/AITrainer/issues/25)

## Criterios de aceptación y escenarios E2E

Cada criterio define un escenario pendiente de automatizar. Las variantes se comprueban por separado con datos de prueba.

### Criterios de aceptación funcionales

- [ ] **F01** · Evitar una elección implícita (RF-19).  
  **Dado** · Hay una realizada de doce.  
  **Cuando** · Intento guardar sin decidir.  
  **Entonces** · Se solicita avanzar o mantener y todavía no existe un entrenamiento guardado.  
  Escenario `E2E-17-F01`

- [ ] **F02** · Contabilizar una parcial (RF-19).  
  **Dado** · La sesión parcial corresponde a Superior A.  
  **Cuando** · Elijo avanzar y guardo.  
  **Entonces** · Inferior A queda a continuación y la revisión suma una sesión.  
  Escenario `E2E-17-F02`

- [ ] **F03** · Conservar sin avanzar (RF-19).  
  **Dado** · La sesión parcial corresponde a Superior A.  
  **Cuando** · Elijo mantener y guardo.  
  **Entonces** · Superior A queda como siguiente y el contador de revisión no aumenta.  
  Escenario `E2E-17-F03`

- [ ] **F04** · No pedir decisión en una sesión completa (RF-19).  
  **Dado** · Todos los registros previstos están realizados.  
  **Cuando** · Abro el resumen.  
  **Entonces** · No se exige decisión y al guardar se avanza una vez.  
  Escenario `E2E-17-F04`

### Criterios de aceptación no funcionales

- [ ] **N01** · Recuperar ambas decisiones (RNF-05).  
  **Dado** · Tengo dos copias independientes, una por cada decisión.  
  **Cuando** · Restauro cada una en un entorno vacío.  
  **Entonces** · Cada resultado y su decisión permanecen unidos por la identidad de la sesión y reproducen el paso esperado.  
  Escenario `E2E-17-N01`

- [ ] **N02** · Explicar el efecto de elegir (RNF-10).  
  **Dado** · Se muestra una sesión parcial.  
  **Cuando** · Reviso las dos opciones antes de confirmar.  
  **Entonces** · Se entiende qué rutina seguirá en cada caso y que ambas opciones conservan los resultados.  
  Escenario `E2E-17-N02`

## Diseño lógico del frontend

[Catálogo de componentes](../../arquitectura/README.md) · [Definición JSON](../../arquitectura/componentes.json)

**Coordinación.** C03 · Gestión de sesiones.

**Componentes participantes.** C01 · Interfaz de usuario, C08 · Reglas del ciclo, C14 · Almacén local.

[Vista general del frontend](../../README.md) · [Catálogo de paquetes](../../arquitectura/paquetes.json)

### Componentes

Las flechas apuntan a las dependencias de cada componente.

![Componentes de HU-17 · Decidir si una sesión parcial cuenta](componentes.svg)

### Secuencia

Las líneas de vida usan los mismos identificadores del catálogo. El flujo se lee de arriba abajo.

![Secuencia de HU-17 · Decidir si una sesión parcial cuenta](secuencia.svg)

### Paquetes

Los paquetes agrupan los componentes por responsabilidad.

![Paquetes de HU-17 · Decidir si una sesión parcial cuenta](paquetes.svg)
