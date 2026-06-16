# Guía de Diapositivas y Simulaciones Interactivas (Etapa 3)
## Proyecto: Despliegue Web Interactivo de Seguridad y Auditoría de Redes (github.io)

Este documento es la **especificación técnica de diseño y desarrollo** para programar la aplicación web de la exposición. El sitio web se maquetará utilizando **HTML5**, **Tailwind CSS (vía CDN)** para una estética moderna y **JavaScript (Vanilla)** para las simulaciones lógicas.

### Reglas de Diseño de la Página Web:
1. **Columna Izquierda (40% de ancho)**: Destinada únicamente a mostrar la **teoría estructurada y resumida** (tarjetas de diseño limpio, viñetas clave, identificadores de vulnerabilidad, estándares y métricas). Debe ser fácil de leer para el público. **No se programarán aquí ni en ningún lado de la página las notas de voz o el guion del expositor** para evitar reducciones en la calificación.
2. **Columna Derecha (60% de ancho)**: Reservada para el **simulador interactivo de red** (topologías SVG, animaciones, consolas CLI). Esta columna incluirá un **panel dinámico explicativo paso a paso** que se actualiza a medida que el expositor interactúa con el simulador, mostrando la teoría de los procesos internos de red (ej. *"El switch recibe la trama, compara la MAC y..."*).
3. **Guion del Expositor (Presente en este documento)**: El apartado "Guion del Expositor" contenido en esta guía de desarrollo es **exclusivamente un material de apoyo y estudio de memoria** para el equipo expositor. No debe ser trasladado al código del sitio web.

---

## Diapositiva 1: Portada y Presentación del Tema

### 1. Elementos de Interfaz (HTML/CSS)
* **Contenedor Principal**: `#slide-1` con fondo degradado oscuro de azul marino a negro y efectos de partículas de red flotantes.
* **Panel de Texto**: Centrado, con tipografía premium (Outfit o Montserrat).
* **Botón de Acción**: `#btn-start-presentation` con efectos de brillo y micro-animación al pasar el puntero.

### 2. Contenido Teórico en Pantalla
* **Título**: Pruebas de Seguridad y Auditoría de Redes Empresariales
* **Subtítulo**: Subversión y Endurecimiento de la Infraestructura de Conmutación (Capas 2 y 3)
* **Metadatos**: Curso de Redes Informáticas II | Ingeniería Administrativa | 2026

### 3. Guion del Expositor (Voz y Narrativa)
> "Buenas noches, profesor y compañeros. A través de esta presentación interactiva desarrollada en código, vamos a realizar una inmersión profunda en la seguridad a nivel local (Capas 2 y 3 del Modelo OSI). Explicaremos detalladamente cómo se identifican vulnerabilidades, cómo actúan los atacantes mediante simulaciones en vivo de envenenamiento ARP, secuestro de Spanning Tree y salto de VLAN, y finalmente, cómo un ingeniero de redes implementa estrategias de mitigación en conmutadores Cisco para asegurar una infraestructura empresarial."

### 4. Especificación de la Simulación Interactiva
* **Objetivo**: Captar la atención inmediata del espectador con un mapa visual dinámico de red.
* **Comportamiento Visual**:
  * Un diagrama de red SVG interactivo que muestra 4 hosts (Clientes), 1 Switch local, 1 Router de borde y 1 Servidor Web.
  * Pequeños puntos luminosos azules (paquetes de datos legítimos) circulan constantemente entre los clientes y el router.
* **Interacción**: Al hacer clic en el botón `[ Iniciar Auditoría de Red ]`, los puntos luminosos se detienen, el fondo del switch parpadea en verde indicando "Escaneo de Sistemas" y la pantalla cambia suavemente de diapositiva.

---

## Diapositiva 2: Epistemología de la Ciberseguridad (Auditoría vs. Pentesting)

### 1. Elementos de Interfaz (HTML/CSS)
* **Columna Izquierda**: Bloques de texto con clases `.definition-card` y efectos de hover para iluminar las diferencias.
* **Columna Derecha**: Panel del simulador con contenedores para las tres modalidades de pentesting.

### 2. Contenido Teórico en Pantalla
* **Auditoría de Seguridad (Normativa)**: Validación del cumplimiento de configuraciones de red frente a un estándar (ej. PCI-DSS, ISO 27001). Analiza archivos de configuración y políticas estáticas.
* **Evaluación de Vulnerabilidades (Identificación)**: Análisis automatizado (ej. Nessus) enfocado en descubrir y listar fallos de software basados en firmas conocidas (CVE/NVD) sin explotar activamente la red.
* **Pruebas de Penetración / Pentesting (Explotación)**: Emulación de técnicas de adversarios reales (TTPs) para comprobar la explotabilidad y el impacto de múltiples vulnerabilidades encadenadas.
* **Modalidades de Pentesting**:
  * *Caja Negra*: Cero información del objetivo (simula ataque externo).
  * *Caja Gris*: Información parcial (simula empleado interno o contratista).
  * *Caja Blanca*: Acceso total a configuraciones y código fuente.

### 3. Guion del Expositor (Voz y Narrativa)
> "Antes de analizar los ataques, debemos comprender las diferencias metodológicas. Una Auditoría es estrictamente comparativa y estática: evalúa si las configuraciones cumplen con estándares como PCI-DSS. La Evaluación de Vulnerabilidades utiliza software automatizado para listar fallos conocidos sin explotarlos. En cambio, el Pentesting es un ejercicio empírico donde emulamos activamente ataques reales. Dependiendo de la información de partida, la prueba puede ser de Caja Negra (sin datos previos), Caja Gris (con permisos básicos) o Caja Blanca (con acceso total de administrador)."

