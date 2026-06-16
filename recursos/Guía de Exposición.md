# Guía de Exposición Expandida y Técnica: Seguridad y Auditoría de Redes (Capas 2 y 3)
## Guía Oficial del Expositor | Redes Informáticas II

Esta guía está estructurada para ser utilizada por **tres (3) integrantes**, dividiendo las 15 diapositivas en bloques iguales de **5 diapositivas por persona**. Para cada diapositiva, se ha ampliado el **Sustento Teórico Detallado** con explicaciones profundas bajo el capó (RFCs, estructuras de paquetes, lógica matemática), el **Flujo de Interacción en Vivo** paso a paso, y el **Guión del Expositor** detallado con analogías para que se entienda el trasfondo técnico real.

---

# División del Trabajo y Estructura de Exposición
*   **INTEGRANTE 1 (Diapositivas 1 a 5)**: Fundamentos, Enfoques de Auditoría, Clasificación CVSS v3.1, Estructura ARP (RFC 826) y Explotación de ARP Spoofing (MitM).
*   **INTEGRANTE 2 (Diapositivas 6 a 10)**: Explotación de MAC Flooding, Secuestro de STP (802.1D), VLAN Hopping (DTP & Double Tagging), DHCP Starvation / Rogue Server y Explotación en IPv6 (NDP/RA).
*   **INTEGRANTE 3 (Diapositivas 11 a 15)**: Terminal de Kali Linux, Mitigaciones Cisco IOS (Port-Security, Snooping, DAI, BPDU Guard), Autenticación IEEE 802.1X, Cuestionario de Trivia y Conclusiones de Resiliencia (Zero-Trust).

---

# PARTE I: INTEGRANTE 1 (Diapositivas 1 a 5)

## DIAPOSITIVA 01: Portada e Introducción
### Presenta: Integrante 1
#### "La seguridad en los cimientos de la infraestructura"

##### A. Sustento Teórico Detallado
*   **La Premisa de la Capa Física y de Enlace**: Tradicionalmente, la ciberseguridad se enfoca en las capas superiores del modelo OSI (Capa 7 - Aplicación, Capa 4 - Transporte), implementando Firewalls de Próxima Generación (NGFW), Web Application Firewalls (WAF) y sistemas de detección de intrusos (IDS/IPS). Sin embargo, toda la seguridad de software superior es vulnerable si los cimientos locales (Capas 2 y 3) no están protegidos.
*   **Debilidad de Diseño en Redes Locales**: Protocolos como ARP (RFC 826), STP (802.1D) y DHCP (RFC 2131) se diseñaron hace décadas para entornos cerrados y controlados. No contienen mecanismos nativos de cifrado, firma digital ni autenticación. Confían implícitamente en cualquier trama Ethernet recibida por un puerto físico.
*   **Vector de Ataque**: Un atacante interno (un empleado descontento, un visitante en la sala de juntas o un dispositivo IoT infectado) que logre conectar un equipo al switch de capa de acceso puede subvertir la topología de la red mediante la inyección de tramas maliciosas, interceptando el tráfico de la red sin pasar por los controles perimetrales de la WAN.

##### B. Flujo de Interacción en el Simulador
1.  Inicia la presentación. En el panel visual (columna derecha) se despliega una interfaz que representa la red legítima corporativa, con un flujo dinámico de tramas Ethernet circulando entre clientes y el Gateway.
2.  Muestra la terminal inferior `infra_monitor.log` en su estado inicial (`[SYS] Monitoreo activado... Tráfico legítimo detectado`).
3.  Haz clic en el botón **`Iniciar Auditoría de Red`** para avanzar formalmente a la Diapositiva 2.

##### C. Guión del Expositor (Qué decir en voz alta)
> "Buenas tardes a todos. Hoy vamos a iniciar una auditoría práctica de seguridad en las capas más bajas del modelo OSI: las Capas 2 y 3. Frecuentemente, las empresas se blindan contra ataques de internet instalando firewalls avanzados. Sin embargo, existe una debilidad crítica: la confianza ciega de los protocolos locales. Si un atacante conecta una computadora en un puerto Ethernet de la oficina o vulnera un dispositivo de red, puede subvertir por completo la infraestructura interna. A través de este portal interactivo, analizaremos cómo funcionan estas amenazas de red local y cómo podemos blindar los conmutadores lógicos utilizando directivas de seguridad corporativas."

---

## DIAPOSITIVA 02: Metodologías de Evaluación
### Presenta: Integrante 1
#### "Auditoría, Vulnerabilidades y Pentesting"

##### A. Sustento Teórico Detallado
*   **Auditoría de Cumplimiento (Compliance)**: Proceso estático y de verificación teórica. Consiste en auditar archivos de configuración (`running-config` de switches, reglas de firewall) y políticas organizacionales contra frameworks (ej. ISO 27001, PCI-DSS, CIS Controls). Su objetivo es el cumplimiento normativo.
*   **Evaluación de Vulnerabilidades (Vulnerability Assessment)**: Proceso pasivo y automatizado. Utiliza escáneres (ej. Nessus, OpenVAS) que detectan banners de servicios abiertos e identifican fallos conocidos mediante una base de datos de firmas de vulnerabilidades públicas (CVE - Common Vulnerabilities and Exposures). Reporta qué fallos existen pero **no los explota**.
*   **Pruebas de Penetración (Pentesting)**: Enfoque ofensivo y dinámico. Emula las acciones de un hacker real para explotar activamente los fallos descubiertos. Se clasifica según el nivel de conocimiento previo:
    *   *Caja Negra (Black Box)*: Cero información previa. Emula a un atacante externo.
    *   *Caja Gris (Grey Box)*: Información limitada (ej. usuario y puerto de acceso básico). Emula a un usuario interno o un atacante con acceso perimetral comprometido.
    *   *Caja Blanca (White Box)*: Acceso total al diseño, configs y contraseñas. Ideal para auditorías internas de seguridad profunda.

