# Requisitos y reglas de negocio

[Frontend](README.md) · [Historias de usuario](Historias.md) · [Matriz de aceptación](E2E.md) · [Casos de uso](Casos-de-uso.pdf)

El alcance actual es el cliente local, común a móvil y web. Las capacidades opcionales se evalúan según los permisos y recursos disponibles. Descargar una copia significa iniciar la entrega de un archivo mediante las opciones del dispositivo.

Esta versión recoge los requisitos de Entrenador 365 y las ampliaciones de calentamiento y mapa muscular. Conserva los identificadores originales. RF-34 y RN-16 describen la generación por músculos. RF-35 y RN-17 definen cómo visualizar esos mismos datos. El formato del programa, las herramientas de desarrollo y el modo de almacenamiento quedan por decidir.

El ciclo de referencia sigue Superior A → Inferior A → Superior B → Inferior B y vuelve a Superior A. Las fechas de realización se expresan como YYYY-MM-DD, los instantes en ISO 8601 y las fechas visibles en la zona America/Bogota. RIR significa repeticiones en reserva.

Los formatos JSON y CSV corresponden al intercambio de archivos. El traslado a Sheets es voluntario y externo. Los datos personales y las copias locales se mantienen fuera del repositorio.

## Requisitos funcionales

| Código | Definición | Historias |
| --- | --- | --- |
| RF-01 | Disponer del plan en el dispositivo con las rutinas, series, objetivos, cargas, descansos y técnica. | [02](HU/HU-02/README.md) |
| RF-02 | Calcular la próxima rutina desde el historial de sesiones válidas del ciclo. | [01](HU/HU-01/README.md) |
| RF-03 | Mostrar el último entrenamiento relevante, el motivo de la recomendación y los siguientes pasos del ciclo. | [01](HU/HU-01/README.md) |
| RF-04 | Permitir elegir otra rutina manualmente. | [03](HU/HU-03/README.md) |
| RF-05 | Conservar el historial incluido desde Sheets y distinguirlo del historial local pendiente de trasladar. | [01](HU/HU-01/README.md) · [22](HU/HU-22/README.md) |
| RF-06 | Crear una sesión con identidad propia y una copia del plan utilizado. | [02](HU/HU-02/README.md) |
| RF-07 | Conservar y recuperar un borrador. | [04](HU/HU-04/README.md) |
| RF-08 | Guiar el recorrido del entrenamiento. | [08](HU/HU-08/README.md) |
| RF-09 | Ofrecer una referencia visual y técnica por ejercicio. | [09](HU/HU-09/README.md) |
| RF-10 | Registrar resultados reales por serie. | [10](HU/HU-10/README.md) |
| RF-11 | Mantener explícitas las unidades y el tipo de carga. | [10](HU/HU-10/README.md) |
| RF-12 | Permitir resultados fuera del rango objetivo sin tratarlos como errores por ese motivo. | [10](HU/HU-10/README.md) |
| RF-13 | Permitir editar una serie del borrador u omitir un registro previsto. | [11](HU/HU-11/README.md) |
| RF-14 | Ofrecer el calentamiento previsto y un control de duración de sesión. | [06](HU/HU-06/README.md) · [13](HU/HU-13/README.md) |
| RF-15 | Iniciar el temporizador de descanso al registrar una serie. | [10](HU/HU-10/README.md) · [12](HU/HU-12/README.md) |
| RF-16 | Conservar los intervalos medidos por el temporizador. | [12](HU/HU-12/README.md) |
| RF-17 | Mantener una medida coherente cuando la aplicación vuelve del segundo plano. | [12](HU/HU-12/README.md) |
| RF-18 | Mostrar un resumen antes de guardar y conservar la fecha real de realización. | [16](HU/HU-16/README.md) |
| RF-19 | Guardar sesiones completas y parciales con una regla explícita de avance. | [15](HU/HU-15/README.md) · [17](HU/HU-17/README.md) |
| RF-20 | Ofrecer un historial de consulta con exportación individual. | [22](HU/HU-22/README.md) · [23](HU/HU-23/README.md) |
| RF-21 | Proteger el borrador al descartarlo. | [05](HU/HU-05/README.md) |
| RF-22 | Descargar un respaldo completo de la aplicación. | [24](HU/HU-24/README.md) |
| RF-23 | Importar y combinar respaldos compatibles sin duplicar ni sobrescribir silenciosamente. | [25](HU/HU-25/README.md) |
| RF-24 | Permitir conectar una carpeta elegida por el usuario en un entorno compatible. | [26](HU/HU-26/README.md) |
| RF-25 | Comunicar por separado el resultado del guardado local y del guardado en carpeta. | [27](HU/HU-27/README.md) |
| RF-26 | Actualizar el plan mediante un JSON compatible conservando los resultados existentes. | [28](HU/HU-28/README.md) |
| RF-27 | Ofrecer archivos para el traslado voluntario de resultados a una hoja externa. | [23](HU/HU-23/README.md) · [24](HU/HU-24/README.md) |
| RF-28 | Ofrecer una referencia inicial y revisiones opcionales por número de sesiones. | [18](HU/HU-18/README.md) · [19](HU/HU-19/README.md) |
| RF-29 | Registrar medidas y percepción de progreso. | [19](HU/HU-19/README.md) |
| RF-30 | Mostrar comparaciones de medidas y series equivalentes. | [20](HU/HU-20/README.md) |
| RF-31 | Registrar un descanso o una caminata como actividad independiente. | [21](HU/HU-21/README.md) |
| RF-32 | Permitir ajustes opcionales de sonido y pantalla encendida. | [07](HU/HU-07/README.md) |
| RF-33 | Permitir reiniciar el tiempo total de entrenamiento durante una sesión en curso y todavía sin guardar. | [14](HU/HU-14/README.md) |
| RF-34 | Identificar los músculos trabajados por los ejercicios de la sesión elegida y generar una guía a partir de los ejercicios de calentamiento guardados para esos músculos. | [29](HU/HU-29/README.md) |
| RF-35 | Mostrar un mapa frontal y posterior de los músculos del ejercicio y de la rutina elegida, con una lista equivalente y acceso a los ejercicios de cada zona. | [30](HU/HU-30/README.md) |