### 4. Especificación de la Simulación Interactiva
* **Variables de Estado (JS)**:
  * `currentMode = 'audit' | 'vulnerability' | 'pentest'`
  * `boxType = 'black' | 'grey' | 'white'`
* **Flujo de Interacción**:
  * El usuario dispone de un control de tres botones para cambiar el `currentMode`.
  * **Modo Auditoría**: Se muestra un switch Cisco virtual y una lista de cotejo. Si el usuario hace clic en un elemento de configuración (ej. "Telnet habilitado"), se marca una equis roja en la lista indicando "Incumplimiento PCI-DSS".
  * **Modo Vulnerabilidad**: Al hacer clic en "Iniciar Escáner", se muestra una barra de carga y se listan fallos dinámicamente con sus CVE asociados.
  * **Modo Pentesting**: Permite elegir `boxType`. Al seleccionar "Caja Gris", la topología colorea de verde un puerto de red en una sala de juntas simulada, indicando que el pentester empieza con acceso local físico básico.

---

## Diapositiva 3: Identificación de Vulnerabilidades y CVSS

### 1. Elementos de Interfaz (HTML/CSS)
* **Columna Izquierda**: Glosario detallado sobre bases de datos de vulnerabilidades y clasificación de severidad de riesgo.
* **Columna Derecha**: Una interfaz web que clona una calculadora de CVSS v3.1/v4.0.

### 2. Contenido Teórico en Pantalla
* **CVE (Common Vulnerabilities and Exposures)**: Registro público de fallos de seguridad en software y hardware administrado por MITRE.
* **NVD (National Vulnerability Database)**: Base de datos del gobierno de EE. UU. (NIST) que evalúa los registros CVE, asignando categorías CWE y puntuaciones CVSS.
* **CVSS (Common Vulnerability Scoring System)**: Estándar para determinar la severidad de un fallo (escala 0.0 - 10.0).
  * **Métricas de Explotabilidad**: Vector de Ataque (AV), Complejidad (AC), Privilegios (PR), Interacción del Usuario (UI).
  * **Métrica de Alcance (Scope - S)**: Si un fallo en una aplicación afecta recursos de otra capa de seguridad (ej. saltar de un software al sistema operativo base).
  * **Métricas de Impacto**: Confidencialidad (C), Integridad (I), Disponibilidad (A).

### 3. Guion del Expositor (Voz y Narrativa)
> "Toda vulnerabilidad descubierta en la red se indexa en la base de datos NVD con un identificador único llamado CVE. Para evaluar de manera científica el riesgo, se aplica la fórmula matemática de CVSS, que genera una puntuación del 0 al 10. Las métricas analizan el vector de ataque —es decir, si requiere acceso físico o puede explotarse a distancia por internet— y el impacto en confidencialidad, integridad y disponibilidad. Presten especial atención a la métrica 'Scope' o 'Alcance': si la vulnerabilidad permite cambiar de entorno para controlar sistemas de fondo, la severidad se dispara."

### 4. Especificación de la Simulación Interactiva
* **Lógica del Calculador CVSS (Variables JS)**:
  * `let scoreBase = 0.0;`
  * Parámetros seleccionables: `AV` (Network = 0.85, Adjacent = 0.62, Local = 0.55, Physical = 0.2), `AC` (Low = 0.77, High = 0.44), `PR` (None = 0.85, Low = 0.62, High = 0.27), `UI` (None = 0.85, Required = 0.62), `Scope` (Unchanged = 0, Changed = 1), `Conf` (High = 0.56, Low = 0.22, None = 0), `Integ` (High = 0.56, Low = 0.22, None = 0), `Avail` (High = 0.56, Low = 0.22, None = 0).
* **Flujo de Interacción**:
  * El usuario interactúa con los selectores de la calculadora en la columna derecha.
  * Al hacer clic en los parámetros del vector de ataque de **SigRed (CVE-2020-1350)**:
    * Vector de Ataque (AV) = `Network`
    * Complejidad (AC) = `Low`
    * Privilegios Requeridos (PR) = `None`
    * Interacción de Usuario (UI) = `None`
    * Alcance (Scope) = `Changed`
    * Impacto (C, I, A) = `High` en los tres.
  * La interfaz realiza el cálculo matemático y el visor digital muestra `10.0 Critical` con una animación de pulso rojo de advertencia, explicando de forma dinámica en pantalla por qué el cambio en el parámetro "Scope" permite tomar el control completo del dominio de Windows.

---

## Diapositiva 4: Protocolo ARP (RFC 826) y Estructura de Trama

### 1. Elementos de Interfaz (HTML/CSS)
* **Columna Izquierda**: Marco teórico sobre el mapeo de direcciones IP a MAC y el paradigma de confianza sin autenticación.
* **Columna Derecha**: Visor interactivo de estructura de tramas de red a nivel de campos y diagrama de topología ARP local.

### 2. Contenido Teórico en Pantalla
* **Propósito**: Mapear direcciones lógicas de Capa 3 (IPv4) a direcciones físicas de Capa 2 (MAC) en redes de difusión local.
* **Anatomía del Paquete**:
  * `HTYPE` (Hardware Type: `0x0001` para Ethernet)
  * `PTYPE` (Protocol Type: `0x0800` para IPv4)
  * `OPER` (Opcode: `1` para ARP Request / `2` para ARP Reply)
  * `SHA` (Sender Hardware Address) | `SPA` (Sender Protocol Address)
  * `THA` (Target Hardware Address) | `TPA` (Target Protocol Address)