##### B. Flujo de Interacción en el Simulador
1.  **En la pestaña 'Auditoría'**: Activa manualmente las casillas de verificación (ej. "Desactivar servicio Telnet", "Aislar puertos de VLAN Nativa"). Observa cómo el log del visor reacciona dinámicamente marcando como exitoso (`OK`) o emitiendo alertas de incumplimiento (`ALERTA`).
2.  **En la pestaña 'Vulnerabilidades'**: Haz clic en el botón **`Lanzar Escáner Nessus`**. Observa la animación de escaneo y el listado dinámico de CVEs encontrados con sus severidades (SigRed, Log4Shell).
3.  **En la pestaña 'Pentesting'**: Haz clic en el botón **`Caja Negra`** para ver en el diagrama cómo el atacante intenta golpear el Firewall de la WAN. Luego haz clic en **`Caja Gris`** para ver cómo el objetivo cambia a la red LAN interna en el puerto Fa0/5.

##### C. Guión del Expositor (Qué decir en voz alta)
> "Para evaluar la resiliencia de nuestra red, debemos entender tres enfoques distintos pero complementarios. La Auditoría Técnica se enfoca en el cumplimiento de normas. Por ejemplo, al validar si el switch de acceso tiene deshabilitado el protocolo inseguro Telnet. La Evaluación de Vulnerabilidades, por otro lado, es automatizada. Si ejecutamos el escáner Nessus, este identificará puertos abiertos y asociará los servicios con vulnerabilidades conocidas y catalogadas, como el famoso exploit Log4Shell. Finalmente, el Pentesting va un paso más allá e intenta explotar los fallos. Al alternar en el simulador a Caja Gris, simulamos un escenario muy común en la auditoría interna: el atacante ya está conectado a un puerto de acceso de la oficina y su objetivo no es la WAN, sino escalar privilegios dentro de la red local."

---

## DIAPOSITIVA 03: Clasificación de Gravedad CVSS
### Presenta: Integrante 1
#### "La métrica cuantitativa del riesgo tecnológico"

##### A. Sustento Teórico Detallado
*   **CVSS v3.1 (Common Vulnerability Scoring System)**: Estándar abierto y global que traduce las características técnicas de una vulnerabilidad en una puntuación numérica del 0 al 10 (Bajo, Medio, Alto, Crítico).
*   **Métricas del Grupo Base**:
    *   *Vector de Ataque (AV)*: Mide el nivel de proximidad requerido por el atacante. `Network` (AV:N) es el más crítico porque el exploit se ejecuta a través de internet sin restricciones de segmento. `Adjacent` (AV:A) requiere que el atacante esté en el mismo segmento de red local (Capa 2).
    *   *Complejidad de Ataque (AC)*: Mide la dificultad técnica. `Low` (AC:L) indica que el ataque es reproducible y constante.
    *   *Privilegios Requeridos (PR)*: Nivel de autenticación necesario. `None` (PR:N) es el peor escenario (no se requieren credenciales).
    *   *Interacción del Usuario (UI)*: Indica si se requiere la acción de una víctima (ej. hacer clic en un link). `None` (UI:N) es el más grave.
    *   *Scope (Alcance - S)*: La métrica más crítica. Define si una vulnerabilidad en un componente (ej. servidor web) puede comprometer la seguridad de otros componentes lógicos o físicos fuera de su entorno de control (ej. el sistema operativo host o la red interna). Si cambia (`Changed` - S:C), la puntuación se eleva drásticamente.
    *   *Confidencialidad, Integridad y Disponibilidad (C, I, A)*: Miden el grado de impacto directo sobre los datos (alto, bajo o ninguno).

##### B. Flujo de Interacción en el Simulador
1.  Por defecto, al iniciar la diapositiva, se carga el preset de la vulnerabilidad **SigRed** (CVE-2020-1350). Señala el Score de **`10.0 Crítico`** y su vector de cadena generado: `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:C/C:H/I:H/A:H`.
2.  Haz clic en los presets de **`Log4Shell`** y **`PrintNightmare`** para ver cómo varían los parámetros y la severidad final según las métricas base.
3.  Modifica manualmente los selectores (por ejemplo, cambia el **Vector de Ataque** de `Network` a `Adjacent` o `Local`, o el **Scope** de `Changed` a `Unchanged`). Observa cómo el Score cambia dinámicamente de Crítico a Alto o Medio, y lee la explicación del análisis técnico en el cuadro inferior del simulador.

##### C. Guión del Expositor (Qué decir en voz alta)
> "Para jerarquizar el impacto de una vulnerabilidad, utilizamos el estándar CVSS v3.1. Observen la calculadora interactiva. Si evaluamos la vulnerabilidad SigRed, su severidad es un 10.0 absoluto. ¿Por qué? Analizando el vector: su explotación se realiza remotamente por red sin credenciales ni interacción del usuario. Pero el factor definitivo es el Scope o Alcance. Al estar clasificado como 'Changed', indica que un exploit exitoso no solo afecta al servicio vulnerable (en este caso, el DNS de Windows), sino que permite al atacante escapar de ese entorno y tomar control total sobre el sistema operativo servidor o propagarse lateralmente en la infraestructura."

---

## DIAPOSITIVA 04: Estructura y RFC de ARP
### Presenta: Integrante 1
#### "La resolución lógica-física y su falta de memoria"

##### A. Sustento Teórico Detallado
*   **Protocolo ARP (Address Resolution Protocol - RFC 826)**: Es el protocolo encargado de resolver direcciones lógicas de Capa 3 (IP) a direcciones físicas de Capa 2 (MAC) en redes de difusión (Broadcast) como Ethernet.
*   **Breakdown de la Trama ARP (RFC 826)**:
    *   *HTYPE (Hardware Type - 2 Bytes)*: Especifica el tipo de protocolo físico de red local. Valor: `0x0001` para Ethernet.
    *   *PTYPE (Protocol Type - 2 Bytes)*: Define el protocolo de capa superior mapeado. Valor: `0x0800` para IPv4.
    *   *HLEN (Hardware Address Length - 1 Byte)*: Longitud de la dirección física. Valor: `6` (direcciones MAC de 48 bits).
    *   *PLEN (Protocol Address Length - 1 Byte)*: Longitud de la dirección lógica. Valor: `4` (direcciones IPv4 de 32 bits).
    *   *OPER (Opcode - 2 Bytes)*: Tipo de mensaje ARP. Valor: `1` para ARP Request (difusión) y `2` para ARP Reply (unicast).
    *   *SHA y SPA (Sender MAC/IP)*: Direcciones de origen.
    *   *THA y TPA (Target MAC/IP)*: Direcciones de destino. En una solicitud (Request), la MAC destino THA se inicializa en `00:00:00:00:00:00` porque es precisamente el dato que se quiere descubrir.
