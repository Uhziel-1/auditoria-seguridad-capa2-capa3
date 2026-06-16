# Guía de Exposición: Seguridad y Auditoría de Redes (Capas 2 y 3)
## Guía Oficial del Expositor | Redes Informáticas II

Esta guía está diseñada para estructurar tu exposición diapositiva por diapositiva. Para cada una de las 15 secciones de la presentación, encontrarás el **Sustento Teórico**, el **Flujo de Interacción** (qué botones presionar o configurar en el simulador) y el **Guión Sugerido** (qué decir en voz alta con tono profesional e ingenieril).

---

## DIAPOSITIVA 01: Portada e Introducción
### "La seguridad en los cimientos de la infraestructura"

#### 1. Sustento Teórico
*   **Concepto clave**: La seguridad perimetral tradicional (Capa 7, Firewalls, IDS/IPS externos) es inútil si la Capa 2 (Local) es comprometida.
*   **Fundamento**: Los protocolos básicos de red local (ARP, STP, DHCP, DTP) se crearon en las décadas de los 80 y 90 bajo un modelo de "confianza implícita" sin cifrado ni autenticación, lo que permite a un atacante con acceso físico o lógico al switch local subvertir todo el tráfico.

#### 2. Flujo de Interacción en Vivo
1.  Muestra la pantalla de inicio con la animación en el panel de simulación de tramas legítimas.
2.  Apunta a la terminal derecha donde dice `infra_monitor.log` y muestra el estado inicial seguro.
3.  Haz clic en el botón **`Iniciar Auditoría de Red`** para avanzar a la Diapositiva 2.

#### 3. Guión Sugerido (Qué decir)
> "Buenas tardes. Hoy vamos a analizar la seguridad desde los cimientos lógicos de la infraestructura de red. Comúnmente, las organizaciones invierten grandes sumas en firewalls de aplicación y sistemas perimetrales. Sin embargo, si un atacante accede físicamente a un puerto Ethernet local o compromete un equipo de la oficina, los protocolos de Capa 2 y 3 del modelo OSI, diseñados bajo el principio de confianza ciega, quedan totalmente vulnerables. A través de este portal interactivo, simularemos de forma empírica estos ataques lógicos y su respectiva mitigación."

---

## DIAPOSITIVA 02: Metodologías de Evaluación
### "Auditoría, Vulnerabilidades y Pentesting"

#### 1. Sustento Teórico
*   **Auditoría (Cumplimiento)**: Evaluación estática y teórica de configuraciones (ej. comprobar políticas PCI-DSS en un switch Catalyst).
*   **Evaluación de Vulnerabilidades**: Escaneo automatizado por firmas de fallos conocidos (ej. escáneres Nessus o OpenVAS) sin explotarlos físicamente.
*   **Pentesting (Caja Negra, Gris y Blanca)**: Simulación ofensiva del comportamiento de un adversario real para explotar fallos y validar el impacto real.

#### 2. Flujo de Interacción en Vivo
1.  **Pestaña Auditoría**: Activa las casillas para mostrar cómo se evalúa el cumplimiento en el switch (ej. desactivar Telnet) y cómo reacciona el log de auditoría.
2.  **Pestaña Vulnerabilidades**: Haz clic en **`Lanzar Escáner Nessus`**, espera a que carguen las firmas críticas (CVE-2020-1350, Log4Shell) y señala la base de datos de severidad.
3.  **Pestaña Pentesting**: Alterna entre **`Caja Negra`** (ataque desde el exterior sin datos) y **`Caja Gris`** (acceso local básico en puerto Fa0/5) para ver el cambio de objetivo en el diagrama.

