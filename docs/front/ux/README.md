# Diseño de interfaz · AITrainer

[Historias](../Historias.md) · [Arquitectura](../README.md) · [Escenarios de aceptación](../E2E.md)

Las 30 historias tienen una vista móvil y otra web con datos de ejemplo. Cada fila describe **una tarea** y enlaza las dos capturas completas. Abre la historia para consultar la secuencia de acciones, sus alternativas y los criterios de aceptación. Los diseños no fijan plataforma ni lenguaje de implementación.

## Cómo leer las métricas

- **Acciones (click count)** suma toques o clics desde el estado de partida. Incluye selecciones, cambios de opción y confirmaciones. No incluye desplazamientos, pulsaciones al escribir ni acciones del sistema operativo. El diálogo de permiso simulado en HU-26 sí cuenta.
- **Profundidad (click depth)** mide cuántos niveles se avanza para encontrar el control final o llegar a la vista de consulta. El origen vale 0. Abrir una pantalla o un diálogo intermedio suma un nivel. Cambiar un valor en la misma pantalla, regresar y ver el resultado después de confirmar no añaden niveles.
- **Origen** identifica la pantalla donde se inicia el recorrido. Se usan los valores visibles de ejemplo, como el peso y las repeticiones de HU-10, la fecha de HU-16 y los archivos ya elegidos de HU-25 y HU-28. Las cifras no representan todos los caminos desde Hoy.
- Por ejemplo, desde la guía del ejercicio, **Registrar serie → Guardar e iniciar descanso** requiere dos acciones y un nivel. En un descanso activo, **+15 s** requiere una acción y cero niveles.

**23 de 30 tareas** requieren como máximo dos acciones. Siete requieren tres. En ambos formatos, dos tareas se resuelven en el nivel inicial, 27 llegan a un nivel y una llega a dos. Las confirmaciones se conservan para proteger decisiones como descartar el borrador.

