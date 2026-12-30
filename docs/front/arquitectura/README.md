# Catálogo de componentes del frontend

[Definición JSON](componentes.json) · [Historias de usuario](../Historias.md) · [Requisitos](../Requisitos.md)

Este catálogo propone una arquitectura lógica para el uso local de AITrainer. Un componente representa una responsabilidad estable. Por ejemplo, **Inicio** es una vista de **C01 · User Interface**. El cálculo de la próxima rutina corresponde a **C08 · Cycle Rules**, que también interviene al cerrar una sesión o restaurar una copia.

## Vista general

[Diagrama completo](componentes.svg) · [Editar en draw.io](componentes.drawio) · [Paquetes](Paquetes.md) · [Arquitectura en PDF](Arquitectura.pdf) · [Frontend](../README.md)

![Diagrama general de los 17 componentes del frontend](componentes.svg)

Cada flecha entre componentes corresponde a una entrada de `dependeDe`. Las líneas que atraviesan una franja sin terminar en un bloque continúan hasta el componente de destino. Por ejemplo, C07 utiliza C13, C14 y C17.

La reserva ámbar **P02 → BE-EXT** se documenta por separado en [paquetes.json](paquetes.json). Se deja abierta para una integración futura y queda fuera del cómputo de las 29 dependencias internas.

## Convenciones

Los diagramas usan los nombres en inglés del campo `nombre`. Los nombres completos de los paquetes aparecen en los dos catálogos. El campo `nombreEs` conserva las denominaciones en español para facilitar la consulta. Los códigos HU, CU y RF se mantienen como referencias estables entre idiomas.

## Cómo leer las vistas

- **Caso de uso.** Identifica el objetivo de la persona y las acciones incluidas u opcionales.
- **Componentes.** Una flecha discontinua apunta al componente del que depende el origen. Cada historia muestra solo las dependencias que utiliza.
- **Secuencia.** Los mismos identificadores se leen de arriba abajo siguiendo las solicitudes y respuestas. La persona es un actor externo.
- **Paquetes.** Cada componente pertenece a un único paquete. Las flechas agrupan las dependencias entre paquetes.

## Responsabilidades y dependencias

Los códigos de la última columna enlazan con las fichas de las historias. Las dependencias de esta tabla reúnen todas las historias del catálogo.

### P01 · `aitrainer.front.presentation`

| ID | Componente | Responsabilidad | Depende de | Historias |
| --- | --- | --- | --- | --- |
| C01 | **User Interface** | Presenta las vistas, recoge acciones y comunica resultados. | C02, C03, C04, C05, C06, C07 | [01](../HU/HU-01/README.md) · [02](../HU/HU-02/README.md) · [03](../HU/HU-03/README.md) · [04](../HU/HU-04/README.md) · [05](../HU/HU-05/README.md) · [06](../HU/HU-06/README.md) · [07](../HU/HU-07/README.md) · [08](../HU/HU-08/README.md) · [09](../HU/HU-09/README.md) · [10](../HU/HU-10/README.md) · [11](../HU/HU-11/README.md) · [12](../HU/HU-12/README.md) · [13](../HU/HU-13/README.md) · [14](../HU/HU-14/README.md) · [15](../HU/HU-15/README.md) · [16](../HU/HU-16/README.md) · [17](../HU/HU-17/README.md) · [18](../HU/HU-18/README.md) · [19](../HU/HU-19/README.md) · [20](../HU/HU-20/README.md) · [21](../HU/HU-21/README.md) · [22](../HU/HU-22/README.md) · [23](../HU/HU-23/README.md) · [24](../HU/HU-24/README.md) · [25](../HU/HU-25/README.md) · [26](../HU/HU-26/README.md) · [27](../HU/HU-27/README.md) · [28](../HU/HU-28/README.md) · [29](../HU/HU-29/README.md) · [30](../HU/HU-30/README.md) |

### P02 · `aitrainer.front.application`