#### 3. Guión Sugerido (Qué decir)
> "Para auditar una red, debemos comprender tres enfoques metodológicos. En primer lugar, la Auditoría Técnica, que verifica el cumplimiento de políticas estándar como PCI-DSS. En segundo lugar, las Evaluaciones de Vulnerabilidades, donde herramientas automatizadas como Nessus escanean en busca de firmas o fallos publicados en la base de datos de vulnerabilidades del NIST. Y en tercer lugar, el Pentesting, que emula a un hacker real en diferentes modalidades. Por ejemplo, en Caja Negra atacamos la WAN perimetral sin datos previos, mientras que en Caja Gris partimos con credenciales de usuario básico desde un puerto de la sala de juntas para intentar escalar privilegios lateralmente."

---

## DIAPOSITIVA 03: Clasificación de Gravedad CVSS
### "Cuantificación del Riesgo Tecnológico"

#### 1. Sustento Teórico
*   **CVSS v3.1 (Common Vulnerability Scoring System)**: Estándar de la industria para evaluar cuantitativamente la severidad de un fallo tecnológico.
*   **Métricas críticas**:
    *   **AV (Vector de Ataque)**: Network (Remoto) > Adjacent (Local) > Local > Physical.
    *   **Scope (Alcance - S)**: Si es **Changed (C)**, indica que el impacto del fallo se propaga a componentes fuera de la esfera lógica del software vulnerable (ej. romper la máquina virtual y acceder al hipervisor físico). Esto incrementa drásticamente la puntuación final.

#### 2. Flujo de Interacción en Vivo
1.  Haz clic en los botones rápidos de preset a la derecha: **`SigRed`** o **`Log4Shell`** para cargar una vulnerabilidad de severidad Crítica (10.0).
2.  Señala el vector generado (ej. `CVSS:3.1/AV:N/.../S:C`) y lee el cuadro de explicación dinámica en el simulador.
3.  Cambia manualmente **Alcance (Scope)** a `Unchanged` y observa cómo la puntuación baja de forma dinámica a niveles más moderados.

#### 3. Guión Sugerido (Qué decir)
> "Para no depender de opiniones subjetivas sobre qué tan grave es un fallo, la industria utiliza la calculadora CVSS. Al cargar una vulnerabilidad crítica como SigRed, observamos que su puntuación es un 10.0 absoluto. Esto se debe a que su vector de ataque es remoto por red, no requiere interacción del usuario y, fundamentalmente, posee un Scope cambiado. Esto significa que el atacante puede romper el servicio comprometido y extender su control al sistema operativo base o a otros segmentos de la red local corporativa."

---

## DIAPOSITIVA 04: Estructura del Protocolo ARP
### "La resolución lógica-física y su falla de origen"

#### 1. Sustento Teórico
*   **Protocolo ARP (RFC 826)**: Resuelve direcciones de Capa 3 (IP) a direcciones físicas de Capa 2 (MAC) en Ethernet.
*   **Falla de diseño**: Es **stateless** (sin estado). Un equipo no recuerda si envió una solicitud ARP. Si recibe un ARP Reply sin haberlo pedido (Gratuitous ARP), actualiza su caché ARP local ciegamente sin realizar verificaciones adicionales.

#### 2. Flujo de Interacción en Vivo
1.  Haz clic en los campos de la trama ARP en la rejilla superior (ej. **`OPER`**, **`SHA`**, **`SPA`**) para desplegar sus detalles técnicos en el cuadro de descripción.
2.  Haz clic en el botón **`Enviar ARP Request (Broadcast)`**.
3.  Observa cómo la esfera de la trama viaja al Switch, se multiplica en broadcast hacia los hosts B y C, el host C la descarta (por no coincidir su IP) y el host B responde con un ARP Reply Unicast directamente hacia el Host A.

#### 3. Guión Sugerido (Qué decir)
> "Ingresemos formalmente a la Capa de Enlace con el protocolo ARP. Como vemos en la rejilla de bytes basada en el RFC 826, ARP mapea direcciones lógicas IP con direcciones físicas MAC. El problema crítico de diseño es que ARP no tiene estado. Si realizamos un intercambio legítimo, como vemos en la simulación al enviar el Request, la petición se propaga por broadcast a toda la red local para preguntar quién tiene la IP objetivo, y el host correcto responde de forma directa. Sin embargo, si un atacante envía respuestas falsas no solicitadas, el receptor actualizará su memoria caché de inmediato. Esta debilidad da origen al ataque de ARP Spoofing."