## Reglas de negocio

| Código | Definición | Historias |
| --- | --- | --- |
| RN-01 | La próxima rutina se calcula desde las sesiones válidas. El estado exportado es una referencia calculada, no una instrucción que prevalece sobre el historial. | [01](HU/HU-01/README.md) · [03](HU/HU-03/README.md) · [15](HU/HU-15/README.md) · [17](HU/HU-17/README.md) · [24](HU/HU-24/README.md) · [25](HU/HU-25/README.md) |
| RN-02 | Empezar un entrenamiento, consultar el resumen, exportar un archivo, descansar o revisar progreso no avanza por sí solo la secuencia. | [01](HU/HU-01/README.md) · [02](HU/HU-02/README.md) · [03](HU/HU-03/README.md) · [04](HU/HU-04/README.md) · [05](HU/HU-05/README.md) · [06](HU/HU-06/README.md) · [07](HU/HU-07/README.md) · [08](HU/HU-08/README.md) · [09](HU/HU-09/README.md) · [12](HU/HU-12/README.md) · [13](HU/HU-13/README.md) · [14](HU/HU-14/README.md) · [15](HU/HU-15/README.md) · [16](HU/HU-16/README.md) · [17](HU/HU-17/README.md) · [18](HU/HU-18/README.md) · [19](HU/HU-19/README.md) · [21](HU/HU-21/README.md) · [29](HU/HU-29/README.md) · [30](HU/HU-30/README.md) |
| RN-03 | La fecha de realización ordena el historial. La hora de finalización permite ordenar registros del mismo día cuando existe. No se inventan horas para resúmenes que sólo tienen fecha. | [01](HU/HU-01/README.md) · [16](HU/HU-16/README.md) · [22](HU/HU-22/README.md) |
| RN-04 | Una sesión parcial sólo cuenta para avanzar si existe una decisión explícita. Los resultados se conservan tanto si se decide avanzar como si se mantiene la rutina. | [01](HU/HU-01/README.md) · [03](HU/HU-03/README.md) · [15](HU/HU-15/README.md) · [17](HU/HU-17/README.md) · [18](HU/HU-18/README.md) · [22](HU/HU-22/README.md) |
| RN-05 | Se necesitan resultados positivos para las series realizadas. El peso corporal se representa con cero kg de carga externa. Un resultado ausente no se transforma en cero. | [10](HU/HU-10/README.md) · [11](HU/HU-11/README.md) · [20](HU/HU-20/README.md) |
| RN-06 | Las series por tiempo utilizan segundos. En la plancha lateral se registra la duración. El RIR no se utiliza en esos registros. | [10](HU/HU-10/README.md) · [20](HU/HU-20/README.md) |
| RN-07 | Dos series por lado equivalen a cuatro registros laterales. El número de registros debe mostrarse de manera que no se confunda con cuatro series para cada lado. | [02](HU/HU-02/README.md) · [08](HU/HU-08/README.md) · [10](HU/HU-10/README.md) · [11](HU/HU-11/README.md) · [20](HU/HU-20/README.md) |
| RN-08 | El ID de la plantilla identifica el plan, no una sesión realizada. Dos entrenamientos distintos pueden utilizar la misma plantilla y tener resultados iguales sin ser duplicados. | [02](HU/HU-02/README.md) · [04](HU/HU-04/README.md) · [15](HU/HU-15/README.md) · [23](HU/HU-23/README.md) · [24](HU/HU-24/README.md) · [25](HU/HU-25/README.md) · [28](HU/HU-28/README.md) |
| RN-09 | Los duplicados entre Sheets y el historial local requieren una identidad o vínculo explícito. Coincidir en fecha o rutina no basta para eliminar un registro. | [01](HU/HU-01/README.md) · [22](HU/HU-22/README.md) · [23](HU/HU-23/README.md) · [25](HU/HU-25/README.md) |
| RN-10 | Los registros terminados son históricos. Importar una variante contradictoria del mismo ID produce un conflicto, no una corrección automática. | [11](HU/HU-11/README.md) · [15](HU/HU-15/README.md) · [22](HU/HU-22/README.md) · [25](HU/HU-25/README.md) · [26](HU/HU-26/README.md) · [28](HU/HU-28/README.md) |
| RN-11 | Las revisiones cuentan sólo sesiones que avanzan el ciclo después de la última revisión. Importar entrenamientos anteriores no debe disparar artificialmente un aviso pendiente. | [17](HU/HU-17/README.md) · [18](HU/HU-18/README.md) · [19](HU/HU-19/README.md) · [21](HU/HU-21/README.md) · [25](HU/HU-25/README.md) |
| RN-12 | La comparación presenta los datos registrados. Cambiar la carga no implica automáticamente haber mejorado. Faltantes y resúmenes sin detalle no se convierten en resultados estimados. | [19](HU/HU-19/README.md) · [20](HU/HU-20/README.md) · [22](HU/HU-22/README.md) |
| RN-13 | Los archivos de diferentes libros de origen no se fusionan automáticamente en el respaldo completo. La recomendación sólo utiliza sesiones compatibles con el origen y el ciclo activos. | [01](HU/HU-01/README.md) · [20](HU/HU-20/README.md) · [24](HU/HU-24/README.md) · [25](HU/HU-25/README.md) · [26](HU/HU-26/README.md) · [28](HU/HU-28/README.md) |
| RN-14 | «Guardado en el dispositivo», «guardado en carpeta», «exportado» e «importado en Sheets» representan estados distintos. La app sólo confirma las operaciones que realmente ejecuta. | [05](HU/HU-05/README.md) · [23](HU/HU-23/README.md) · [24](HU/HU-24/README.md) · [26](HU/HU-26/README.md) · [27](HU/HU-27/README.md) |
| RN-15 | Reiniciar el reloj total sólo cambia la base de cálculo de la duración de la sesión en curso y su aviso de una hora. No crea otra sesión, no avanza la rutina y no modifica resultados, descansos ni entrenamientos guardados. | [04](HU/HU-04/README.md) · [06](HU/HU-06/README.md) · [12](HU/HU-12/README.md) · [13](HU/HU-13/README.md) · [14](HU/HU-14/README.md) · [16](HU/HU-16/README.md) · [24](HU/HU-24/README.md) |
| RN-16 | La sesión elegida determina los músculos objetivo. El catálogo local aporta los ejercicios de calentamiento. El nombre de la rutina no determina la guía. La propuesta elimina duplicados y verifica que todos los músculos estén cubiertos. | [29](HU/HU-29/README.md) · [30](HU/HU-30/README.md) |
| RN-17 | El mapa muestra los músculos previstos por la versión del plan de la sesión. Una zona repetida aparece una sola vez y conserva sus ejercicios de origen. Las asociaciones ausentes se indican sin estimar activación, intensidad ni trabajo realizado. | [30](HU/HU-30/README.md) |