* **Vulnerabilidad**: Protocolo sin estado (stateless) y sin autenticación. Los hosts actualizan sus tablas ARP al recibir cualquier trama ARP Reply (incluso si no enviaron una solicitud previa, proceso conocido como *Gratuitous ARP* o GARP).

### 3. Guion del Expositor (Voz y Narrativa)
> "El protocolo ARP es la pieza fundamental que permite comunicar la capa IP de red con la capa física Ethernet en un segmento local. En pantalla observamos la estructura interna de su cabecera según el RFC 826. El código de operación indica si es una solicitud o una respuesta. La debilidad existencial de ARP es que carece de memoria de transacción y no requiere contraseñas ni firmas electrónicas. Si un host recibe una trama ARP Reply, confía ciegamente en ella y actualiza su memoria caché local de inmediato. Esto nos permite simular el envenenamiento ARP."

### 4. Especificación de la Simulación Interactiva
* **Variables JS**:
  * `arpFields = { HTYPE: '0x0001', PTYPE: '0x0800', OPER: '1', SHA: '00:11:22:33:44:55', SPA: '192.168.1.10', THA: '00:00:00:00:00:00', TPA: '192.168.1.1' }`
* **Flujo de Interacción**:
  * Al pasar el cursor sobre la estructura de tramas interactiva, se ilumina el campo seleccionado y se describe su función técnica en un cuadro informativo inferior.
  * Al hacer clic en el botón `[ Enviar ARP Request ]`:
    1. Una trama con forma de sobre azul sale del Host A (`192.168.1.10`).
    2. La trama viaja al switch virtual.
    3. Al ser de difusión (THA: `FF:FF:FF:FF:FF:FF`), el switch la multiplica y la envía a todos los hosts.
    4. Los hosts no destinatarios la descartan (se muestra una equis roja en pantalla), mientras que el Gateway legítimo procesa la solicitud y devuelve una respuesta ARP Reply directa (unicast) al Host A.

---

## Diapositiva 5: Explotación L2: ARP Spoofing y MitM (Hombre en el Medio)

### 1. Elementos de Interfaz (HTML/CSS)
* **Columna Izquierda**: Teoría de la técnica de interceptación activa y suplantación de identidad en caché ARP (CVE-1999-0667).
* **Columna Derecha**: Simulador interactivo de red local con hosts móviles y tablas de caché ARP visibles en tiempo real.

### 2. Contenido Teórico en Pantalla
* **ARP Spoofing**: Envío constante de respuestas ARP falsificadas para asociar la dirección MAC del atacante con las direcciones IP del Gateway y de la víctima.
* **IP Forwarding ( net.ipv4.ip_forward=1 )**: Configuración del núcleo de Linux (RFC 1812) que instruye a la máquina atacante a reenviar de forma transparente las tramas interceptadas hacia el destino legítimo, evitando la pérdida de conexión del host víctima.
* **Impacto**: Interceptación total de credenciales, inyección de tráfico malicioso o alteración de tramas en tránsito.

### 3. Guion del Expositor (Voz y Narrativa)
> "Pasemos a la explotación práctica. En el panel interactivo tenemos una víctima, una pasarela o router y la máquina del atacante. El ataque se divide en dos fases. Primero, el atacante debe habilitar el enrutamiento interno en su núcleo para evitar bloquear la conexión de la víctima. Segundo, inicia el envío de respuestas ARP falsificadas. Noten en la simulación cómo las tablas de correspondencias físicas cambian dinámicamente. A partir de ese momento, todo el tráfico web viaja físicamente al atacante, permitiéndole extraer información confidencial antes de reenviarla."

### 4. Especificación de la Simulación Interactiva
* **Variables JS**:
  * `let ipForwardEnabled = false;`
  * `let isSpoofingActive = false;`
  * `let victimArpCache = { '192.168.1.1': '00:22:22:22:22:22' };` (MAC legítima del Router)
  * `let routerArpCache = { '192.168.1.10': '00:11:11:11:11:11' };` (MAC legítima del Cliente)
* **Flujo de Interacción**:
  * **Paso 1**: El usuario hace clic en el botón `[ Activar IP Forwarding ]` en la consola de Kali. El estado de la variable `ipForwardEnabled` cambia a `true` y el núcleo de Kali se pinta de verde.
  * **Paso 2**: El usuario hace clic en `[ Iniciar arpspoof ]`. Ráfagas de tramas rojas (falsificaciones ARP) salen de la máquina de Kali y llegan de manera continua a la víctima y al router.
  * **Efecto en las tablas**: Los cachés ARP dinámicos cambian visualmente en pantalla en tiempo real:
    * `victimArpCache['192.168.1.1']` cambia a `00:FF:FF:FF:FF:FF` (MAC de Kali).
    * `routerArpCache['192.168.1.10']` cambia a `00:FF:FF:FF:FF:FF` (MAC de Kali).
  * **Paso 3**: El usuario hace clic en `[ Enviar Petición HTTP ]`. Un sobre sale de la víctima. En lugar de ir directamente al router, se desvía al puerto del atacante. El panel muestra la contraseña capturada: `[ admin / password123 ]`. El atacante reenvía el sobre al router, manteniendo la conexión activa de la víctima.

---

## Diapositiva 6: Explotación L2: MAC Flooding e Inundación Unicast

