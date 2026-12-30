# AITrainer

Aplicación web de entrenamiento personal para uso local, diseñada con asistencia de IA. Permite planificar rutinas, registrar sesiones de fuerza y revisar el progreso con los datos bajo control de la persona que entrena.

**Fase de definición.** En esta rama se documenta el comportamiento esperado. El lenguaje, los frameworks y la arquitectura física siguen abiertos.

## Explorar el proyecto

- [Diagrama de casos de uso en PDF](docs/Casos-de-uso.pdf) y [versión editable de draw.io](docs/Casos-de-uso.drawio)
- [30 historias de usuario](docs/Historias.md) y [tablero de GitHub](https://github.com/users/BrayanRGarciaM2/projects/3)
- [Catálogo de componentes](docs/arquitectura/README.md) y [definición JSON](docs/arquitectura/componentes.json)
- [Requisitos y reglas de negocio](docs/Requisitos.md)
- [Matriz E2E](docs/E2E.md) con 120 criterios funcionales y 66 no funcionales

## Mapa muscular

La [HU-30](docs/HU/HU-30/README.md) permite consultar los músculos previstos para un ejercicio o para la rutina. El mapa comparte los datos del plan con el calentamiento. Esta maqueta ilustra el press de pecho en suelo.

![En el plan de ejemplo, el press de pecho en suelo trabaja pecho y tríceps](docs/HU/HU-30/mapa-muscular.png)

## Ejemplo del calentamiento guiado

La [HU-29](docs/HU/HU-29/README.md) identifica los músculos que trabajan los ejercicios de la sesión elegida. Con ellos genera la guía a partir del catálogo local de calentamiento. Dos sesiones con el mismo nombre pueden requerir guías distintas.

![Secuencia de generación del calentamiento](docs/HU/HU-29/secuencia.svg)

[Caso de uso](docs/HU/HU-29/caso-de-uso.svg) · [Componentes](docs/HU/HU-29/componentes.svg) · [Paquetes](docs/HU/HU-29/paquetes.svg) · [Descargar el archivo editable](docs/HU/HU-29/HU-29.drawio)

## Cómo leer y editar los diagramas

Cada historia tiene cuatro vistas UML de alto nivel. El caso de uso muestra el objetivo de la persona que entrena. La flecha «include» apunta a una acción necesaria y «extend» al caso que se amplía bajo una condición. La secuencia muestra los intercambios del flujo principal de arriba abajo y explica la alternativa al pie. Los componentes describen responsabilidades y las dependencias entre ellas. Los paquetes agrupan responsabilidades relacionadas, con flechas hacia los grupos de los que dependen. Las fronteras lógicas pueden convivir en una sola aplicación local.

En la ficha de la historia, descarga el archivo .drawio y ábrelo en draw.io mediante **Archivo → Abrir desde → Dispositivo**. Cada vista ocupa una pestaña. Si modificas una vista, exporta también el SVG de esa pestaña con el mismo nombre para actualizar la previsualización en GitHub.

## Alcance de las pruebas

Los 186 escenarios están escritos como Dado, Cuando y Entonces. Están pendientes de automatización y ejecución. El [prototipo y sus pruebas](https://github.com/BrayanRGarciaM2/AITrainer/tree/reference/prototype) se conservan en la rama de referencia. Las historias se validarán sobre la nueva implementación.
