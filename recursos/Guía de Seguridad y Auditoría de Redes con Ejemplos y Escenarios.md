# Guía de Seguridad y Auditoría de Redes: Teoría Exhaustiva con Ejemplos, Escenarios y Casos de Estudio

---

## 1. Fundamentos Epistemológicos de la Auditoría y Pentesting de Redes

### 1.1 Diferenciación Conceptual de Procesos de Evaluación

* **Auditoría de Seguridad**: Comparación del estado actual frente a un marco de control o estándar (ISO 27001, PCI-DSS).
* **Evaluación de Vulnerabilidades (Vulnerability Assessment)**: Identificación automatizada de fallos conocidos (firmas CVE).
* **Pruebas de Penetración (Pentesting)**: Simulación activa de un ciberataque real (TTPs) para medir el impacto de seguridad.

---

### 1.2 Escenarios y Ejemplos Prácticos

#### ESCENARIO 1: Auditoría de Cumplimiento PCI-DSS en un Entorno de Retail
* **El Caso**: Una cadena de supermercados contrata una auditoría para verificar el cumplimiento del estándar PCI-DSS en su segmento de red de procesamiento de pagos (VLAN 100 - Terminales de Punto de Venta / POS).
* **Ejemplo de Hallazgo**: El auditor inspecciona la configuración de los switches de acceso y descubre que el protocolo de administración **Telnet** (puerto TCP 23) está habilitado para la gestión remota, en lugar de **SSH** (puerto TCP 22). 
* **Justificación de Incumplimiento**: Esto infringe directamente el **Requisito 2.2.4 de PCI-DSS**, el cual exige encriptar todas las comunicaciones de administración no seguras. Un atacante dentro de la red local podría realizar una captura pasiva de tráfico y obtener las credenciales de administración del switch en texto plano.

#### ESCENARIO 2: Evaluación de Vulnerabilidades en un Servidor de Log Corporativo
* **El Caso**: Se ejecuta un escáner de vulnerabilidades (Nessus) en el segmento de servidores.
* **Ejemplo de Hallazgo**: El escáner detecta que el servidor de logs (Syslog centralizado) está ejecutando una versión desactualizada de Java que contiene la vulnerabilidad **CVE-2021-44228 (Log4Shell)**. El reporte arroja un nivel de severidad **Crítico (Puntuación CVSS: 10.0)**. 
* **Resolución**: El proceso se detiene aquí; no se explota el servidor. El analista simplemente añade la vulnerabilidad a la lista de remediaciones inmediatas (aplicar parche de actualización).

#### ESCENARIO 3: Pruebas de Penetración (Pentesting) mediante simulación de Amenaza Interna
* **El Caso**: Un pentester es contratado bajo la modalidad de **Caja Gris** para simular los daños que podría causar un contratista con acceso a una toma de red física en la sala de reuniones de la empresa (VLAN de Invitados - VLAN 90).
* **El Encadenamiento de Fallos (Exploit Chain)**:
  1. El pentester realiza un escaneo pasivo y detecta que el switch local tiene el protocolo de negociación de troncales **DTP** activo en su puerto.
  2. Ejecuta un ataque de *Switch Spoofing* y establece una interfaz troncal en su puerto, lo que le da acceso al tráfico de la VLAN 10 (VLAN de Administración).
  3. Dentro de la VLAN 10, identifica una base de datos sin contraseña de lectura debido a una mala configuración de desarrollo.
  4. Extrae hashes de contraseñas de administradores, los descifra localmente y accede de forma legítima al Controlador de Dominio (Active Directory), comprometiendo toda la red corporativa.
* **Conclusión**: El pentester demuestra que un puerto expuesto en la sala de reuniones puede comprometer la totalidad de la empresa en menos de 2 horas.

---

### 1.3 Modalidades de Pentesting (Caja Negra, Gris y Blanca)

#### EJEMPLO PRÁCTICO 1: Simulación de Ataque Externo Ciego (Caja Negra)
* **Caso**: Una corporación financiera quiere medir la resistencia de su equipo de defensa (Blue Team) ante un ataque de Ransomware externo sin aviso previo.
* **Procedimiento**: El equipo ofensivo (Red Team) comienza únicamente con el nombre de dominio público de la empresa. Deben realizar OSINT (búsqueda de subdominios, correos filtrados en internet) para hallar puntos de entrada. No se les entrega ninguna IP interna ni credenciales.

#### EJEMPLO PRÁCTICO 2: Simulación de Proveedor Tercerizado (Caja Gris)
* **Caso**: Una empresa de telecomunicaciones da acceso de red físico a un proveedor de soporte de aire acondicionado para mantenimiento.
* **Procedimiento**: El auditor de seguridad recibe el mismo cable de red ethernet que se le entrega al proveedor (con acceso a la subred `172.16.80.0/24`). El auditor debe evaluar si desde ese segmento restringido puede escalar privilegios hacia el segmento de facturación y servidores core de la empresa.

