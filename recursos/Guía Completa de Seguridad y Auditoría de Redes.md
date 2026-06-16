# Guía Completa de Seguridad y Auditoría de Redes: Fundamentos Teóricos, Explotación e Infraestructura de Mitigación

---

## 1. Fundamentos Epistemológicos de la Auditoría y Pentesting de Redes

En el campo de la ciberseguridad, evaluar una infraestructura requiere metodologías claras para definir el alcance, la profundidad y los objetivos del análisis.

### 1.1 Diferenciación Conceptual de Procesos de Evaluación

* **Auditoría de Seguridad**: Es un proceso deductivo, formal y normativo. Compara el estado actual de las configuraciones y políticas de red frente a un marco de control preestablecido (como ISO/IEC 27001, COBIT, PCI-DSS o directrices corporativas internas). Se enfoca en responder: *¿Cumple la red con los estándares lógicos y físicos definidos?*
* **Evaluación de Vulnerabilidades (Vulnerability Assessment)**: Es un análisis sistemático, cuantitativo e identificativo, predominantemente automatizado. Utiliza firmas conocidas (base de datos de CVE) para descubrir puertos abiertos, servicios desactualizados y malas configuraciones en los hosts de red. Responde a la pregunta: *¿Qué fallos conocidos existen en la infraestructura?*
* **Pruebas de Penetración (Pentesting)**: Es un enfoque empírico y activo que emula las tácticas, técnicas y procedimientos (TTPs) de un adversario real. Su fin no es listar todos los fallos, sino demostrar el riesgo real encadenando múltiples vulnerabilidades para comprometer la confidencialidad, integridad y disponibilidad del sistema. Responde a: *¿Hasta dónde puede llegar un atacante con acceso a la red?*

### 1.2 Modalidades de Pentesting (Caja Negra, Gris y Blanca)

Las pruebas de penetración se clasifican según el nivel de información previa que recibe el auditor:

```
+-------------------------------------------------------------+
|                     Modalidades de Pentesting                |
+-------------------------------------------------------------+
        |                      |                       |
        v                      v                       v
  [ Caja Negra ]          [ Caja Gris ]          [ Caja Blanca ]
  Cero información       Información parcial    Acceso total
  Simula ataque externo   Simula usuario interno  Auditoría interna
```

* **Caja Negra (Black Box)**: El auditor tiene información nula sobre la topología de red, direccionamiento IP o sistemas operativos del objetivo. Simula el comportamiento de un atacante externo o un intruso físico ciego. Exige una fase intensiva de recopilación de información (OSINT y escaneo).
* **Caja Gris (Grey Box)**: El auditor recibe información limitada, como un segmento de red IP específico, credenciales de usuario con bajos privilegios o un diagrama básico de la topología. Simula la amenaza interna más común: un empleado descontento, un contratista o un atacante que ya ha vulnerado un host perimetral.
* **Caja Blanca (White Box)**: El auditor dispone de acceso total a la infraestructura (diagramas detallados, configuraciones de switches, código fuente y credenciales de administrador). Es la prueba más exhaustiva y permite realizar una auditoría de seguridad interna a fondo en el menor tiempo operativo.

### 1.3 Marcos Metodológicos en Pruebas de Penetración

| Metodología / Estándar | Enfoque Principal | Características Técnicas Clave |
| :--- | :--- | :--- |
| **PTES** (*Penetration Testing Execution Standard*) | Procesos técnicos estandarizados de extremo a extremo. | Divide el ciclo del pentesting en 7 fases: 1. Interacciones previas al compromiso, 2. Recopilación de inteligencia, 3. Modelado de amenazas, 4. Análisis de vulnerabilidades, 5. Explotación, 6. Post-explotación, 7. Reporte. |
| **OSSTMM** (*Open Source Security Testing Methodology Manual*) | Métricas científicas de la seguridad operativa. | Introduce el concepto de *análisis de canales* (físico, humano, telecomunicaciones, inalámbrico y datos) y calcula la seguridad mediante métricas cuantitativas llamadas *Ravs* (valores de seguridad operativa). |
| **OWASP** (*Open Web Application Security Project*) | Seguridad en aplicaciones web, servicios y APIs. | Aunque enfocado a software, define las directrices para auditar servicios web expuestos en la red interna a través de su Guía de Pruebas de Seguridad Web (WSTG). |
| **NIST SP 800-115** | Directrices técnicas para pruebas de seguridad. | Marco emitido por el gobierno estadounidense enfocado en la consistencia de los reportes, la trazabilidad legal y el análisis del riesgo técnico en infraestructuras críticas. |

---

## 2. Identificación y Clasificación de Vulnerabilidades (Gestión de Riesgo)

El análisis técnico de vulnerabilidades requiere clasificar y ponderar los riesgos de manera estándar para facilitar su posterior remediación.

### 2.1 Diccionarios y Bases de Datos: CVE y NVD