---

## DIAPOSITIVA 05: Explotación: ARP Spoofing / MitM
### "Secuestro lógico del canal de datos"

#### 1. Sustento Teórico
*   **Man-in-the-Middle (MitM)**: El atacante (MAC `00:FF:FF`) envenena de forma constante e independiente la caché ARP de la víctima (asociando la IP del router a la MAC de Kali) y la del router (asociando la IP de la víctima a la MAC de Kali).
*   **IP Forwarding**: Para evitar que la víctima note el ataque por la pérdida de internet (Denegación de Servicio), el atacante habilita el enrutamiento interno (`net.ipv4.ip_forward=1`) para capturar y a la vez reenviar las tramas a su destino original.

#### 2. Flujo de Interacción en Vivo
1.  Señala que inicialmente las cachés ARP de la Víctima y el Gateway muestran las direcciones MAC reales (en verde).
2.  Haz clic en **`Lanzar arpspoof`**. Observa cómo las cachés ARP de ambos equipos cambian inmediatamente a la MAC de Kali en rojo (`00:FF:FF`).
3.  Haz clic en **`Enviar Web HTTP`**. Observa cómo en la terminal inferior se roban las credenciales capturadas (`usuario=admin & pass=ClaveSegura123`).
4.  Desactiva la casilla **`IP Forwarding`** y vuelve a enviar tráfico HTTP; observa en los logs cómo se genera una Denegación de Servicio (DoS).
5.  Presiona **`Reiniciar`** para restaurar la seguridad de la red.

#### 3. Guión Sugerido (Qué decir)
> "Aquí vemos el ataque de ARP Spoofing en vivo. Al presionar 'Lanzar arpspoof', el atacante suplanta bidireccionalmente las identidades lógicas. El PC de la víctima ahora cree que la MAC de Kali es el Gateway, y el Gateway cree que la MAC de Kali es la víctima. Si la víctima intenta acceder a un servicio HTTP sin cifrar, el tráfico viaja al host de Kali Linux. Al tener el 'IP Forwarding' activo, interceptamos las credenciales de administración en texto plano y redirigimos las tramas para no alertar a la víctima. Si apagamos esta opción, cortamos la comunicación por completo provocando un ataque de denegación de servicio."

---

## DIAPOSITIVA 06: Explotación: MAC Flooding
### "Desbordando la memoria CAM del switch Catalyst"

#### 1. Sustento Teórico
*   **Tabla CAM (Content Addressable Memory)**: Memoria física finita del switch que asocia direcciones MAC a puertos físicos para reenvío unicast inteligente.
*   **Fail-Open**: Cuando la tabla CAM se satura de tramas con MACs falsas aleatorias (usando herramientas como `macof`), el switch, por diseño de contingencia de hardware, empieza a actuar como un Hub primitivo, inundando todas las tramas unicast entrantes por todos sus puertos lógicos activos.
*   **TCAM (Ternary CAM)**: Memoria paralela que asocia comodines (0, 1 o "X") y se utiliza para procesar ACLs y políticas de calidad de servicio (QoS) en silicio.

#### 2. Flujo de Interacción en Vivo
1.  Muestra la tabla CAM original en la pantalla (solo tiene 3 entradas reales).
2.  Desplaza el slider **`Ataque macof`** hacia la derecha. Observa cómo se inundan miles de MACs falsas por segundo, saturando la tabla CAM.
3.  Observa que la terminal y el switch cambian a estado **`CAM SATURADA (Fail-Open)`** y las luces de los puertos parpadean en amarillo/rojo.
4.  Haz clic en **`Enviar Datos Privados (A -> B)`**. Señala en la terminal cómo el atacante en Fa0/24 recibe una copia exacta del tráfico unicast debido al comportamiento Hub del Switch.
5.  Haz clic en **`Reiniciar Switch`** para restablecer la tabla CAM a su estado limpio normal.