### 1. Elementos de Interfaz (HTML/CSS)
* **Columna Izquierda**: Teoría de la saturación de memoria de switches corporativos. Tabla comparativa interactiva entre memoria CAM y TCAM.
* **Columna Derecha**: Vista interna de un switch Catalyst con indicador de capacidad de la tabla CAM y puertos lógicos activos.

### 2. Contenido Teórico en Pantalla
* **MAC Flooding**: Inundación de tramas Ethernet con direcciones MAC de origen aleatorias para saturar la capacidad de almacenamiento de la tabla CAM del switch.
* **Fail-Open (Fallo Abierto)**: Cuando la tabla CAM se llena, el switch pierde la capacidad de mapear puertos y comienza a reenviar todas las tramas entrantes por todos los puertos lógicos de la VLAN afectada (comportamiento de concentrador o hub).
* **Mapeo de Memoria**:
  * *Tabla CAM*: Búsqueda exacta binaria (`0` y `1`) para mapeo MAC-Puerto.
  * *Tabla TCAM*: Búsqueda ternaria (`0`, `1`, `X` - Comodín) para evaluar reglas de listas de acceso (ACLs) y QoS.

### 3. Guion del Expositor (Voz y Narrativa)
> "Los switches de red no transmiten los datos a todos los puertos, sino que usan la tabla CAM para saber exactamente en qué puerto físico está conectada cada dirección MAC. Pero esta memoria es limitada. Si ejecutamos una herramienta como macof, bombardeamos al switch con miles de MACs falsas por segundo. En la simulación observaremos cómo el switch se queda sin espacio en memoria y, para evitar caídas, transiciona a un estado Fail-Open. Esto convierte temporalmente al switch en un hub, enviando copias de los paquetes privados de todos los usuarios hacia el puerto del atacante."

### 4. Especificación de la Simulación Interactiva
* **Variables JS**:
  * `let camEntries = [];`
  * `let camCapacity = 100;` (Capacidad máxima simulada de 100 entradas)
  * `let switchState = 'Normal' | 'Fail-Open'`
* **Flujo de Interacción**:
  * El usuario dispone de un control de potenciómetro o barra deslizante para simular la velocidad de `macof`.
  * A medida que el usuario aumenta la barra deslizante:
    1. Cientos de esferas de colores (direcciones MAC aleatorias) se disparan desde el puerto del atacante al switch.
    2. Un indicador de barra de progreso que representa el "Llenado de Tabla CAM" sube de `5%` a `100%`.
    3. Al llegar al `100%`, el switch cambia de color de azul a amarillo parpadeante indicando: `Estado: Fail-Open`.
  * El usuario hace clic en el botón `[ Enviar datos Fa0/1 a Fa0/2 ]`. La animación muestra que la trama sale de Fa0/1, llega al switch y se copia de forma animada a **todos** los puertos físicos (Fa0/2, Fa0/3, ..., Fa0/24). El puerto del atacante captura una copia completa de la transmisión privada.

---

## Diapositiva 7: Secuestro de STP (Root Bridge Hijacking)

### 1. Elementos de Interfaz (HTML/CSS)
* **Columna Izquierda**: Explicación del funcionamiento de la elección del Root Bridge en Spanning Tree (prioridad predeterminada `32768`) y el ataque de secuestro mediante BPDUs superiores.
* **Columna Derecha**: Una topología física interactiva de 3 switches con puertos bloqueados representados por LEDs lógicos de colores (Verde = Forwarding, Naranja = Blocking).

### 2. Contenido Teórico en Pantalla
* **Prioridad STP**: La prioridad define qué switch gobierna el árbol lógico. Rango: `0` a `61440` en incrementos de `4096`. Por defecto: `32768`.
* **Mecánica del Ataque**: El atacante inyecta tramas de control de STP (**BPDU**) con prioridad `0` y una dirección MAC falsificada baja.
* **Consecuencias**:
  * Recálculo forzado de la topología STP de la organización.
  * El puerto de acceso del atacante se convierte en el Root Port, lo que redirige el flujo de datos principal de la red a través de su host de pruebas.

### 3. Guion del Expositor (Voz y Narrativa)
> "Spanning Tree Protocol asegura que no haya bucles lógicos en la red apagando puertos redundantes de forma automática. El switch con prioridad más baja de la red es elegido Root Bridge o Puente Raíz. Si un atacante conectado a un puerto de oficina común envía un paquete de control BPDU configurando una prioridad artificial de cero, todos los switches de la empresa creerán que este host es el nuevo Root Bridge. Observen en la simulación cómo el árbol de enlaces se invierte por completo, desbloqueando puertos previamente cerrados y desviando todo el tráfico de datos troncal hacia el portátil del atacante."

### 4. Especificación de la Simulación Interactiva
* **Variables JS**:
  * `let switchAPriority = 32768;` (Root Bridge legítimo)
  * `let attackerPriority = 32768;`
  * `let activeRoot = 'Switch A'`
  * `let linkStates = { AB: 'forwarding', AC: 'forwarding', BC: 'blocking' };`
* **Flujo de Interacción**:
  * El usuario dispone de un campo numérico interactivo para modificar la `attackerPriority`.
  * El usuario introduce el valor `0` (o usa un botón rápido `[ Forzar Prioridad 0 ]`) y hace clic en `[ Enviar BPDU Superior ]`.
  * **Lógica del simulador**:
    1. Se inician tramas de control en forma de ondas rojas parpadeantes desde el portátil del atacante al Switch C.
    2. Los enlaces de la topología parpadean en amarillo indicando un estado de escucha de STP (`Listening`).
    3. Tras 2 segundos de transición animada:
       * El switch de la corona de Root Bridge cambia del Switch A al Portátil del Atacante.
       * El enlace de respaldo (Switch B a Switch C) cambia de `blocking` (LED Naranja) a `forwarding` (LED Verde).
       * El enlace principal de Switch A a Switch B pasa a estado `blocking` (LED Naranja).
       * Se despliega un diagrama animado mostrando cómo el tráfico de datos fluye ahora directamente a través de Kali Linux.