*   **La Vulnerabilidad Intrínseca (Stateless)**: ARP es un protocolo sin estado. Los hosts no guardan un registro o validación de si enviaron una pregunta ARP. Si un equipo recibe un paquete ARP Reply (OPER: 2) sin haberlo solicitado, asume que es una respuesta válida (Gratuitous ARP) y actualiza de inmediato su tabla caché ARP (IP -> MAC) local.

##### B. Flujo de Interacción en el Simulador
1.  **Inspección de Bytes**: Pídele a la audiencia que observe la estructura de la trama. Haz clic en las celdas **`HTYPE`**, **`OPER`**, **`SHA`** o **`TPA`** para desplegar sus descripciones y detalles de bytes en el cuadro `#arp-field-desc`.
2.  **Ejecutar Simulación**: Haz clic en el botón **`Enviar ARP Request (Broadcast)`**.
3.  Sigue visualmente la esfera del paquete: sale de Host A (IP `10.10`), llega al Switch central, se copia a todos los puertos activos (Host B y C) en broadcast. El Host C la descarta (por discrepancia de IP), y el Host B procesa la solicitud enviando de vuelta un ARP Reply en unicast directo al Switch, el cual lo entrega de forma segura y directa a Host A.

##### C. Guión del Expositor (Qué decir en voz alta)
> "Para que dos computadoras se comuniquen en una red local, la IP no es suficiente; necesitan conocer sus direcciones físicas MAC. El RFC 826 define cómo funciona ARP. Como podemos observar al interactuar con las cabeceras de la trama, cada campo tiene un propósito específico: el Opcode u OPER define si es una solicitud o una respuesta, y los campos SHA y THA contienen las direcciones de hardware. Al ejecutar la simulación de broadcast, vemos el flujo legítimo: el Host A pregunta en broadcast '¿Quién tiene la IP del Host B?', y el Host B responde de forma directa mediante unicast. Sin embargo, ARP es un protocolo sin estado y sin autenticación. Los equipos no verifican si realmente hicieron la pregunta; simplemente guardan en su memoria cualquier respuesta que reciban, lo que abre la puerta a ataques de suplantación."

---

## DIAPOSITIVA 05: Explotación: ARP Spoofing / MitM
### Presenta: Integrante 1
#### "El secuestro invisible del canal de comunicación"

##### A. Sustento Teórico Detallado
*   **Envenenamiento de Caché ARP (ARP Poisoning)**: El atacante (con dirección MAC `00:FF:FF`) inyecta continuamente tramas ARP Reply falsas y no solicitadas a dos objetivos en el segmento local:
    *   *A la Víctima (PC)*: Enviando un ARP Reply que declara: *"La IP del Gateway 192.168.1.1 está en la MAC de Kali (00:FF:FF)"*.
    *   *Al Gateway (Router)*: Enviando un ARP Reply que declara: *"La IP de la Víctima 192.168.1.10 está en la MAC de Kali (00:FF:FF)"*.
*   **Consecuencia lógica (Man-in-the-Middle - MitM)**: Ambas víctimas actualizan sus tablas ARP locales. A partir de ese momento, cualquier paquete IP enviado entre la víctima y el exterior llega físicamente al puerto del atacante.
*   **El Rol del Reenvío de IP (IP Forwarding)**: Por defecto, un sistema operativo que recibe una trama IP que no tiene su dirección de destino la descarta. Para evitar que las víctimas pierdan conexión y descubran el ataque (DoS), el atacante habilita el reenvío de IP en su kernel ejecutando:
    `sysctl -w net.ipv4.ip_forward=1`
    Esto permite a la portátil de Kali interceptar las tramas en texto plano, registrar las contraseñas y, acto seguido, redirigir la trama al router legítimo de forma transparente.

##### B. Flujo de Interacción en el Simulador
1.  Muestra los estados iniciales de las tablas ARP de la Víctima y el Gateway. Ambos muestran que sus cachés apuntan a las MACs reales (en verde).
2.  Haz clic en el botón **`Lanzar arpspoof`**. Observa cómo los registros de caché ARP de ambos hosts camban a la dirección MAC de Kali (`00:FF:FF`) resaltada en rojo parpadeante.
3.  Haz clic en **`Enviar Web HTTP`**. Señala en la terminal de logs cómo el atacante captura la petición HTTP POST y extrae las credenciales del usuario en texto plano (`usuario=admin & pass=ClaveSegura123`).
4.  Desactiva la casilla **`IP Forwarding`** y vuelve a enviar tráfico HTTP; observa en los logs cómo el paquete se pierde y la víctima se queda sin internet, demostrando un ataque de Denegación de Servicio (DoS).
5.  Haz clic en el botón **`Reiniciar`** para detener el ataque y restaurar las cachés ARP a su estado seguro legítimo.

##### C. Guión del Expositor (Qué decir en voz alta)
> "Vamos a ver el ataque de ARP Spoofing. En el panel de simulación, las cachés ARP de la víctima y del Gateway son inicialmente correctas. Pero si hacemos clic en 'Lanzar arpspoof', el atacante empieza a inyectar tramas de respuesta falsas de forma constante. Miren las cachés: ahora ambos creen que la dirección del otro es la MAC de Kali Linux. Al presionar 'Enviar Web HTTP', la víctima inicia una sesión web. Como el tráfico pasa obligatoriamente por Kali, nuestra herramienta captura las credenciales del administrador en texto plano. Lo interesante es el IP Forwarding. Si lo apagamos, el tráfico de la víctima se cae por completo, convirtiéndose en un ataque de denegación de servicio. Al activar el reenvío, el ataque es 100% invisible para el usuario."

---

# PARTE II: INTEGRANTE 2 (Diapositivas 6 a 10)

## DIAPOSITIVA 06: Explotación: MAC Flooding
### Presenta: Integrante 2
#### "Desbordando la memoria CAM del switch Catalyst"