#### EJEMPLO PRÁCTICO 3: Auditoría de Código y Configuración Interna (Caja Blanca)
* **Caso**: Se va a lanzar una nueva aplicación web interna para la gestión de nóminas de empleados corporativos.
* **Procedimiento**: El equipo de seguridad recibe el código fuente en un repositorio de Git, credenciales de administrador de la base de datos y el diagrama completo de la red de servidores de Amazon Web Services (AWS) donde se desplegará. Auditan línea por línea buscando fallos lógicos antes del lanzamiento.

---

## 2. Identificación y Clasificación de Vulnerabilidades (Gestión de Riesgo)

### 2.1 Puntuación CVSS v3.1 paso a paso: Caso de Estudio CVE-2020-1350 (SigRed)

SigRed fue una vulnerabilidad crítica de ejecución remota de código (RCE) en el servidor DNS de Windows. Vamos a desglosar matemáticamente su vector de puntuación base CVSS v3.1:

```
Vector CVSS v3.1: CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:C/C:H/I:H/A:H (Puntuación final: 10.0 Crítico)
```

#### Desglose de Métricas de Explotabilidad:
* **Vector de Ataque (AV:N)**: *Red (Network)*. La vulnerabilidad puede ser explotada de forma remota a través de internet enviando una consulta DNS malformada al servidor objetivo. No requiere acceso físico ni estar en la misma subred.
* **Complejidad del Ataque (AC:L)**: *Baja (Low)*. No hay condiciones especiales que el atacante deba cumplir. Una vez que el servidor DNS está expuesto, cualquier exploit público funcionará de forma consistente.
* **Privilegios Requeridos (PR:N)**: *Ninguno (None)*. El atacante no necesita tener credenciales de usuario ni privilegios en el dominio de Windows para enviar la consulta DNS.
* **Interacción del Usuario (UI:N)**: *Ninguna (None)*. No requiere que ningún administrador o usuario de la corporación abra un archivo, haga clic en un enlace o interactúe con el ataque. El servidor procesa la consulta automáticamente.

#### Desglose de Métricas de Impacto:
* **Alcance (S:C)**: *Cambiado (Changed)*. Este es el factor clave. El servidor DNS de Windows vulnerado (`dns.exe`) se ejecuta con privilegios del sistema local (`SYSTEM`). Al explotarse la vulnerabilidad, el atacante no solo toma el control del servicio DNS, sino que puede ejecutar código directamente en el sistema operativo del Controlador de Dominio de Active Directory, afectando a recursos y permisos de toda la red que están fuera del componente DNS.
* **Confidencialidad (C:H)**: *Alta (High)*. El atacante puede leer toda la base de datos de Active Directory (usuarios, contraseñas, configuraciones).
* **Integridad (I:H)**: *Alta (High)*. El atacante puede modificar registros DNS, crear cuentas de administrador falsas y cambiar directivas de seguridad del dominio.
* **Disponibilidad (A:H)**: *Alta (High)*. El atacante puede apagar el Controlador de Dominio o destruir el servicio DNS, dejando a toda la corporación sin acceso a la red interna.

---

## 3. Anatomía y Vulnerabilidad de la Capa de Enlace (L2) - Protocolo ARP

### 3.1 Escenario de ARP Spoofing y MitM en una Oficina de Diseño

#### Caso Práctico:
En una red interna de una oficina de diseño, la diseñadora Ana está enviando sus archivos confidenciales al servidor de almacenamiento de la empresa.

```
[Dispositivos en la Red Local]
1. Ana (Víctima):     IP 192.168.1.10  | MAC 00:11:11:11:11:11
2. Servidor (Destino): IP 192.168.1.250 | MAC 00:22:22:22:22:22
3. Carlos (Atacante):  IP 192.168.1.99  | MAC 00:FF:FF:FF:FF:FF
```

#### Estado Normal del Caché ARP de la Víctima (Ana):
Al ejecutar `arp -a` en la máquina de Ana, su sistema operativo mantiene correspondencias correctas:
```
Dirección IP      Dirección Física      Tipo
192.168.1.250     00-22-22-22-22-22     dinámico
```

#### El Ataque de Envenenamiento ARP:
Carlos ejecuta un software en su máquina de Kali que inyecta de forma continua los siguientes paquetes ARP falsificados en la red local:

```
PAQUETE 1 (Enviado a la máquina de Ana):
=========================================================
Dirección MAC de origen (Ethernet): 00:FF:FF:FF:FF:FF (MAC de Carlos)
Dirección MAC de destino (Ethernet): 00:11:11:11:11:11 (MAC de Ana)
Código de Operación ARP: 2 (ARP Reply)
IP de origen (SPA): 192.168.1.250 (IP del Servidor)
MAC de origen (SHA): 00:FF:FF:FF:FF:FF (MAC de Carlos)
=========================================================

PAQUETE 2 (Enviado a la máquina del Servidor):
=========================================================
Dirección MAC de origen (Ethernet): 00:FF:FF:FF:FF:FF (MAC de Carlos)
Dirección MAC de destino (Ethernet): 00:22:22:22:22:22 (MAC del Servidor)
Código de Operación ARP: 2 (ARP Reply)
IP de origen (SPA): 192.168.1.10 (IP de Ana)
MAC de origen (SHA): 00:FF:FF:FF:FF:FF (MAC de Carlos)
=========================================================
```

#### Estado Envenenado del Caché ARP de Ana durante el ataque:
La tabla caché de Ana se actualiza con la información falsa de forma inmediata:
```
Dirección IP      Dirección Física      Tipo
192.168.1.250     00-ff-ff-ff-ff-ff     dinámico  <-- ¡MAC del Atacante!
```
* **Consecuencia**: Cuando Ana sube sus diseños al Servidor, el switch de red encauza físicamente el tráfico de datos al puerto del atacante Carlos. Carlos analiza la información confidencial y la reenvía transparente al Servidor real para que Ana no note ninguna lentitud en su conexión.

---

### 3.2 Escenario de Inundación CAM (MAC Flooding) y el Estado Fail-Open

#### Caso Práctico:
Un switch empresarial Catalyst de 24 puertos tiene conectadas a varias estaciones de trabajo del área de contabilidad. Su tabla de almacenamiento CAM tiene espacio máximo de 8,000 registros de direcciones MAC.

#### Estado Normal del Switch:
La tabla CAM asocia cada dirección MAC física legítima con su puerto correspondiente:
```
VLAN      Mac Address          Type        Ports
----      -----------          ----        -----
10        0011.1111.1111       DYNAMIC     Fa0/1
10        0022.2222.2222       DYNAMIC     Fa0/2
10        0033.3333.3333       DYNAMIC     Fa0/3
```
* **Comportamiento**: Si la máquina del puerto `Fa0/1` envía una trama de datos destinada a `Fa0/2`, el switch reenvía la trama única y exclusivamente a través de la interfaz física `Fa0/2`. Ningún otro host puede interceptar esa comunicación en la red.

#### El Ataque de Inundación CAM (MAC Flooding):
Un atacante en el puerto `Fa0/24` ejecuta la herramienta `macof`. En menos de 5 segundos, el puerto envía **155,000 tramas Ethernet por minuto** con direcciones MAC de origen aleatorias e IPs falsas.
* **El Rebosamiento de Memoria**: El búfer de la tabla CAM del switch se llena por completo de registros espurios:
```
VLAN      Mac Address          Type        Ports
----      -----------          ----        -----
10        a1b2.c3d4.e5f6       DYNAMIC     Fa0/24
10        f8e7.d6c5.b4a3       DYNAMIC     Fa0/24
10        9988.7766.5544       DYNAMIC     Fa0/24
[... 7,997 entradas falsas más asociadas al puerto Fa0/24 ...]
```
* Las entradas de los puertos legítimos `Fa0/1`, `Fa0/2` y `Fa0/3` son expulsadas de la memoria por falta de espacio.

#### Entrada en Estado "Fail-Open":
Ana en el puerto `Fa0/1` envía una trama legítima a la IP del Servidor en `Fa0/3`.
1. El switch recibe la trama, lee la MAC destino y busca en la tabla CAM.
2. Como la tabla está llena exclusivamente de las MACs falsas generadas en el puerto `Fa0/24`, la dirección MAC legítima del Servidor no se encuentra registrada.
3. El switch no sabe a qué puerto físico está conectado el Servidor. Para evitar la pérdida del paquete, el switch entra en modo **Fail-Open** y replica la trama a todos los puertos activos de la VLAN (Inundación Unicast).
4. El atacante conectado al puerto `Fa0/24`, con su tarjeta de red configurada en **modo promiscuo**, intercepta de forma pasiva la trama completa de Ana sin enviar una sola alerta a la red.

---

## 4. Protocolos Críticos de Capa 2 y sus Debilidades

### 4.1 Escenario de Secuestro de STP (Root Bridge Hijacking)

#### Caso de Estudio:
Una topología corporativa consta de tres switches principales conectados en forma de triángulo para garantizar redundancia física contra fallas:

```
               +-----------------------+
               |   Switch Principal    |
               |       (ROOT)          |
               | Prioridad: 32768      |
               | MAC: 0001.aaaa.aaaa   |
               +-----------------------+
                     /           \
                    /             \
                   /               \
         +------------+          +------------+
         |  Switch B  |----------|  Switch C  |
         | Prioridad: | Enlace   | Prioridad: |
         | 32768      | Bloqueado| 32768      |
         +------------+   STP    +------------+
                                        |
                                  Puerto de Acceso
                                        |
                                  [Atacante (Kali)]
                                  Corre STP Spoofing
```
* **Estado Normal**: El Switch Principal es el Root Bridge legítimo. El STP ha bloqueado lógicamente el enlace entre Switch B y Switch C para evitar bucles. Todo el tráfico de datos fluye a través del Switch Principal de forma eficiente.

#### La Intrusión STP:
Un atacante conecta su portátil a un puerto de acceso de usuario final en el Switch C. Utilizando un script de pentesting, el atacante comienza a emitir tramas de control de STP (BPDUs) hacia el Switch C:

```
Estructura de la trama BPDU falsificada enviada por el atacante:
===============================================================
Protocol Identifier: Spanning Tree Protocol (0x0000)
Protocol Version ID: Spanning Tree (0)
BPDU Type: Configuration (0x00)
Bridge Identifier (BID):
  Bridge Priority: 0 (Valor mínimo absoluto de prioridad)
  Bridge System ID Extension: 10 (VLAN 10)
  MAC Address: 00:ff:ff:ff:ff:ff (MAC de Kali)
Root Identifier (Root ID):
  Root Bridge Priority: 0
  Root Bridge MAC: 00:ff:ff:ff:ff:ff
===============================================================
```

#### Repercusión en la Topología de Red:
1. El Switch C recibe la BPDU en un puerto que no está protegido. Al leer que la prioridad del nuevo dispositivo es `0` (menor que la del Root Bridge actual de `32768`), Switch C asume que el portátil del atacante es el Root Bridge más óptimo de la red.
2. Switch C propaga la información al Switch B y al Switch Principal.
3. Se produce un recálculo masivo de STP en toda la empresa. Todos los switches cambian sus puertos de datos a estado de bloqueo y recalculan sus rutas.
4. El enlace redundante que estaba bloqueado entre Switch B y Switch C se abre, y el puerto troncal que conecta al Switch Principal y al Switch B se bloquea.
5. El portátil del atacante se convierte en el "cerebro" (Root Bridge) de la VLAN 10. A partir de este momento, todo el tráfico de datos inter-switch se canaliza físicamente a través de su interfaz de red. El atacante logra una interceptación total de las comunicaciones y puede inyectar ataques de denegación de servicio (DoS) encendiendo y apagando su puerto de red a voluntad.

---

### 4.2 Escenario de Salto de VLAN por Doble Etiquetado (Double Tagging)

#### El Entorno de Red:
* Un switch de distribución posee dos VLANs configuradas: **VLAN 10** (VLAN de los programadores de software) y **VLAN 20** (VLAN donde reside el Servidor de Bases de Datos).
* El puerto de interconexión troncal entre el Switch 1 y el Switch 2 está configurado con la **VLAN Nativa 10** (por defecto, no se le agrega etiqueta de VLAN al tráfico de esta red).
* Un atacante conectado en un puerto de acceso asignado a la VLAN 10 en el Switch 1 desea inyectar paquetes UDP a un servidor de la VLAN 20.

#### La Ingeniería del Paquete de Salto de VLAN:
El atacante forja una trama de datos y la envía al Switch 1 a través de su puerto de acceso. La trama contiene dos etiquetas de VLAN añadidas:

```
+-------------------------------------------------------------------------+
| Cabecera Ethernet | Etiqueta Ext (VLAN 10) | Etiqueta Int (VLAN 20) | Datos |
+-------------------------------------------------------------------------+
```

#### Procesamiento del Paquete en la Red Troncal:
1. El Switch 1 recibe la trama en el puerto del atacante (VLAN 10).
2. El Switch 1 inspecciona la cabecera del paquete y lee la etiqueta externa (VLAN 10). Como el destino de la trama está fuera del switch, debe enviarla por el enlace troncal hacia el Switch 2.
3. Al enrutarla al puerto troncal, el Switch 1 observa que la VLAN externa de la trama (VLAN 10) es igual a la **VLAN Nativa** del puerto troncal. Por regla de diseño del estándar 802.1Q, el switch remueve la etiqueta externa (VLAN 10) para enviarla en texto claro por el enlace troncal.
4. La trama se transmite por el enlace troncal con una sola etiqueta (la interna de VLAN 20):
```
Trama enviada por el cable troncal físico:
+---------------------------------------------------------+
| Cabecera Ethernet | Etiqueta de VLAN 20 | Datos de Datos|
+---------------------------------------------------------+
```
5. El Switch 2 recibe la trama en su puerto troncal. Lee la primera etiqueta que encuentra en el paquete, que es la de la VLAN 20.
6. El Switch 2, creyendo que la trama se originó de forma legítima en el Switch 1 como tráfico de la VLAN 20, remueve la etiqueta e introduce el paquete en la red de la VLAN 20, entregándosela al Servidor objetivo. El atacante ha logrado enviar información saltándose el aislamiento lógico del switch de red.