---

## Diapositiva 8: VLAN Hopping: Switch Spoofing y Double Tagging

### 1. Elementos de Interfaz (HTML/CSS)
* **Columna Izquierda**: Teoría de la evasión de segmentación lógica. Cabecera del estándar 802.1Q interactiva con detalle de bits del VID y la VLAN Nativa.
* **Columna Derecha**: Esquema interactivo que muestra dos switches conectados por un enlace troncal con la VLAN 10 configurada como nativa.

### 2. Contenido Teórico en Pantalla
* **VLAN Hopping**: Técnica que permite a un host enviar tráfico a una VLAN a la que no pertenece sin usar un router.
* **Variantes de Explotación**:
  * **Switch Spoofing**: Simulación de tramas de negociación DTP (Dynamic Trunking Protocol) en modo *Dynamic Desirable* para forzar al puerto del switch a transicionar a modo troncal (*trunk*), dando acceso a todas las VLANs.
  * **Double Tagging (Doble Etiquetado)**: Envío de tramas con dos etiquetas 802.1Q. La externa coincide con la VLAN Nativa del enlace troncal (el switch local la remueve), permitiendo que la interna (VLAN destino) llegue al segmento víctima en el switch secundario.

### 3. Guion del Expositor (Voz y Narrativa)
> "La segmentación por VLAN es el estándar para separar redes lógicas. Sin embargo, puede ser vulnerada. Si el switch mantiene activado DTP en puertos de usuario, un atacante puede forzar una negociación troncal mediante Switch Spoofing. Pero si el troncal está bien configurado pero se utiliza la VLAN Nativa 10 para usuarios comunes, podemos explotar el Doble Etiquetado. Al enviar un paquete con dos etiquetas, el primer switch remueve la etiqueta externa nativa para pasar el troncal y el segundo switch lee la etiqueta interna entregando el paquete a la VLAN víctima de forma directa."

### 4. Especificación de la Simulación Interactiva
* **Variables JS**:
  * `let dtpNegotiated = false;`
  * `let trunkNativeVlan = 10;`
  * `let attackerVlan = 10;`
* **Flujo de Interacción**:
  * El usuario dispone de dos pestañas de ataque: `[ Switch Spoofing ]` y `[ Double Tagging ]`.
  * **Simulación de Switch Spoofing**:
    * Al hacer clic en `[ Enviar tramas DTP Desirable ]`, ondas lógicas salen de Kali. El puerto en el switch cambia de color de Gris (Acceso) a Amarillo/Negro (Troncal). Se despliega una tabla que muestra el estado del puerto cambiando de `Access` a `Trunking (Active)`.
  * **Simulación de Double Tagging**:
    * Al hacer clic en `[ Iniciar Doble Etiquetado ]`, un paquete con dos etiquetas (`Tag 10` externa y `Tag 20` interna) sale de la máquina de Kali.
    * Al cruzar por el switch local, se muestra cómo la etiqueta externa `Tag 10` se remueve físicamente con una animación por coincidir con la `trunkNativeVlan`.
    * El paquete viaja por la línea del enlace troncal solo con la etiqueta `Tag 20`.
    * Al llegar al segundo switch, este lee el `Tag 20` y entrega la trama directamente al servidor de la VLAN 20.

---

## Diapositiva 9: DHCP Starvation y Rogue DHCP Server

### 1. Elementos de Interfaz (HTML/CSS)
* **Columna Izquierda**: Concepto y fases del protocolo de asignación de red (DHCP DORA) y su interceptación mediante servidores no autorizados.
* **Columna Derecha**: Vista de la base de datos de IPs del servidor legítimo y flujo de tramas de red entre hosts y servidores.

### 2. Contenido Teórico en Pantalla
* **DHCP DORA**:
  * `Discover` (Cliente Broadcast)
  * `Offer` (Servidor Unicast)
  * `Request` (Cliente Broadcast)
  * `Ack` (Servidor Unicast)
* **DHCP Starvation**: Ataque volumétrico para agotar el pool de IPs del servidor legítimo falsificando MACs de origen.
* **Rogue DHCP Server**: Servidor de direccionamiento no autorizado que responde a las peticiones del cliente configurándolo con parámetros maliciosos (IP del atacante como Gateway y DNS) para lograr MITM.

### 3. Guion del Expositor (Voz y Narrativa)
> "El protocolo DHCP asigna configuraciones de red de forma dinámica mediante el intercambio de cuatro mensajes que llamamos DORA. Como DHCP carece de autenticación, el atacante puede realizar un ataque en dos fases. Primero, lanza miles de peticiones DHCP falsificando direcciones MAC para agotar todas las direcciones IP del servidor real. Segundo, levanta un servidor DHCP falso. Cuando un nuevo usuario se conecte a la red, el servidor del atacante responderá primero y le asignará su propia IP como puerta de enlace y DNS, tomando el control total de sus comunicaciones."