## Requisitos no funcionales

| Código | Definición | Historias |
| --- | --- | --- |
| RNF-01 | Portabilidad y uso sin instalar herramientas de desarrollo | [02](HU/HU-02/README.md) |
| RNF-02 | Funcionamiento local sin conexión | [01](HU/HU-01/README.md) · [06](HU/HU-06/README.md) · [09](HU/HU-09/README.md) · [20](HU/HU-20/README.md) · [24](HU/HU-24/README.md) · [29](HU/HU-29/README.md) · [30](HU/HU-30/README.md) |
| RNF-03 | Adaptación a dispositivos y capacidades disponibles | [07](HU/HU-07/README.md) · [08](HU/HU-08/README.md) · [29](HU/HU-29/README.md) · [30](HU/HU-30/README.md) |
| RNF-04 | Accesibilidad por teclado, foco visible y mensajes comprensibles | [03](HU/HU-03/README.md) · [07](HU/HU-07/README.md) · [08](HU/HU-08/README.md) · [09](HU/HU-09/README.md) · [16](HU/HU-16/README.md) · [18](HU/HU-18/README.md) · [19](HU/HU-19/README.md) · [27](HU/HU-27/README.md) · [30](HU/HU-30/README.md) |
| RNF-05 | Integridad de registros, recuperación y tolerancia a fallos | [02](HU/HU-02/README.md) · [04](HU/HU-04/README.md) · [05](HU/HU-05/README.md) · [10](HU/HU-10/README.md) · [11](HU/HU-11/README.md) · [14](HU/HU-14/README.md) · [15](HU/HU-15/README.md) · [17](HU/HU-17/README.md) · [21](HU/HU-21/README.md) · [22](HU/HU-22/README.md) · [25](HU/HU-25/README.md) · [26](HU/HU-26/README.md) · [29](HU/HU-29/README.md) · [30](HU/HU-30/README.md) |
| RNF-06 | Privacidad y control de los datos locales | [19](HU/HU-19/README.md) · [21](HU/HU-21/README.md) · [23](HU/HU-23/README.md) |
| RNF-07 | Acceso explícito y limitado a carpetas | [26](HU/HU-26/README.md) |
| RNF-08 | Compatibilidad de versiones e identidades de origen | [04](HU/HU-04/README.md) · [12](HU/HU-12/README.md) · [14](HU/HU-14/README.md) · [25](HU/HU-25/README.md) · [28](HU/HU-28/README.md) |
| RNF-09 | Tratamiento seguro de contenido importado | [09](HU/HU-09/README.md) · [22](HU/HU-22/README.md) · [25](HU/HU-25/README.md) · [28](HU/HU-28/README.md) |
| RNF-10 | Claridad de unidades, resultados y estados | [03](HU/HU-03/README.md) · [05](HU/HU-05/README.md) · [06](HU/HU-06/README.md) · [10](HU/HU-10/README.md) · [11](HU/HU-11/README.md) · [13](HU/HU-13/README.md) · [16](HU/HU-16/README.md) · [17](HU/HU-17/README.md) · [20](HU/HU-20/README.md) · [23](HU/HU-23/README.md) · [24](HU/HU-24/README.md) · [27](HU/HU-27/README.md) |
| RNF-11 | Verificación reproducible con datos y tiempos controlados | [01](HU/HU-01/README.md) · [12](HU/HU-12/README.md) · [13](HU/HU-13/README.md) · [18](HU/HU-18/README.md) · [29](HU/HU-29/README.md) |
| RNF-12 | Utilizar nombres de tareas comprensibles y excluir códigos internos de la interfaz, mensajes y nombres accesibles. | [01](HU/HU-01/README.md) · [02](HU/HU-02/README.md) · [03](HU/HU-03/README.md) · [04](HU/HU-04/README.md) · [05](HU/HU-05/README.md) · [06](HU/HU-06/README.md) · [07](HU/HU-07/README.md) · [08](HU/HU-08/README.md) · [09](HU/HU-09/README.md) · [10](HU/HU-10/README.md) · [11](HU/HU-11/README.md) · [12](HU/HU-12/README.md) · [13](HU/HU-13/README.md) · [14](HU/HU-14/README.md) · [15](HU/HU-15/README.md) · [16](HU/HU-16/README.md) · [17](HU/HU-17/README.md) · [18](HU/HU-18/README.md) · [19](HU/HU-19/README.md) · [20](HU/HU-20/README.md) · [21](HU/HU-21/README.md) · [22](HU/HU-22/README.md) · [23](HU/HU-23/README.md) · [24](HU/HU-24/README.md) · [25](HU/HU-25/README.md) · [26](HU/HU-26/README.md) · [27](HU/HU-27/README.md) · [28](HU/HU-28/README.md) · [29](HU/HU-29/README.md) · [30](HU/HU-30/README.md) |
| RNF-13 | Respetar en móvil y web el máximo de acciones y niveles del recorrido de referencia de cada historia. | [01](HU/HU-01/README.md) · [02](HU/HU-02/README.md) · [03](HU/HU-03/README.md) · [04](HU/HU-04/README.md) · [05](HU/HU-05/README.md) · [06](HU/HU-06/README.md) · [07](HU/HU-07/README.md) · [08](HU/HU-08/README.md) · [09](HU/HU-09/README.md) · [10](HU/HU-10/README.md) · [11](HU/HU-11/README.md) · [12](HU/HU-12/README.md) · [13](HU/HU-13/README.md) · [14](HU/HU-14/README.md) · [15](HU/HU-15/README.md) · [16](HU/HU-16/README.md) · [17](HU/HU-17/README.md) · [18](HU/HU-18/README.md) · [19](HU/HU-19/README.md) · [20](HU/HU-20/README.md) · [21](HU/HU-21/README.md) · [22](HU/HU-22/README.md) · [23](HU/HU-23/README.md) · [24](HU/HU-24/README.md) · [25](HU/HU-25/README.md) · [26](HU/HU-26/README.md) · [27](HU/HU-27/README.md) · [28](HU/HU-28/README.md) · [29](HU/HU-29/README.md) · [30](HU/HU-30/README.md) |
| RNF-14 | Conservar la jerarquía, los controles de al menos 44 × 44 px CSS o unidades lógicas equivalentes y la navegación accesible al adaptar la interfaz. | [01](HU/HU-01/README.md) · [02](HU/HU-02/README.md) · [03](HU/HU-03/README.md) · [04](HU/HU-04/README.md) · [05](HU/HU-05/README.md) · [06](HU/HU-06/README.md) · [07](HU/HU-07/README.md) · [08](HU/HU-08/README.md) · [09](HU/HU-09/README.md) · [10](HU/HU-10/README.md) · [11](HU/HU-11/README.md) · [12](HU/HU-12/README.md) · [13](HU/HU-13/README.md) · [14](HU/HU-14/README.md) · [15](HU/HU-15/README.md) · [16](HU/HU-16/README.md) · [17](HU/HU-17/README.md) · [18](HU/HU-18/README.md) · [19](HU/HU-19/README.md) · [20](HU/HU-20/README.md) · [21](HU/HU-21/README.md) · [22](HU/HU-22/README.md) · [23](HU/HU-23/README.md) · [24](HU/HU-24/README.md) · [25](HU/HU-25/README.md) · [26](HU/HU-26/README.md) · [27](HU/HU-27/README.md) · [28](HU/HU-28/README.md) · [29](HU/HU-29/README.md) · [30](HU/HU-30/README.md) |