#### 3. Guión Sugerido (Qué decir)
> "Los switches de capa de acceso toman decisiones inteligentes de enrutamiento físico mediante su tabla CAM. Pero esta memoria de silicio es finita. Si deslizamos el slider del ataque 'macof', inundamos el switch Catalyst con tramas de origen aleatorio. Al saturarse el 100% de la capacidad de la tabla CAM, el switch entra en estado de contingencia 'Fail-Open', comportándose como un HUB. Si el Host A intenta enviar información confidencial al Host B, el conmutador inunda la trama por todos los puertos físicos. Como resultado, la portátil del atacante en Fa0/24 captura cómodamente una copia íntegra del tráfico unicast."

---

## DIAPOSITIVA 07: Explotación: Secuestro de STP
### "Buscando el Root Bridge de menor jerarquía"

#### 1. Sustento Teórico
*   **Protocolo STP (IEEE 802.1D)**: Previene bucles físicos en topologías con enlaces redundantes desactivando lógicamente las interfaces sobrantes.
*   **Root Bridge (Puente Raíz)**: Switch central de la topología lógica, elegido por poseer el menor **Bridge ID** (Prioridad + MAC). La prioridad por defecto es `32768`.
*   **Ataque**: El atacante inyecta BPDU maliciosas anunciando una prioridad superior de `0` y una MAC baja, forzando a los demás switches a recalcular la topología lógica de la red.

#### 2. Flujo de Interacción en Vivo
1.  Señala la topología en pantalla: SW-A es el Root Bridge legítimo y el enlace inferior entre SW-B y SW-C está bloqueado (cables punteados en rojo).
2.  Ingresa la prioridad `0` en la casilla y haz clic en **`Inyectar BPDU`**.
3.  Observa cómo los enlaces parpadean en amarillo durante el recálculo y finalmente se reestructuran: el atacante (SW-C) pasa a ser el Root Bridge, y el puerto de SW-A se bloquea físicamente.
4.  Para demostrar la re-convergencia: introduce una prioridad mayor o igual a `32768` en el input y presiona **`Inyectar BPDU`** de nuevo (o haz clic en el botón **`Reiniciar`**). Observa cómo la topología realiza una reconvergencia en vivo y devuelve el rol de Root Bridge legítimo a SW-A.

#### 3. Guión Sugerido (Qué decir)
> "El protocolo Spanning Tree bloquea lógicamente enlaces redundantes para evitar bucles de tormenta de broadcast. El switch con el menor ID, habitualmente con la prioridad default 32768, es elegido como Root Bridge. Si inyectamos una BPDU falsificada con prioridad 0, los switches creen que ha aparecido un switch central más prioritario en la red. Observen cómo cambia la estructura de cables: el puerto que antes estaba bloqueado se abre, y el tráfico inter-switch se redirige hacia el host del atacante, dándole el control absoluto de la topología lógica de la organización. Si cambiamos la prioridad nuevamente a un valor alto o reiniciamos el módulo, los switches vuelven a negociar y devuelven el rol al equipo real SW-A."

---

## DIAPOSITIVA 08: Explotación: VLAN Hopping
### "Violando los perímetros lógicos de segmentación"

#### 1. Sustento Teórico
*   **VLAN Hopping**: Permite evadir las fronteras de red configuradas en los switches locales para acceder a otras VLANs sin pasar por un router (donde habría firewalls y ACLs).
*   **Switch Spoofing**: El atacante inyecta paquetes **DTP (Dynamic Trunking Protocol)** de tipo *Dynamic Desirable* simulando ser un switch. Si el puerto del switch está en modo por defecto (dinámico), negocia un enlace troncal (trunk), obteniendo acceso a todas las VLANs de la organización.
*   **Double Tagging**: El atacante aprovecha que su puerto está en la **VLAN Nativa** del enlace troncal. Envía un paquete con doble etiqueta (VLAN 10 nativa externa y VLAN 20 víctima interna). El primer switch retira la etiqueta externa de la VLAN Nativa; el segundo switch recibe la trama, lee la etiqueta interna de la VLAN 20 y le entrega la trama a la víctima.