### 4. Especificación de la Simulación Interactiva
* **Variables JS**:
  * `let legitimatePool = ['10.10.0.5', '10.10.0.6', '10.10.0.7', '10.10.0.8'];`
  * `let rogueActive = false;`
  * `let victimConfig = { IP: '', Gateway: '', DNS: '' };`
* **Flujo de Interacción**:
  * **Paso 1**: El usuario hace clic en el botón `[ Iniciar DHCP Starvation ]`.
    * Ráfagas rápidas de tramas de origen MAC aleatorias inundan el servidor legítimo.
    * El visor de la base de datos muestra cómo las IPs del `legitimatePool` cambian a estado "Asignado" una por una en menos de 2 segundos hasta quedar en `0% disponible`.
  * **Paso 2**: El usuario hace clic en `[ Activar Rogue DHCP ]`. La máquina de Kali del atacante se pinta de rojo y activa su escucha.
  * **Paso 3**: El usuario hace clic en `[ Conectar Host Víctima ]`.
    * El host víctima emite una trama `DHCPDISCOVER`.
    * El servidor legítimo no responde por falta de IPs.
    * El servidor de Kali responde enviando una trama `DHCPOFFER` modificada.
    * Se completa la asignación. El panel del host de la víctima muestra sus parámetros configurados:
      * IP: `10.10.0.50` | Gateway: `10.10.0.99` (Atacante) | DNS: `10.10.0.99` (Atacante).
      * La línea de tráfico del usuario se redirige de forma permanente a la máquina del atacante.

---

## Diapositiva 10: Ecosistema IPv6: NDP Spoofing y Router Advertisement Hijacking

### 1. Elementos de Interfaz (HTML/CSS)
* **Columna Izquierda**: Diferencias teóricas entre IPv4 e IPv6 a nivel local. ICMPv6 tipos 133, 134, 135 y 136. SLAAC y suplantación de vecinos.
* **Columna Derecha**: Diagrama lógico de direccionamiento local IPv6 con consola de depuración de red en el host cliente.

### 2. Contenido Teórico en Pantalla
* **NDP (Neighbor Discovery Protocol)**: Protocolo IPv6 que sustituye a ARP basándose en tramas ICMPv6.
* **Mensajes NDP Clave**:
  * *Router Solicitation (RS - Tipo 133)* y *Router Advertisement (RA - Tipo 134)*.
  * *Neighbor Solicitation (NS - Tipo 135)* y *Neighbor Advertisement (NA - Tipo 136)*.
* **Ataque NDP Spoofing**: Envío de anuncios de vecino falsificados con la bandera *Override* activa para asociar la dirección IPv6 del enrutador legítimo con la MAC física de Kali.
* **Ataque RA Spoofing**: Emisión de anuncios de enrutador falsificados con una prioridad alta para obligar a los hosts a autoconfigurar su IP y puerta de enlace a través del atacante.

### 3. Guion del Expositor (Voz y Narrativa)
> "Actualmente las empresas migran a IPv6. Este protocolo no tiene ARP; en su lugar utiliza NDP con mensajes ICMPv6 para asociar direcciones lógicas con físicas. Sin embargo, sufre de los mismos problemas de seguridad. En la simulación veremos cómo un atacante puede lanzar un ataque de NDP Spoofing enviando tramas falsas Tipo 136 para suplantar la MAC del router, o anuncios Router Advertisement Tipo 134 con prioridad de enrutador alta para controlar la autoconfiguración SLAAC de las estaciones de trabajo de forma remota."

### 4. Especificación de la Simulación Interactiva
* **Variables JS**:
  * `let ndpCache = { 'fe80::1': '00:22:22:22:22:22' };` (IP del Router IPv6 asociada a su MAC legítima)
  * `let clientIpv6Address = '2001:db8:1::10';`
* **Flujo de Interacción**:
  * El usuario dispone de dos botones para probar los ataques:
  * **Ataque NDP Spoofing**:
    * Al hacer clic en `[ Enviar ICMPv6 Tipo 136 ]`, tramas rojas viajan al cliente.
    * La tabla caché de vecinos del cliente cambia dinámicamente de forma animada: la IP `fe80::1` se asocia a la MAC `00:FF:FF:FF:FF:FF` (Atacante).
  * **Ataque RA Spoofing**:
    * Al hacer clic en `[ Enviar ICMPv6 Tipo 134 ]`, tramas de anuncio de enrutador con un nuevo prefijo (`2001:db8:bad::/64`) inundan el segmento.
    * El visor del host cliente actualiza su configuración IP dinámica mostrando la autoconfiguración de la dirección IPv6 secundaria a través de la interfaz del atacante.

---

## Diapositiva 11: Terminal de Comandos en Kali Linux (Laboratorio Completo)

### 1. Elementos de Interfaz (HTML/CSS)
* **Columna Izquierda**: Guía paso a paso y explicación teórica de cada comando del laboratorio de simulación ofensiva.
* **Columna Derecha**: Ventana de consola interactiva que emula la shell Bash de Kali Linux.

### 2. Contenido Teórico en Pantalla
* **arp-scan**: Herramienta de auditoría de red que mapea direcciones IP y MAC activas enviando peticiones ARP Request en broadcast.
* **ip_forward**: Variable booleana del núcleo de Linux que habilita el reenvío de paquetes IP entre interfaces de red físicas.
* **arpspoof**: Herramienta que genera respuestas ARP falsas para envenenar cachés de hosts objetivos de forma bidireccional.
* **Wireshark / Tshark**: Analizadores de protocolos de red para interceptar e inspeccionar cabeceras y payloads en tránsito.

