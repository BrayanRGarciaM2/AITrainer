# Validación de las historias de AITrainer

Se ejecutaron dos veces los 28 escenarios de Playwright sobre [la versión evaluada](https://github.com/BrayanRGarciaM2/AITrainer/commit/5cd6408474ac1eb588e82168d35779e693211bc2). En ambas pasadas se cumplieron 25 escenarios y fallaron 3. De las 29 historias, 26 superaron todos sus escenarios asociados. Una prueba puede cubrir varias historias y una historia puede requerir varias pruebas.

## Incumplimientos reproducibles

| Historia | Cómo reproducir | Resultado observado |
| --- | --- | --- |
| [HU-14](https://github.com/BrayanRGarciaM2/AITrainer/issues/14) | Abrir una sesión, registrar una serie e intentar reiniciar la duración total. | Solo se puede reiniciar el temporizador auxiliar. El flujo se bloquea antes de comprobar la persistencia del nuevo inicio. |
| [HU-22](https://github.com/BrayanRGarciaM2/AITrainer/issues/22) | Guardar una sesión parcial eligiendo mantener la rutina. Abrir «Ver registro». | La tarjeta indica «Guardada sin avanzar». El detalle muestra el resultado y el intervalo de descanso, pero omite la decisión de avance. |
| [HU-29](https://github.com/BrayanRGarciaM2/AITrainer/issues/29) | Cambiar de Superior A a Inferior B y buscar la guía de calentamiento. | Se ofrecen los tiempos y «Ya calenté». Faltan la guía y los ejercicios de calentamiento en el plan, por lo que los pasos posteriores quedan sin verificar. |

## Entorno y límites

- Chrome 159.0.8154.113 en macOS, Playwright 1.62.1, Node 24 y Python 3.12. Se usaron tres trabajadores, sin reintentos ni pruebas omitidas. Para repetir la comprobación, ejecutar `npm run test:e2e -- --repeat-each=2` siguiendo el [README](../README.md).
- El HTML local se probó con perfiles temporales, datos sintéticos y reloj controlado. Se simularon la denegación de la pantalla encendida y la respuesta del sitio externo de técnica. Se verificaron los ajustes de sonido en la interfaz, sin evaluar el altavoz físico.
- Para HU-26 y HU-27 se sirvió el mismo HTML mediante una ruta local interceptada por Playwright. Se sustituyó el selector nativo de carpeta por un directorio real del almacenamiento privado de Chrome y se provocaron errores de escritura controlados. El diálogo del sistema y los permisos de una carpeta física quedan fuera de la prueba.
- También pasaron las 119 comprobaciones previas, 31 de la lógica de interfaz, 57 de módulos JavaScript y 31 del conversor Python. La validación se limita al entorno indicado.

## Cobertura por historia

| Historia | Resultado de ambas pasadas | Escenarios |
| --- | --- | --- |
| [HU-01](https://github.com/BrayanRGarciaM2/AITrainer/issues/1) | Cumple | [rutina completa, secuencia y restauración](../tests/e2e/sesion.spec.cjs#L3) |
| [HU-02](https://github.com/BrayanRGarciaM2/AITrainer/issues/2) | Cumple | [rutina completa, secuencia y restauración](../tests/e2e/sesion.spec.cjs#L3) · [rechazo de plan inválido, versión y sesiones independientes](../tests/e2e/sesion.spec.cjs#L31) |
| [HU-03](https://github.com/BrayanRGarciaM2/AITrainer/issues/3) | Cumple | [la selección manual determina el siguiente paso](../tests/e2e/sesion.spec.cjs#L59) |
| [HU-04](https://github.com/BrayanRGarciaM2/AITrainer/issues/4) | Cumple | [recarga, reanudación y descarte con respaldo](../tests/e2e/sesion.spec.cjs#L66) |
| [HU-05](https://github.com/BrayanRGarciaM2/AITrainer/issues/5) | Cumple | [recarga, reanudación y descarte con respaldo](../tests/e2e/sesion.spec.cjs#L66) |
| [HU-06](https://github.com/BrayanRGarciaM2/AITrainer/issues/6) | Cumple | [6 minutos, 8 minutos y Ya calenté no generan descansos](../tests/e2e/tiempos.spec.cjs#L3) |
| [HU-07](https://github.com/BrayanRGarciaM2/AITrainer/issues/7) | Cumple | [ajustes persistentes y permiso de pantalla denegado](../tests/e2e/tiempos.spec.cjs#L21) |
| [HU-08](https://github.com/BrayanRGarciaM2/AITrainer/issues/8) | Cumple | [guía, navegación, resumen y cambio de fecha](../tests/e2e/sesion.spec.cjs#L88) |
| [HU-09](https://github.com/BrayanRGarciaM2/AITrainer/issues/9) | Cumple | [guía, navegación, resumen y cambio de fecha](../tests/e2e/sesion.spec.cjs#L88) |
| [HU-10](https://github.com/BrayanRGarciaM2/AITrainer/issues/10) | Cumple | [unidades, notas, lados y resultados fuera de objetivo](../tests/e2e/sesion.spec.cjs#L123) |
| [HU-11](https://github.com/BrayanRGarciaM2/AITrainer/issues/11) | Cumple | [corregir y omitir sin reescribir el historial](../tests/e2e/sesion.spec.cjs#L151) |
| [HU-12](https://github.com/BrayanRGarciaM2/AITrainer/issues/12) | Cumple | [pausas, ampliación, reinicio, final anticipado y pestaña inactiva](../tests/e2e/tiempos.spec.cjs#L54) · [un temporizador antiguo no inventa intervalos](../tests/e2e/tiempos.spec.cjs#L87) |
| [HU-13](https://github.com/BrayanRGarciaM2/AITrainer/issues/13) | Cumple | [el reloj incluye los descansos y no bloquea a los 60 minutos](../tests/e2e/tiempos.spec.cjs#L101) |
| [HU-14](https://github.com/BrayanRGarciaM2/AITrainer/issues/14) | Falla | [reiniciar el tiempo sin perder resultados ni descanso](../tests/e2e/pendientes.spec.cjs#L4) |
| [HU-15](https://github.com/BrayanRGarciaM2/AITrainer/issues/15) | Cumple | [rutina completa, secuencia y restauración](../tests/e2e/sesion.spec.cjs#L3) · [guardado parcial con decisión keep](../tests/e2e/sesion.spec.cjs#L171) · [guardado parcial con decisión advance](../tests/e2e/sesion.spec.cjs#L171) |
| [HU-16](https://github.com/BrayanRGarciaM2/AITrainer/issues/16) | Cumple | [guía, navegación, resumen y cambio de fecha](../tests/e2e/sesion.spec.cjs#L88) |
| [HU-17](https://github.com/BrayanRGarciaM2/AITrainer/issues/17) | Cumple | [guardado parcial con decisión keep](../tests/e2e/sesion.spec.cjs#L171) · [guardado parcial con decisión advance](../tests/e2e/sesion.spec.cjs#L171) |
| [HU-18](https://github.com/BrayanRGarciaM2/AITrainer/issues/18) | Cumple | [revisión tras cuatro sesiones contabilizadas, independientemente del calendario](../tests/e2e/progreso.spec.cjs#L3) |
| [HU-19](https://github.com/BrayanRGarciaM2/AITrainer/issues/19) | Cumple | [referencia opcional, revisión completa y nota sin medidas](../tests/e2e/progreso.spec.cjs#L25) |
| [HU-20](https://github.com/BrayanRGarciaM2/AITrainer/issues/20) | Cumple | [medidas comunes y series comparables con distintas cargas y RIR](../tests/e2e/progreso.spec.cjs#L42) · [excluir series con otra identidad al comparar](../tests/e2e/progreso.spec.cjs#L78) |
| [HU-21](https://github.com/BrayanRGarciaM2/AITrainer/issues/21) | Cumple | [caminata y descanso no cuentan como entrenamiento](../tests/e2e/progreso.spec.cjs#L58) |
| [HU-22](https://github.com/BrayanRGarciaM2/AITrainer/issues/22) | Falla | [historial con datos de referencia, descanso y decisión dentro del detalle](../tests/e2e/archivos.spec.cjs#L7) |
| [HU-23](https://github.com/BrayanRGarciaM2/AITrainer/issues/23) | Cumple | [exportación individual, historial sin referencias y conversión a CSV](../tests/e2e/archivos.spec.cjs#L22) |
| [HU-24](https://github.com/BrayanRGarciaM2/AITrainer/issues/24) | Cumple | [copia completa recuperada en un contexto vacío](../tests/e2e/archivos.spec.cjs#L40) |
| [HU-25](https://github.com/BrayanRGarciaM2/AITrainer/issues/25) | Cumple | [no duplicar y rechazar una copia contradictoria sin pérdidas](../tests/e2e/archivos.spec.cjs#L65) |
| [HU-26](https://github.com/BrayanRGarciaM2/AITrainer/issues/26) | Cumple | [leer y combinar antes de escribir, autoguardar y desconectar](../tests/e2e/carpeta.spec.cjs#L45) · [rechazar un respaldo inválido sin sobrescribirlo](../tests/e2e/carpeta.spec.cjs#L77) |
| [HU-27](https://github.com/BrayanRGarciaM2/AITrainer/issues/27) | Cumple | [pendiente, escribiendo, éxito y fallo de vista o archivo principal](../tests/e2e/carpeta.spec.cjs#L86) |
| [HU-28](https://github.com/BrayanRGarciaM2/AITrainer/issues/28) | Cumple | [rechazo de plan inválido, versión y sesiones independientes](../tests/e2e/sesion.spec.cjs#L31) |
| [HU-29](https://github.com/BrayanRGarciaM2/AITrainer/issues/29) | Falla | [la guía muestra el calentamiento de Inferior B al cambiar de rutina](../tests/e2e/pendientes.spec.cjs#L25) |
