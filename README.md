# AITrainer

[Diseño móvil y web · 60 vistas y métricas de interacción](docs/front/ux/README.md) · [Evaluación de tecnologías de frontend](docs/front/Tecnologias.md)

Aplicación de entrenamiento personal para uso local, diseñada con asistencia de IA. Permite planificar rutinas, registrar sesiones de fuerza y revisar el progreso con los datos bajo control de la persona que entrena.

**Fase de definición.** En esta rama se documenta el comportamiento esperado. La documentación actual se limita al frontend. La elección entre móvil, web o ambas plataformas sigue abierta, al igual que el lenguaje y las herramientas.

## Arquitectura del frontend

[Vista general](docs/front/README.md) · [Componentes](docs/front/arquitectura/componentes.svg) · [Paquetes](docs/front/arquitectura/paquetes.svg) · [Ambos diagramas en PDF](docs/front/arquitectura/Arquitectura.pdf)

![Los 17 componentes del frontend y sus dependencias](docs/front/arquitectura/componentes.svg)

El modelo incluye 17 componentes y 29 dependencias internas. La conexión en ámbar desde Aplicación hacia BE-EXT reserva una posible integración futura. El uso local funciona sin backend.

## Explorar el proyecto

- [Diagrama de casos de uso en PDF](docs/front/Casos-de-uso.pdf) y [versión editable de draw.io](docs/front/Casos-de-uso.drawio)
- [30 historias de usuario](docs/front/Historias.md) y [tablero de GitHub](https://github.com/users/BrayanRGarciaM2/projects/3)
- [Catálogo de componentes](docs/front/arquitectura/README.md) y [definición JSON](docs/front/arquitectura/componentes.json)
- [Catálogo de paquetes](docs/front/arquitectura/Paquetes.md) y [definición JSON](docs/front/arquitectura/paquetes.json)
- [Requisitos y reglas de negocio](docs/front/Requisitos.md)
- [Matriz E2E](docs/front/E2E.md) con 120 criterios funcionales y 66 no funcionales

## Mapa muscular

La [HU-30](docs/front/HU/HU-30/README.md) permite consultar los músculos previstos para un ejercicio o para la rutina. El mapa comparte los datos del plan con el calentamiento. Esta maqueta ilustra el press de pecho en suelo.

![En el plan de ejemplo, el press de pecho en suelo trabaja pecho y tríceps](docs/front/HU/HU-30/mapa-muscular.png)

## Ejemplo del calentamiento guiado

La [HU-29](docs/front/HU/HU-29/README.md) identifica los músculos que trabajan los ejercicios de la sesión elegida. Con ellos genera la guía a partir del catálogo local de calentamiento. Dos sesiones con el mismo nombre pueden requerir guías distintas.

![Secuencia de generación del calentamiento](docs/front/HU/HU-29/secuencia.svg)

[Caso de uso](docs/front/HU/HU-29/caso-de-uso.svg) · [Componentes](docs/front/HU/HU-29/componentes.svg) · [Paquetes](docs/front/HU/HU-29/paquetes.svg) · [Descargar el archivo editable](docs/front/HU/HU-29/HU-29.drawio)

## Cómo leer y editar los diagramas

Cada historia tiene cuatro vistas UML de alto nivel en inglés. Los identificadores enlazan los diagramas con las historias en español. El caso de uso muestra el objetivo de la persona que entrena. La flecha «include» apunta a una acción necesaria y «extend» al caso que se amplía bajo una condición. La secuencia muestra los intercambios del flujo principal de arriba abajo y explica la alternativa al pie. Los componentes describen responsabilidades y las dependencias entre ellas. Los paquetes agrupan responsabilidades relacionadas, con flechas hacia los grupos de los que dependen. Las fronteras lógicas pueden convivir en una sola aplicación local.

En la ficha de la historia, descarga el archivo .drawio y ábrelo en draw.io mediante **Archivo → Abrir desde → Dispositivo**. Cada vista ocupa una pestaña. Si modificas una vista, exporta también el SVG de esa pestaña con el mismo nombre para actualizar la previsualización en GitHub.

## Alcance de las pruebas

Los 306 escenarios están escritos como Dado, Cuando y Entonces. Están pendientes de automatización y ejecución. El [prototipo y sus pruebas](https://github.com/BrayanRGarciaM2/AITrainer/tree/reference/prototype) se conservan en la rama de referencia. Las historias se validarán sobre la nueva implementación.