### 3. Guion del Expositor (Voz y Narrativa)
> "Para comprender cómo el atacante ejecuta estos ataques en la vida real, les presento una terminal de comandos interactiva de Kali Linux. Cada botón de la izquierda nos permite escribir y simular paso a paso un comando. Primero, escaneamos la subred para mapear los hosts activos. Segundo, habilitamos el reenvío de paquetes en el sistema operativo. Tercero, iniciamos el ataque arpspoof en dos consolas para realizar un envenenamiento bidireccional y asegurar el flujo de ida y vuelta. Por último, iniciamos tshark para filtrar las tramas y capturar credenciales en texto plano."

### 4. Especificación de la Simulación Interactiva
* **Lógica del Simulador de Consola**:
  * Una terminal web con fondo negro y fuente monoespaciada verde.
  * El usuario hace clic en los botones de comando de la izquierda para desencadenar las acciones en la terminal:
    * Botón `[ 1. Ejecutar arp-scan ]`: Escribe de forma automática en la terminal el comando `sudo arp-scan -I eth0 --localnet` y despliega la lista de hosts descubiertos con sus MACs asociadas.
    * Botón `[ 2. Modificar Kernel ]`: Escribe `sudo sysctl -w net.ipv4.ip_forward=1` y devuelve la confirmación del núcleo `net.ipv4.ip_forward = 1`.
    * Botón `[ 3. Ejecutar arpspoof ]`: Simula la apertura de dos terminales que ejecutan `arpspoof` de forma bidireccional y muestran el envío de respuestas ARP de suplantación.
    * Botón `[ 4. Lanzar tshark ]`: Escribe `tshark -i eth0 -Y "http.request.method == 'POST'"` e imprime credenciales capturadas en pantalla.

---

## Diapositiva 12: Mitigaciones en Cisco IOS (DHCP Snooping, DAI, Port-Security)

### 1. Elementos de Interfaz (HTML/CSS)
* **Columna Izquierda**: Marco teórico sobre el endurecimiento de Capa 2 en Cisco IOS. Explicación de los comandos de configuración de seguridad de puertos y validación ARP.
* **Columna Derecha**: Consola interactiva de switch Cisco IOS y visualizador de topología local con estados de protección de puertos físicos.

### 2. Contenido Teórico en Pantalla
* **DHCP Snooping**: Filtra tramas DHCP de servidores no autorizados configurando interfaces confiables (`trust`) y no confiables. Crea la base de datos vinculante.
* **DAI (Dynamic ARP Inspection)**: Intercepta y valida paquetes ARP entrantes contrastándolos con la base de datos de DHCP Snooping.
* **Port-Security**: Controla las MACs permitidas por puerto (`maximum`). Modalidades de aprendizaje: *Static*, *Dynamic*, *Sticky*.
* **STP Hardening**:
  * *BPDU Guard*: Apaga interfaces con PortFast activado si reciben tramas de control BPDU.
  * *Root Guard*: Evita que switches externos se elijan como Root Bridge.

### 3. Guion del Expositor (Voz y Narrativa)
> "Toda vulnerabilidad requiere una contramedida eficaz. En los switches corporativos Cisco implementamos tres niveles de seguridad. Primero, Port-Security limita el número de MACs por puerto y apaga la interfaz si hay un intento de inundación CAM. Segundo, DHCP Snooping define los puertos de los servidores legítimos como de confianza y bloquea servidores falsos en los puertos de usuario. Tercero, DAI utiliza la tabla generada por DHCP Snooping para auditar cada paquete ARP entrante. Vamos a aplicar estas configuraciones en la consola del switch y comprobar cómo bloquean instantáneamente los ataques simulados."

### 4. Especificación de la Simulación Interactiva
* **Variables JS**:
  * `let switchConfigApplied = false;`
  * `let portSecurityActive = false;`
  * `let dhcpSnoopingActive = false;`
  * `let daiActive = false;`
* **Flujo de Interacción**:
  * El usuario interactúa con la terminal de switch haciendo clic en los botones de configuración:
    * Botón `[ Configurar Port-Security ]`: Escribe los comandos en la shell del switch y cambia la variable `portSecurityActive = true`.
    * Botón `[ Configurar DHCP Snooping y DAI ]`: Escribe los comandos correspondientes y actualiza `dhcpSnoopingActive = true` y `daiActive = true`.
  * **Prueba de Resistencia**:
    * Si el usuario hace clic en `[ Re-intentar MAC Flooding ]`: El puerto del switch parpadea en naranja por un segundo y luego cambia a rojo fijo indicando `err-disabled`. La terminal del switch imprime el log de violación: `%PORT_SECURITY-2-PSECURE_VIOLATION`.
    * Si hace clic en `[ Re-intentar ARP Spoofing ]`: Las tramas rojas chocan contra los puertos del switch y se destruyen (desaparecen). El switch imprime la alerta DAI: `%SW_DAI-4-DHCP_SNOOPING_DYNDN_VIOLATION`.

---

## Diapositiva 13: Autenticación IEEE 802.1X y Asignación Dinámica de VLAN

### 1. Contenido en Pantalla (UI)
* **Columna Izquierda**: El estándar de control de acceso a nivel de puerto físico. Arquitectura AAA: Suplicante, Autenticador (NAD) y Servidor RADIUS (Cisco ISE). Comparativa interactiva de EAP-TLS frente a EAP-PEAP.
* **Columna Derecha**: Diagrama transaccional interactivo de intercambio de tramas EAPOL/RADIUS y asignación dinámica de puertos del switch.