* **CVE (Common Vulnerabilities and Exposures)**: Glosario público de fallos de seguridad identificados en productos de software y hardware. Cada registro recibe un identificador único en formato `CVE-AAAA-NNNNN` (año de asignación y número correlativo).
* **NVD (National Vulnerability Database)**: Gestionada por el NIST, es la base de datos de vulnerabilidades del gobierno de los EE. UU. NVD toma los registros CVE, los asocia a clasificaciones de fallas de software (**CWE** - Common Weakness Enumeration) y calcula la severidad de riesgo utilizando el estándar CVSS.

### 2.2 Sistema de Puntuación de Vulnerabilidades Comunes (CVSS)

El estándar **CVSS** (actualmente en sus versiones **v3.1** y **v4.0**) calcula un índice de gravedad de `0.0` a `10.0`. Su puntuación base se desglosa en dos subgrupos métricos principales:

#### 1. Métricas de Explotabilidad
Representan las características del componente vulnerable:
* **Vector de Ataque (AV)**: El canal físico/lógico del exploit. Valores: Físico (`P`), Local (`L`), Red Adyacente/LAN (`A`), Red/Internet (`N`).
* **Complejidad del Ataque (AC)**: Dificultad técnica del ataque. Valores: Alta (`H`), Baja (`L`).
* **Privilegios Requeridos (PR)**: Credenciales previas necesarias. Valores: Ninguno (`N`), Bajos (`L`), Altos (`H`).
* **Interacción del Usuario (UI)**: Si requiere que una víctima colabore. Valores: Ninguna (`N`), Requerida (`R`).

#### 2. Métricas de Impacto
Miden las consecuencias directas sobre la información:
* **Alcance (Scope - S)**: Si la explotación del componente afecta a recursos de otra capa informática (ej. romper una máquina virtual y acceder al host). Valores: Sin cambios (`U`), Cambiado (`C`).
* **Confidencialidad (C)**, **Integridad (I)**, **Disponibilidad (A)**: Nivel de pérdida tras el ataque. Valores: Ninguno (`N`), Bajo (`L`), Alto (`H`).

La puntuación base se calcula mediante la relación matemática entre el subscore de Explotabilidad y el subscore de Impacto. Si el Alcance cambia ($S=C$), el peso de la pérdida de impacto aumenta significativamente debido al riesgo de compromiso sistémico.

### 2.3 Arquitectura del Escaneo de Vulnerabilidades: Activo vs. Pasivo

| Característica | Escaneo Activo | Escaneo Pasivo |
| :--- | :--- | :--- |
| **Mecanismo** | Envía paquetes diseñados a los puertos abiertos para interactuar con los servicios y forzar respuestas reveladoras. | Escucha y analiza el tráfico de red de forma no intrusiva mediante puertos espejo (SPAN) o TAPs de hardware. |
| **Modalidades** | **Con Credenciales (Autenticado)**: El escáner accede con un usuario (ej. SSH/SMB) para auditar configuraciones internas, parches instalados y registros del sistema operativo.<br>**Sin Credenciales (No Autenticado)**: Solo audita lo expuesto al exterior a través de la red, evaluando el sistema como lo haría un atacante externo. | Escucha pasiva continua en busca de patrones de tráfico sospechosos, versiones de software en texto claro o firmas de malware. |
| **Herramientas** | Nessus, OpenVAS (Greenbone), Qualys. | Wireshark, Zeek (Bro), Suricata (IDS). |
| **Riesgo** | Puede degradar el rendimiento del servicio o causar denegaciones de servicio en hosts legacy. | Cero riesgo de caídas en el servicio. |

---

## 3. Anatomía y Vulnerabilidad de la Capa de Enlace (L2) - Protocolo ARP

La seguridad en la Capa 2 (Enlace de Datos) es la base del diseño de redes corporativas. Tradicionalmente se asumió que todos los dispositivos conectados a un puerto físico del switch eran confiables.

### 3.1 Anatomía del Protocolo ARP (RFC 826)

El Protocolo de Resolución de Direcciones (ARP) asocia direcciones de Capa 3 (IPv4) con direcciones físicas de Capa 2 (MAC) dentro de un mismo dominio de difusión.

```
                     Estructura de la Trama ARP (EtherType: 0x0806)
                     +---------------------------------------+
                     | HTYPE (2 Bytes)   | PTYPE (2 Bytes)   |
                     +---------------------------------------+
                     | HLEN (1 Byte)     | PLEN (1 Byte)     |
                     +---------------------------------------+
                     |            OPER (2 Bytes)             |
                     +---------------------------------------+
                     |        Sender Hardware (SHA) (6B)     |
                     +---------------------------------------+
                     |        Sender Protocol (SPA) (4B)     |
                     +---------------------------------------+
                     |        Target Hardware (THA) (6B)     |
                     +---------------------------------------+
                     |        Target Protocol (TPA) (4B)     |
                     +---------------------------------------+
```

* **HTYPE (Hardware Type)**: Identifica el protocolo de red física. Para Ethernet, su valor es `0x0001`.
* **PTYPE (Protocol Type)**: Identifica el protocolo de red lógica. Para IPv4, es `0x0800`.
* **HLEN (Hardware Length)** y **PLEN (Protocol Length)**: Tamaño en bytes de las direcciones MAC e IP (`6` y `4`).
* **OPER (Operation Code)**: Indica la función del paquete. `1` para ARP Request (Broadcast) y `2` para ARP Reply (Unicast).
* **SHA / SPA**: Dirección MAC e IP del host emisor.
* **THA / TPA**: Dirección MAC e IP del host receptor de la solicitud.