| ID | Componente | Responsabilidad | Depende de | Historias |
| --- | --- | --- | --- | --- |
| C02 | **Routine Management** | Coordina la recomendación, la elección y la actualización del plan. | C08, C12, C14, C16 | [01](../HU/HU-01/README.md) · [03](../HU/HU-03/README.md) · [28](../HU/HU-28/README.md) |
| C03 | **Session Management** | Coordina borradores, ejercicios, series, cierre y consulta del historial. | C08, C09, C10, C12, C14, C15, C16 | [02](../HU/HU-02/README.md) · [04](../HU/HU-04/README.md) · [05](../HU/HU-05/README.md) · [08](../HU/HU-08/README.md) · [09](../HU/HU-09/README.md) · [10](../HU/HU-10/README.md) · [11](../HU/HU-11/README.md) · [15](../HU/HU-15/README.md) · [16](../HU/HU-16/README.md) · [17](../HU/HU-17/README.md) · [22](../HU/HU-22/README.md) |
| C04 | **Time Management** | Coordina las cuentas, las preferencias del dispositivo y los avisos. | C10, C14, C15 | [06](../HU/HU-06/README.md) · [07](../HU/HU-07/README.md) · [12](../HU/HU-12/README.md) · [13](../HU/HU-13/README.md) · [14](../HU/HU-14/README.md) |
| C05 | **Progress Tracking** | Coordina revisiones, comparaciones y actividad complementaria. | C11, C14 | [18](../HU/HU-18/README.md) · [19](../HU/HU-19/README.md) · [20](../HU/HU-20/README.md) · [21](../HU/HU-21/README.md) |
| C06 | **Backup Management** | Coordina exportación, restauración, carpetas y estados de guardado. | C08, C12, C14, C16 | [23](../HU/HU-23/README.md) · [24](../HU/HU-24/README.md) · [25](../HU/HU-25/README.md) · [26](../HU/HU-26/README.md) · [27](../HU/HU-27/README.md) |
| C07 | **Muscle Preparation** | Coordina el mapa corporal y la guía de calentamiento de la sesión. | C13, C14, C17 | [29](../HU/HU-29/README.md) · [30](../HU/HU-30/README.md) |

### P03 · `aitrainer.front.domain`

| ID | Componente | Responsabilidad | Depende de | Historias |
| --- | --- | --- | --- | --- |
| C08 | **Cycle Rules** | Determina el paso del ciclo a partir de las sesiones válidas y la decisión de avance. | — | [01](../HU/HU-01/README.md) · [03](../HU/HU-03/README.md) · [15](../HU/HU-15/README.md) · [17](../HU/HU-17/README.md) · [25](../HU/HU-25/README.md) |
| C09 | **Session Rules** | Valida rutinas, series, ediciones y cierre. Distingue borradores y registros históricos. | — | [02](../HU/HU-02/README.md) · [08](../HU/HU-08/README.md) · [10](../HU/HU-10/README.md) · [11](../HU/HU-11/README.md) · [15](../HU/HU-15/README.md) · [16](../HU/HU-16/README.md) · [22](../HU/HU-22/README.md) |
| C10 | **Timing Rules** | Calcula duración, pausas, vencimientos y umbrales a partir de los instantes recibidos. | — | [04](../HU/HU-04/README.md) · [06](../HU/HU-06/README.md) · [10](../HU/HU-10/README.md) · [12](../HU/HU-12/README.md) · [13](../HU/HU-13/README.md) · [14](../HU/HU-14/README.md) |
| C11 | **Progress Rules** | Calcula avisos de revisión, valida actividades y determina qué observaciones son comparables. | — | [18](../HU/HU-18/README.md) · [19](../HU/HU-19/README.md) · [20](../HU/HU-20/README.md) · [21](../HU/HU-21/README.md) |
| C12 | **Data Exchange Rules** | Valida contenido externo, versiones, origen, enlaces y conflictos entre registros. | — | [09](../HU/HU-09/README.md) · [23](../HU/HU-23/README.md) · [24](../HU/HU-24/README.md) · [25](../HU/HU-25/README.md) · [26](../HU/HU-26/README.md) · [28](../HU/HU-28/README.md) |
| C13 | **Muscle Model** | Relaciona ejercicios y músculos, agrupa sin duplicar y selecciona pasos de calentamiento según su cobertura. | — | [29](../HU/HU-29/README.md) · [30](../HU/HU-30/README.md) |

### P04 · `aitrainer.front.local`

