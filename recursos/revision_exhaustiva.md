# Análisis y Revisión Exhaustiva del Sílabo de Redes Informáticas II
## Tema: Pruebas de Seguridad y Auditoría de Redes

Este análisis toma como guía única y absoluta la fila del sílabo proporcionada en la imagen **[`image_6b0920.png`](file:///e:/Proyectos/Variaci%C3%B3n%20de%20Temas/exposicion_teorica/recursos/image_6b0920.png)**. A continuación, se detalla una revisión exhaustiva de cada uno de los puntos obligatorios que el maestro evaluará, contrastándolos con el material actual e identificando qué información falta para cumplir con el estándar de una clase teórica y simulada de nivel universitario.

---

## 1. Mapeo y Contraste del Sílabo

De acuerdo con el sílabo, la sesión se divide en tres bloques temáticos fundamentales:
1. **Identificación de Vulnerabilidades, Pruebas de Penetración y Auditoría de Seguridad**.
2. **Simulación de Ataques con Kali Linux (ARP Spoofing, MITM)**.
3. **Estrategias de Mitigación para Proteger la Red**.

A continuación, se analiza cada bloque.

---

## 2. Bloque 1: Auditoría, Pentesting e Identificación de Vulnerabilidades

### ¿Qué cubre el documento actual?
* Explica la diferencia teórica entre auditoría (normativa/estática), evaluación de vulnerabilidades (firmas de fallos conocidas) y pentesting (emulación ofensiva de TTPs).
* Detalla marcos como PTES, OSSTMM, OWASP y NIST 800-115.
* Explica el escaneo de puertos TCP a bajo nivel usando banderas (SYN, Connect, Xmas, Null, FIN, ACK, Idle) en Nmap.

### > [!WARNING] ¿Qué falta en este bloque? (Vacíos de Auditoría y Detección)
El sílabo exige abordar la **Identificación de vulnerabilidades**. Limitarse a Nmap (que solo detecta puertos abiertos y versiones) deja fuera los estándares de vulnerabilidad y las herramientas que un docente de Redes II incluirá en sus diapositivas:

1. **Clasificación y Estándares de Vulnerabilidades (Teoría de Gestión de Riesgos)**:
   * **CVE (Common Vulnerabilities and Exposures)**: El diccionario de fallos de seguridad conocidos.
   * **NVD (National Vulnerability Database)**: Base de datos que analiza los CVE.
   * **CVSS (Common Vulnerability Scoring System)**: El estándar para evaluar la severidad de una vulnerabilidad. Explica su métrica base (Vector de ataque, Complejidad, Privilegios, Interacción del usuario, Alcance, Confidencialidad, Integridad y Disponibilidad) que genera una puntuación del `0.0` al `10.0`.
2. **Escaneo de Vulnerabilidades Activo vs. Pasivo**:
   * **Escaneo Activo**: Uso de herramientas como **Nessus** o **OpenVAS** que envían paquetes diseñados para explotar fallas de firmas conocidas y verificar si el host es vulnerable.
   * **Escaneo Pasivo**: Escuchas de tráfico de red (ej. Wireshark o Zeek) para deducir sistemas operativos y software desactualizado sin interactuar directamente con el host.

---

## 3. Bloque 2: Simulación de Ataques con Kali Linux (ARP Spoofing y MITM)

### ¿Qué cubre el documento actual?
* La historia y la estructura de tramas del protocolo ARP (RFC 826) y el manejo de su caché en Linux/Windows.
* Explicación teórica del ARP Spoofing (MITM) y el desbordamiento de tablas CAM (MAC Flooding).
* El uso del parámetro del kernel `net.ipv4.ip_forward` en Kali Linux (RFC 1122 vs RFC 1812).

### > [!IMPORTANT] ¿Qué falta en este bloque? (La Teoría detrás de la Práctica Simulada)
El sílabo exige explícitamente: *"Realizar una simulación de ataque con Kali Linux (ARP Spoofing, MITM)"*. Para explicar la teoría detrás del simulado, **es obligatorio detallar el flujo paso a paso de comandos de Kali Linux y la física del tráfico en cada uno**:

```mermaid
sequenceDiagram
    autonumber
    actor Atacante (Kali)
    actor Víctima (Windows)
    actor Gateway (Router)
    Note over Atacante (Kali): Habilita IP Forwarding (sysctl -w net.ipv4.ip_forward=1)
    Atacante (Kali)->>Víctima (Windows): ARP Reply Falso (IP Gateway es MAC Kali)
    Atacante (Kali)->>Gateway (Router): ARP Reply Falso (IP Víctima es MAC Kali)
    Note over Víctima (Windows),Gateway (Router): Las cachés ARP quedan envenenadas
    Víctima (Windows)->>Atacante (Kali): Envía tráfico normal (creyendo que es el Gateway)
    Note over Atacante (Kali): Analiza / Registra en Wireshark / Bettercap
    Atacante (Kali)->>Gateway (Router): Reenvía el tráfico transparente
```

#### Flujo Técnico del Ataque Simulado:
1. **Fase de Descubrimiento de Red (Reconnaissance)**:
   * **Herramienta**: `arp-scan` o `fping`.
   * **Comando**: `sudo arp-scan -I eth0 --localnet`
   * **Teoría**: Envía solicitudes ARP Request a todo el segmento local para mapear direcciones MAC e IP activas y hallar a la víctima y la puerta de enlace.
2. **Habilitación de IP Forwarding (Tránsito de paquetes)**:
   * **Comando**: `sudo sysctl -w net.ipv4.ip_forward=1`
   * **Teoría**: Evita que Kali descarte el tráfico de la víctima. Si no se activa, el ataque se convierte en una Denegación de Servicio (DoS) y el cliente pierde conexión.
3. **Ejecución del Envenenamiento ARP (ARP Poisoning)**:
   * **Herramienta**: `arpspoof` (paquete `dsniff`).
   * **Comandos en dos terminales separadas (Ataque Bidireccional)**:
     * Terminal 1 (Hacia la Víctima): `sudo arpspoof -i eth0 -t <IP_VICTIMA> <IP_GATEWAY>`
     * Terminal 2 (Hacia el Gateway): `sudo arpspoof -i eth0 -t <IP_GATEWAY> <IP_VICTIMA>`
   * **Teoría**: Se envían respuestas ARP falsas continuas (*Gratuitas/Unsolicited ARP Replies*) indicando que la MAC del atacante corresponde a la IP del Gateway (para la víctima) y a la IP de la víctima (para el Gateway).
4. **Interceptación y Análisis de Datos (MITM)**:
   * **Herramientas**: `Wireshark` o `Bettercap`.
   * **Filtros Wireshark recomendados**: `http.request.method == "POST"` o `tcp.port == 80` para capturar credenciales en texto plano que viajan por protocolos inseguros.

---

## 4. Bloque 3: Técnicas de Ataque en Redes Empresariales

### ¿Qué cubre el documento actual?
* Detalla el funcionamiento de la suplantación ARP y la inundación de tablas CAM de switches (*MAC Flooding* con `macof`).

### > [!WARNING] ¿Qué falta en este bloque? (Otros Ataques Empresariales del Sílabo)
Un docente de Redes II presentará otros ataques que explotan las debilidades de conmutación y direccionamiento en redes corporativas:

1. **Ataques a DHCP (DHCP Starvation y Rogue DHCP)**:
   * **DHCP Starvation**: Uso de herramientas como `Yersinia` para enviar miles de peticiones `DHCPDISCOVER` con direcciones MAC de origen falsificadas, agotando las IPs disponibles en el servidor DHCP legítimo.
   * **Rogue DHCP Server**: Montar un servidor DHCP falso en Kali. Al dejar al servidor original sin IPs (gracias al Starvation), el servidor del atacante responde a las nuevas solicitudes asignando su propia IP como puerta de enlace y DNS, capturando todo el tráfico de internet.
2. **Salto de VLAN (VLAN Hopping)**:
   * **Switch Spoofing**: Explotación del protocolo DTP (Dynamic Trunking Protocol). El puerto del switch está por defecto en negociación dinámica; el atacante envía tramas DTP simulando ser un switch para negociar un enlace troncal (*trunk*) y acceder a todas las VLANs.
   * **Double Tagging**: Enviar una trama con dos etiquetas 802.1Q. El primer switch elimina la etiqueta externa (VLAN Nativa) y el segundo procesa la interna (VLAN de la víctima), permitiendo inyección de tráfico entre VLANs sin pasar por un router.
3. **Ataques a STP (Spanning Tree Protocol)**:
   * **Root Bridge Hijacking**: El atacante envía BPDUs (*Bridge Protocol Data Units*) con la prioridad más baja (ej. 0) para forzar una elección de STP y coronarse como el Switch Raíz de la red, obligando a que el tráfico transite por su máquina.

---

## 5. Bloque 4: Estrategias de Mitigación

### ¿Qué cubre el documento actual?
* Describe conceptualmente DHCP Snooping (puertos de confianza/no confianza).
* Describe DAI (Dynamic ARP Inspection) cruzando datos con el Snooping.
* Describe Port-Security y IPSG (IP Source Guard).
* Describe el estándar 802.1X y su integración con servidores RADIUS para asignación dinámica de VLANs.

### > [!IMPORTANT] ¿Qué falta en este bloque? (Soporte Práctico de Mitigación en Switches)
Para sustentar teóricamente la práctica, la exposición debe mostrar la traducción de estas políticas a la sintaxis del sistema operativo de red empresarial (Cisco IOS), que es lo que el maestro tiene en sus diapositivas y manuales de laboratorio:

#### Configuración Práctica en Switches Cisco IOS:

* **Mitigación de ARP Spoofing (DAI) y Rogue DHCP (Snooping)**:
  ```ios
  ! 1. Activar DHCP Snooping globalmente y en VLANs
  ip dhcp snooping
  ip dhcp snooping vlan 10,20
  
  ! 2. Activar Dynamic ARP Inspection en VLANs
  ip arp inspection vlan 10,20
  
  ! 3. Configurar puerto troncal hacia el Router/DHCP como Confiable
  interface GigabitEthernet0/1
   ip dhcp snooping trust
   ip arp inspection trust
  ```

* **Mitigación de MAC Flooding (Port-Security)**:
  ```ios
  interface FastEthernet0/1
   switchport mode access
   switchport access vlan 10
   switchport port-security
   switchport port-security maximum 2          <- Limita el número de direcciones MAC
   switchport port-security mac-address sticky   <- Aprende y graba las MACs legítimas
   switchport port-security violation shutdown   <- Apaga el puerto si se detecta macof
  ```

* **Mitigación de VLAN Hopping (DTP y VLAN Nativa)**:
  ```ios
  interface FastEthernet0/2
   switchport mode access
   switchport access vlan 20
   switchport nonegotiate                        <- Desactiva DTP para evitar Switch Spoofing
  ```

---

## 6. Conclusiones para la Exposición

> [!CAUTION]
> **Resumen del Plan de Ajuste**: 
> La imagen de tu sílabo es precisa: debéis hablar de **identificación**, **pentesting/auditoría**, **simulación con Kali (ARP/MITM)** y **mitigaciones**. 
> Si queréis "clonar" la presentación del maestro y obtener nota perfecta, vuestra exposición debe enriquecerse añadiendo:
> 1. El estándar de severidad de vulnerabilidades (**CVSS**) y bases de datos (**CVE**).
> 2. El flujo de comandos específicos de Kali (`arp-scan`, `ip_forward`, `arpspoof`, `Wireshark`).
> 3. Los ataques adicionales de infraestructura de switches (**VLAN Hopping, STP Hijacking, DHCP Starvation**).
> 4. Los comandos de configuración de red (Cisco IOS) que demuestren cómo se aplican las mitigaciones en la práctica corporativa.