### 3.2 El Mensaje "Gratuitous ARP" (GARP)
Un Gratuitous ARP es una trama ARP Reply no solicitada en la que tanto el campo de dirección IP de origen (`SPA`) como el de destino (`TPA`) contienen la misma dirección IP del host emisor.
* **Función Legítima**: Permite a un dispositivo notificar a la red local que ha cambiado su dirección MAC o detectar conflictos de direcciones IP duplicadas al encenderse.
* **Uso Ofensivo**: Dado que los hosts actualizan sus tablas ARP al recibir cualquier trama ARP Reply sin realizar comprobaciones, el atacante explota este mensaje enviando GARPs falsificados para envenenar masivamente las tablas de toda la subred sin esperar a que los hosts pregunten.

### 3.3 Máquinas de Estado y Ciclo de Vida del Caché ARP

Los sistemas operativos almacenan temporalmente las resoluciones en memoria caché para evitar difusiones (broadcast) constantes.

#### 1. Comportamiento en Linux
El núcleo utiliza una máquina de estados para evitar la inundación:
* **INCOMPLETE**: Se envió la consulta ARP y se está en espera de la respuesta.
* **REACHABLE**: Resolución confirmada. El sistema utiliza esta entrada durante un tiempo regulado por `base_reachable_time_ms` (aproximadamente entre 15 y 45 segundos de forma aleatoria).
* **STALE**: El temporizador expiró sin tráfico directo. La entrada sigue siendo utilizable, pero el kernel la marca para verificación en la próxima transmisión de datos.
* **DELAY**: Estado de espera tras enviar datos a un vecino en estado `STALE`. Si los protocolos superiores (como TCP) confirman la recepción mediante un ACK, el kernel restaura el estado a `REACHABLE` sin enviar tramas ARP.
* **PROBE**: Si no hay confirmación TCP, el kernel envía consultas ARP unicast activas para verificar el host.

#### 2. Comportamiento en Windows (RFC 4861)
En Windows, el temporizador de accesibilidad se calcula dinámicamente:

$$\text{Reachable Time} = \text{BaseReachableTime} \times \text{Random}(0.5, 1.5)$$

Por defecto, `BaseReachableTime` es 30 segundos, variando el tiempo de confianza real de forma impredecible entre 15 y 45 segundos. El atacante debe lanzar tramas falsificadas a intervalos menores (ej. cada 5 o 10 segundos) para contrarrestar esta caducidad.

### 3.4 Envenenamiento ARP (ARP Spoofing) y MitM (CVE-1999-0667)

El ARP Spoofing consiste en falsificar de forma asíncrona respuestas ARP (o mensajes GARP) para colocarse en medio de una comunicación entre dos hosts (MITM).

* **Mecánica**: El atacante envía tramas ARP Reply falsas a la víctima (asociando la IP del Gateway a la MAC de Kali) y al Gateway (asociando la IP de la víctima a la MAC de Kali).
* **Resultado**: Las cachés ARP de ambos hosts quedan envenenadas, enviando todo el tráfico de datos al atacante, quien actúa como intermediario para capturar la información sensible.

### 3.5 Inundación de Tablas CAM (MAC Flooding)

Los switches de red utilizan la **Tabla CAM (Content Addressable Memory)** para asociar direcciones MAC físicas con sus puertos correspondientes y optimizar el reenvío de tramas.

#### Comparación de Arquitectura de Memoria en Switches: CAM vs. TCAM

| Característica | Tabla CAM (Content Addressable Memory) | Tabla TCAM (Ternary Content Addressable Memory) |
| :--- | :--- | :--- |
| **Operación Lógica** | Búsqueda binaria exacta: valores de `0` y `1` (Verdadero o Falso). | Búsqueda ternaria: valores de `0`, `1` y `X` (No importa / comodín). |
| **Función en el Switch** | Almacena y busca la tabla de direcciones MAC del switch (asocia puerto físico con dirección MAC). | Almacena y evalúa reglas de listas de acceso (ACLs), políticas de QoS y tablas de enrutamiento IP a velocidad de hardware. |
| **Ataque Asociado** | **MAC Flooding**: Llenar la tabla con miles de direcciones MAC aleatorias para provocar desbordamiento. | **Agotamiento de TCAM**: Inyectar tramas con miles de combinaciones de IPs/Puertos para agotar las reglas de filtrado de ACLs. |
| **Comportamiento en Fallo** | **Fail-Open**: El switch actúa como un hub y reenvía tramas mediante inundación unicast a todos los puertos. | **Fail-Closed / Bypass**: Dependiendo de la directiva, el switch puede dejar pasar todo el tráfico sin evaluar las ACLs o bloquear el tráfico por seguridad. |

---

## 4. Protocolos Críticos de Capa 2 y sus Debilidades

Los protocolos diseñados para la gestión interna de bucles y enlaces troncales en redes locales carecen de mecanismos integrados de autenticación.

### 4.1 Spanning Tree Protocol (STP - IEEE 802.1D / 802.1w)