| ID | Componente | Responsabilidad | Depende de | Historias |
| --- | --- | --- | --- | --- |
| C14 | **Local Storage** | Conserva planes, sesiones, preferencias, progreso y resultados de guardado en el dispositivo. | — | [01](../HU/HU-01/README.md) · [02](../HU/HU-02/README.md) · [03](../HU/HU-03/README.md) · [04](../HU/HU-04/README.md) · [05](../HU/HU-05/README.md) · [06](../HU/HU-06/README.md) · [07](../HU/HU-07/README.md) · [08](../HU/HU-08/README.md) · [09](../HU/HU-09/README.md) · [10](../HU/HU-10/README.md) · [11](../HU/HU-11/README.md) · [12](../HU/HU-12/README.md) · [13](../HU/HU-13/README.md) · [14](../HU/HU-14/README.md) · [15](../HU/HU-15/README.md) · [16](../HU/HU-16/README.md) · [17](../HU/HU-17/README.md) · [18](../HU/HU-18/README.md) · [19](../HU/HU-19/README.md) · [20](../HU/HU-20/README.md) · [21](../HU/HU-21/README.md) · [22](../HU/HU-22/README.md) · [23](../HU/HU-23/README.md) · [24](../HU/HU-24/README.md) · [25](../HU/HU-25/README.md) · [26](../HU/HU-26/README.md) · [27](../HU/HU-27/README.md) · [28](../HU/HU-28/README.md) · [29](../HU/HU-29/README.md) · [30](../HU/HU-30/README.md) |
| C15 | **Device Services** | Ofrece hora, permisos de pantalla, sonido y apertura voluntaria de enlaces. | — | [04](../HU/HU-04/README.md) · [06](../HU/HU-06/README.md) · [07](../HU/HU-07/README.md) · [09](../HU/HU-09/README.md) · [12](../HU/HU-12/README.md) · [13](../HU/HU-13/README.md) · [14](../HU/HU-14/README.md) |
| C16 | **Local Files** | Lee o escribe archivos autorizados, inicia descargas y devuelve el resultado de cada operación. | — | [05](../HU/HU-05/README.md) · [23](../HU/HU-23/README.md) · [24](../HU/HU-24/README.md) · [25](../HU/HU-25/README.md) · [26](../HU/HU-26/README.md) · [27](../HU/HU-27/README.md) · [28](../HU/HU-28/README.md) |
| C17 | **Anatomical Atlas** | Relaciona cada músculo reconocido con regiones frontales o posteriores y sus etiquetas accesibles. | — | [30](../HU/HU-30/README.md) |

## Ejemplos de reutilización

- En [HU-01](../HU/HU-01/README.md), **C02** coordina la recomendación, **C14** aporta el plan y el historial y **C08** determina el paso del ciclo.
- [HU-29](../HU/HU-29/README.md) y [HU-30](../HU/HU-30/README.md) comparten **C07**, **C13** y **C14**. El mapa añade **C17** para situar los músculos en la figura. El calentamiento puede funcionar aunque falte una ilustración.

## Cómo mantener la coherencia

El archivo [componentes.json](componentes.json) contiene el catálogo y los mensajes del flujo principal de cada historia. Los identificadores son estables. Los nombres de pantalla, acciones y formatos de archivo se documentan en las fichas o en los mensajes.

1. Buscar primero por responsabilidad. Si hace falta una nueva, registrar una sola vez su identificador, nombre, paquete, responsabilidad y capacidad.
2. Para cada historia, asignar la interfaz, el coordinador y la lista ordenada de colaboraciones. Cada colaboración identifica al componente que recibe la solicitud y la respuesta que devuelve.
3. En la vista de componentes, conectar la interfaz con el coordinador y este con cada colaborador distinto. En la secuencia, conservar todas las colaboraciones en orden, incluso las repetidas. En paquetes, agrupar los mismos componentes por su paquete.
4. Comprobar que cada flecha figure en `dependeDe`, que cada dependencia tenga una historia que la utilice y que todos los identificadores y nombres coincidan con el catálogo. Actualizar las pestañas editables y los SVG de las historias afectadas, además de esta tabla.

Las vistas son exportaciones estáticas. Un cambio en el JSON requiere volver a generar o actualizar los diagramas. Los paquetes no presuponen servicios separados, bibliotecas ni un lenguaje de programación.