---

## 5. Protocolos de Direccionamiento e Infraestructura (L3) - DHCP e IPv6

### 5.1 Escenario de Rogue DHCP Server y Secuestro de Tráfico

#### El Caso:
En una red universitaria, los estudiantes se conectan al Wi-Fi del campus para acceder a sus clases. El servidor DHCP legítimo asigna direccionamiento en el rango de IPs `10.10.0.0/16`.

```
[Datos de los Servidores]
1. Servidor DHCP Real: IP 10.10.0.1  | MAC 00:AA:AA:AA:AA:AA
2. Atacante (Kali):    IP 10.10.0.99 | MAC 00:FF:FF:FF:FF:FF
```

#### El Ataque de DHCP Starvation:
El atacante inunda el segmento local con 50,000 peticiones DHCP simulando hosts con direcciones MAC aleatorias. El servidor DHCP legítimo se queda sin direcciones IP libres en su base de datos.

#### La Implementación del Servidor Falso:
El atacante activa un servidor DHCP en su interfaz inalámbrica de Kali configurado con los siguientes parámetros de respuesta:
* Rango de direcciones IP a entregar: `10.10.200.10` a `10.10.200.250`
* Puerta de enlace predeterminada (Default Gateway): `10.10.0.99` (¡La IP de la máquina de Kali del atacante!)
* Servidor DNS primario: `10.10.0.99` (El atacante redirecciona todas las consultas DNS a su servidor de resolución controlado).

#### Secuencia de Asignación a una Víctima:
1. Un estudiante abre su portátil y su sistema operativo envía un paquete de difusión `DHCPDISCOVER`.
2. Como el servidor DHCP real de la universidad no tiene direcciones disponibles, no responde a la solicitud.
3. El servidor DHCP del atacante responde de forma inmediata enviando un paquete `DHCPOFFER`.
4. El portátil del estudiante acepta la propuesta enviando un `DHCPREQUEST`.
5. El atacante confirma la asignación mediante un paquete `DHCPACK` asignándole la dirección IP `10.10.200.15`.

#### El Compromiso del Tráfico:
Cuando el estudiante intenta acceder a la página web del banco corporativo de la universidad:
1. Su portátil envía una consulta DNS al servidor DNS configurado (`10.10.0.99` - máquina del atacante).
2. El atacante intercepta la consulta y responde con la dirección IP de un servidor web falso controlado por él que clona la interfaz del banco.
3. Cuando el estudiante inicia sesión, sus credenciales corporativas son enviadas directamente en texto plano a la base de datos del servidor falso del atacante.

---

### 5.2 Escenario de NDP Spoofing e Interceptación en IPv6

#### El Entorno:
Una red local empresarial implementa dual-stack (IPv4 e IPv6). Los hosts resuelven sus direcciones IPv6 de forma dinámica mediante el Protocolo de Descubrimiento de Vecinos (NDP).

```
[Dispositivos del segmento]
1. Host de la Víctima: IP6: 2001:db8:1::10  | MAC: 00:11:11:11:11:11
2. Router Legítimo:    IP6: fe80::1          | MAC: 00:22:22:22:22:22
3. Atacante (Kali):    IP6: fe80::bad        | MAC: 00:FF:FF:FF:FF:FF
```

#### Flujo de Mensajes del Ataque NDP:
El atacante en Kali ejecuta un script de interceptación de red IPv6 que envía tramas ICMPv6 falsificadas en la red local de forma periódica:

```
Mensaje de Anuncio de Vecino (Neighbor Advertisement) Falsificado:
==================================================================
Tipo de Mensaje ICMPv6: 136 (Neighbor Advertisement)
Código: 0
Banderas (Flags):
  Router (R): 1 (Indica que el remitente es un enrutador)
  Solicited (S): 0 (Envío no solicitado, envenenamiento directo)
  Override (O): 1 (Sobrescribe cualquier entrada previa en el caché)
Target Address: fe80::1 (Dirección IPv6 del Router de la red)
Opciones de NDP:
  Source Link-Layer Address: 00:ff:ff:ff:ff:ff (MAC de Kali)
==================================================================
```