STP previene bucles lógicos en topologías de red que poseen enlaces físicos redundantes. Lo logra bloqueando puertos específicos para estructurar la red como un árbol lógico libre de bucles.

#### 4.1.1 Elección del Root Bridge (Puente Raíz)
El switch con el **Bridge ID (BID)** más bajo de la red se convierte en el Root Bridge. El BID se compone de:

$$\text{Bridge ID} = \text{Prioridad del Switch (2 Bytes)} + \text{Dirección MAC (6 Bytes)}$$

Por defecto, la prioridad de los switches Cisco es `32768`. Si todos los switches tienen la misma prioridad, el Root Bridge se elige por la dirección MAC más baja.

#### 4.1.2 Comparativa de Protocolos: STP vs. RSTP

| Parámetro | STP (IEEE 802.1D) | RSTP (IEEE 802.1w) |
| :--- | :--- | :--- |
| **Tiempo de Convergencia** | Lento: Entre 30 y 50 segundos para reaccionar ante una caída de enlace. | Rápido: Sub-segundo (generalmente menos de 1 segundo) gracias a un mecanismo de negociación de propuesta/acuerdo. |
| **Estados del Puerto** | 1. **Blocking** (Solo recibe BPDUs).<br>2. **Listening** (Envía/recibe BPDUs para definir la topología).<br>3. **Learning** (Construye la tabla MAC sin reenviar datos).<br>4. **Forwarding** (Envía y recibe datos de usuario).<br>5. **Disabled** (Administrativamente apagado). | Reducido a 3 estados:<br>1. **Discarding** (Combina Blocking y Listening).<br>2. **Learning** (Construye la tabla MAC).<br>3. **Forwarding** (Operación normal). |
| **Roles del Puerto** | Root Port, Designated Port, Non-Designated (Blocked) Port. | Root Port, Designated Port, Alternate Port (respaldo del Root Port), Backup Port (respaldo de puerto designado). |

#### 4.1.3 Ataque de Root Bridge Hijacking
Un atacante conectado a un puerto de acceso puede enviar paquetes de control llamados **BPDU (Bridge Protocol Data Units)** con una prioridad de switch configurada en `0` (el valor más bajo posible). 

El resto de los switches de la red interpretarán que este nuevo dispositivo es el Root Bridge legítimo y reestructurarán todos sus enlaces. Esto obliga a que el tráfico troncal de la VLAN transite a través del switch falso del atacante, exponiendo los datos a una interceptación masiva.

### 4.2 Salto de VLAN (VLAN Hopping)

El etiquetado de tramas bajo el estándar **IEEE 802.1Q** separa el tráfico de los departamentos de una corporación a nivel de enlace. Sin embargo, existen dos métodos para evadir esta restricción lógica sin pasar por las listas de control de acceso de un enrutador:

#### 4.2.1 Switch Spoofing (Suplantación de Switch)
Muchos switches tienen activado por defecto el protocolo propietario **DTP (Dynamic Trunking Protocol)** en sus puertos de acceso, negociando enlaces troncales automáticamente. Un atacante puede enviar tramas DTP falsificadas negociando un enlace troncal (*trunk*) en su puerto de acceso. Si tiene éxito, su puerto recibirá tráfico de todas las VLANs activas de la red corporativa.

#### 4.2.2 Double Tagging (Doble Etiquetado)
El estándar 802.1Q agrega un encabezado de 4 bytes a la trama Ethernet:

```
Trama 802.1Q Estructura de Etiqueta (Tag):
+-------------------------------------------------------------+
| TPID (2 Bytes: 0x8100) | TCI (2 Bytes: PCP [3b], DEI [1b], VID [12b]) |
+-------------------------------------------------------------+
```
* **VID (VLAN Identifier)**: 12 bits que definen a qué VLAN (de 0 a 4095) pertenece la trama.

El ataque de doble etiquetado funciona enviando una trama con dos etiquetas 802.1Q: la etiqueta externa configurada con el ID de la **VLAN nativa** (por defecto, VLAN 1) y la etiqueta interna con la VLAN de la víctima (ej. VLAN 10). 

Cuando el switch local recibe la trama en su puerto de acceso, remueve la etiqueta externa por coincidir con la VLAN nativa y reenvía el paquete por el enlace troncal. Al llegar al switch destino, este lee la segunda etiqueta (VLAN 10) e introduce la trama en la VLAN de la víctima. Este ataque es unidireccional.

---

## 5. Protocolos de Direccionamiento e Infraestructura (L3) - DHCP e IPv6

A nivel de direccionamiento, los atacantes pueden sabotear o suplantar los servidores que asignan parámetros de red o aprovechar la transición tecnológica a IPv6.

### 5.1 Ataques a DHCP (Dynamic Host Configuration Protocol)

#### 5.1.1 El Flujo Legítimo DHCP DORA (Puertos UDP 67/68)
El protocolo opera en modo cliente/servidor empleando los puertos UDP 67 (servidor) y UDP 68 (cliente):