##### A. Sustento Teórico Detallado
*   **Tabla CAM (Content Addressable Memory)**: Memoria física de alta velocidad y acceso directo en los switches. Mapea direcciones MAC de origen a puertos físicos del switch (ej. MAC `00:11:11` está en puerto `Fa0/1`) para permitir reenvío unicast inteligente a nivel de hardware.
*   **Ataque de Inundación MAC (MAC Flooding)**: El atacante utiliza una herramienta de inyección de paquetes (como `macof`) para enviar al switch miles de tramas Ethernet falsas por segundo, cada una con una dirección MAC de origen generada aleatoriamente.
*   **Mecanismo de Falla (Fail-Open)**: La memoria de la tabla CAM del switch Catalyst es finita (frecuentemente limitada a 1000, 8000 o 16000 entradas según el modelo). Al inundarla, la memoria CAM se satura al 100%, expulsando las entradas legítimas de la red. Por diseño de contingencia y para no interrumpir la conectividad en la empresa, el switch entra en modo de falla abierta (**Fail-Open**): comienza a actuar como un HUB primitivo. Esto significa que **inunda todas las tramas unicast entrantes por todos sus puertos físicos activos** de la misma VLAN.
*   **TCAM (Ternary Content Addressable Memory)**: A diferencia de la CAM binaria (coincidencia exacta 0 y 1), la TCAM admite un estado comodín ("X" o Don't Care). Se utiliza en switches multicapa para aplicar ACLs, enrutamiento a velocidad de cable y reglas de calidad de servicio (QoS) en paralelo sin ralentizar la conmutación de tramas.

##### B. Flujo de Interacción en el Simulador
1.  Muestra la tabla CAM a la derecha (inicialmente estable con 3 entradas reales).
2.  Mueve el control deslizante **`Ataque macof`** hacia la derecha. Observa cómo la tabla CAM se llena rápidamente de MACs falsas (`Fake`) de forma giratoria.
3.  Señala el cambio de estado del Switch Catalyst: cambia a **`CAM SATURADA (Fail-Open)`** en rojo parpadeante, y las luces de los puertos del switch cambian de color gris a amarillo y rojo parpadeante.
4.  Haz clic en el botón **`Enviar Datos Privados (A -> B)`**. Observa el log del terminal: el paquete unicast legítimo, en lugar de estar aislado, es inundado por el switch y copiado al puerto `Fa0/24` del atacante, capturando la información.
5.  Haz clic en **`Reiniciar Switch`** para detener el ataque, vaciar la tabla CAM y apagar las alertas de los puertos Catalyst.

##### C. Guión del Expositor (Qué decir en voz alta)
> "Iniciamos la segunda parte de la auditoría. En la diapositiva 6 analizaremos el desbordamiento de la tabla CAM. El switch utiliza esta memoria para mapear qué MAC está en qué puerto físico. Sin embargo, si activamos el ataque 'macof', inundamos el switch con miles de MACs aleatorias. Como la tabla CAM tiene capacidad física limitada, se satura de inmediato. En este punto, por diseño de hardware, el switch Catalyst entra en modo de contingencia 'Fail-Open', comportándose como un HUB. Si el Host A envía datos privados al Host B, el switch se ve obligado a clonar la trama y enviarla por todos los puertos lógicos. De esta forma, nuestra portátil de auditoría en Fa0/24 recibe la transmisión confidencial sin necesidad de envenenar la red."

---

## DIAPOSITIVA 07: Explotación: Secuestro de STP
### Presenta: Integrante 2
#### "Root Bridge Hijacking e inyección de BPDU de control"

##### A. Sustento Teórico Detallado
*   **Protocolo STP (Spanning Tree Protocol - IEEE 802.1D)**: Protocolo activo de Capa 2 diseñado para evitar bucles de broadcast en topologías de red que contienen enlaces redundantes físicos. Apaga lógicamente los puertos redundantes (los coloca en estado *Blocking*) para crear una topología de árbol lógica libre de bucles.
*   **Elección del Root Bridge (Puente Raíz)**: Todos los switches de la red intercambian tramas de control llamadas **BPDU (Bridge Protocol Data Units)** cada 2 segundos. El switch con el menor **Bridge ID** (compuesto por: Prioridad de 16 bits + MAC del equipo de 48 bits) es elegido como la raíz del árbol lógico. La prioridad por defecto de fábrica es `32768`.
*   **Secuestro de STP (Root Bridge Hijacking)**: El atacante conecta su portátil al switch y comienza a inyectar tramas BPDU modificadas de forma continua, declarando una prioridad artificial de **`0`** (la menor posible) y una dirección MAC baja. Los switches de la red reciben estas BPDU superiores y, de acuerdo con el algoritmo 802.1D, asumen que hay un nuevo switch central en la infraestructura.
*   **Impacto en la Red**: Los conmutadores recalculan toda la topología de red. Los puertos bloqueados se activan y los enlaces que conectan hacia el atacante se declaran puertos raíz principales. Todo el tráfico que viaja entre los switches de la empresa fluye ahora a través del host del atacante, permitiendo interceptación masiva de tramas.

##### B. Flujo de Interacción en el Simulador
1.  Señala la topología física en la pantalla: SW-A es el Root Bridge legítimo (Prioridad 32768) en color azul. El enlace redundante entre SW-B y SW-C está bloqueado (línea punteada roja) para prevenir bucles de broadcast.
2.  Ingresa el valor de prioridad **`0`** en la casilla de prioridad del BPDU del atacante.
3.  Haz clic en el botón **`Inyectar BPDU`**.
4.  Observa cómo los enlaces se ponen de color amarillo indicando la fase de convergencia de Spanning Tree. Tras 2 segundos, la topología cambia: SW-C (del atacante) se convierte en el nuevo **Root Bridge (0)** con borde azul, el enlace anteriormente bloqueado se abre, y el puerto de SW-A se bloquea.
5.  **Demostración de Recuperación**: Cambia el valor de la prioridad de nuevo a **`32768`** en el input y presiona **`Inyectar BPDU`** (o haz clic en el botón **`Reiniciar`**). Observa cómo la red vuelve a entrar en convergencia y restablece de forma dinámica y automática a SW-A como el Root Bridge legítimo.

##### C. Guión del Expositor (Qué decir en voz alta)
> "El protocolo Spanning Tree evita tormentas de broadcast bloqueando enlaces redundantes. Para ello, elige un switch central o Root Bridge basado en la prioridad más baja. Miren la topología: inicialmente, el enlace inferior está bloqueado por seguridad. Pero si inyectamos una BPDU falsificada con prioridad 0, engañamos al resto de los switches. Al presionar 'Inyectar BPDU', la red entra en convergencia y se reconfigura: el host del atacante es declarado el nuevo Root Bridge central de la red. El enlace bloqueado se abre y el tráfico de interconexión se desvía a través de nuestra máquina. Lo interesante es que este ataque es dinámico: si cambiamos el valor a la prioridad original o reiniciamos el simulador, los switches detectan la pérdida del Root Bridge falso, recalculan el árbol y devuelven el control de la red al switch legítimo SW-A."

---

## DIAPOSITIVA 08: Explotación: VLAN Hopping
### Presenta: Integrante 2
#### "La evasión de la segmentación física de puertos"

##### A. Sustento Teórico Detallado
*   **Segmentación por VLAN**: Permite agrupar hosts lógicamente a nivel de puerto del switch para aislar el broadcast y el tráfico directo (ej. separar VLAN 10 de Contabilidad de la VLAN 20 de Finanzas). Para comunicarse entre VLANs, se requiere obligatoriamente pasar por un Router (Capa 3) donde existan listas de control de acceso (ACLs) o firewalls.
*   **VLAN Hopping (Salto de VLAN)**: Técnicas de evasión de seguridad para enviar paquetes directamente a otra VLAN sin pasar por el enrutador central.
*   **Método 1: Switch Spoofing**:
    *   *Funcionamiento*: Los puertos del switch suelen tener activado el protocolo **DTP (Dynamic Trunking Protocol)** para autonegociar enlaces troncales. Si un puerto está en modo *Dynamic Auto* o *Dynamic Desirable*, el atacante envía tramas DTP maliciosas fingiendo ser otro switch Catalyst.
    *   *Impacto*: El switch negocia un enlace troncal (Trunk) con el atacante. Al convertirse el puerto en Trunk, el atacante tiene acceso físico para escuchar y etiquetar tramas de cualquier VLAN configurada en la red local.
*   **Método 2: Double Tagging (Doble Etiquetado)**:
    *   *Funcionamiento*: El estándar IEEE 802.1Q añade etiquetas de 4 bytes a las tramas Ethernet para identificar su VLAN. Para optimizar el rendimiento, los switches remueven la etiqueta de la **VLAN Nativa** (usualmente VLAN 1 o 10 en enlaces troncales) y envían la trama limpia.
    *   *Mecánica del Ataque*: El atacante (conectado en la VLAN Nativa 10) envía una trama con dos etiquetas 802.1Q: una externa con la etiqueta de la VLAN Nativa (`10`) y una interna con la VLAN de la víctima (`20`). Al llegar al switch 1, este remueve la etiqueta externa (VLAN Nativa) y envía la trama por el troncal. Al llegar al switch 2, este recibe la trama con la etiqueta interna `20`, asume que procede de esa VLAN y la entrega directo al servidor víctima.

##### B. Flujo de Interacción en el Simulador
1.  **Pestaña Switch Spoofing**: Señala que el puerto Fa0/24 está en modo acceso básico. Haz clic en **`Forzar Negociación DTP`**. Observa la línea de cable del atacante encenderse en azul y cambiar a `TRUNK ACTIVO` en los logs.
2.  **Pestaña Double Tagging**: Haz clic en **`Lanzar Double Tagging`**.
3.  Sigue la animación del paquete: sale del atacante con doble etiqueta `Tag:10,20`, llega a SW-1 el cual remueve la etiqueta nativa `10`, el paquete viaja por el troncal únicamente con el `Tag:20` y llega directo al servidor víctima en la VLAN 20.

##### C. Guión del Expositor (Qué decir en voz alta)
> "Las VLANs aíslan el tráfico local para evitar accesos no autorizados. Sin embargo, un atacante puede saltarse estas barreras. Con el método Switch Spoofing, inyectamos paquetes DTP para engañar al puerto del switch Catalyst. Si este puerto está en modo de autonegociación, convertirá nuestra conexión en un enlace Trunk o troncal, dándonos acceso a todas las VLANs. Por otro lado, en Double Tagging aprovechamos la VLAN Nativa. Al enviar un paquete con dos etiquetas (VLAN 10 nativa y VLAN 20 víctima), el primer switch retira la etiqueta externa nativa y el paquete viaja por el enlace troncal con la etiqueta interna 20. El switch receptor recibe la trama, lee la etiqueta interna y la entrega directamente al servidor objetivo sin haber pasado por el firewall de la organización."

---

## DIAPOSITIVA 09: Explotación: DHCP Starvation y Rogue Server
### Presenta: Integrante 2
#### "Agotamiento e inyección de configuraciones de red maliciosas"

##### A. Sustento Teórico Detallado
*   **El Protocolo DHCP (RFC 2131)**: Protocolo que asigna dinámicamente direcciones IP, máscaras de subred, servidores DNS y la puerta de enlace predeterminada (Gateway) a los dispositivos clientes mediante un intercambio broadcast de 4 pasos sin cifrar ni autenticar: **DORA** (DHCP Discover, DHCP Offer, DHCP Request, DHCP Ack).
*   **Fase 1: DHCP Starvation (Agotamiento)**:
    *   *Vector de ataque*: El atacante inyecta miles de peticiones DHCP Discover en broadcast en la red local. En cada petición, modifica el campo `chaddr` (Client Hardware Address) del mensaje DHCP con una dirección MAC de origen falsa diferente.
    *   *Efecto*: El servidor DHCP real cree que se trata de miles de computadoras nuevas pidiendo IP y reserva una dirección única de su pool para cada solicitud. En pocos segundos, el pool de direcciones del servidor legítimo se agota a 0.
*   **Fase 2: Rogue DHCP Server (Servidor Falso)**:
    *   *Vector de ataque*: Con el servidor legítimo agotado, el atacante activa un servidor DHCP falso (Rogue) en su equipo Kali Linux.
    *   *El secuestro*: Cuando una nueva computadora legítima se conecta a la red y envía un DHCP Discover en broadcast, el único que puede responder es el servidor Rogue de Kali.
    *   *Impacto*: El atacante le asigna al cliente una dirección IP libre, pero configura la IP de Kali Linux como el **Gateway predeterminado** (Puerta de enlace) y servidor DNS. El cliente tiene conectividad de red normal, pero todas sus peticiones web hacia internet son enviadas físicamente al atacante, facilitando ataques de spoofing y phishing.

##### B. Flujo de Interacción en el Simulador
1.  Señala el panel: el Servidor DHCP Real tiene inicialmente 5 IPs libres en su pool.
2.  Haz clic en el botón **`Agotar Pool Real`**. Observa cómo el contador de IPs libres baja a 0, y el cuadro del pool cambia a color rojo parpadeante indicando `Agotado`.
3.  Haz clic en **`Habilitar Rogue DHCP`**. Observa el contenedor del atacante encenderse en rojo y cambiar a estado de escucha activo.
4.  Haz clic en **`Pedir IP (Discover)`** en la tarjeta del nuevo cliente.
5.  Observa cómo la tarjeta del cliente se actualiza y muestra en rojo la IP asignada y el Gateway de Kali (`10.10.0.99 (Rogue)`).
6.  Haz clic en el botón **`Reiniciar`** para detener el ataque y restaurar el pool del servidor real.

##### C. Guión del Expositor (Qué decir en voz alta)
> "DHCP automatiza la configuración de red mediante el intercambio broadcast 'DORA'. Si ejecutamos la primera fase del ataque, 'DHCP Starvation', inundamos la red con peticiones falsas de IP usando MACs aleatorias. El servidor legítimo reserva todas sus direcciones hasta quedarse en 0. Acto seguido, habilitamos el 'Rogue DHCP' en nuestra laptop de Kali. Cuando un nuevo usuario se conecta a la oficina y pide red, el servidor legítimo no puede responder por falta de IPs libres. El servidor falso de Kali responde primero y le asigna una IP válida, pero le inyecta la IP de Kali como su Gateway y DNS predeterminados. El usuario navegará normalmente, pero todo su tráfico de internet pasará físicamente por nuestro analizador de tramas."

---

## DIAPOSITIVA 10: Explotación en IPv6: NDP & RA
### Presenta: Integrante 2
#### "El Neighbor Discovery y la autoconfiguración insegura SLAAC"

##### A. Sustento Teórico Detallado
*   **IPv6 y el protocolo NDP (RFC 4861)**: IPv6 no utiliza el protocolo ARP. En su lugar, utiliza el protocolo NDP (Neighbor Discovery Protocol) basado en mensajes ICMPv6 para realizar la resolución de direcciones locales, descubrimiento de enrutadores y prevención de direcciones duplicadas.
*   **Mensajes Clave de NDP**:
    *   *Router Advertisement (RA - ICMPv6 Tipo 134)*: Mensaje enviado periódicamente por los routers para anunciar prefijos de red e información de enrutamiento.
    *   *Neighbor Advertisement (NA - ICMPv6 Tipo 136)*: Mensaje de respuesta que asocia una IP IPv6 local con una dirección MAC (reemplazo de ARP Reply).
*   **NDP Spoofing (Envenenamiento de Vecino)**: El atacante envía tramas falsificadas de Neighbor Advertisement (Tipo 136) asociando la dirección link-local del router legítimo (`fe80::1`) a la dirección MAC de Kali. El caché de vecinos del cliente se actualiza de forma ciega, idéntico al ARP Spoofing.
*   **Rogue Router Advertisement (RA Hijacking)**:
    *   *El mecanismo*: En IPv6, los clientes usan el mecanismo **SLAAC (Stateless Address Autoconfiguration)**. Al conectarse, reciben un paquete RA del router y configuran automáticamente su dirección IPv6 basándose en el prefijo anunciado.
    *   *El ataque*: El atacante inunda la red con mensajes RA falsificados (Tipo 134) que anuncian un prefijo malicioso y una prioridad de enrutador "Alta". El host cliente toma el anuncio falso, autoconfigura una dirección IP secundaria y establece a la IP del atacante (`fe80::99`) como su Gateway IPv6 primario.

##### B. Flujo de Interacción en el Simulador
1.  Muestra el estado original del Caché de Vecinos del cliente (`fe80::1 -> 00:22:22` real) y el Gateway del host (`fe80::1`).
2.  Haz clic en el botón **`NDP Spoofing (136)`**. Observa el caché de vecinos del cliente cambiar a la MAC de Kali en rojo parpadeante.
3.  Haz clic en el botón **`Rogue RA (134)`**. Observa cómo la caja del Gateway del host cambia a `fe80::99 (Rogue RA)` resaltado en rojo y parpadeando.
4.  Haz clic en el botón **`Reiniciar`** para limpiar la caché de vecinos del cliente y restaurar la puerta de enlace legítima IPv6.

##### C. Guión del Expositor (Qué decir en voz alta)
> "Mucha gente asume que migrar a IPv6 resuelve la seguridad de Capa 2, pero esto es un error. En IPv6 no hay ARP, pero tenemos el protocolo NDP. Al presionar el botón 'NDP Spoofing', enviamos respuestas Neighbor Advertisement falsas, envenenando el caché de vecinos de la víctima. Al hacer clic en 'Rogue RA', realizamos un secuestro de anuncios de enrutador. En IPv6, los equipos configuran su red mediante SLAAC leyendo anuncios del router. Al inyectar un RA falso con prioridad alta, obligamos al cliente a configurar su Gateway a la dirección link-local de Kali Linux. Como ven, los mismos vectores de ataque de IPv4 persisten en IPv6 de forma equivalente."

---

# PARTE III: INTEGRANTE 3 (Diapositivas 11 a 15)

## DIAPOSITIVA 11: Laboratorio Ofensivo en Kali Linux
### Presenta: Integrante 3
#### "Comandos reales del arsenal ofensivo local"

##### A. Sustento Teórico Detallado
*   **La Suite Ofensiva de Red**:
    *   `arp-scan`: Herramienta de línea de comandos que envía paquetes ARP Request de difusión a un rango local y recopila las respuestas ARP Reply para construir una tabla rápida de direcciones IP y sus correspondientes MACs físicas.
    *   `sysctl`: Utilizado en la administración de redes para modificar parámetros del kernel de Linux en caliente. Habilitar `net.ipv4.ip_forward=1` es el paso crítico para el enrutamiento de red local de Kali.
    *   `arpspoof` (parte de la suite `dsniff`): Modulo de inyección que automatiza el envío periódico de tramas ARP Reply corruptas hacia los objetivos especificados para sostener el envenenamiento en la red.
    *   `tshark`: Versión de terminal de la suite Wireshark. Utiliza la librería de captura de paquetes `libpcap` para interceptar tramas en la interfaz física. Permite aplicar expresiones de filtro de visualización en lenguaje Berkeley Packet Filter (BPF) para aislar datos sensibles en el aire.

##### B. Flujo de Interacción en el Simulador
1.  Muestra la consola de Kali Linux vacía.
2.  Haz clic en el botón **`1. sudo arp-scan`**. Observa la animación de escritura en la consola y la salida que despliega las IPs y MACs del Gateway y del PC víctima.
3.  Haz clic en **`2. sudo sysctl`** para ver el comando que habilita el reenvío IP en el kernel de Kali Linux.
4.  Haz clic en **`3. arpspoof`** para inyectar el comando de envenenamiento bidireccional en la consola.
5.  Haz clic en **`4. tshark`**. Observa la salida que simula la interceptación de una petición HTTP POST en el puerto 80 y extrae los campos de contraseña en texto plano en la shell negra.

##### C. Guión del Expositor (Qué decir en voz alta)
> "Iniciamos la tercera parte de la exposición analizando las herramientas de la terminal de Kali Linux que hacen posibles estos ataques. Primero, ejecutamos `arp-scan` en la consola para descubrir qué equipos están activos en nuestro segmento local y registrar sus MACs. Segundo, habilitamos el reenvío de paquetes IP en el kernel del sistema operativo mediante `sysctl` para evitar bloquear la conexión de las víctimas. Tercero, corremos el comando `arpspoof` indicando de forma bidireccional el objetivo y la puerta de enlace. Finalmente, iniciamos `tshark` en la interfaz de red para capturar el tráfico y, mediante filtros, extraer las contraseñas en texto plano enviadas a través del protocolo HTTP."

---

## DIAPOSITIVA 12: Mitigaciones Cisco IOS CLI
### Presenta: Integrante 3
#### "El endurecimiento activo de la configuración del switch"

##### A. Sustento Teórico Detallado
*   **Port-Security (Seguridad de Puerto)**: Directiva que limita la cantidad de direcciones MAC que pueden registrarse en una interfaz FastEthernet. Al detectar una dirección no autorizada (violación), el switch Catalyst cambia el estado del puerto a `err-disabled` (apagado lógico total). Comando:
    `switchport port-security violation shutdown`
*   **DHCP Snooping (Inspección DHCP)**: Crea una base de datos vinculante IP-MAC-Puerto en el switch. Define puertos **Confiables (Trust)** (donde está el router/servidor legítimo) y **No Confiables (Untrust)** (donde se conectan los usuarios). Si un puerto no confiable envía mensajes DHCP de tipo *Offer* o *Ack*, el switch los descarta inmediatamente.
*   **DAI (Dynamic ARP Inspection)**: Mitiga el ARP Spoofing. Utiliza la base de datos de DHCP Snooping para validar las tramas ARP. Si llega un ARP Reply en un puerto y la asociación IP-MAC de la trama no coincide con el registro seguro de DHCP Snooping, el switch descarta el paquete ARP al instante.
*   **BPDU Guard**: Diseñado para puertos de acceso final de usuario (donde no deberían conectarse switches). Si el puerto recibe cualquier BPDU de STP, el switch asume que hay una intrusión o un bucle físico y apaga el puerto inmediatamente cambiándolo a `err-disabled`.

##### B. Flujo de Interacción en el Simulador
1.  Haz clic en el botón **`Configurar Port-Security`**. Revisa los comandos Cisco IOS impresos en la consola Catalyst.
2.  Haz clic en **`Configurar DHCP Snooping y DAI`**. Observa los comandos de activación en la VLAN 10 y la declaración del puerto Fa0/24 como untrusted.
3.  Haz clic en **`Configurar STP BPDU Guard`**. Observa la activación del spanning-tree en el rango de puertos de acceso.
4.  Haz clic en **`Probar Resistencia de Red`**. Observa cómo la consola del switch Catalyst despliega alertas críticas de violación en rojo (`%PORT_SECURITY-2-PSECURE_VIOLATION`, `%SW_DAI-4-...VIOLATION`) confirmando que el switch ha bloqueado los puertos ofensivos.

##### C. Guión del Expositor (Qué decir en voz alta)
> "Para neutralizar estas amenazas, debemos configurar el switch a nivel de consola Cisco IOS. Al aplicar 'Port-Security', limitamos el puerto físico a una sola MAC; si se inyectan MACs falsas, el switch Catalyst apaga el puerto y lo coloca en estado de error desactivado. Para detener el ARP Spoofing y los servidores Rogue, habilitamos 'DHCP Snooping' y 'Dynamic ARP Inspection' en la VLAN. A partir de ese momento, el switch inspecciona cada paquete ARP comparándolo con la tabla segura de DHCP y, si hay una discrepancia, descarta la trama. Al hacer clic en 'Probar Resistencia', observamos cómo el switch IOS despliega logs de alertas de violación reales en consola, bloqueando al atacante de inmediato."

---

## DIAPOSITIVA 13: Autenticación IEEE 802.1X
### Presenta: Integrante 3
#### "La defensa AAA definitiva en la capa de acceso"

##### A. Sustento Teórico Detallado
*   **Arquitectura IEEE 802.1X**: Estándar de control de acceso de red basado en puertos. Bloquea físicamente todo el tráfico de datos en la interfaz del switch Catalyst hasta que el host demuestre credenciales corporativas correctas. Utiliza tres componentes:
    *   *Suplicante (Client)*: El software cliente instalado en el host del usuario (transmite tramas de control **EAPOL** - EAP over LAN).
    *   *Autenticador (Switch)*: El conmutador físico que abre o cierra el paso lógico de tramas.
    *   *Servidor de Autenticación*: Un servidor central RADIUS (ej. Cisco ISE) que valida las identidades contra la base de datos corporativa.
*   **Asignación Dinámica de VLAN (Dynamic VLAN)**: Una de las características avanzadas de 802.1X. Cuando el servidor RADIUS aprueba el acceso, devuelve un paquete de tipo `Access-Accept` que contiene atributos IETF adicionales:
    *   `Tunnel-Type` = `13` (VLAN)
    *   `Tunnel-Medium-Type` = `6` (802)
    *   `Tunnel-Private-Group-ID` = `"VLAN ID"` (ej. `40`)
    El switch lee estos atributos y configura dinámicamente el puerto físico del usuario en la VLAN asignada a su perfil. Si las credenciales fallan, envía un `Access-Reject` y el puerto permanece bloqueado.

##### B. Flujo de Interacción en el Simulador
1.  En la tarjeta de 'Suplicante', selecciona al usuario **`dev_sistemas`** en el menú desplegable.
2.  Haz clic en el botón **`Iniciar Autenticación (EAPOL)`**.
3.  Observa cómo el LED del puerto Fa0/5 cambia de color gris a morado y se abre lógicamente en la **`VLAN 40`**.
4.  Selecciona al usuario **`intruder`** (Intruso) e inicia la autenticación. Observa cómo el LED parpadea en color rojo y el estado del puerto cambia a **`Bloqueado`** debido al `Access-Reject`.

##### C. Guión del Expositor (Qué decir en voz alta)
> "La autenticación IEEE 802.1X es el estándar definitivo de seguridad AAA en redes corporativas. Bloquea el puerto del switch lógicamente, permitiendo únicamente tramas EAPOL de negociación. En la simulación interactiva, si seleccionamos al usuario 'dev_sistemas', el cliente envía sus credenciales. El switch las reenvía al servidor RADIUS y, al recibir un 'Access-Accept', el conmutador no solo abre el puerto, sino que lo asigna dinámicamente a la VLAN 40 asignada a Sistemas. Si un atacante o intruso intenta conectarse, las credenciales son rechazadas con un 'Access-Reject', y la interfaz física del switch permanece bloqueada a nivel lógico de datos."

---

## DIAPOSITIVA 14: Trivia de Retroalimentación
### Presenta: Integrante 3
#### "Consolidación interactiva y validación académica"

##### A. Sustento Teórico Detallado
*   Esta sección evalúa el conocimiento técnico de la audiencia mediante preguntas de opción múltiple con explicaciones dinámicas de la lógica de red.
*   *Pregunta 1*: Mitigación de Rogue DHCP -> **DHCP Snooping** (crea la tabla de vinculación segura).
*   *Pregunta 2*: MAC Flooding Fail-Open -> **Actúa como Hub** (inunda tramas por todos los puertos).
*   *Pregunta 3*: Scope Changed en CVSS -> **Crítico** (indica escalada fuera de la caja de control).
*   *Pregunta 4*: Atributo de VLAN dinámica -> **Tunnel-Private-Group-ID** (indica la etiqueta ID de la VLAN).

##### B. Flujo de Interacción en el Simulador
1.  Lee la pregunta y las opciones mostradas en el panel de trivia.
2.  Haz clic en la opción correcta. Observa cómo el botón se pone de color verde (`Correcto`), el contador de puntuación incrementa y el cuadro inferior muestra el sustento de la respuesta.
3.  Haz clic en **`Reiniciar Cuestionario`** para volver a jugar con la audiencia.

##### C. Guión del Expositor (Qué decir en voz alta)
> "Para consolidar los conceptos clave y validar la asimilación del contenido técnico, la web integra un módulo interactivo de trivia. Por ejemplo, al preguntar qué comportamiento adopta un switch ante un MAC Flooding exitoso, la respuesta correcta es que actúa como un HUB. La plataforma nos despliega la retroalimentación técnica: el switch pierde la capacidad de mapear puertos y se ve obligado a inundar las tramas unicast para evitar que la red caiga por completo en la empresa."

---

## DIAPOSITIVA 15: Conclusiones y Resiliencia
### Presenta: Integrante 3
#### "Diseño seguro bajo el modelo de Confianza Cero (Zero Trust)"

##### A. Sustento Teórico Detallado
*   **Modelo Zero-Trust (Confianza Cero)**: Filosofía moderna de seguridad de red que establece el principio de: *"Nunca confiar, siempre verificar"*. Elimina el concepto de red interna segura por el simple hecho de estar detrás del perímetro físico.
*   **Diseño Seguro de Capa 2/3**: Exige la implementación obligatoria de directivas de mitigación activas en el hardware (switches de acceso):
    *   Desactivar puertos no utilizados y asignarlos a una VLAN "muerta" (no enrutada).
    *   Modificar el identificador de la VLAN Nativa (evitar usar la VLAN 1 por defecto).
    *   Desactivar DTP en puertos de usuarios finales para evitar Switch Spoofing.
    *   Activar DAI, DHCP Snooping y Port-Security de forma global.

##### B. Flujo de Interacción en el Simulador
1.  Se muestra en el simulador final el estado de "Red vulnerable" sin protecciones activas.
2.  Haz clic en el botón **`Activar Escudo de Red (Zero Trust)`**.
3.  Observa cómo el escudo del panel visual se enciende en verde brillante, y la terminal `resilience_shield.log` imprime los logs de activación globales de DAI y Port-Security en toda la topología lógica corporativa.
4.  Haz clic en **`Reiniciar Presentación`** si deseas volver a la portada de inicio.

##### C. Guión del Expositor (Qué decir en voz alta)
> "Como conclusiones de este análisis, debemos recalcar que la Capa 2 es el cimiento de la comunicación. Implementar seguridad de aplicación es inútil si la infraestructura física local es vulnerable. Debemos desterrar el modelo de confianza implícita tradicional y migrar hacia un diseño de 'Confianza Cero' o Zero-Trust. Al hacer clic en 'Activar Escudo de Red', aplicamos un endurecimiento completo a nivel de switch. Al blindar las interfaces con directivas de seguridad como DAI, DHCP Snooping y Port-Security, logramos que la red de acceso local sea verdaderamente resiliente ante cualquier vector de ataque. Con esto concluimos nuestra presentación y abrimos el panel para sus preguntas. Muchas gracias."