| Historia y tarea | Origen | Móvil · toques | Web · clics | Profundidad |
| --- | --- | ---: | ---: | ---: |
| [HU-01](../HU/HU-01/README.md) · Leer la próxima rutina | [HU-01](../HU/HU-01/README.md) | [0 · Móvil](../HU/HU-01/mobile.png) | [0 · Web](../HU/HU-01/web.png) | 0 |
| [HU-02](../HU/HU-02/README.md) · Abrir la preparación de la rutina recomendada | [HU-01](../HU/HU-01/README.md) | [1 · Móvil](../HU/HU-02/mobile.png) | [1 · Web](../HU/HU-02/web.png) | 1 |
| [HU-03](../HU/HU-03/README.md) · Sustituir la recomendación | [HU-01](../HU/HU-01/README.md) | [3 · Móvil](../HU/HU-03/mobile.png) | [3 · Web](../HU/HU-03/web.png) | 1 |
| [HU-04](../HU/HU-04/README.md) · Continuar una sesión pendiente | [HU-01](../HU/HU-01/README.md) | [2 · Móvil](../HU/HU-04/mobile.png) | [2 · Web](../HU/HU-04/web.png) | 1 |
| [HU-05](../HU/HU-05/README.md) · Respaldar y descartar | [HU-04](../HU/HU-04/README.md) | [2 · Móvil](../HU/HU-05/mobile.png) | [2 · Web](../HU/HU-05/web.png) | 1 |
| [HU-06](../HU/HU-06/README.md) · Iniciar la cuenta de seis minutos | [HU-02](../HU/HU-02/README.md) | [2 · Móvil](../HU/HU-06/mobile.png) | [2 · Web](../HU/HU-06/web.png) | 1 |
| [HU-07](../HU/HU-07/README.md) · Silenciar el aviso | [HU-01](../HU/HU-01/README.md) | [3 · Móvil](../HU/HU-07/mobile.png) | [3 · Web](../HU/HU-07/web.png) | 1 |
| [HU-08](../HU/HU-08/README.md) · Abrir el ejercicio de la sesión | [HU-01](../HU/HU-01/README.md) | [1 · Móvil](../HU/HU-08/mobile.png) | [1 · Web](../HU/HU-08/web.png) | 1 |
| [HU-09](../HU/HU-09/README.md) · Consultar la ejecución | [HU-08](../HU/HU-08/README.md) | [1 · Móvil](../HU/HU-09/mobile.png) | [1 · Web](../HU/HU-09/web.png) | 1 |
| [HU-10](../HU/HU-10/README.md) · Confirmar una serie con valores de ejemplo | [HU-08](../HU/HU-08/README.md) | [2 · Móvil](../HU/HU-10/mobile.png) | [2 · Web](../HU/HU-10/web.png) | 1 |
| [HU-11](../HU/HU-11/README.md) · Marcar una serie como omitida | [HU-08](../HU/HU-08/README.md) | [2 · Móvil](../HU/HU-11/mobile.png) | [2 · Web](../HU/HU-11/web.png) | 1 |
| [HU-12](../HU/HU-12/README.md) · Añadir 15 segundos al descanso activo | [HU-12](../HU/HU-12/README.md) | [1 · Móvil](../HU/HU-12/mobile.png) | [1 · Web](../HU/HU-12/web.png) | 0 |
| [HU-13](../HU/HU-13/README.md) · Consultar el tiempo total | [HU-08](../HU/HU-08/README.md) | [1 · Móvil](../HU/HU-13/mobile.png) | [1 · Web](../HU/HU-13/web.png) | 1 |
| [HU-14](../HU/HU-14/README.md) · Reiniciar el total de sesión | [HU-13](../HU/HU-13/README.md) | [2 · Móvil](../HU/HU-14/mobile.png) | [2 · Web](../HU/HU-14/web.png) | 1 |
| [HU-15](../HU/HU-15/README.md) · Guardar una sesión completa revisada | [HU-16](../HU/HU-16/README.md) | [2 · Móvil](../HU/HU-15/mobile.png) | [2 · Web](../HU/HU-15/web.png) | 1 |
| [HU-16](../HU/HU-16/README.md) · Revisar resultados y fecha | [HU-08](../HU/HU-08/README.md) | [1 · Móvil](../HU/HU-16/mobile.png) | [1 · Web](../HU/HU-16/web.png) | 1 |
| [HU-17](../HU/HU-17/README.md) · Guardar una sesión parcial sin avanzar | [HU-16](../HU/HU-16/README.md) | [3 · Móvil](../HU/HU-17/mobile.png) | [3 · Web](../HU/HU-17/web.png) | 1 |
| [HU-18](../HU/HU-18/README.md) · Programar revisión cada cuatro sesiones | [HU-20](../HU/HU-20/README.md) | [3 · Móvil](../HU/HU-18/mobile.png) | [3 · Web](../HU/HU-18/web.png) | 1 |
| [HU-19](../HU/HU-19/README.md) · Registrar una revisión con energía | [HU-20](../HU/HU-20/README.md) | [3 · Móvil](../HU/HU-19/mobile.png) | [3 · Web](../HU/HU-19/web.png) | 1 |
| [HU-20](../HU/HU-20/README.md) · Comparar las últimas revisiones | [HU-01](../HU/HU-01/README.md) | [1 · Móvil](../HU/HU-20/mobile.png) | [1 · Web](../HU/HU-20/web.png) | 1 |
| [HU-21](../HU/HU-21/README.md) · Registrar un día de descanso | [HU-20](../HU/HU-20/README.md) | [3 · Móvil](../HU/HU-21/mobile.png) | [3 · Web](../HU/HU-21/web.png) | 1 |
| [HU-22](../HU/HU-22/README.md) · Abrir el detalle de una sesión | [HU-01](../HU/HU-01/README.md) | [2 · Móvil](../HU/HU-22/mobile.png) | [2 · Web](../HU/HU-22/web.png) | 1 |
| [HU-23](../HU/HU-23/README.md) · Exportar la sesión seleccionada | [HU-22](../HU/HU-22/README.md) | [2 · Móvil](../HU/HU-23/mobile.png) | [2 · Web](../HU/HU-23/web.png) | 1 |
| [HU-24](../HU/HU-24/README.md) · Solicitar una copia completa | [HU-27](../HU/HU-27/README.md) | [2 · Móvil](../HU/HU-24/mobile.png) | [2 · Web](../HU/HU-24/web.png) | 1 |
| [HU-25](../HU/HU-25/README.md) · Combinar un archivo de ejemplo ya seleccionado | [HU-27](../HU/HU-27/README.md) | [2 · Móvil](../HU/HU-25/mobile.png) | [2 · Web](../HU/HU-25/web.png) | 1 |
| [HU-26](../HU/HU-26/README.md) · Autorizar una carpeta de ejemplo | [HU-27](../HU/HU-27/README.md) | [3 · Móvil](../HU/HU-26/mobile.png) | [3 · Web](../HU/HU-26/web.png) | 2 |
| [HU-27](../HU/HU-27/README.md) · Comprobar el estado del guardado | [HU-01](../HU/HU-01/README.md) | [1 · Móvil](../HU/HU-27/mobile.png) | [1 · Web](../HU/HU-27/web.png) | 1 |
| [HU-28](../HU/HU-28/README.md) · Activar una versión compatible ya seleccionada | [HU-27](../HU/HU-27/README.md) | [2 · Móvil](../HU/HU-28/mobile.png) | [2 · Web](../HU/HU-28/web.png) | 1 |
| [HU-29](../HU/HU-29/README.md) · Comenzar el calentamiento según los músculos | [HU-02](../HU/HU-02/README.md) | [1 · Móvil](../HU/HU-29/mobile.png) | [1 · Web](../HU/HU-29/web.png) | 1 |
| [HU-30](../HU/HU-30/README.md) · Consultar los músculos de la rutina | [HU-08](../HU/HU-08/README.md) | [2 · Móvil](../HU/HU-30/mobile.png) | [2 · Web](../HU/HU-30/web.png) | 1 |