```
[Cliente DHCP]                                              [Servidor DHCP]
      |                                                            |
      |------- 1. DHCPDISCOVER (UDP 68 -> UDP 67 Broadcast) ------>|
      |<------ 2. DHCPOFFER (UDP 67 -> UDP 68 Unicast) ------------|
      |------- 3. DHCPREQUEST (UDP 68 -> UDP 67 Broadcast) ------->|
      |<------ 4. DHCPACK (UDP 67 -> UDP 68 Unicast) --------------|
```

1. **DHCPDISCOVER**: El cliente emite una petición de difusión para localizar un servidor activo.
2. **DHCPOFFER**: El servidor responde reservando una dirección IP libre para el cliente.
3. **DHCPREQUEST**: El cliente responde aceptando formalmente la dirección propuesta.
4. **DHCPACK**: El servidor confirma la asignación enviando la IP, máscara de red, puerta de enlace y DNS.

#### 5.1.2 DHCP Starvation (Agotamiento del Pool)
El atacante envía ráfagas masivas de tramas `DHCPDISCOVER` falsificando direcciones MAC de origen en cada solicitud. El servidor DHCP consume todas sus direcciones IP disponibles del pool asignándolas a hosts inexistentes, dejando a los usuarios legítimos sin direccionamiento.

#### 5.1.3 Rogue DHCP Server (Servidor DHCP Falso)
Aprovechando que DHCP carece de autenticación, el atacante despliega un servidor DHCP en la red local. Al responder más rápido a las nuevas peticiones de los clientes, les asigna su propia IP como puerta de enlace y DNS, logrando interceptar todo el tráfico hacia el exterior.

### 5.2 Ataques al Ecosistema IPv6 (NDP y tramas ICMPv6)

IPv6 prescinde del protocolo ARP de la capa de enlace. En su lugar, utiliza el Protocolo de Descubrimiento de Vecinos (**NDP - Neighbor Discovery Protocol**) integrado en el protocolo ICMPv6.

#### 5.2.1 NDP Spoofing (Neighbor Advertisement Spoofing)
Equivalente funcional al ARP Spoofing en IPv4. IPv6 utiliza mensajes de solicitud de vecino (*Neighbor Solicitation* - ICMPv6 Tipo 135) y de anuncio de vecino (*Neighbor Advertisement* - ICMPv6 Tipo 136) para relacionar direcciones IPv6 con MACs. Un atacante puede enviar de manera constante anuncios de vecino falsificados para asociar la dirección IPv6 del enrutador local con la dirección MAC del atacante.

#### 5.2.2 Router Advertisement (RA) Spoofing
En IPv6, los hosts se autoconfiguran mediante el protocolo SLAAC (Stateless Address Autoconfiguration) escuchando los mensajes de Anuncio de Enrutador (*Router Advertisement* - ICMPv6 Tipo 134) enviados periódicamente por la puerta de enlace legítima. Un atacante puede enviar tramas RA falsificadas con una prioridad superior y anunciar prefijos de red IPv6 propios, controlando de esta forma el enrutamiento de red de los hosts.

---

## 6. Simulación Teórica de Pruebas de Concepto con Kali Linux

Esta sección describe de forma analítica el flujo técnico necesario para verificar la existencia de vulnerabilidades de red utilizando el entorno de pruebas de Kali Linux.

### 6.1 Estados de Puertos en Nmap

Al realizar un escaneo perimetral, Nmap clasifica las respuestas en diferentes estados teóricos:

| Estado del Puerto | Significado Teórico | Comportamiento del Host Receptor |
| :--- | :--- | :--- |
| **Open** (Abierto) | Hay una aplicación aceptando conexiones TCP o UDP en este puerto. | Responde con `SYN-ACK` (en escaneos TCP SYN) o responde al protocolo correspondiente. |
| **Closed** (Cerrado) | El puerto es accesible, pero no hay ninguna aplicación escuchando en él. | Responde con un paquete de reinicio `RST` de TCP. |
| **Filtered** (Filtrado) | Nmap no puede determinar si el puerto está abierto debido a que un firewall o filtro de paquetes bloquea las sondas. | Descarta silenciosamente los paquetes de sonda sin enviar ninguna respuesta. |
| **Unfiltered** (No Filtrado) | El puerto es accesible, pero Nmap no puede determinar si está abierto o cerrado (común en escaneos TCP ACK). | Responde con un paquete `RST` (lo que revela que el puerto no está bloqueado por firewall). |
| **Open\|Filtered** | Nmap clasifica el puerto en este estado intermedio cuando no recibe respuesta a sus sondas en escaneos UDP, Xmas, Null o FIN. | Ignora el paquete (típico de puertos abiertos que ignoran paquetes malformados según el RFC 793, o de puertos detrás de cortafuegos que los descartan). |

### 6.2 Flujo Paso a Paso de una Simulación de Ataque MitM (ARP Spoofing)

El siguiente flujo describe de manera analítica la secuencia de comandos ejecutados en Kali Linux para realizar una auditoría de interceptación de tráfico local (MitM).

```
[Escenario del Laboratorio]
IP Víctima (Windows): 192.168.1.10 | MAC: BB:BB:BB:BB
IP Gateway (Router):  192.168.1.1  | MAC: CC:CC:CC:CC
IP Atacante (Kali):   192.168.1.99 | MAC: AA:AA:AA:AA
```

