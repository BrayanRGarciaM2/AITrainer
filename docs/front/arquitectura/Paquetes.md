# Paquetes del frontend de AITrainer

[Diagrama de paquetes](paquetes.svg) · [Editable en draw.io](paquetes.drawio) · [Catálogo de paquetes](paquetes.json)

[Diagrama de componentes](componentes.svg) · [Editable de componentes](componentes.drawio) · [Catálogo de componentes](componentes.json)

Los cuatro paquetes agrupan los 17 componentes por responsabilidad. La misma distribución sirve para un cliente móvil, web o ambos. Las diferencias de presentación y acceso al dispositivo se concentran en P01 y P04.

![Los cuatro paquetes del frontend y sus conexiones](paquetes.svg)

## Nombres canónicos

El campo `nombre` de cada paquete es su nombre completo en los diagramas. Cada identificador P01–P04 se conserva para la trazabilidad. El prefijo `aitrainer.front` identifica al cliente. Estos nombres definen la arquitectura lógica y aún no corresponden a paquetes instalados ni a rutas de código.

| ID | Nombre del paquete | Responsabilidad |
| --- | --- | --- |
| P01 | `aitrainer.front.presentation` | Presentación |
| P02 | `aitrainer.front.application` | Aplicación |
| P03 | `aitrainer.front.domain` | Dominio |
| P04 | `aitrainer.front.local` | Recursos locales |

## Pertenencia

### P01 · `aitrainer.front.presentation`

Presenta la información del entrenamiento, recoge las acciones de la persona y comunica el resultado. Agrupa vistas, controles y estados visibles. Delega las decisiones sobre el entrenamiento en Aplicación.

**C01** User Interface

### P02 · `aitrainer.front.application`

Coordina las acciones de cada historia, solicita decisiones al dominio y gestiona los recursos locales necesarios. Agrupa los componentes que ordenan las colaboraciones de un caso de uso y devuelven su resultado a Presentación.

**C02** Routine Management · **C03** Session Management · **C04** Time Management · **C05** Progress Tracking · **C06** Backup Management · **C07** Muscle Preparation

### P03 · `aitrainer.front.domain`

Determina las reglas del ciclo, las sesiones, el tiempo, el progreso, el intercambio de datos y la preparación muscular. Agrupa las decisiones que pueden calcularse con los datos recibidos, independientemente de la interfaz, el almacenamiento o los permisos del dispositivo.

**C08** Cycle Rules · **C09** Session Rules · **C10** Timing Rules · **C11** Progress Rules · **C12** Data Exchange Rules · **C13** Muscle Model

### P04 · `aitrainer.front.local`

Proporciona almacenamiento, acceso a archivos, capacidades del dispositivo y datos del atlas corporal. Agrupa los recursos que el cliente consulta o modifica de forma local. Aísla las diferencias de acceso y permisos de cada plataforma.

**C14** Local Storage · **C15** Device Services · **C16** Local Files · **C17** Anatomical Atlas

## Dependencias del frontend

Una flecha apunta al paquete requerido. Cada fila reúne las dependencias entre componentes que tienen el mismo par de paquetes de origen y destino. Una colaboración repetida conserva una sola relación.

| Dependencia | Pares de componentes | Historias | Motivo |
| --- | ---: | ---: | --- |
| P01 → P02 | 6 | 30 | La interfaz solicita una operación al coordinador de la historia y presenta el resultado. |
| P02 → P03 | 11 | 27 | Los coordinadores solicitan al dominio que valide datos, haga cálculos o aplique las reglas del entrenamiento. |
| P02 → P04 | 12 | 30 | Los coordinadores utilizan los datos y capacidades locales que necesita cada historia. |

Las 30 historias usan Presentación, Aplicación y Recursos locales. Las HU-05, HU-07 y HU-27 se resuelven sin solicitar decisiones a Dominio. Las otras 27 también incluyen P03.

## Conexión futura con el backend

**P02 → BE-EXT** reserva una posible integración externa. La vista general la identifica mediante una línea de puntos ámbar. BE-EXT queda fuera del límite del frontend. La reserva figura solo en `conexionesExternas`. Las historias actuales funcionan sin esta conexión.

## Cómo obtener los diagramas a partir del JSON

1. Para el diagrama general, dibujar cada entrada de `paquetes` con su código, su nombre y los identificadores de `componentes`. Los nombres de los componentes se consultan en [componentes.json](componentes.json).
2. Dibujar una flecha por cada entrada de `dependencias`, desde `origen` hacia `destino`. La colección `pares` permite comprobar qué componentes e historias justifican cada flecha.
3. Para una historia concreta, utilizar únicamente los paquetes y las dependencias de su entrada en `historias`. Los participantes son la interfaz, el coordinador y los colaboradores de esa historia en el catálogo de componentes.
4. Para actualizar el catálogo, asignar cada componente a un solo paquete. Agrupar los pares de componentes por paquete de origen y destino, descartar las flechas internas y reunir los identificadores de las historias sin duplicados. Mantener la reserva externa separada.

**Ejemplo de HU-30.** La interfaz C01 solicita el mapa a C07. Este consulta C13 para agrupar los músculos, C14 para leer el plan y C17 para ubicar las regiones del cuerpo. Las dependencias C07 → C14 y C07 → C17 se resumen en una sola flecha P02 → P04.