#### 2. Flujo de Interacción en Vivo
1.  **Pestaña Switch Spoofing**: Haz clic en **`Forzar Negociación DTP`**. Observa la línea de conexión cambiar a azul brillante y cómo el puerto del switch cambia su rol a `TRUNK ACTIVO`.
2.  **Pestaña Double Tagging**: Haz clic en **`Lanzar Double Tagging`**.
3.  Sigue visualmente la trama interactiva: inicia con etiquetas `10,20`, viaja por el cable, el Switch 1 remueve la etiqueta externa `10` (por ser nativa), el paquete cruza el enlace troncal solo con la etiqueta `20` y llega directo al Servidor de Finanzas en la VLAN 20.

#### 3. Guión Sugerido (Qué decir)
> "Las VLANs nos permiten aislar departamentos sensibles. Sin embargo, un atacante puede saltarse estas barreras lógicas. Con el método Switch Spoofing, inyectamos tramas DTP para simular que somos un switch Catalyst. Si el puerto del switch está en modo dinámico por defecto, este negociará un puerto troncal en el canal, dándonos acceso directo a todos los segmentos. Por otra parte, con Double Tagging inyectamos una doble etiqueta de red. El primer switch remueve la cabecera nativa y el paquete salta al segundo switch que lo entrega directo a la VLAN restringida sin haber pasado por las reglas del firewall del router."

---

## DIAPOSITIVA 09: Explotación: DHCP Starvation y Rogue Server
### "Agotamiento e inyección de configuraciones maliciosas"

#### 1. Sustento Teórico
*   **Protocolo DHCP**: Utiliza las transacciones **DORA** (Discover, Offer, Request, Ack) sobre UDP 67/68 en texto plano.
*   **DHCP Starvation (Agotamiento)**: El atacante realiza solicitudes masivas de DHCP Discover falsificando la dirección MAC de origen. Esto agota el pool de IPs disponibles del servidor real.
*   **Rogue DHCP Server**: Una vez que el servidor legítimo no tiene IPs, el atacante despliega un servidor DHCP falso (Rogue). Cuando nuevos clientes piden red, el Rogue Server les asigna su propia IP de Kali como Gateway y DNS para desviar el tráfico de internet hacia su equipo.

#### 2. Flujo de Interacción en Vivo
1.  Muestra el estado inicial donde el servidor real tiene 5 IPs libres.
2.  Haz clic en **`Agotar Pool Real`**. Observa el medidor de IPs disminuir rápidamente hasta llegar a 0 y cambiar a estado de advertencia en rojo.
3.  Haz clic en **`Habilitar Rogue DHCP`**. El contenedor de Kali cambia a estado de escucha activo.
4.  Haz clic en **`Pedir IP (Discover)`** en el cliente. Observa cómo la IP y el Gateway asignados corresponden al servidor Rogue (`10.10.0.99` de Kali) en rojo.
5.  Haz clic en **`Reiniciar`** para restaurar los pools reales de direcciones de red.

#### 3. Guión Sugerido (Qué decir)
> "En esta simulación comprometemos el direccionamiento automático DHCP. Al presionar 'Agotar Pool Real', inyectamos miles de paquetes Discover falsificados en segundos. Cada petición reserva una dirección IP en el servidor legítimo hasta agotar su pool disponible. Posteriormente, activamos el 'Rogue DHCP' en Kali. Cuando un nuevo cliente en la oficina solicita una IP por difusión, el servidor real no puede responder. Nuestro servidor Rogue responde primero asignando parámetros de red maliciosos, declarando a Kali como la puerta de enlace predeterminada. Todo el tráfico del cliente hacia el exterior pasará ahora por el equipo del atacante."