## Decisiones comunes

- **Navegación.** Hoy, Sesión, Progreso, Historial y Datos mantienen nombre y orden. La barra se encuentra abajo en móvil y en la cabecera en web. Los nombres de las pantallas y rutas describen la tarea. Las referencias internas se reservan para las fichas y la matriz E2E.
- **Jerarquía.** Cada vista identifica la tarea y su contexto. La acción principal usa un botón sólido. El verde claro se reserva para la acción sobre fondo oscuro. Las acciones irreversibles llevan texto específico y una confirmación, con una salida segura.
- **Carga cognitiva.** El bloque principal precede a la información secundaria en móvil. En web, la segunda columna muestra contexto, referencias y pasos siguientes. Los detalles opcionales se despliegan bajo demanda. La sesión mantiene visibles el ejercicio, la serie y el objetivo.
- **Accesibilidad.** La selección, los estados y los avisos se describen con texto. El mapa corporal se acompaña de nombres de músculos y ejercicios. El sonido se puede desactivar. El foco visible y los mensajes de error permiten volver al campo correspondiente.
- **Datos locales.** Los ejemplos de importación, permisos y respaldo simulan la interacción. No acceden a archivos reales ni envían datos a un servidor.

## Comprobaciones de diseño

Se usó el prototipo local en Chrome sin conexión. Se reprodujeron los 30 recorridos con entrada táctil emulada a 390 px y con ratón a 1366 px. Los resultados son iguales en ambos formatos. Las capturas muestran páginas completas, incluida la zona que puede requerir desplazamiento.

Se revisaron los textos, títulos, rutas, etiquetas accesibles y contenido generado por estilos de las 30 vistas y de los recorridos medidos. No aparecieron códigos de historias, casos de uso ni escenarios.

En las 120 combinaciones de vista y ancho (320, 390, 900 y 1366 px) no se detectó desplazamiento horizontal. Los botones, entradas y controles de despliegue visibles en los estados iniciales tenían texto o etiqueta y un tamaño de al menos 44 × 44 px CSS. Se comprobó con teclado el paso de HU-08 a HU-10, el foco al introducir cero repeticiones y el retorno del foco al cerrar el detalle del historial con Escape.

| Par de colores | Texto | Fondo | Contraste calculado |
| --- | --- | --- | ---: |
| Texto principal | `#122f30` | `#ffffff` | 14,2 a 1 |
| Texto secundario | `#496364` | `#f3f7f6` | 6,0 a 1 |
| Botón principal | `#ffffff` | `#006751` | 6,9 a 1 |
| Acción sobre tarjeta oscura | `#0e3531` | `#c1f584` | 10,6 a 1 |

Estas mediciones corresponden a los ejemplos del prototipo. Quedan por evaluar la experiencia con personas usuarias, lectores de pantalla, ampliación de texto, permisos nativos y dispositivos físicos. La revisión de diseño no certifica conformidad con WCAG ni valida los escenarios E2E del futuro producto.

Iconos de [Lucide](LUCIDE-LICENSE.txt). Las ilustraciones y los datos son de demostración.
