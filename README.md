# AITrainer

AITrainer es un proyecto de entrenamiento personal desarrollado con ayuda de inteligencia artificial. El desarrollo y las pruebas se realizan en local. La app se ejecuta en el navegador sin servidor, cuenta ni servicios de IA. GitHub reúne el código, los diagramas y las [historias de usuario](https://github.com/BrayanRGarciaM2/AITrainer/issues).

La primera versión, **Entrenador 365**, propone la siguiente rutina según el historial de sesiones guardadas. Permite registrar series, controlar descansos y comparar el progreso.

## Trabajar en local

```sh
git clone https://github.com/BrayanRGarciaM2/AITrainer.git
cd AITrainer
```

Abre [Entrenador_365_Local.html](Entrenador_365_Local.html) desde una copia local. El archivo incluye los módulos de JavaScript y el plan. No hace falta un servidor para entrenar.

La copia del repositorio incluye las cuatro rutinas con un origen de demostración y sin historial personal. Empieza por Superior A. Los respaldos de otros libros conservan su origen y pueden resultar incompatibles con el plan de demostración. Conserva por separado la copia privada de tu plan y tus respaldos.

- [Guía de uso y respaldos](LEEME.md)
- [Traslado manual a Sheets](IMPORTAR_A_SHEETS.md)

Los resultados quedan en el almacenamiento local del navegador y en las copias que decidas guardar. No publiques respaldos, enlaces privados de Sheets ni medidas personales en el repositorio o sus incidencias.

## Producto

- [Requisitos originales v1.1](docs/Requisitos_Entrenador_365.md)
- [29 historias de usuario con criterios de aceptación](docs/Historias.md)
- [Diagrama general](docs/Entrenador_365_Diagrama.png) · [PDF y trazabilidad](docs/Entrenador_365_Casos_de_uso.pdf) · [Fuente editable de draw.io](docs/Entrenador_365_Casos_de_uso.drawio)
- [Calentamiento por rutina](docs/Entrenador_365_Calentamiento.png)

La versión inicial tiene dos historias de desarrollo pendientes. HU-14 (RF-33) propone reiniciar el tiempo de la sesión sin perder resultados. HU-29 añade la propuesta RF-34 para guardar y guiar el calentamiento de la rutina elegida. Falta definir sus ejercicios concretos. Las otras 27 historias recogen capacidades del prototipo que requieren validación.

## Pruebas locales

Usa Node.js y Python 3.10 o posterior. Las pruebas trabajan con registros sintéticos.

```sh
node --test tests/*.test.cjs
python3 -B -m unittest discover -s tests -p 'test_*.py'
```

El archivo HTML incluye copias de los módulos y del plan. Al cambiar los archivos independientes, actualiza también las copias incluidas antes de distribuir el HTML.