---

## DIAPOSITIVA 10: Explotación en IPv6: NDP & RA
### "Neighbor Discovery y anuncios de enrutador falsificados"

#### 1. Sustento Teórico
*   **NDP (Neighbor Discovery Protocol - RFC 4861)**: Reemplaza las funciones de ARP e IGMP en IPv6 utilizando mensajes ICMPv6.
    *   **RS (Tipo 133)**: Router Solicitation.
    *   **RA (Tipo 134)**: Router Advertisement.
    *   **NS (Tipo 135)**: Neighbor Solicitation.
    *   **NA (Tipo 136)**: Neighbor Advertisement.
*   **NDP Spoofing**: Equivalente a ARP Spoofing; inyecta mensajes NA (Tipo 136) para asociar la IP link-local del router a la MAC de Kali.
*   **RA Hijacking**: El atacante inunda mensajes RA (Tipo 134) de prioridad "Alta". Los hosts, usando **SLAAC (Stateless Address Autoconfiguration)**, autoconfiguran una IP global secundaria y declaran al atacante como su gateway predeterminado de IPv6.

#### 2. Flujo de Interacción en Vivo
1.  Señala el estado inicial del Caché de vecinos (`fe80::1 -> 00:22:22` legítimo) y el Gateway del host.
2.  Haz clic en **`NDP Spoofing (136)`**. Observa cómo la caché de vecinos del cliente cambia al Gateway falso de Kali en color rojo parpadeante.
3.  Haz clic en **`Rogue RA (134)`**. Observa cómo el Gateway asignado por SLAAC se actualiza a la IP link-local del atacante (`fe80::99`).
4.  Haz clic en **`Reiniciar`** para borrar la caché y restaurar la topología IPv6.

#### 3. Guión Sugerido (Qué decir)
> "Muchas empresas creen que apagar IPv6 es suficiente, pero si está activo y desprotegido, NDP es vulnerable. En IPv6 no existe ARP; en su lugar, se utiliza NDP basado en ICMPv6. Al hacer clic en 'NDP Spoofing', inyectamos anuncios de vecino falsificados de tipo 136, logrando envenenar la tabla local del cliente. Y con 'Rogue RA', enviamos anuncios de enrutador Tipo 134 con prioridad máxima. Los equipos cliente, mediante la autoconfiguración SLAAC, toman este anuncio falso de inmediato y asignan su Gateway IPv6 a la dirección de Kali Linux, logrando secuestrar la conectividad de última generación."

---

## DIAPOSITIVA 11: Laboratorio Ofensivo en Kali Linux
### "Ejecución práctica de comandos y captura de tramas"

#### 1. Sustento Teórico
*   **Arsenal de herramientas**:
    *   `arp-scan`: Envía solicitudes ARP en broadcast para mapear rápidamente IPs y MACs de la red.
    *   `sysctl`: Utilizado en la administración de redes para habilitar el reenvío IP a nivel de kernel de Linux.
    *   `arpspoof`: Herramienta de inyección de tramas ARP para envenenamiento de caché.
    *   `tshark`: Versión de terminal de Wireshark para capturar e inspeccionar tramas de red aplicando filtros personalizados (como capturar solo tráfico HTTP POST).

#### 2. Flujo de Interacción en Vivo
1.  Haz clic en el botón de comandos **`1. sudo arp-scan`**. Observa el efecto de escritura en el prompt de la terminal y su correspondiente salida del mapeo de IPs locales.
2.  Haz clic secuencialmente en **`2. sudo sysctl`** (habilita IP forwarding), **`3. arpspoof`** (lanza la inyección de tramas) y **`4. tshark`** (inicia la captura de credenciales).
3.  Observa cómo en la pantalla de la terminal se despliega paso a paso el resultado interactivo de la shell de Kali Linux.

