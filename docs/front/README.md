# Frontend de AITrainer

[Diseño móvil y web · 60 vistas y métricas de interacción](ux/README.md) · [Evaluación de tecnologías de frontend](Tecnologias.md)

Este diseño describe el cliente local. La elección de móvil, web o ambas plataformas queda abierta. Las vistas de presentación y el acceso a las capacidades del dispositivo se adaptarán al entorno elegido. Las reglas del entrenamiento son las mismas.

Los diagramas y las pestañas de draw.io están en inglés. Las historias y sus criterios de aceptación permanecen en español. La [tabla de paquetes](arquitectura/Paquetes.md#nombres-canónicos) recoge los nombres completos del diseño.

## Diagramas generales

| Vista | Diagrama | Edición | Catálogo |
| --- | --- | --- | --- |
| Componentes | [17 componentes y 29 relaciones](arquitectura/componentes.svg) | [draw.io](arquitectura/componentes.drawio) | [Guía](arquitectura/README.md) · [JSON](arquitectura/componentes.json) |
| Paquetes | [4 paquetes y 3 dependencias](arquitectura/paquetes.svg) | [draw.io](arquitectura/paquetes.drawio) | [Guía](arquitectura/Paquetes.md) · [JSON](arquitectura/paquetes.json) |
| Casos de uso | [30 casos en PDF](Casos-de-uso.pdf) | [draw.io](Casos-de-uso.drawio) | [Requisitos y reglas](Requisitos.md) |

[Descargar las dos vistas de arquitectura en PDF](arquitectura/Arquitectura.pdf)

![Paquetes y reserva externa del frontend](arquitectura/paquetes.svg)

## Cómo interpretar el alcance

- **P01 · `aitrainer.front.presentation`** recoge las acciones y comunica los resultados. La navegación concreta se decidirá al elegir la plataforma.
- **P02 · `aitrainer.front.application`** coordina los casos de uso. Es el único paquete con una reserva para una eventual integración externa.
- **P03 · `aitrainer.front.domain`** resuelve las reglas con los datos que recibe. El ciclo, los tiempos y las asociaciones musculares son independientes de la plataforma.
- **P04 · `aitrainer.front.local`** concentra el almacenamiento, los archivos, el atlas y los servicios del dispositivo. El comportamiento depende de las capacidades y permisos disponibles.

**BE-EXT** es un destino externo opcional e inactivo. La línea de puntos ámbar de las vistas generales indica la frontera prevista. Ninguna historia actual depende de esa conexión. Los diagramas de secuencia describen solo el funcionamiento local. No se han definido servicios, contratos ni almacenamiento remoto.

## Historias y pruebas

Las [30 historias](Historias.md) tienen su propia carpeta en [HU](HU). Cada ficha incluye el caso de uso, los componentes, los paquetes, la secuencia, el archivo editable y los criterios de aceptación. La [matriz E2E](E2E.md) reúne 306 escenarios aún sin ejecutar. Las pruebas de accesibilidad y tamaños de pantalla se aplicarán a los entornos elegidos.