#### Repercusión en la Víctima:
1. El sistema operativo de la víctima recibe este paquete ICMPv6 Tipo 136.
2. Al estar activa la bandera *Override (O)*, el sistema operativo asocia de inmediato la dirección IPv6 del router legítimo (`fe80::1`) con la dirección MAC física de la máquina del atacante (`00:ff:ff:ff:ff:ff`) en su caché de vecinos de IPv6.
3. Todo el tráfico IPv6 destinado a internet o a servidores corporativos externos es enrutado físicamente a la dirección MAC del atacante en la red local.

---

## 6. Simulación Teórica de Pruebas de Concepto con Kali Linux

### 6.1 Guía Práctica de Ejecución en Laboratorio (Escenario Paso a Paso)

Esta sección simula el flujo de trabajo real ejecutado por un auditor de seguridad para validar la vulnerabilidad de ARP Spoofing y extraer credenciales expuestas en la red local.

#### Paso 1: Escaneo Inicial de Dispositivos Activos
El auditor conecta su máquina de Kali Linux y busca los hosts activos de la subred para identificar el Gateway y el host de la víctima.
```bash
sudo arp-scan -I eth0 --localnet
```
* **Salida de la terminal**:
```
Interface: eth0, type: EN10MB, MAC: 00:0c:29:ab:cd:ef, IPv4: 192.168.1.99
Starting arp-scan 1.9.7 with 256 hosts (https://github.com/royhills/arp-scan)
192.168.1.1      00:50:56:c0:00:08      VMware, Inc. (Gateway)
192.168.1.10     00:0c:29:11:22:33      VMware, Inc. (Víctima Windows)

2 packets received by filter, 0 packets dropped by kernel
```

#### Paso 2: Habilitar IP Forwarding en el Kernel
Se modifica el parámetro del núcleo para permitir el reenvío de paquetes y evitar la desconexión del host de la víctima:
```bash
sudo sysctl -w net.ipv4.ip_forward=1
```
* **Salida de la terminal**:
```
net.ipv4.ip_forward = 1
```

#### Paso 3: Lanzar el Ataque de Envenenamiento ARP
Se abren dos terminales independientes para envenenar bidireccionalmente la caché de la víctima y el enrutador.

* **Terminal 1: Envenenamiento de la Víctima (192.168.1.10)**:
  ```bash
  sudo arpspoof -i eth0 -t 192.168.1.10 192.168.1.1
  ```
  * **Salida de la terminal**:
  ```
  0:c:29:ab:cd:ef 0:c:29:11:22:33 0806 42: arp reply 192.168.1.1 is-at 0:c:29:ab:cd:ef
  0:c:29:ab:cd:ef 0:c:29:11:22:33 0806 42: arp reply 192.168.1.1 is-at 0:c:29:ab:cd:ef
  [Enviando tramas ARP cada 2 segundos de forma indefinida]
  ```

* **Terminal 2: Envenenamiento del Gateway (192.168.1.1)**:
  ```bash
  sudo arpspoof -i eth0 -t 192.168.1.1 192.168.1.10
  ```
  * **Salida de la terminal**:
  ```
  0:c:29:ab:cd:ef 0:50:56:c0:00:08 0806 42: arp reply 192.168.1.10 is-at 0:c:29:ab:cd:ef
  0:c:29:ab:cd:ef 0:50:56:c0:00:08 0806 42: arp reply 192.168.1.10 is-at 0:c:29:ab:cd:ef
  [Enviando tramas ARP para mantener el envenenamiento del switch]
  ```

#### Paso 4: Capturar Tráfico HTTP y Extraer Credenciales
El atacante inicia una escucha selectiva en modo promiscuo de la interfaz `eth0` buscando paquetes HTTP que contengan envíos de datos de formularios (peticiones POST):
```bash
sudo tshark -i eth0 -Y "http.request.method == \"POST\"" -T fields -e http.host -e http.file_data
```
* **Simulación de Captura (La víctima inicia sesión en un sitio web inseguro de la intranet)**:
```
Capturing on 'eth0'
intranet.local    txtUsuario=admin&txtPassword=ClaveSegura123&btnEntrar=Acceder
```
* **Resultado del Auditor**: Se documenta la vulnerabilidad crítica: la red local permite interceptar credenciales debido a la falta de mecanismos de protección contra ARP Spoofing y el uso de protocolos web sin cifrar (HTTP en lugar de HTTPS).

---

## 7. Estrategias de Mitigación y Endurecimiento de Capa 2/3 (Cisco IOS)

### 7.1 Port-Security (Seguridad de Puerto)