#### 3. Guión Sugerido (Qué decir)
> "En esta sección emulamos una shell real de Kali Linux para demostrar cómo el auditor ejecuta el ataque paso a paso. Primero, realizamos un reconocimiento pasivo de red con `arp-scan` para listar todos los hosts y sus MACs. Segundo, habilitamos el reenvío de paquetes en el kernel del sistema para no cortar la conectividad de la víctima. Tercero, iniciamos el envenenamiento bidireccional indicando la IP de la víctima y la IP del gateway a la herramienta `arpspoof`. Por último, abrimos un analizador de tráfico de línea de comandos como `tshark` para capturar únicamente las peticiones HTTP de tipo POST, que es donde viajan los logins en texto plano."

---

## DIAPOSITIVA 12: Mitigaciones Cisco IOS CLI
### "Configuración activa de comandos de seguridad del conmutador"

#### 1. Sustento Teórico
*   **Port-Security**: Limita el número de direcciones MAC aprendidas en un puerto físico. Al exceder el límite, apaga la interfaz (`err-disabled`) previniendo ataques de MAC Flooping.
*   **DHCP Snooping**: Filtra mensajes DHCP Offer maliciosos declarando puertos específicos como "confiables" (trust) y el resto como "no confiables" (untrust).
*   **DAI (Dynamic ARP Inspection)**: Compara las respuestas ARP entrantes con la tabla de asociaciones IP-MAC generada por DHCP Snooping. Si no coincide, las tramas ARP se descartan en el puerto, bloqueando el ARP Spoofing.
*   **BPDU Guard**: Desactiva el puerto de acceso si recibe cualquier BPDU de STP, previniendo el secuestro de la raíz.

#### 2. Flujo de Interacción en Vivo
1.  Haz clic en **`Configurar Port-Security`**. Revisa los comandos de Cisco IOS inyectados en la consola.
2.  Haz clic en **`Configurar DHCP Snooping y DAI`**. Observa los comandos de filtrado e inspección de tramas ARP.
3.  Haz clic en **`Configurar STP BPDU Guard`**. Observa los comandos aplicados a los puertos de acceso de usuario.
4.  Haz clic en **`Probar Resistencia de Red`**. Observa cómo la CLI de Cisco despliega los logs de violación reales en rojo bloqueando las interfaces virtuales.

#### 3. Guión Sugerido (Qué decir)
> "Para neutralizar estos ataques en entornos corporativos, debemos aplicar hardening en el switch. Al configurar 'Port-Security', limitamos el puerto Fa0/1 a una sola dirección MAC legítima; si un atacante intenta usar macof, el switch bloquea el puerto al instante arrojando un log de error. Al habilitar 'DHCP Snooping' y 'DAI', el switch inspecciona todas las respuestas ARP comparándolas con la base de datos de DHCP; si no coinciden, la trama ARP maliciosa se descarta en el acto. Y con 'BPDU Guard', si el atacante conecta un switch no autorizado para intentar secuestrar el Spanning Tree, el puerto físico de usuario se apaga automáticamente por seguridad."

---

## DIAPOSITIVA 13: Autenticación IEEE 802.1X
### "El control definitivo de acceso a nivel de puerto"

#### 1. Sustento Teórico
*   **Estándar IEEE 802.1X**: Control de acceso basado en puertos. Divide la comunicación en 3 roles:
    *   **Suplicante**: Dispositivo que desea conectarse (utiliza tramas **EAPOL** - Extensible Authentication Protocol over LAN).
    *   **Autenticador**: El switch físico de red.
    *   **Servidor de Autenticación**: Servidor RADIUS/Cisco ISE conectado al Directorio Activo de la empresa.
*   **Asignación Dinámica de VLAN (Dynamic VLAN Assignment)**: Al validar el login del suplicante, el servidor RADIUS devuelve el atributo `Tunnel-Private-Group-ID` indicando la VLAN asignada al perfil del empleado.

