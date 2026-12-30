# Comparación de tecnologías de frontend

[Historias](Historias.md) · [Matriz de aceptación](E2E.md) · [Diseño y métricas](ux/README.md) · [Arquitectura](arquitectura/README.md)

**Propuesta para validar.** Empezar con una aplicación web progresiva (PWA) adaptable en **Vue 3, TypeScript y Vite**, con datos locales y pruebas en Playwright. Esta opción requiere aceptar una primera carga por HTTPS y el uso del navegador en el teléfono. Ninguna historia exige distribución en tiendas. Los 306 criterios siguen pendientes de validación sobre el producto.

La prioridad es poder entrenar y recuperar datos localmente, seguida de la equivalencia de uso en móvil y escritorio, la accesibilidad y la facilidad de comprobar los resultados. Las dos evaluaciones coinciden en una PWA. Recomiendo Vue porque sus plantillas permiten revisar la estructura HTML de los formularios, listas y tablas junto con sus etiquetas accesibles. No se midieron diferencias de rendimiento, coste o productividad entre frameworks.

## Qué diferencia a las alternativas

| Alternativa | Encaje con las historias | Trabajo o riesgo adicional |
| --- | --- | --- |
| Vue y TypeScript como PWA | Una interfaz HTML compartida para formularios, tablas y mapa SVG con lista textual. Vue documenta el [control del foco al navegar](https://vuejs.org/guide/best-practices/accessibility.html) y el [uso de TypeScript con Vite](https://vuejs.org/guide/typescript/overview.html). | La primera carga debe preparar los recursos sin conexión. Se necesitan alternativas cuando el navegador limita las carpetas o el almacenamiento. |
| React y TypeScript como PWA | Ofrece una cobertura similar para móvil, web, datos y pruebas. [React admite componentes tipados](https://react.dev/learn/typescript). | Los permisos y el almacenamiento dependen del navegador. Si el equipo ya domina React, elegiría React para aprovechar esa experiencia. |
| Web con Capacitor | [Capacitor](https://capacitorjs.com/docs) permite reutilizar la interfaz y añadir adaptadores nativos en Android e iOS. | Requiere mantener las compilaciones móviles y probar cada permiso en el sistema correspondiente. Instalar el contenedor por sí solo no resuelve el acceso a carpetas. |
| Flutter y Dart | Permite compartir la interfaz entre plataformas y dibujar el mapa muscular. | En web habría que activar y probar la [capa semántica](https://docs.flutter.dev/ui/accessibility/web-accessibility) desde el primer uso. Importa especialmente para el foco, las tablas y el mapa. |
| Kotlin y Compose Multiplatform | Opción atractiva si el foco pasa a Android e iOS y existe experiencia en Kotlin. | La [tabla oficial de estabilidad](https://kotlinlang.org/docs/multiplatform/supported-platforms.html) clasifica la interfaz web de Compose con Kotlin/Wasm en beta. Eso añade riesgo si la web debe tener la misma prioridad desde el inicio. |

## Aplicación a las 30 historias

| Historias | Decisión propuesta | Riesgo que valida la elección |
| --- | --- | --- |
| [01 a 05](HU/HU-01/README.md) · ciclo y reanudación | Reglas de ciclo en TypeScript, independientes de las pantallas. Borrador con una copia del plan y guardado transaccional. | Cerrar y reabrir sin perder la posición. Descartar solo después de confirmar y proteger el borrador. |
| [06 a 14](HU/HU-12/README.md) · sesión y tiempos | Controles HTML, cálculo de duración a partir de instantes y pausas, avisos visuales. Solicitud opcional de [pantalla activa](https://developer.mozilla.org/en-US/docs/Web/API/Screen_Wake_Lock_API). | El sistema puede retirar el permiso. Recuperar la hora correcta al volver es un requisito distinto a emitir un sonido exacto con el dispositivo bloqueado. |
| [15 a 22](HU/HU-17/README.md) · cierre, medidas e historial | Guardado atómico de la sesión y su decisión. Tablas con encabezados y formularios con validación accesible. | Conservar fecha real y unidades, evitar cierres duplicados y mantener la decisión de una sesión parcial al restaurarla. |
| [23 a 28](HU/HU-26/README.md) · datos y respaldo | Archivo JSON versionado y validado antes de combinar. Interfaz para carpetas con capacidad opcional y descarga e importación manuales siempre disponibles. | Cubrir escritura autorizada, denegación, pérdida de permiso, cambio externo y errores parciales sin perder la copia local. |
| [29](HU/HU-29/README.md) y [30](HU/HU-30/README.md) · calentamiento y mapa | Una única relación entre ejercicios y músculos alimenta la guía, las siluetas SVG y la lista accesible. El catálogo local selecciona los pasos. | Cambiar ejercicios sin cambiar el nombre de una rutina debe actualizar tanto el mapa como el calentamiento. El borrador conserva su plan. |

La presentación corresponde a P01. P02 coordina los casos de uso y P03 mantiene las reglas de ciclo, tiempos y músculos. P04 contiene adaptadores para almacenamiento, archivos, sonido y pantalla. Esta división permite sustituir capacidades web por nativas sin duplicar el dominio. BE-EXT queda inactivo.

## Qué demostrar antes de adoptar la propuesta

1. **Entrenar sin conexión.** Tras la primera carga, abrir la sesión en modo avión y comprobar que el plan, las ilustraciones, el catálogo y el atlas están disponibles. Un [service worker](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API/Using_Service_Workers) puede mantener esos recursos en caché sin un backend de negocio. HU-29 y HU-30 deben derivar los músculos de la misma copia del plan.
2. **Recuperar una sesión interrumpida.** Guardar las series y los instantes de inicio, pausa y vencimiento. En HU-12, volver después de diez minutos debe cerrar un descanso de 90 segundos en su límite. Los [navegadores ralentizan los temporizadores en segundo plano](https://developer.mozilla.org/en-US/docs/Web/API/Page_Visibility_API). El cálculo debe depender del tiempo transcurrido y las pausas.
3. **Conservar los datos.** Usar [transacciones de IndexedDB](https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API) para evitar importaciones parciales en HU-25. Solicitar [persistencia del almacenamiento](https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria) y ofrecer respaldo recuperable aunque se deniegue. En HU-26, detectar [compatibilidad con el selector de carpetas](https://developer.mozilla.org/en-US/docs/Web/API/Window/showDirectoryPicker) y comprobar el permiso. Mantener disponibles exportación e importación manuales. Verificar que un fallo de la carpeta no invalide un guardado local correcto en HU-27.
4. **Validar los dos formatos.** Reproducir con [Playwright y reloj controlado](https://playwright.dev/docs/clock) los límites de acciones y niveles, errores, recuperación y ausencia de códigos internos en textos y nombres accesibles. Completar la [evaluación automática de accesibilidad](https://playwright.dev/docs/accessibility-testing) con teclado, VoiceOver y TalkBack en dispositivos reales.

Estas pruebas de viabilidad son propuestas. La evidencia del prototipo solo cubre recorridos de diseño. Para decidir conviene registrar resultados en Safari de iPhone, Chrome de Android y navegadores de escritorio, con un caso de carpeta compatible y otro sin esa capacidad. Comprobar apertura sin red tras cerrar la aplicación, restauración desde copia en otro dispositivo, actualización del cliente sin perder borradores y funcionamiento con almacenamiento limitado. Los archivos de respaldo son el mecanismo de traslado entre dispositivos. No se presupone sincronización automática.

## Condiciones que cambiarían la decisión

El sitio HTTPS distribuiría únicamente los archivos estáticos de la aplicación. Los entrenamientos y medidas quedarían en el dispositivo. La apertura directa de un HTML local del prototipo no prueba que una PWA esté instalada y lista para funcionar sin red.

**Alternativa empaquetada.** Si se exige primer arranque sin red, entrega mediante tiendas o avisos al bloquear la pantalla, probaría primero Capacitor con recursos empaquetados y adaptadores nativos. Exigiría evidencia en ambos sistemas antes de prometer esos comportamientos. Si las prioridades pasan a ser exclusivamente móviles, volvería a evaluar Flutter y Compose.