#### Escenario Práctico de Violación de Seguridad:
Un switch Catalyst Fa0/1 de una recepción corporativa está protegido mediante la política de `Port-Security` con un límite máximo de una dirección MAC autorizada asociada a un empleado de recepción.

```
[Parámetros del Puerto]
Puerto: FastEthernet0/1 | MAC Permitida: 00:11:22:33:44:55 (Sticky MAC)
Configuración de Violación: Shutdown
```

#### Evento de Intrusión:
Un visitante de la empresa desconecta el cable ethernet del ordenador de la recepción y lo conecta a su propia portátil corporativa personal (MAC: `00:AA:BB:CC:DD:EE`). La portátil del intruso envía una trama DHCP Request para obtener dirección IP.

#### Reacción del Switch (Cisco IOS Console Log):
Tan pronto la dirección MAC del intruso ingresa al puerto, el switch detecta que la dirección de origen difiere de la dirección MAC aprendida en modo *sticky* (`00:11:22:33:44:55`). Al superar la cuota máxima configurada de `1` MAC, el switch bloquea el puerto inmediatamente y genera los siguientes logs de error por consola:

```
*Jun 16 01:50:12.423: %PORT_SECURITY-2-PSECURE_VIOLATION: Security violation occurred, caused by MAC address 00aa.bbcc.ddee on port FastEthernet0/1.
*Jun 16 01:50:13.425: %LINEPROTO-5-UPDOWN: Line protocol on Interface FastEthernet0/1, changed state to down
*Jun 16 01:50:14.425: %LINK-3-UPDOWN: Interface FastEthernet0/1, changed state to down
```

#### Verificación del Estado del Puerto por el Administrador:
El ingeniero de red ejecuta `show interfaces FastEthernet0/1` para verificar el estado de la conexión física:
```
Switch# show interfaces FastEthernet0/1
FastEthernet0/1 is down, line protocol is down (err-disabled)   <-- ¡Puerto Apagado por Seguridad!
```

#### Proceso de Recuperación del Puerto err-disabled:
Una vez que el intruso es detectado y el host legítimo es reconectado, el administrador de la red debe ingresar a la CLI del switch y resetear de manera manual la interfaz para limpiarla del estado de error:
```ios
Switch# configure terminal
Switch(config)# interface FastEthernet0/1
Switch(config-if)# shutdown             <- Apaga administrativamente la interfaz
Switch(config-if)# no shutdown          <- Vuelve a encender la interfaz
```

---

### 7.2 DHCP Snooping e Inspección Dinámica ARP (DAI)

#### Caso de Estudio de Mitigación:
En una sucursal corporativa, un atacante intenta inyectar un servidor DHCP falso en la VLAN 20. El switch tiene activado el protocolo `DHCP Snooping`.

```
[Distribución de Interfaces del Switch]
- Puerto Gi0/1 (Conectado al Core / Router): Configurado como TRUSTED
- Puerto Fa0/10 (Conectado al Atacante):     Configurado como UNTRUSTED
```

#### Evento de Ataque DHCP:
El atacante en el puerto `Fa0/10` lanza un servidor DHCP de simulación y envía un mensaje `DHCPOFFER` destinado a una estación de trabajo de la VLAN 20.

#### Acción del Switch (Cisco IOS Logs):
El switch Catalyst analiza la trama entrante en el puerto `Fa0/10`. Al detectar que es una trama de servidor DHCP (`DHCPOFFER`) procedente de un puerto configurado como **NO CONFIABLE (Untrusted)**, el switch la bloquea y descarta inmediatamente sin replicarla en la red, generando la siguiente alerta:

```
*Jun 16 01:55:04.112: %DHCP_SNOOPING-5-DHCP_SNOOPING_NON_TRUSTED_PORT: DHCP Snooping packet with message type DHCPOFFER is received on non-trusted port FastEthernet0/10. Packet is dropped.
```

#### El Mecanismo de Seguridad DAI (Dynamic ARP Inspection):
Al superar el ataque DHCP anterior, el atacante intenta cambiar su estrategia y envía una trama `ARP Reply` falsificada al puerto `Fa0/10` para suplantar la IP de la puerta de enlace (`192.168.1.1`).
1. El switch intercepta el paquete ARP entrante en el puerto `Fa0/10`.
2. Como el puerto es de tipo *Untrusted*, DAI entra en funcionamiento y busca el registro de la IP del atacante en su **Base de Datos Vinculante de DHCP Snooping**.
3. La base de datos contiene la correspondencia legítima registrada previamente para ese puerto:
```
MAC Address          IP Address       Lease (Secs)    Type           VLAN    Interface
-----------          ----------       ------------    ----           ----    ---------
00:ff:ff:ff:ff:ff    192.168.1.99     86400           dhcp-snooping  20      FastEthernet0/10
```
4. El switch detecta que la trama `ARP Reply` recibida en `Fa0/10` afirma que la MAC `00:ff:ff:ff:ff:ff` está asociada a la IP `192.168.1.1` (Gateway).
5. Dado que la base de datos de DHCP Snooping asocia esa MAC únicamente con la IP `192.168.1.99`, DAI detecta una violación y bloquea la trama ARP generada por el intruso, previniendo el ataque MITM:

```
*Jun 16 01:57:22.842: %SW_DAI-4-DHCP_SNOOPING_DYNDN_VIOLATION: 1 packets invalid on FastEthernet0/10 in vlan 20. Source MAC: 00ff.ffff.ffff, Source IP: 192.168.1.1
```

---

## 8. Autenticación y Control de Acceso Centralizado (AAA)

### 8.1 Escenario de Autenticación 802.1X y Asignación de VLAN Dinámica

#### Caso de Estudio:
Un ingeniero de red desea asegurar los puertos físicos de un switch de acceso de una sucursal bancaria. Implementa el estándar **IEEE 802.1X** integrado con un servidor central de administración de identidades (**Cisco ISE**).

```
[Dispositivos del Caso]
1. Switch de Acceso (NAD):  IP 192.168.10.10
2. Servidor AAA (RADIUS):   IP 192.168.10.50
3. Empleado (Finanzas):     Credencial: user_finanzas | MAC: 00:11:22:33:44:55
4. Empleado (Tecnología):   Credencial: user_sistemas | MAC: 00:aa:bb:cc:dd:ee
```

#### Flujo de Autenticación e Interacción de Protocolos:
1. El empleado de Finanzas conecta su portátil al puerto físico del switch `FastEthernet0/5`.
2. El switch mantiene el puerto en estado **No Autorizado**, bloqueando todo el tráfico de datos, permitiendo únicamente el paso de tramas **EAPOL** a nivel de enlace de datos.
3. El portátil de la víctima ejecuta el suplicante 802.1X y envía un paquete `EAPOL Start`.
4. El switch responde solicitando la identidad del usuario (`EAP-Request/Identity`).
5. El portátil envía las credenciales cifradas (`EAP-Response/Challenge`) del empleado de Finanzas.
6. El switch toma esta trama EAP y la encapsula dentro de un paquete del protocolo de autenticación corporativo **RADIUS** para transmitirlo al servidor central (Cisco ISE) a través de su puerto UDP 1812:

```
Paquete RADIUS Access-Request enviado por el Switch a Cisco ISE:
===============================================================
RADIUS Packet Type: Access-Request (1)
Identifier: 12
Length: 78
Attribute: User-Name = user_finanzas
Attribute: NAS-IP-Address = 192.168.10.10 (IP del Switch)
Attribute: NAS-Port = 5 (Interfaz Fa0/5)
Attribute: EAP-Message = [Contenido cifrado de la credencial EAP]
===============================================================
```

7. El servidor Cisco ISE valida las credenciales contra la base de datos de Active Directory. Al verificar que el usuario pertenece al grupo corporativo de "Finanzas", responde al switch enviando un paquete de aceptación de acceso `RADIUS Access-Accept` con los atributos IETF correspondientes a la VLAN asignada a dicho departamento (VLAN 30):

```
Paquete RADIUS Access-Accept recibido por el Switch:
====================================================
RADIUS Packet Type: Access-Accept (2)
Identifier: 12
Attribute: Tunnel-Type = 13 (VLAN)
Attribute: Tunnel-Medium-Type = 6 (802)
Attribute: Tunnel-Private-Group-ID = 30 (VLAN ID 30)
====================================================
```

8. El switch recibe el paquete RADIUS, lee los atributos de túnel y reconfigura de forma automática e inmediata la interfaz física `FastEthernet0/5` para asignarla a la VLAN 30. Transiciona el estado de la interfaz a **Autorizado**, habilitando el paso normal del tráfico de datos de finanzas.
9. Si se desconecta la portátil y se conecta el empleado de Tecnología en el mismo puerto e inicia sesión, el servidor RADIUS responderá con el atributo `Tunnel-Private-Group-ID = 40` (VLAN de Sistemas), reubicando automáticamente el puerto a otra VLAN aislada sin intervención manual de los administradores.
10. Si un dispositivo ajeno se conecta y se rehúsa a proveer credenciales válidas o falla la validación, el servidor RADIUS responde con un paquete `Access-Reject`. El switch mantiene el puerto bloqueado en estado **No Autorizado** o, según la configuración de seguridad del administrador, lo redirige temporalmente a una VLAN de invitados aislada de la red interna (VLAN de Sandbox).
---