#### 2. Flujo de Interacción en Vivo
1.  Selecciona en el dropdown el usuario **`dev_sistemas`** y haz clic en **`Iniciar Autenticación (EAPOL)`**.
2.  Observa cómo el LED del puerto se activa en morado y se asigna dinámicamente a la `VLAN 40 (Sistemas)`.
3.  Selecciona al usuario intruso **`intruder`** e inicia autenticación. Observa cómo el LED parpadea en rojo y el puerto se bloquea con un estado de `Access-Reject`.

#### 3. Guión Sugerido (Qué decir)
> "La defensa perimetral de red interna corporativa definitiva es la autenticación IEEE 802.1X. Mediante el protocolo EAPOL, el cliente o suplicante envía sus credenciales al switch autenticador, quien a su vez las valida contra un servidor centralizado RADIUS. Si seleccionamos un usuario legítimo como 'dev_sistemas', el servidor RADIUS no solo aprueba el acceso, sino que le indica al switch en qué VLAN lógica exacta debe posicionar el puerto físico del usuario. Si un intruso intenta conectarse, la trama EAPOL es denegada, y el puerto físico del switch Catalyst se bloquea de forma inmediata."

---

## DIAPOSITIVA 14: Trivia de Retroalimentación
### "Consolidación interactiva de conceptos académicos"

#### 1. Sustento Teórico
*   Este módulo consolida el aprendizaje de los protocolos y conceptos expuestos, forzando la asimilación del comportamiento lógico y defensivo de los mismos.

#### 2. Flujo de Interacción en Vivo
1.  Lee la pregunta en voz alta.
2.  Haz clic en la opción correcta (ej. para la pregunta 1 la respuesta es **`DHCP Snooping`**, para la 2 es **`Actúa como HUB`**).
3.  Muestra la retroalimentación técnica en verde y avanza a la siguiente pregunta.
4.  Si deseas repetir la prueba con el jurado, haz clic en **`Reiniciar Cuestionario`**.

#### 3. Guión Sugerido (Qué decir)
> "Para consolidar el aprendizaje y evaluar la retención de los conceptos, el portal cuenta con un cuestionario académico de retroalimentación interactiva. Por ejemplo, al evaluar la mitigación de servidores DHCP Rogue, la respuesta correcta es DHCP Snooping. El simulador nos explica inmediatamente que esto se debe a que filtra ofertas DHCP provenientes de puertos no confiables y crea la base de datos de vinculación IP-MAC en el conmutador."

---

## DIAPOSITIVA 15: Conclusiones y Resiliencia
### "Arquitecturas seguras bajo el principio Zero-Trust"

#### 1. Sustento Teórico
*   **Zero-Trust (Confianza Cero)**: Principio de diseño de seguridad de red donde nunca se confía por defecto, siempre se verifica y se aplican privilegios mínimos lógicos.
*   **Resiliencia**: Capacidad de la infraestructura de red de soportar ataques continuos y mantener su operatividad bloqueando las amenazas en el borde del acceso físico.

#### 2. Flujo de Interacción en Vivo
1.  Muestra la pantalla que indica que la red actual está desprotegida.
2.  Haz clic en el botón **`Activar Escudo de Red (Zero Trust)`**.
3.  Observa cómo se activa el escudo verde brillante y los logs de `resilience_shield.log` confirman que las mitigaciones están activas en todos los conmutadores lógicos corporativos de forma global.

#### 3. Guión Sugerido (Qué decir)
> "Como conclusiones de esta auditoría y análisis de red, debemos recalcar que la Capa 2 es el cimiento de la comunicación informática. La adopción de arquitecturas de Confianza Cero o 'Zero-Trust' es obligatoria: no se debe confiar ciegamente en ningún equipo local. Al presionar 'Activar Escudo de Red', aplicamos un endurecimiento coordinado. Al blindar la infraestructura con DHCP Snooping, DAI, Port-Security, BPDU Guard y autenticación 802.1X, convertimos una topología vulnerable en una red altamente resiliente, capaz de auto-protegerse contra ataques en su propio borde local. Con esto, finalizamos nuestra exposición y abrimos el espacio para las preguntas del jurado. Muchas gracias."