#### Paso 1: Descubrimiento Activo del Segmento Local
Se envía una sonda ARP masiva en la red local para verificar las direcciones IP de la puerta de enlace y del dispositivo objetivo a auditar.
```bash
sudo arp-scan -I eth0 --localnet
```
* **Teoría**: Envía peticiones ARP Request en formato broadcast a todo el prefijo CIDR e identifica las direcciones MAC activas asociadas a cada dirección IP.

#### Paso 2: Verificación de la Tabla ARP de la Víctima (Estado Inicial)
En el host de la víctima (Windows), abrimos una consola de comandos para registrar la correspondencia IP-MAC legítima del Gateway antes del ataque:
```cmd
arp -a
```
* **Salida esperada**:
  `192.168.1.1      CC-CC-CC-CC-CC-CC      dynamic`

#### Paso 3: Modificación de la Política del Núcleo (IP Forwarding)
Por defecto, los sistemas Linux descartan tramas de red cuya dirección IP de destino no sea igual a la de sus propias interfaces físicas. Se debe indicar al kernel que actúe como un enrutador según el RFC 1812:
```bash
sudo sysctl -w net.ipv4.ip_forward=1
```
* **Teoría**: Si este parámetro no se activa, el tráfico enviado por la víctima se perderá en la máquina de Kali, causando una denegación de servicio (DoS) inmediata y alertando a la víctima.

#### Paso 4: Envenenamiento Bidireccional de Cachés ARP
Se ejecutan instancias del programa `arpspoof` en terminales independientes para envenenar de forma simultánea a ambos hosts:
* **Canal A (Hacia la Víctima)**: Indica al host objetivo que el Gateway físico se encuentra en la dirección MAC del atacante.
  ```bash
  sudo arpspoof -i eth0 -t 192.168.1.10 192.168.1.1
  ```
  * `-i eth0`: Especifica la interfaz de red local.
  * `-t 192.168.1.10`: IP de la víctima (destino del envenenamiento).
  * `192.168.1.1`: IP de la máquina que el atacante desea suplantar (el Gateway).
* **Canal B (Hacia el Gateway)**: Indica al router corporativo que el host de la víctima se encuentra en la dirección MAC del atacante.
  ```bash
  sudo arpspoof -i eth0 -t 192.168.1.1 192.168.1.10
  ```
  * **Teoría**: El envenenamiento bidireccional es obligatorio para capturar el tráfico de ida y de vuelta. Si solo se envenena a la víctima, capturaremos sus peticiones al exterior, pero las respuestas del router volverán a ella por el canal físico directo de switch, rompiendo la visibilidad de la sesión del atacante.

#### Paso 5: Verificación de la Tabla ARP de la Víctima (Estado Envenenado)
Tras iniciar el ataque, al ejecutar nuevamente `arp -a` en la máquina Windows:
```cmd
arp -a
```
* **Salida esperada (MAC de la pasarela suplantada por la de Kali)**:
  `192.168.1.1      AA-AA-AA-AA-AA-AA      dynamic`

#### Paso 6: Captura y Análisis de Credenciales en Tránsito
Con el tráfico fluyendo de forma transparente por la máquina atacante, se procede a iniciar la escucha en modo promiscuo de la interfaz `eth0` empleando filtros específicos en TShark o Wireshark para capturar tráfico HTTP en texto plano:
```bash
tshark -i eth0 -Y "http.request.method == \"POST\"" -T fields -e http.host -e http.file_data
```
* **Teoría**: Los filtros aíslan las cabeceras POST de HTTP para comprobar la transmisión de credenciales sin cifrar a nivel de aplicación corporativa.

---

## 7. Estrategias de Mitigación y Endurecimiento de Capa 2/3 (Cisco IOS)

La defensa eficaz de las vulnerabilidades locales se basa en endurecer la configuración de los switches de acceso a nivel de puerto físico.

### 7.1 Port-Security (Seguridad de Puerto)

Mitiga la saturación de tablas CAM restringiendo el número de direcciones MAC permitidas en un puerto físico de acceso.

#### Modalidades de Aprendizaje de Direcciones MAC:
1. **Static (Estática)**: El administrador de red escribe manualmente la MAC permitida en la configuración del puerto. Muy seguro, pero requiere gran esfuerzo de gestión.
2. **Dynamic (Dinámica)**: El switch aprende la primera MAC que transmite tráfico por el puerto. Se almacena únicamente en la memoria RAM y se borra al reiniciar el switch.
3. **Sticky (Persistente)**: El switch aprende dinámicamente la MAC conectada y la escribe automáticamente en el archivo de configuración activa (`running-config`). Si se guarda la configuración (`write memory`), la asociación MAC-Puerto se mantiene persistente tras los reinicios.

* **Tipos de Violación**:
  * **Protect**: Descarta los paquetes de la MAC no autorizada de forma silenciosa.
  * **Restrict**: Descarta los paquetes y genera una alerta SNMP y un registro Syslog.
  * **Shutdown** (Por defecto): Apaga de forma inmediata el puerto físico transicionando al estado `error-disabled`. Requiere intervención manual del administrador de red para reactivarse.