### 2. Contenido Teórico en Pantalla
* **IEEE 802.1X**: Estándar que controla el acceso de red físico impidiendo la comunicación de tramas de datos hasta que el host se autentique.
* **AAA Architecture**:
  * *Suplicante*: Host que provee credenciales usando el protocolo de enlace EAPOL.
  * *Autenticador (NAD)*: Switch local que controla el estado lógico del puerto.
  * *Servidor de Autenticación (RADIUS)*: Valida credenciales e instruye al switch.
* **Asignación Dinámica de VLAN**: Atributos IETF enviados en el paquete `Access-Accept` (`Tunnel-Type = 13`, `Tunnel-Medium-Type = 6`, `Tunnel-Private-Group-ID = VLAN ID`).
* **Protocolos EAP**:
  * *EAP-PEAP*: Autenticación basada en contraseña corporativa. Cifrado por túnel TLS en el servidor.
  * *EAP-TLS*: Autenticación mutua obligatoria mediante certificados digitales. Nivel de seguridad absoluto.

### 3. Guion del Expositor (Voz y Narrativa)
> "El baluarte definitivo del control de accesos es el estándar 802.1X. Impide que cualquier equipo transmita datos a menos que se autentique satisfactoriamente. El switch actúa como autenticador y, mediante tramas de enlace EAPOL, envía las credenciales del cliente a un servidor RADIUS corporativo. Si la autenticación es exitosa, el servidor RADIUS devuelve directivas al switch, incluyendo el número de VLAN dinámica asignada al departamento del usuario. En la simulación veremos cómo el switch cambia dinámicamente la configuración física del puerto según el perfil del empleado."

### 4. Especificación de la Simulación Interactiva
* **Variables JS**:
  * `let connectionState = 'unauthorized' | 'authenticating' | 'authorized'`
  * `let userCredentials = { username: '', password: '' };`
  * `let targetVlan = 10;`
* **Flujo de Interacción**:
  * Un host se dibuja conectado al puerto `Fa0/5` del switch. El puerto tiene un LED gris que indica `State: Unauthorized`.
  * Se abre un formulario de autenticación interactivo en la pantalla. El usuario escribe `user_sistemas` y hace clic en `[ Enviar Credenciales ]`.
  * **Lógica del simulador**:
    1. Una animación de sobres amarillos (`EAPOL-Response/Identity`) viaja del Host al Switch.
    2. El Switch los encapsula y los envía como sobres azules (`RADIUS Access-Request`) al servidor RADIUS.
    3. El Servidor RADIUS valida las credenciales y responde enviando un sobre verde (`RADIUS Access-Accept`) con el atributo: `Tunnel-Private-Group-ID = 40` (VLAN de Sistemas).
    4. Al recibir la trama, el puerto del switch `Fa0/5` cambia dinámicamente de color gris a morado (VLAN 40) en pantalla y el LED cambia a verde indicando `State: Authorized`.

---

## Diapositiva 14: Conclusiones y Resiliencia en Redes Empresariales

### 1. Elementos de Interfaz (HTML/CSS)
* **Columna Izquierda**: Resumen académico estructurado en tarjetas de conclusiones para la exposición final.
* **Columna Derecha**: Vista del diagrama de red final completamente securizado e inmune a los ataques de Capa 2 y 3 analizados.

### 2. Contenido Teórico en Pantalla
* **Capa 2 como Eslabón Débil**: La seguridad de software perimetral (firewalls de aplicaciones externas, antivirus) es inútil si la capa física y de enlace local se diseña bajo confianza ciega.
* **Resiliencia por Diseño**: Los protocolos como ARP, STP y DHCP son inherentemente inseguros por su especificación original (RFCs tempranos). La seguridad debe añadirse de forma mandatoria mediante endurecimiento activo de infraestructura.
* **Buenas Prácticas de Ingeniería**:
  * Implementar DHCP Snooping y DAI en todas las VLANs activas de usuarios.
  * Configurar Port-Security con apagado automático en todos los puertos de oficinas.
  * Desactivar DTP (`nonegotiate`) y aislar la VLAN Nativa cambiando su identificador por defecto (VLAN 1) a un segmento sin uso.
  * Desplegar control de accesos 802.1X para eliminar puertos huérfanos sin autenticación.

### 3. Guion del Expositor (Voz y Narrativa)
> "En conclusión, hemos demostrado que la seguridad lógica de las redes empresariales se decide a nivel de infraestructura local. La ciberseguridad corporativa no depende únicamente de firewalls externos o de antivirus instalados en cada equipo. Si la Capa 2 se deja desprotegida, un atacante con acceso a un puerto físico puede subvertir la red completa interceptando todo el tráfico confidencial. Como ingenieros, es nuestra responsabilidad erradicar la confianza implícita heredada de los protocolos de los años 80 e imponer el endurecimiento de switches mediante DAI, DHCP Snooping y el estándar de autenticación 802.1X. Con esto finalizamos la exposición. Muchas gracias por su atención y quedamos atentos a sus preguntas."

### 4. Especificación de la Simulación Interactiva
* **Elemento Visual**:
  * Se muestra la topología completa de la empresa. Al hacer clic en un botón `[ Activar Escudo de Red ]`, se dibuja un domo de energía de color verde brillante que cubre todos los switches y routers.
  * Un panel digital muestra el estado de seguridad: `Infraestructura Protegida. Resiliencia L2/L3: 100%`.
  * Se habilita un botón interactivo de reinicio `[ Volver a Diapositiva 1 ]` para reiniciar la presentación.
---