### 7.2 DHCP Snooping e IP Source Guard (IPSG)

* **DHCP Snooping**: Esta tecnología analiza los mensajes de control DHCP entrantes y divide los puertos lógicos del switch en dos categorías:
  * **Trusted Ports (Puertos de Confianza)**: Conectados a servidores DHCP legítimos o switches de distribución. Permiten todo tipo de tramas DHCP.
  * **Untrusted Ports (Puertos No Confiables)**: Conectados a hosts de usuario final. Si se detecta un paquete `DHCPOFFER`, `DHCPACK` o `DHCPNAK` (mensajes exclusivos de servidores DHCP) en un puerto no confiable, el switch bloquea el puerto y descarta la trama para evitar servidores no autorizados (Rogue DHCP).
  * **DHCP Snooping Binding Table**: El switch analiza los paquetes `DHCPACK` legítimos de los puertos no confiables y crea una tabla dinámica de correspondencia que asocia: `MAC del cliente - IP asignada - Puerto del switch - VLAN`.
* **IP Source Guard (IPSG)**: Aprovecha la base de datos de DHCP Snooping para evitar la suplantación de direcciones IP en la Capa 3. El switch lee el paquete IP de origen entrante en un puerto de acceso; si no coincide con la correspondencia IP-MAC registrada en la tabla de DHCP Snooping, la trama es descartada inmediatamente.

### 7.3 DAI (Dynamic ARP Inspection)

DAI es la contramedida definitiva contra el ARP Spoofing.

* **Funcionamiento**: Cuando DAI está activo en una VLAN, el switch intercepta de forma obligatoria todas las tramas ARP (tanto solicitudes como respuestas) procedentes de interfaces configuradas en modo no confiable (*untrusted*).
* El switch contrasta los campos `SHA` (Sender Hardware Address) y `SPA` (Sender Protocol Address) del paquete ARP con los registros de la base de datos de DHCP Snooping. Si hay discordancia o no existe un registro activo para ese puerto, el switch descarta la trama ARP previniendo el envenenamiento de caché de los vecinos.
* **ARP Access Control Lists (ACLs)**: En redes donde existan equipos con direcciones IP estáticas configuradas manualmente (que no generan registros en la tabla dinámica de DHCP Snooping), el administrador de red debe crear listas de acceso estáticas para definir las correspondencias válidas IP-MAC.

### 7.4 STP Hardening: BPDU Guard y Root Guard

* **BPDU Guard**: Se aplica a puertos configurados con `PortFast` (puertos de acceso conectados a hosts finales que omiten los estados intermedios de STP). Si un puerto de acceso recibe una sola trama de control BPDU (lo que indica que se ha conectado un switch no autorizado o un atacante simulando serlo), BPDU Guard apaga inmediatamente el puerto pasando a estado `error-disabled`.
* **Root Guard**: Se aplica a puertos conectados a switches secundarios legítimos fuera de nuestro control directo. Si este puerto recibe una BPDU superior (que intente coronarse como Root Bridge), Root Guard coloca el puerto en un estado de inconsistencia de raíz (`root-inconsistent`). El puerto deja de reenviar tráfico de datos hasta que el switch secundario deje de enviar BPDUs superiores.

### 7.5 VLAN Hardening: Modificación de la VLAN Nativa

Para evitar el ataque de salto de VLAN por doble etiquetado (*Double Tagging*), se deben implementar las siguientes directivas en los enlaces troncales:
1. Cambiar la VLAN nativa por defecto (VLAN 1) en todos los puertos troncales a una VLAN que no tenga hosts de usuario final asignados (ej. VLAN 999).
2. Forzar el etiquetado explícito de la VLAN nativa en tramas troncales mediante la directiva:
   $$\text{vlan dot1q tag native}$$

---

## 8. Autenticación y Control de Acceso Centralizado (AAA)

Para eliminar la debilidad de las conexiones físicas abiertas en puertos expuestos (redes tipo "plug-and-play"), se implementa el estándar de control de acceso corporativo a nivel de puerto.

### 8.1 IEEE 802.1X y EAPOL

El estándar IEEE 802.1X define el control de acceso a la red basado en puertos. Impide la comunicación de datos a través de un puerto de red físico hasta que el host se autentique satisfactoriamente.

Para la negociación inicial, el protocolo encapsula tramas EAP (Extensible Authentication Protocol) sobre la red local utilizando el estándar **EAPOL (EAP over LAN)**, permitiendo que el host cliente y el switch de acceso se comuniquen antes de tener asignada una dirección IP.

```
+---------------+           +--------------------+           +---------------------+
| Suplicante    |==========>| Autenticador (NAD) |==========>| Servidor Autentic.  |
| Host Cliente  |   EAPOL   | Switch de Acceso   |  RADIUS   | RADIUS (Cisco ISE)  |
+---------------+           +--------------------+           +---------------------+
```

#### Comparación de Métodos de Autenticación EAP:

| Característica | EAP-PEAP (Protected EAP) | EAP-TLS (EAP Transport Layer Security) |
| :--- | :--- | :--- |
| **Mecanismo de Autenticación** | Basado en contraseñas corporativas (generalmente cifrado interno vía MS-CHAPv2). | Basado en certificados digitales (tanto para el host cliente como para el servidor). |
| **Requisitos de Certificados** | Solo el servidor RADIUS requiere tener instalado un certificado SSL/TLS válido para crear un túnel seguro. | **Ambas partes** (tanto el servidor RADIUS como cada estación de trabajo cliente) requieren un certificado digital firmado por la CA corporativa. |
| **Complejidad de Despliegue** | **Baja-Media**: Muy fácil de integrar con las bases de datos de credenciales del Directorio Activo de Windows. | **Alta**: Exige contar con una infraestructura de clave pública (PKI) activa en la corporación para gestionar e instalar certificados. |
| **Nivel de Seguridad** | Alta (protegido por un túnel TLS), pero vulnerable a ataques de denegación de servicio por credenciales o phishing interno. | **Máxima**: No se puede suplantar mediante contraseñas. Bloquea de raíz el acceso de cualquier host que no tenga un certificado firmado por la CA corporativa. |

* **Asignación de VLAN Dinámica**: Cuando el suplicante supera con éxito la autenticación, el servidor RADIUS envía un mensaje de aceptación (`Access-Accept`) que contiene atributos específicos de red estipulados por la IETF:
  * `Tunnel-Type = VLAN` (Valor: `13`)
  * `Tunnel-Medium-Type = 802` (Valor: `6`)
  * `Tunnel-Private-Group-ID = VLAN ID` (Valor: p. ej., `10` o `20` según el rol de departamento del usuario en la corporación).
* Al recibir estos atributos, el switch reconfigura dinámicamente la VLAN asignada a ese puerto de acceso físico para adecuarla al perfil del empleado autenticado, aislando automáticamente a usuarios de diferentes departamentos.

### 8.2 Comparación de Protocolos AAA: RADIUS vs. TACACS+

Para la comunicación entre el switch (autenticador) y el servidor de políticas AAA, la industria utiliza dos protocolos estándar principales:

| Característica | RADIUS | TACACS+ |
| :--- | :--- | :--- |
| **Protocolo de Transporte** | UDP (Puertos `1812` para autenticación/autorización y `1813` para contabilidad). | TCP (Puerto `49`), proporcionando una comunicación orientada a la conexión y control de flujo. |
| **Cifrado del Tráfico** | Solo cifra la contraseña del usuario dentro del paquete de red; el resto del tráfico (nombres de usuario, atributos, comandos) viaja en texto plano. | Cifra de forma total el cuerpo del paquete de datos (payload), garantizando confidencialidad absoluta en la red local. |
| **Arquitectura AAA** | Combina la Autenticación y la Autorización en una única transacción lógica. | Separa estrictamente la Autenticación, Autorización y Contabilidad (AAA), permitiendo mayor granularidad de políticas. |
| **Control de Comandos CLI** | Limitado. No está optimizado para autorizar comandos individuales introducidos por administradores en la terminal del switch. | Excelente. Permite autorizar de forma centralizada cada comando individual ingresado en la consola de comandos de los switches. |
| **Estándar** | Estándar abierto publicado por la IETF. | Desarrollado originalmente por Cisco como estándar propietario. |
| **Uso Principal** | Control de acceso al medio para usuarios finales (802.1X, portales cautivos, VPNs). | Control de acceso de administración para administradores de red (consola de routers/switches). |

---

## 9. Comandos de Configuración de Defensas en Cisco IOS

A continuación, se detalla la sintaxis exacta de configuración en consola para implementar las contramedidas analizadas en un switch empresarial Cisco:

### 9.1 Configuración de DHCP Snooping y DAI
```ios
! 1. Habilitación global de DHCP Snooping
ip dhcp snooping
ip dhcp snooping vlan 10,20

! 2. Activación global de Dynamic ARP Inspection (DAI)
ip arp inspection vlan 10,20

! 3. Configuración del puerto troncal (GigabitEthernet0/1) como Confiable para ambos protocolos
interface GigabitEthernet0/1
 ip dhcp snooping trust
 ip arp inspection trust
 description ENLACE_TRONCAL_HACIA_CORE
```

### 9.2 Configuración de Port-Security
```ios
! Configuración de un puerto de acceso con limitación y apagado por violación
interface FastEthernet0/1
 switchport mode access
 switchport access vlan 10
 switchport port-security
 switchport port-security maximum 2
 switchport port-security mac-address sticky
 switchport port-security violation shutdown
 description PUERTO_USUARIO_FINAL
```

### 9.3 Configuración de STP Hardening
```ios
! Aplicación de BPDU Guard en un puerto de acceso
interface FastEthernet0/1
 spanning-tree portfast
 spanning-tree bpduguard enable

! Aplicación de Root Guard en puertos que conectan a switches secundarios
interface GigabitEthernet0/2
 spanning-tree guard root
 description CONEXION_SWITCH_SECUNDARIO
```

### 9.4 Configuración de Mitigaciones contra VLAN Hopping
```ios
! Desactivación del protocolo DTP y cambio forzado de la VLAN Nativa
interface GigabitEthernet0/1
 switchport mode trunk
 switchport trunk native vlan 999
 switchport nonegotiate
```
---
