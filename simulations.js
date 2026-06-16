// --- WIDGETS INTERACTIVOS Y SIMULACIONES DE SEGURIDAD DE REDES ---

document.addEventListener('DOMContentLoaded', () => {
    
    // --- ESTADOS GLOBALES DE LAS SIMULACIONES ---
    
    // Slide 1: Epistemología
    let epistMode = 'audit';
    let nessusScanned = false;
    let pentestBoxType = 'grey';

    // Slide 2: CVSS Calculator
    // SigRed preset parameters
    let cvssParams = {
        av: 0.85,  // Network
        ac: 0.77,  // Low
        pr: 0.85,  // None (Scope changed)
        ui: 0.85,  // None
        s: 'changed',
        c: 0.56,   // High
        i: 0.56,   // High
        a: 0.56    // High
    };

    // Slide 3: ARP Structure & Broadcast
    let selectedArpField = '';
    let isArpAnimating = false;

    // Slide 4: ARP Spoofing MitM
    let isArpSpoofing = false;
    let arpSpoofInterval = null;
    let ipForwardEnabled = false;

    // Slide 5: MAC Flooding
    let macofSliderValue = 0;
    let macofInterval = null;
    let camTableEntries = [
        { mac: '00:11:11:11:11:11 (PC A)', port: 'Fa0/1' },
        { mac: '00:22:22:22:22:22 (PC B)', port: 'Fa0/2' },
        { mac: '00:FF:FF:FF:FF:FF (Kali)', port: 'Fa0/24' }
    ];

    // Slide 6: STP Secuestro
    let stpAttackerPriority = 32768;
    let isStpHijacked = false;

    // Slide 7: VLAN Hopping
    let activeVlanTab = 'spoofing';
    let isDtpNegotiated = false;
    let isDoubleTagAnimating = false;

    // Slide 8: DHCP Starvation
    let realDhcpPool = 5;
    let isDhcpStarved = false;
    let isDhcpRogueActive = false;
    let clientIpAssigned = '';
    let clientGwAssigned = '';

    // Slide 9: IPv6 NDP/RA Spoofing
    let isNdpSpoofed = false;
    let isRaHijacked = false;

    // Slide 10: Terminal Kali Linux
    let currentKaliCmdIndex = 0;

    // Slide 11: Switch Cisco IOS
    let mitPortSecured = false;
    let mitDhcpDaiSecured = false;
    let mitBpduGuardSecured = false;

    // Slide 12: 802.1X RADIUS Auth
    let authUsername = 'dev_sistemas';

    // Slide 13: Trivia
    let currentTriviaIdx = 0;
    let triviaScore = 0;
    const triviaQuestions = [
        {
            q: "¿Qué protocolo se encarga de mitigar el ataque de Rogue DHCP Server en switches Cisco?",
            options: [
                { text: "Port-Security", correct: false },
                { text: "DHCP Snooping", correct: true },
                { text: "Dynamic ARP Inspection (DAI)", correct: false },
                { text: "BPDU Guard", correct: false }
            ],
            feedback: "¡Correcto! DHCP Snooping filtra los mensajes DHCP Offer provenientes de puertos no confiables y crea la base de datos vinculante MAC-IP-Puerto."
        },
        {
            q: "¿Cuál es el comportamiento de un switch en un ataque de MAC Flooding cuando entra en Fail-Open?",
            options: [
                { text: "Apaga todos sus puertos por protección", correct: false },
                { text: "Actúa como un Hub, inundando todas las tramas por todos los puertos", correct: true },
                { text: "Bloquea el puerto del atacante automáticamente", correct: false },
                { text: "Empieza a encriptar todo el tráfico unicast", correct: false }
            ],
            feedback: "¡Correcto! Cuando la tabla CAM se llena, el switch pierde la capacidad de mapear puertos y empieza a inundar todas las tramas unicast para evitar que la red caiga."
        },
        {
            q: "Si una vulnerabilidad tiene Scope: Changed (C) y Vector de Ataque: Network (AV:N), ¿cuál es su impacto principal?",
            options: [
                { text: "Bajo, porque requiere que el atacante esté conectado físicamente", correct: false },
                { text: "Moderado, ya que no escala privilegios fuera del componente", correct: false },
                { text: "Crítico, debido a que puede explotarse remotamente y comprometer otros entornos", correct: true },
                { text: "Ninguno, son métricas excluyentes", correct: false }
            ],
            feedback: "¡Correcto! AV:N indica explotación remota sin restricciones de segmento, y Scope cambiado (S:C) indica que el exploit compromete capas fuera del control lógico de la app."
        },
        {
            q: "¿Qué atributo RADIUS utiliza el switch para colocar dinámicamente un puerto en una VLAN específica?",
            options: [
                { text: "Tunnel-Private-Group-ID", correct: true },
                { text: "NAS-IP-Address", correct: false },
                { text: "Service-Type", correct: false },
                { text: "Framed-IP-Address", correct: false }
            ],
            feedback: "¡Correcto! El atributo IETF Tunnel-Private-Group-ID (tipo 81) es devuelto en el Access-Accept para indicar el número de la VLAN dinámica."
        }
    ];

    // Slide 14: Conclusiones
    let isFinalShieldActive = false;

    // --- RECOPILACIÓN DE ELEMENTOS DEL DOM ---
    const logs = Array.from({ length: 15 }, (_, i) => document.getElementById(`log-${i}`));

    // --- UTILERÍA LOGS ---
    function logToTerminal(slideIdx, message, type = 'info') {
        const terminal = logs[slideIdx];
        if (!terminal) return;
        
        const span = document.createElement('span');
        span.className = `log-${type} block`;
        
        const time = new Date().toLocaleTimeString();
        span.textContent = `[${time}] ${message}`;
        
        terminal.appendChild(span);
        terminal.scrollTop = terminal.scrollHeight;
        
        while (terminal.childElementCount > 30) {
            terminal.removeChild(terminal.firstChild);
        }
    }

    // --- CONTROL DE LOOPS ACTIVOS ---
    function stopAllRunningLoops() {
        if (arpSpoofInterval) {
            clearInterval(arpSpoofInterval);
            arpSpoofInterval = null;
        }
        if (macofInterval) {
            clearInterval(macofInterval);
            macofInterval = null;
        }
        isArpSpoofing = false;
        isDoubleTagAnimating = false;
    }

    // --- RECEPTOR DE DIAPOSITIVA ACTIVA ---
    window.addEventListener('slideChanged', (e) => {
        const slideIndex = e.detail.slideIndex;
        stopAllRunningLoops();
        resetAndStartSlideSimulation(slideIndex);
    });

    function resetAndStartSlideSimulation(index) {
        switch(index) {
            case 0: // Portada
                logToTerminal(0, "Monitoreo activado. Todos los switches en modo normal de reenvío.", "success");
                logToTerminal(0, "Tráfico legítimo detectado en VLAN 10 y VLAN 20.", "info");
                break;
            case 1: // Epistemología
                nessusScanned = false;
                document.getElementById('vuln-scan-list').innerHTML = '<div class="text-xs text-slate-500 text-center py-4">Haz clic en \'Lanzar Escáner Nessus\' para auditar la subred.</div>';
                setEpistMode('audit');
                break;
            case 2: // CVSS Calculator
                loadCvssPreset('sigred');
                break;
            case 3: // ARP Structure
                isArpAnimating = false;
                selectedArpField = '';
                document.getElementById('arp-field-desc').textContent = 'Seleccione un campo de la cabecera ARP para ver su detalle técnico.';
                document.getElementById('arp-flow-packet').classList.add('hidden');
                document.getElementById('cable-a-sw').setAttribute('class', 'cable-line');
                document.getElementById('cable-b-sw').setAttribute('class', 'cable-line');
                document.getElementById('cable-c-sw').setAttribute('class', 'cable-line');
                logToTerminal(3, "Mapeo ARP listo. Monitoreando peticiones broadcast en segmento local.", "success");
                break;
            case 4: // ARP Spoofing
                document.getElementById('victim-cache-mac').textContent = '00:11:11 (Real)';
                document.getElementById('victim-cache-mac').className = 'text-emerald-500 font-mono text-[11px] font-bold block';
                document.getElementById('router-cache-mac').textContent = '00:22:22 (Real)';
                document.getElementById('router-cache-mac').className = 'text-emerald-500 font-mono text-[11px] font-bold block';
                document.getElementById('chk-ip-forward').checked = false;
                ipForwardEnabled = false;
                isArpSpoofing = false;
                document.getElementById('btn-run-arpspoof').textContent = 'Lanzar arpspoof';
                document.getElementById('btn-run-arpspoof').className = 'btn btn-primary text-xs px-3 py-1.5';
                logToTerminal(4, "Kali Linux escuchando tramas. En espera de órdenes...", "info");
                break;
            case 5: // MAC Flooding
                macofSliderValue = 0;
                document.getElementById('macof-slider').value = 0;
                document.getElementById('macof-rate-val').textContent = '0';
                document.getElementById('switch-cam-status-label').textContent = 'Estado: Normal (Filtro Activo)';
                document.getElementById('switch-cam-status-label').className = 'text-[10px] text-slate-400 mt-4';
                
                // Reset ports color
                for (let i = 1; i <= 2; i++) {
                    const port = document.getElementById(`port-mac-${i}`);
                    if (port) port.className = 'h-6 bg-slate-950 border border-slate-800 rounded text-[8px] flex items-center justify-center text-slate-500';
                }
                
                camTableEntries = [
                    { mac: '00:11:11:11:11:11 (PC A)', port: 'Fa0/1' },
                    { mac: '00:22:22:22:22:22 (PC B)', port: 'Fa0/2' },
                    { mac: '00:FF:FF:FF:FF:FF (Kali)', port: 'Fa0/24' }
                ];
                updateCamTableDOM();
                logToTerminal(5, "Switch encendido. Memoria CAM estable. Entrada total: 3 de 1000.", "success");
                break;
            case 6: // STP Secuestro
                isStpHijacked = false;
                stpAttackerPriority = 32768;
                document.getElementById('stp-priority-input').value = 32768;
                document.getElementById('stp-label-a').textContent = 'Root (32768)';
                document.getElementById('stp-label-c').textContent = 'Switch C';
                
                document.getElementById('stp-node-a').className = 'w-10 h-10 rounded bg-slate-800 border-2 border-blue-500 flex items-center justify-center text-xs text-white';
                document.getElementById('stp-node-c').className = 'w-10 h-10 rounded bg-slate-800 border border-slate-700 flex items-center justify-center text-xs text-white';
                
                document.getElementById('stp-link-ab').setAttribute('class', 'cable-line active');
                document.getElementById('stp-link-ac').setAttribute('class', 'cable-line active');
                document.getElementById('stp-link-bc').setAttribute('class', 'cable-line blocked');
                
                logToTerminal(6, "Red en convergencia. Raíz legítima elegida: SW-A.", "success");
                break;
            case 7: // VLAN Hopping
                isDtpNegotiated = false;
                isDoubleTagAnimating = false;
                document.getElementById('vlan-dtp-line').className = 'h-[2px] bg-slate-700 flex-1 mx-3';
                document.getElementById('vlan-dtp-diagram').children[3].textContent = 'Puerto Switch (Fa0/24: Access)';
                document.getElementById('vlan-tag-packet').classList.add('hidden');
                document.getElementById('vlan-trunk-line').setAttribute('class', 'cable-line');
                setVlanTab('spoofing');
                break;
            case 8: // DHCP Starvation
                realDhcpPool = 5;
                isDhcpStarved = false;
                isDhcpRogueActive = false;
                clientIpAssigned = '';
                clientGwAssigned = '';
                
                document.getElementById('dhcp-pool-val').textContent = 'Pool: 5 IPs libres';
                document.getElementById('dhcp-pool-val').className = 'text-[9px] code-font w-full text-left bg-slate-950 p-2 rounded border border-slate-900';
                
                document.getElementById('dhcp-rogue-container').className = 'bg-slate-900/60 p-2.5 rounded border border-slate-800';
                document.getElementById('dhcp-rogue-title').textContent = 'Rogue Server Off';
                document.getElementById('dhcp-rogue-title').className = 'text-xs font-bold text-slate-400 block mb-1';
                document.getElementById('dhcp-rogue-status').textContent = 'Estado: Inactivo';
                document.getElementById('dhcp-rogue-status').className = 'text-[9px] text-slate-400 block font-mono';
                
                document.getElementById('dhcp-client-config-box').innerHTML = 'IP: [Vacío]<br>GW: [Vacío]';
                document.getElementById('dhcp-client-config-box').className = 'text-[8px] code-font text-left bg-slate-950 p-2 rounded border border-slate-900 w-full';
                logToTerminal(8, "Escuchando peticiones broadcast en puerto UDP 67.", "info");
                break;
            case 9: // IPv6 NDP/RA
                isNdpSpoofed = false;
                isRaHijacked = false;
                document.getElementById('ipv6-neighbor-cache-box').textContent = 'fe80::1 -> 00:22:22 (Real)';
                document.getElementById('ipv6-neighbor-cache-box').className = 'w-full text-[10px] code-font bg-slate-950 p-2.5 rounded border border-slate-900';
                document.getElementById('ipv6-gateway-status-box').textContent = 'fe80::1 (Legítimo)';
                document.getElementById('ipv6-gateway-status-box').className = 'w-full text-[10px] code-font bg-slate-950 p-2.5 rounded border border-slate-900 text-center';
                logToTerminal(9, "NDP escuchando paquetes ICMPv6 de vecino en multicast.", "info");
                break;
            case 10: // Terminal Kali
                currentKaliCmdIndex = 0;
                document.getElementById('kali-console-output').innerHTML = '<span class="cli-prompt kali">root@kali:~#</span> <span class="animate-pulse">_</span>';
                logToTerminal(10, "Kali Linux cargado. Interfaces de red eth0 activas.", "success");
                break;
            case 11: // Switch Cisco
                mitPortSecured = false;
                mitDhcpDaiSecured = false;
                mitBpduGuardSecured = false;
                document.getElementById('cisco-console-output').innerHTML = '<span class="cli-prompt cisco">Switch#</span> <span class="animate-pulse">_</span>';
                logToTerminal(11, "Consola IOS activa. Interfaces FastEthernet listas.", "success");
                break;
            case 12: // 802.1X RADIUS
                document.getElementById('auth-port-led').className = 'w-16 h-16 rounded-full bg-slate-950 border-4 border-slate-800 flex items-center justify-center text-[10px] text-slate-500 font-bold';
                document.getElementById('auth-port-led').textContent = 'Bloqueado';
                document.getElementById('auth-status-desc').innerHTML = 'Esperando credenciales EAPOL...';
                logToTerminal(12, "Servidor ISE en escucha de peticiones Access-Request en puerto 1812.", "success");
                break;
            case 13: // Trivia
                currentTriviaIdx = 0;
                triviaScore = 0;
                loadTriviaQuestion();
                break;
            case 14: // Conclusiones
                isFinalShieldActive = false;
                document.getElementById('final-shield-overlay').classList.add('opacity-0');
                document.getElementById('final-shield-overlay').classList.remove('opacity-100');
                document.getElementById('final-shield-icon').textContent = '🛡️';
                document.getElementById('final-shield-icon').className = 'relative flex items-center justify-center w-16 h-16 rounded-full bg-slate-800/40 border border-slate-700 text-slate-400 text-2xl font-bold transition duration-300';
                document.getElementById('shield-ping').className = 'absolute inset-0 bg-slate-500/20 rounded-full';
                document.getElementById('final-shield-title').textContent = 'Red Corporativa Convencional';
                document.getElementById('final-shield-desc').textContent = 'En este estado, los switches no tienen activas contramedidas de mitigación en Capa 2/3. La red es vulnerable a envenenamiento e inundación.';
                logToTerminal(14, "[WARN] Red corporativa vulnerable. Mitigaciones desactivadas.", "warning");
                break;
        }
    }

    // ==========================================
    // SIMULACIÓN 1: EPISTEMOLOGÍA Y ENFOQUES
    // ==========================================
    function setEpistMode(mode) {
        epistMode = mode;
        const tabs = ['audit', 'vuln', 'pentest'];
        tabs.forEach(t => {
            const btn = document.getElementById(`btn-epist-${t}`);
            const panel = document.getElementById(`epist-${t}-panel`);
            if (t === mode) {
                btn.classList.add('active');
                panel.classList.add('active');
            } else {
                btn.classList.remove('active');
                panel.classList.remove('active');
            }
        });

        if (mode === 'audit') {
            logToTerminal(1, "Iniciando análisis estático. Comparando configuraciones de switches contra estándares PCI-DSS.", "info");
        } else if (mode === 'vuln') {
            logToTerminal(1, "Cargado módulo de escáner automatizado Nessus. Listo para buscar firmas de CVE.", "info");
        } else if (mode === 'pentest') {
            logToTerminal(1, "Definiendo alcance ofensivo. Emulación de adversarios activos.", "info");
        }
    }

    // Bindings
    document.getElementById('btn-epist-audit').addEventListener('click', () => setEpistMode('audit'));
    document.getElementById('btn-epist-vuln').addEventListener('click', () => setEpistMode('vuln'));
    document.getElementById('btn-epist-pentest').addEventListener('click', () => setEpistMode('pentest'));

    // Checkboxes Auditoría
    const auditChecks = ['telnet', 'vlan1', 'pass'];
    auditChecks.forEach(c => {
        document.getElementById(`chk-audit-${c}`).addEventListener('change', (e) => {
            const checked = e.target.checked;
            if (c === 'telnet') {
                logToTerminal(1, checked ? "[PCI-DSS] OK: Telnet inactivo en switch." : "[PCI-DSS] ALERTA: Protocolo Telnet detectado (TCP 23) en switch perimetral.", checked ? "success" : "error");
            } else if (c === 'vlan1') {
                logToTerminal(1, checked ? "[PCI-DSS] OK: VLAN 1 nativa deshabilitada." : "[PCI-DSS] ALERTA: Puertos de usuario asignados a VLAN 1 (Vulnerable a VLAN Hopping).", checked ? "success" : "error");
            } else {
                logToTerminal(1, checked ? "[PCI-DSS] OK: Contraseña de enable cifrada." : "[PCI-DSS] ALERTA: Contraseña de enable en texto plano o cifrado débil (Type 5).", checked ? "success" : "error");
            }
        });
    });

    // Run Nessus scan
    document.getElementById('btn-run-nessus').addEventListener('click', () => {
        if (nessusScanned) return;
        nessusScanned = true;
        
        logToTerminal(1, "Escaneo iniciado. Dirección IPv4 objetivo: 192.168.1.0/24...", "info");
        const list = document.getElementById('vuln-scan-list');
        list.innerHTML = '<div class="text-xs text-blue-400 py-4 animate-pulse text-center">Analizando puertos TCP/UDP del Gateway y Hosts...</div>';
        
        setTimeout(() => {
            list.innerHTML = `
                <div class="space-y-1.5 text-xs">
                    <div class="flex justify-between p-1 bg-red-950/20 border border-red-900/40 rounded text-red-400">
                        <span>CVE-2020-1350 (DNS SigRed)</span>
                        <span class="font-bold">CRÍTICO (10.0)</span>
                    </div>
                    <div class="flex justify-between p-1 bg-red-950/20 border border-red-900/40 rounded text-red-400">
                        <span>CVE-2021-44228 (Log4Shell)</span>
                        <span class="font-bold">CRÍTICO (10.0)</span>
                    </div>
                    <div class="flex justify-between p-1 bg-yellow-950/20 border border-yellow-900/40 rounded text-yellow-400">
                        <span>CVE-2021-34527 (PrintNightmare)</span>
                        <span class="font-bold">ALTO (8.8)</span>
                    </div>
                </div>
            `;
            logToTerminal(1, "[NESSUS] Escaneo completado. Encontradas 2 vulnerabilidades críticas y 1 alta en base de datos NVD.", "success");
        }, 1500);
    });

    // Box type pentest
    document.getElementById('btn-box-black').addEventListener('click', () => {
        document.getElementById('btn-box-black').classList.add('active');
        document.getElementById('btn-box-grey').classList.remove('active');
        document.getElementById('pentest-target-node').textContent = 'Firewall Perimetral Externo';
        document.getElementById('pentest-desc').textContent = 'Caja Negra: Pentester inicia desde la WAN sin información interna ni permisos.';
        logToTerminal(1, "[PENTEST] Iniciando ataque externo desde dirección IP remota. Escaneando firewall.", "warning");
    });

    document.getElementById('btn-box-grey').addEventListener('click', () => {
        document.getElementById('btn-box-black').classList.remove('active');
        document.getElementById('btn-box-grey').classList.add('active');
        document.getElementById('pentest-target-node').textContent = 'Puerto Sala Juntas (Fa0/5)';
        document.getElementById('pentest-desc').textContent = 'Caja Gris: El pentester inicia con un puerto activo y credenciales de usuario básico.';
        logToTerminal(1, "[PENTEST] Pentester conectado localmente en puerto de acceso básico. Intentando escalación lateral.", "warning");
    });


    // ==========================================
    // SIMULACIÓN 2: CALCULADORA CVSS v3.1
    // ==========================================
    const cvssAv = document.getElementById('cvss-av');
    const cvssAc = document.getElementById('cvss-ac');
    const cvssPr = document.getElementById('cvss-pr');
    const cvssUi = document.getElementById('cvss-ui');
    const cvssS = document.getElementById('cvss-s');
    const cvssScoreCard = document.getElementById('cvss-score-card');
    const cvssScoreVal = document.getElementById('cvss-score-val');
    const cvssScoreSev = document.getElementById('cvss-score-severity');
    const cvssVectorStr = document.getElementById('cvss-vector-str');
    const cvssExplanation = document.getElementById('cvss-explanation');

    function calculateCvss() {
        const av = parseFloat(cvssAv.value);
        const ac = parseFloat(cvssAc.value);
        const prVal = cvssPr.value;
        const ui = parseFloat(cvssUi.value);
        const scope = cvssS.value;
        
        // C, I, A constant at High (0.56) for simulation simplicity
        const c = 0.56;
        const i = 0.56;
        const a = 0.56;

        let pr = 0.85;
        if (scope === 'unchanged') {
            if (prVal === '0.85') pr = 0.85; // None
            else if (prVal === '0.62') pr = 0.62; // Low
            else pr = 0.27; // High
        } else {
            if (prVal === '0.85') pr = 0.85;
            else if (prVal === '0.62') pr = 0.68;
            else pr = 0.50;
        }

        const exploitability = 8.22 * av * ac * pr * ui;
        const iss = 1 - ((1 - c) * (1 - i) * (1 - a));
        
        let impact = 0;
        if (scope === 'unchanged') {
            impact = 6.42 * iss;
        } else {
            impact = 7.52 * (iss - 0.029) - 3.25 * Math.pow(iss - 0.02, 15);
        }

        let score = 0;
        if (impact > 0) {
            if (scope === 'unchanged') {
                score = Math.min((impact + exploitability), 10);
            } else {
                score = Math.min(1.08 * (impact + exploitability), 10);
            }
        }
        
        score = Math.round(score * 10) / 10;
        
        // Update DOM
        cvssScoreVal.textContent = score.toFixed(1);
        
        // Update badge severity & colors
        cvssScoreCard.className = 'cvss-badge-card';
        let severity = 'Bajo';
        if (score >= 9.0) {
            severity = 'Crítico';
            cvssScoreCard.classList.add('critical');
        } else if (score >= 7.0) {
            severity = 'Alto';
            cvssScoreCard.classList.add('high');
        } else if (score >= 4.0) {
            severity = 'Medio';
            cvssScoreCard.classList.add('medium');
        } else {
            cvssScoreCard.classList.add('low');
        }
        cvssScoreSev.textContent = severity;

        // Build simple vector
        const avStr = av === 0.85 ? 'N' : av === 0.62 ? 'A' : av === 0.55 ? 'L' : 'P';
        const acStr = ac === 0.77 ? 'L' : 'H';
        const prStr = prVal === '0.85' ? 'N' : prVal === '0.62' ? 'L' : 'H';
        const uiStr = ui === 0.85 ? 'N' : 'R';
        const sStr = scope === 'changed' ? 'C' : 'U';
        
        const vector = `CVSS:3.1/AV:${avStr}/AC:${acStr}/PR:${prStr}/UI:${uiStr}/S:${sStr}/C:H/I:H/A:H`;
        cvssVectorStr.textContent = vector;

        // Explanation text builder
        let scopeAnalysis = '';
        if (scope === 'changed') {
            scopeAnalysis = 'El Scope CAMBIADO indica que el exploit compromete capas lógicas y físicas de seguridad externas (ej. salta de la máquina virtual al hipervisor).';
        } else {
            scopeAnalysis = 'El Scope sin cambios indica que los daños se limitan lógicamente al componente vulnerado.';
        }
        
        cvssExplanation.innerHTML = `<strong>Análisis del Caso</strong>: Explotable con vector AV:${avStr} y complejidad ${acStr === 'L' ? 'Baja' : 'Alta'}. ${scopeAnalysis}`;
        logToTerminal(2, `Cálculo CVSS actualizado: Score = ${score} (${severity}). Vector: ${vector}`, "info");
    }

    function loadCvssPreset(name) {
        if (name === 'sigred') {
            cvssAv.value = "0.85"; // Network
            cvssAc.value = "0.77"; // Low
            cvssPr.value = "0.85"; // None
            cvssUi.value = "0.85"; // None
            cvssS.value = "changed";
        } else if (name === 'log4shell') {
            cvssAv.value = "0.85";
            cvssAc.value = "0.77";
            cvssPr.value = "0.85";
            cvssUi.value = "0.85";
            cvssS.value = "changed";
        } else if (name === 'printnightmare') {
            cvssAv.value = "0.85";
            cvssAc.value = "0.77";
            cvssPr.value = "0.62"; // Low
            cvssUi.value = "0.85";
            cvssS.value = "changed";
        }
        calculateCvss();
    }

    [cvssAv, cvssAc, cvssPr, cvssUi, cvssS].forEach(el => el.addEventListener('change', calculateCvss));
    
    document.querySelectorAll('.btn-cvss-preset').forEach(btn => {
        btn.addEventListener('click', () => {
            loadCvssPreset(btn.getAttribute('data-preset'));
        });
    });


    // ==========================================
    // SIMULACIÓN 3: ANATOMÍA DEL PROTOCOLO ARP
    // ==========================================
    document.querySelectorAll('[data-field]').forEach(el => {
        el.addEventListener('click', () => {
            const field = el.getAttribute('data-field');
            const descBox = document.getElementById('arp-field-desc');
            
            const fieldDesc = {
                htype: "Hardware Type (HTYPE): Especifica el tipo de protocolo físico de red local. Valor: 0x0001 para Ethernet (2 Bytes).",
                ptype: "Protocol Type (PTYPE): Define el protocolo de capa de red de nivel superior mapeado. Valor: 0x0800 para IPv4 (2 Bytes).",
                hlen: "Hardware Address Length (HLEN): Especifica la longitud en bytes de las direcciones físicas. Valor: 6 para direcciones MAC (1 Byte).",
                plen: "Protocol Address Length (PLEN): Especifica la longitud en bytes del direccionamiento lógico. Valor: 4 para IPv4 (1 Byte).",
                oper: "Operation Code (OPER): Indica la naturaleza del paquete ARP. Valor: 1 para solicitudes ARP Request y 2 para respuestas ARP Reply (2 Bytes).",
                sha: "Sender Hardware Address (SHA): Contiene la dirección MAC física del dispositivo emisor del paquete ARP (6 Bytes).",
                spa: "Sender Protocol Address (SPA): Contiene la dirección IP lógica del dispositivo emisor del paquete ARP (4 Bytes).",
                tha: "Target Hardware Address (THA): Contiene la dirección MAC del host destino. En solicitudes (Request) se inicializa a 00:00:00:00:00:00 (6 Bytes).",
                tpa: "Target Protocol Address (TPA): Dirección IP lógica del host que se desea resolver en el segmento (4 Bytes)."
            };

            descBox.innerHTML = `<strong>${field.toUpperCase()}:</strong> ${fieldDesc[field]}`;
            logToTerminal(3, `Inspeccionando cabecera ARP campo: ${field.toUpperCase()}`, "info");
        });
    });

    document.getElementById('btn-send-arp-req').addEventListener('click', () => {
        if (isArpAnimating) return;
        isArpAnimating = true;

        const packet = document.getElementById('arp-flow-packet');
        const cableA = document.getElementById('cable-a-sw');
        const cableB = document.getElementById('cable-b-sw');
        const cableC = document.getElementById('cable-c-sw');

        // Initial position (Host A)
        packet.className = 'packet-node-dynamic';
        packet.style.left = '10%';
        packet.style.top = '50%';
        packet.classList.remove('hidden');

        logToTerminal(3, "Host A (192.168.1.10) emite ARP Request en broadcast: '¿Quién tiene 192.168.1.20?'", "info");
        cableA.setAttribute('class', 'cable-line active');

        // Step 1: Host A -> Switch
        setTimeout(() => {
            packet.style.left = '50%';
            packet.style.top = '50%';
        }, 100);

        // Step 2: Switch Broadcast -> Host B & Host C
        setTimeout(() => {
            logToTerminal(3, "Switch Catalyst inunda tramas de difusión a todos los puertos activos.", "info");
            cableB.setAttribute('class', 'cable-line active');
            cableC.setAttribute('class', 'cable-line active');
            
            // We duplicate or show propagation to Host C
            packet.style.left = '90%';
            packet.style.top = '75%';
        }, 900);

        setTimeout(() => {
            logToTerminal(3, "[DISCARD] Host C (192.168.1.30) descarta la trama: dirección IP no coincide (TPA Mismatch).", "error");
            logToTerminal(3, "[ACCEPT] Host B (192.168.1.20) acepta la trama y actualiza su caché ARP local.", "success");
            
            // Move packet to Host B to simulate unicast response
            packet.style.left = '90%';
            packet.style.top = '25%';
            cableC.setAttribute('class', 'cable-line');
        }, 1700);

        // Step 3: Host B Reply -> Switch -> Host A (Unicast)
        setTimeout(() => {
            logToTerminal(3, "Host B envía ARP Reply (Unicast): '192.168.1.20 está en 00:22:22'", "success");
            packet.style.left = '50%';
            packet.style.top = '50%';
        }, 2600);

        setTimeout(() => {
            packet.style.left = '10%';
            packet.style.top = '50%';
            cableB.setAttribute('class', 'cable-line');
        }, 3400);

        setTimeout(() => {
            packet.classList.add('hidden');
            cableA.setAttribute('class', 'cable-line');
            logToTerminal(3, "Host A recibe ARP Reply. Tabla ARP del Host A actualizada: 192.168.1.20 -> 00:22:22.", "success");
            isArpAnimating = false;
        }, 4200);
    });


    // ==========================================
    // SIMULACIÓN 4: ARP SPOOFING / MitM
    // ==========================================
    document.getElementById('chk-ip-forward').addEventListener('change', (e) => {
        ipForwardEnabled = e.target.checked;
        logToTerminal(4, `net.ipv4.ip_forward configurado en: ${ipForwardEnabled ? '1 (Activo)' : '0 (Inactivo)'}`, ipForwardEnabled ? "success" : "warning");
    });

    document.getElementById('btn-run-arpspoof').addEventListener('click', () => {
        if (isArpSpoofing) {
            // Detener arpspoof
            clearInterval(arpSpoofInterval);
            arpSpoofInterval = null;
            isArpSpoofing = false;
            document.getElementById('btn-run-arpspoof').textContent = 'Lanzar arpspoof';
            document.getElementById('btn-run-arpspoof').className = 'btn btn-primary text-xs px-3 py-1.5';
            logToTerminal(4, "Ataque arpspoof detenido. Los cachés ARP de las víctimas volverán a la normalidad lentamente.", "info");
        } else {
            // Iniciar arpspoof
            isArpSpoofing = true;
            document.getElementById('btn-run-arpspoof').textContent = 'Detener arpspoof';
            document.getElementById('btn-run-arpspoof').className = 'btn btn-secondary text-xs px-3 py-1.5 bg-red-800 text-white hover:bg-red-700';
            
            logToTerminal(4, "[ALERT] Generando tramas ARP Reply falsas hacia Víctima y Gateway.", "error");
            
            // Change ARP Cache on Victims
            document.getElementById('victim-cache-mac').textContent = '00:FF:FF (Kali)';
            document.getElementById('victim-cache-mac').className = 'data-highlight-alert font-mono text-[11px] font-bold block';
            
            document.getElementById('router-cache-mac').textContent = '00:FF:FF (Kali)';
            document.getElementById('router-cache-mac').className = 'data-highlight-alert font-mono text-[11px] font-bold block';

            arpSpoofInterval = setInterval(() => {
                logToTerminal(4, "Enviando tramas: arpspoofing local de forma bidireccional...", "warning");
            }, 3000);
        }
    });

    document.getElementById('btn-send-victim-http').addEventListener('click', () => {
        logToTerminal(4, "Víctima (192.168.1.10) inicia petición Web HTTP hacia internet...", "info");
        
        setTimeout(() => {
            if (isArpSpoofing) {
                if (ipForwardEnabled) {
                    logToTerminal(4, "[MITM] Tráfico de la víctima pasa por Kali. Interceptada petición HTTP POST.", "success");
                    logToTerminal(4, "[ROBADO] credenciales capturadas: usuario=admin & pass=ClaveSegura123", "success");
                    logToTerminal(4, "[FORWARD] Redirigiendo trama al Router legítimo para no alertar a la víctima.", "info");
                } else {
                    logToTerminal(4, "[DoS] Tráfico de la víctima llega a Kali pero es descartado (IP Forwarding inactivo). Víctima pierde internet.", "error");
                }
            } else {
                logToTerminal(4, "Tráfico HTTP viaja de forma directa y segura al Gateway (Caché ARP legítima).", "success");
            }
        }, 1000);
    });

    document.getElementById('btn-reset-arpspoof').addEventListener('click', () => {
        if (arpSpoofInterval) {
            clearInterval(arpSpoofInterval);
            arpSpoofInterval = null;
        }
        isArpSpoofing = false;
        document.getElementById('btn-run-arpspoof').textContent = 'Lanzar arpspoof';
        document.getElementById('btn-run-arpspoof').className = 'btn btn-primary text-xs px-3 py-1.5';
        
        document.getElementById('victim-cache-mac').textContent = '00:11:11 (Real)';
        document.getElementById('victim-cache-mac').className = 'text-emerald-500 font-mono text-[11px] font-bold block';
        
        document.getElementById('router-cache-mac').textContent = '00:22:22 (Real)';
        document.getElementById('router-cache-mac').className = 'text-emerald-500 font-mono text-[11px] font-bold block';
        
        document.getElementById('chk-ip-forward').checked = false;
        ipForwardEnabled = false;
        
        const terminal = logs[4];
        if (terminal) {
            terminal.innerHTML = '<span class="log-info">[KALI] Kali Linux escuchando tramas. En espera de órdenes...</span>';
        }
        logToTerminal(4, "Simulación restablecida al estado original de red segura.", "success");
    });


    // ==========================================
    // SIMULACIÓN 5: MAC FLOODING
    // ==========================================
    const macofSlider = document.getElementById('macof-slider');
    const macofVal = document.getElementById('macof-rate-val');
    const camTableRows = document.getElementById('cam-table-entries');

    function updateCamTableDOM() {
        camTableRows.innerHTML = '';
        camTableEntries.forEach(entry => {
            const div = document.createElement('div');
            div.className = 'flex justify-between border-b border-slate-950 pb-1';
            
            const macSpan = document.createElement('span');
            macSpan.textContent = entry.mac;
            if (entry.mac.includes('Fake')) {
                macSpan.className = 'text-red-400 font-mono';
            } else if (entry.mac.includes('PC')) {
                macSpan.className = 'text-slate-300';
            } else {
                macSpan.className = 'text-blue-400';
            }
            
            const portSpan = document.createElement('span');
            portSpan.textContent = entry.port;
            portSpan.className = 'font-mono text-slate-500';

            div.appendChild(macSpan);
            div.appendChild(portSpan);
            camTableRows.appendChild(div);
        });
    }

    macofSlider.addEventListener('input', (e) => {
        const val = parseInt(e.target.value);
        macofSliderValue = val;
        macofVal.textContent = val * 50; // virtual speed

        if (val === 0) {
            if (macofInterval) clearInterval(macofInterval);
            macofInterval = null;
            document.getElementById('switch-cam-status-label').textContent = 'Estado: Normal (Filtro Activo)';
            document.getElementById('switch-cam-status-label').className = 'text-[10px] text-slate-400 mt-4';
            logToTerminal(5, "Ataque macof inactivo. La tabla CAM retiene las MACs dinámicas por timeout.", "info");
        } else {
            if (!macofInterval) {
                macofInterval = setInterval(() => {
                    // Inject randomized MACs
                    const hexChars = '0123456789abcdef';
                    let randomMac = '00:';
                    for (let i = 0; i < 5; i++) {
                        randomMac += hexChars[Math.floor(Math.random()*16)] + hexChars[Math.floor(Math.random()*16)] + (i < 4 ? ':' : '');
                    }
                    
                    if (camTableEntries.length < 15) {
                        camTableEntries.unshift({ mac: `${randomMac} (Fake)`, port: 'Fa0/24' });
                    } else {
                        // pop and push to simulate constant rotation
                        camTableEntries.pop();
                        camTableEntries.unshift({ mac: `${randomMac} (Fake)`, port: 'Fa0/24' });
                    }
                    
                    updateCamTableDOM();
                    logToTerminal(5, `macof inyectando tramas. Almacenando en switch MAC: ${randomMac} en puerto Fa0/24`, "warning");

                    const fillRatio = camTableEntries.filter(e => e.mac.includes('Fake')).length / 15;
                    if (fillRatio > 0.8) {
                        document.getElementById('switch-cam-status-label').textContent = 'Estado: CAM SATURADA (Fail-Open)';
                        document.getElementById('switch-cam-status-label').className = 'text-[10px] text-red-500 font-bold mt-4 animate-pulse';
                        
                        // LEDs flash amber
                        for (let i = 1; i <= 2; i++) {
                            const port = document.getElementById(`port-mac-${i}`);
                            if (port) port.className = 'h-6 bg-yellow-900 border border-yellow-500/80 rounded text-[8px] flex items-center justify-center text-yellow-400 animate-pulse';
                        }
                    }
                }, 400);
            }
        }
    });

    document.getElementById('btn-send-cam-msg').addEventListener('click', () => {
        logToTerminal(5, "Host A (Fa0/1) envía paquete privado unicast a Host B (Fa0/2)...", "info");
        const fillRatio = camTableEntries.filter(e => e.mac.includes('Fake')).length / 15;
        
        setTimeout(() => {
            if (fillRatio > 0.8) {
                logToTerminal(5, "[WARNING] Tabla CAM llena. Switch actúa en modo HUB. Paquete inundado por todos los puertos lógicos.", "error");
                logToTerminal(5, "[MitM] Kali Linux en Fa0/24 captura una copia del mensaje privado de Host A a Host B.", "success");
            } else {
                logToTerminal(5, "Switch reenvía de forma inteligente la trama únicamente por el puerto Fa0/2. Puerto Fa0/24 seguro y aislado.", "success");
            }
        }, 1000);
    });

    document.getElementById('btn-reset-cam-switch').addEventListener('click', () => {
        if (macofInterval) {
            clearInterval(macofInterval);
            macofInterval = null;
        }
        macofSliderValue = 0;
        document.getElementById('macof-slider').value = 0;
        document.getElementById('macof-rate-val').textContent = '0';
        
        document.getElementById('switch-cam-status-label').textContent = 'Estado: Normal (Filtro Activo)';
        document.getElementById('switch-cam-status-label').className = 'text-[10px] text-slate-400 mt-4';
        
        // Reset ports color
        for (let i = 1; i <= 2; i++) {
            const port = document.getElementById(`port-mac-${i}`);
            if (port) {
                port.className = 'h-6 bg-slate-950 border border-slate-800 rounded text-[8px] flex items-center justify-center text-slate-500';
            }
        }
        const port24 = document.getElementById('port-mac-24');
        if (port24) {
            port24.className = 'h-6 bg-red-950/20 border border-red-900/60 rounded text-[8px] flex items-center justify-center text-red-400';
        }
        
        camTableEntries = [
            { mac: '00:11:11:11:11:11 (PC A)', port: 'Fa0/1' },
            { mac: '00:22:22:22:22:22 (PC B)', port: 'Fa0/2' },
            { mac: '00:FF:FF:FF:FF:FF (Kali)', port: 'Fa0/24' }
        ];
        updateCamTableDOM();
        
        const terminal = logs[5];
        if (terminal) {
            terminal.innerHTML = '<span class="log-info">[SYS] Switch encendido. Memoria CAM stable. Entrada total: 3 de 1000.</span>';
        }
        logToTerminal(5, "Switch Catalyst reiniciado. Tabla CAM vaciada y puertos restablecidos al estado normal.", "success");
    });


    // ==========================================
    // SIMULACIÓN 6: SECUESTRO DE STP
    // ==========================================
    document.getElementById('btn-send-bpdu').addEventListener('click', () => {
        const val = parseInt(document.getElementById('stp-priority-input').value);
        stpAttackerPriority = val;

        logToTerminal(6, `Portátil de atacante inyecta BPDU con prioridad declarada de: ${val}`, "warning");

        const linkAB = document.getElementById('stp-link-ab');
        const linkAC = document.getElementById('stp-link-ac');
        const linkBC = document.getElementById('stp-link-bc');

        const nodeA = document.getElementById('stp-node-a');
        const nodeC = document.getElementById('stp-node-c');

        const labelA = document.getElementById('stp-label-a');
        const labelC = document.getElementById('stp-label-c');

        if (val === 0) {
            logToTerminal(6, "[STP] Switches detectan BPDU superior (Prioridad 0 < 32768). Iniciando convergencia de red...", "error");
            
            // Transition color to yellow
            linkAB.setAttribute('class', 'cable-line active stroke-yellow-500');
            linkAC.setAttribute('class', 'cable-line active stroke-yellow-500');
            linkBC.setAttribute('class', 'cable-line active stroke-yellow-500');

            setTimeout(() => {
                isStpHijacked = true;
                labelA.textContent = 'Switch A';
                labelC.textContent = 'Root Bridge (0)';
                
                nodeA.className = 'w-10 h-10 rounded bg-slate-800 border border-slate-700 flex items-center justify-center text-xs text-white';
                nodeC.className = 'w-10 h-10 rounded bg-slate-800 border-2 border-blue-500 flex items-center justify-center text-xs text-white';

                // Reconfigure links
                linkAB.setAttribute('class', 'cable-line blocked'); // Blocked
                linkAC.setAttribute('class', 'cable-line active');
                linkBC.setAttribute('class', 'cable-line active'); // Unblocked!

                logToTerminal(6, "[ALERT] Árbol lógico modificado. El host del atacante es el Root Bridge central. Tráfico redirigido.", "error");
            }, 2000);
        } else {
            if (isStpHijacked) {
                logToTerminal(6, "[STP] BPDU inyectada con prioridad inferior. Switches detectan la pérdida del Root Bridge artificial y recalculan la topología...", "warning");
                
                // Transition color to yellow
                linkAB.setAttribute('class', 'cable-line active stroke-yellow-500');
                linkAC.setAttribute('class', 'cable-line active stroke-yellow-500');
                linkBC.setAttribute('class', 'cable-line active stroke-yellow-500');
                
                setTimeout(() => {
                    isStpHijacked = false;
                    labelA.textContent = 'Root (32768)';
                    labelC.textContent = 'Switch C';
                    
                    nodeA.className = 'w-10 h-10 rounded bg-slate-800 border-2 border-blue-500 flex items-center justify-center text-xs text-white';
                    nodeC.className = 'w-10 h-10 rounded bg-slate-800 border border-slate-700 flex items-center justify-center text-xs text-white';
                    
                    // Reconfigure links
                    linkAB.setAttribute('class', 'cable-line active');
                    linkAC.setAttribute('class', 'cable-line active');
                    linkBC.setAttribute('class', 'cable-line blocked');
                    
                    logToTerminal(6, "[STP] Convergencia finalizada. Se ha restablecido a SW-A como el Root Bridge central legítimo.", "success");
                }, 2000);
            } else {
                setTimeout(() => {
                    logToTerminal(6, "[STP] BPDU ignorado: prioridad del anunciante es inferior al Root Bridge legítimo SW-A (32768).", "info");
                }, 800);
            }
        }
    });

    document.getElementById('btn-reset-stp').addEventListener('click', () => {
        isStpHijacked = false;
        stpAttackerPriority = 32768;
        document.getElementById('stp-priority-input').value = 32768;
        
        document.getElementById('stp-label-a').textContent = 'Root (32768)';
        document.getElementById('stp-label-c').textContent = 'Switch C';
        
        document.getElementById('stp-node-a').className = 'w-10 h-10 rounded bg-slate-800 border-2 border-blue-500 flex items-center justify-center text-xs text-white';
        document.getElementById('stp-node-c').className = 'w-10 h-10 rounded bg-slate-800 border border-slate-700 flex items-center justify-center text-xs text-white';
        
        document.getElementById('stp-link-ab').setAttribute('class', 'cable-line active');
        document.getElementById('stp-link-ac').setAttribute('class', 'cable-line active');
        document.getElementById('stp-link-bc').setAttribute('class', 'cable-line blocked');
        
        const terminal = logs[6];
        if (terminal) {
            terminal.innerHTML = '<span class="log-info">[STP] Red en convergencia. Raíz legítima elegida: SW-A.</span>';
        }
        logToTerminal(6, "Topología STP restablecida a su convergencia normal legítima.", "success");
    });


    // ==========================================
    // SIMULACIÓN 7: SALTO DE VLAN (VLAN HOPPING)
    // ==========================================
    function setVlanTab(tab) {
        activeVlanTab = tab;
        const btns = ['spoofing', 'tagging'];
        btns.forEach(t => {
            const btn = document.getElementById(`btn-vlan-${t}-tab`);
            const panel = document.getElementById(`vlan-${t}-panel`);
            if (t === tab) {
                btn.classList.add('active');
                panel.classList.add('active');
            } else {
                btn.classList.remove('active');
                panel.classList.remove('active');
            }
        });

        if (tab === 'spoofing') {
            logToTerminal(7, "Pestaña de Switch Spoofing abierta. Negociación DTP.", "info");
        } else {
            logToTerminal(7, "Pestaña de Double Tagging abierta. Salto con VLAN Nativa.", "info");
        }
    }

    document.getElementById('btn-vlan-spoofing-tab').addEventListener('click', () => setVlanTab('spoofing'));
    document.getElementById('btn-vlan-tagging-tab').addEventListener('click', () => setVlanTab('tagging'));

    document.getElementById('btn-send-dtp').addEventListener('click', () => {
        if (isDtpNegotiated) return;
        isDtpNegotiated = true;

        logToTerminal(7, "Kali Linux inyecta tramas DTP de tipo Dynamic Desirable...", "warning");
        const line = document.getElementById('vlan-dtp-line');
        line.className = 'h-[2px] bg-blue-500 flex-1 mx-3 filter drop-shadow(0 0 3px #3b82f6)';
        
        setTimeout(() => {
            document.getElementById('vlan-dtp-diagram').children[3].textContent = 'Puerto Switch (Fa0/24: TRUNK ACTIVO)';
            logToTerminal(7, "[ALERT] El switch Catalyst aceptó el enlace troncal. Kali tiene acceso a las tramas de todas las VLANs (10, 20, 30).", "error");
        }, 1200);
    });

    document.getElementById('btn-send-double-tag').addEventListener('click', () => {
        if (isDoubleTagAnimating) return;
        isDoubleTagAnimating = true;

        logToTerminal(7, "Generando paquete con doble etiquetado 802.1Q: Externo VLAN 10 (Nativa) e Interno VLAN 20.", "warning");
        const pkt = document.getElementById('vlan-tag-packet');
        const trunkLine = document.getElementById('vlan-trunk-line');

        pkt.style.left = '10%';
        pkt.style.top = '50%';
        pkt.textContent = 'Tag:10,20';
        pkt.classList.remove('hidden');

        // Step 1: Kali -> SW-1
        setTimeout(() => {
            pkt.style.left = '20%';
        }, 100);

        // Step 2: SW-1 strips Tag 10 and sends across trunk
        setTimeout(() => {
            logToTerminal(7, "SW-1 remueve etiqueta externa VLAN 10 por coincidir con la VLAN Nativa del enlace troncal.", "info");
            pkt.textContent = 'Tag:20';
            pkt.style.left = '75%';
            trunkLine.setAttribute('class', 'cable-line active');
        }, 1200);

        // Step 3: SW-2 delivers to VLAN 20
        setTimeout(() => {
            logToTerminal(7, "SW-2 recibe paquete con Tag 20. Lo entrega directamente en la VLAN 20 del Servidor Víctima.", "success");
            pkt.style.left = '90%';
            pkt.classList.add('hidden');
            trunkLine.setAttribute('class', 'cable-line');
            isDoubleTagAnimating = false;
        }, 2400);
    });


    // ==========================================
    // SIMULACIÓN 8: DHCP STARVATION
    // ==========================================
    document.getElementById('btn-dhcp-starve-attack').addEventListener('click', () => {
        if (isDhcpStarved) return;
        isDhcpStarved = true;

        logToTerminal(8, "Iniciando inundación de tramas DHCP Discover con MACs falsificadas...", "warning");
        const poolEl = document.getElementById('dhcp-pool-val');

        let interval = setInterval(() => {
            if (realDhcpPool > 0) {
                realDhcpPool--;
                poolEl.textContent = `Pool: ${realDhcpPool} IPs libres`;
            } else {
                clearInterval(interval);
                poolEl.textContent = 'Pool: 0 IPs libres (Agotado)';
                poolEl.className = 'text-[9px] code-font w-full text-left bg-red-950/20 text-red-400 p-2 rounded border border-red-900/60 animate-pulse';
                logToTerminal(8, "[ALERT] Servidor DHCP Real agotó todas sus direcciones IP disponibles del segmento.", "error");
            }
        }, 300);
    });

    document.getElementById('btn-dhcp-rogue-attack').addEventListener('click', () => {
        if (isDhcpRogueActive) return;
        isDhcpRogueActive = true;

        const container = document.getElementById('dhcp-rogue-container');
        const title = document.getElementById('dhcp-rogue-title');
        const status = document.getElementById('dhcp-rogue-status');

        container.className = 'bg-red-950/20 border border-red-500/40 p-2.5 rounded flex flex-col items-center animate-pulse';
        title.textContent = 'Rogue DHCP Server';
        title.className = 'text-xs font-bold text-red-400 block mb-1';
        status.textContent = 'Estado: Escuchando';
        status.className = 'text-[9px] text-red-500 block font-mono font-bold';

        logToTerminal(8, "[DAEMON] Servidor DHCP Rogue activo en Kali Linux (10.10.0.99). Listo para inyectar Gateway.", "success");
    });

    document.getElementById('btn-dhcp-connect-client').addEventListener('click', () => {
        logToTerminal(8, "Cliente se conecta al puerto de acceso del switch y solicita configuración IP...", "info");
        const clientBox = document.getElementById('dhcp-client-config-box');

        setTimeout(() => {
            if (isDhcpStarved && isDhcpRogueActive) {
                clientIpAssigned = '10.10.0.50';
                clientGwAssigned = '10.10.0.99 (Rogue)';
                
                clientBox.innerHTML = `IP: ${clientIpAssigned}<br>GW: ${clientGwAssigned}`;
                clientBox.className = 'text-[8px] code-font text-left bg-red-950/20 text-red-400 p-2 rounded border border-red-900/60 w-full animate-pulse';
                
                logToTerminal(8, "[CRÍTICO] Cliente recibió parámetros del servidor Rogue de Kali. Tráfico desviado exitosamente.", "error");
            } else if (isDhcpStarved) {
                clientBox.innerHTML = 'IP: APIPA (169.254.x.x)<br>GW: Sin asignar';
                clientBox.className = 'text-[8px] code-font text-left bg-slate-950 p-2 rounded border border-slate-900 w-full';
                logToTerminal(8, "[DoS] Servidor real no responde por falta de IPs libres. Cliente asigna dirección APIPA auto-configurada.", "error");
            } else {
                clientIpAssigned = '10.10.0.10';
                clientGwAssigned = '10.10.0.1 (Real)';
                clientBox.innerHTML = `IP: ${clientIpAssigned}<br>GW: ${clientGwAssigned}`;
                logToTerminal(8, "Servidor legítimo responde rápido y asigna configuración correcta al nuevo host cliente.", "success");
            }
        }, 1200);
    });

    document.getElementById('btn-reset-dhcp').addEventListener('click', () => {
        realDhcpPool = 5;
        isDhcpStarved = false;
        isDhcpRogueActive = false;
        clientIpAssigned = '';
        clientGwAssigned = '';
        
        document.getElementById('dhcp-pool-val').textContent = 'Pool: 5 IPs libres';
        document.getElementById('dhcp-pool-val').className = 'text-[9px] code-font w-full text-left bg-slate-950 p-2 rounded border border-slate-900';
        
        document.getElementById('dhcp-rogue-container').className = 'bg-slate-900/60 p-2.5 rounded border border-slate-800';
        document.getElementById('dhcp-rogue-title').textContent = 'Rogue Server Off';
        document.getElementById('dhcp-rogue-title').className = 'text-xs font-bold text-slate-400 block mb-1';
        document.getElementById('dhcp-rogue-status').textContent = 'Estado: Inactivo';
        document.getElementById('dhcp-rogue-status').className = 'text-[9px] text-slate-400 block font-mono';
        
        document.getElementById('dhcp-client-config-box').innerHTML = 'IP: [Vacío]<br>GW: [Vacío]';
        document.getElementById('dhcp-client-config-box').className = 'text-[8px] code-font text-left bg-slate-950 p-2 rounded border border-slate-900 w-full';
        
        const terminal = logs[8];
        if (terminal) {
            terminal.innerHTML = '<span class="log-info">[DHCP] Escuchando peticiones broadcast en puerto UDP 67.</span>';
        }
        logToTerminal(8, "Servidor DHCP real restablecido. Pool de IPs restaurado a 5. Servidor Rogue desactivado.", "success");
    });


    // ==========================================
    // SIMULACIÓN 9: IPv6 NDP/RA SPOOFING
    // ==========================================
    document.getElementById('btn-ipv6-ndp').addEventListener('click', () => {
        if (isNdpSpoofed) return;
        isNdpSpoofed = true;

        logToTerminal(9, "Inyectando tramas falsificadas de Neighbor Advertisement (ICMPv6 Tipo 136)...", "warning");
        const cache = document.getElementById('ipv6-neighbor-cache-box');
        
        setTimeout(() => {
            cache.textContent = 'fe80::1 -> 00:FF:FF:FF (Falso)';
            cache.className = 'w-full text-[10px] code-font bg-red-950/20 text-red-400 p-2.5 rounded border border-red-900/60 animate-pulse';
            logToTerminal(9, "[ALERT] Caché de vecinos del host actualizado. fe80::1 apunta a la MAC de Kali.", "error");
        }, 1000);
    });

    document.getElementById('btn-ipv6-ra').addEventListener('click', () => {
        if (isRaHijacked) return;
        isRaHijacked = true;

        logToTerminal(9, "Inyectando anuncios de enrutador falsos (ICMPv6 Tipo 134) con prioridad de Gateway Alta.", "warning");
        const gw = document.getElementById('ipv6-gateway-status-box');

        setTimeout(() => {
            gw.textContent = 'fe80::99 (Rogue RA)';
            gw.className = 'w-full text-[10px] code-font bg-red-950/20 text-red-400 p-2.5 rounded border border-red-900/60 text-center animate-pulse';
            logToTerminal(9, "[ALERT] El host autoconfiguró su puerta de enlace a la dirección link-local del atacante.", "error");
        }, 1000);
    });

    document.getElementById('btn-reset-ipv6').addEventListener('click', () => {
        isNdpSpoofed = false;
        isRaHijacked = false;
        
        document.getElementById('ipv6-neighbor-cache-box').textContent = 'fe80::1 -> 00:22:22 (Real)';
        document.getElementById('ipv6-neighbor-cache-box').className = 'w-full text-[10px] code-font bg-slate-950 p-2.5 rounded border border-slate-900';
        
        document.getElementById('ipv6-gateway-status-box').textContent = 'fe80::1 (Legítimo)';
        document.getElementById('ipv6-gateway-status-box').className = 'w-full text-[10px] code-font bg-slate-950 p-2.5 rounded border border-slate-900 text-center';
        
        const terminal = logs[9];
        if (terminal) {
            terminal.innerHTML = '<span class="log-info">[SYS] NDP escuchando paquetes ICMPv6 de vecino en multicast.</span>';
        }
        logToTerminal(9, "Configuración IPv6 restablecida. Puerta de enlace y caché NDP limpiados.", "success");
    });


    // ==========================================
    // SIMULACIÓN 10: TERMINAL KALI LINUX
    // ==========================================
    const kaliLogs = {
        arpscan: "sudo arp-scan -I eth0 --localnet\nInterface: eth0, datalink type: EN10MB (Ethernet)\nStarting arp-scan 1.9.7 with 256 hosts...\n192.168.1.1      00:50:56:c0:00:08      VMware, Inc. (Gateway)\n192.168.1.10     00:0c:29:11:22:33      VMware, Inc. (Victim PC)\n\n2 packets received by filter, 0 packets dropped by kernel",
        forward: "sudo sysctl -w net.ipv4.ip_forward=1\nnet.ipv4.ip_forward = 1",
        arpspoof: "arpspoof -i eth0 -t 192.168.1.10 192.168.1.1\n0:c:29:ab:cd:ef 0:c:29:11:22:33 0806 42: arp reply 192.168.1.1 is-at 0:c:29:ab:cd:ef\n0:c:29:ab:cd:ef 0:50:56:c0:0:8 0806 42: arp reply 192.168.1.10 is-at 0:c:29:ab:cd:ef",
        tshark: "tshark -i eth0 -Y \"http.request.method == 'POST'\"\nCapturing on 'eth0'\n  1 0.000000000 192.168.1.10 -> 192.168.1.1  HTTP 455 POST /login.php HTTP/1.1\n\n[CAPTURED DATA] Form fields:\ntxtUsuario=admin\ntxtPassword=ClaveSegura123"
    };

    function runKaliTerminal(cmdKey) {
        const shell = document.getElementById('kali-console-output');
        const prompt = '<span class="cli-prompt kali">root@kali:~#</span>';
        
        let cmdText = '';
        if (cmdKey === 'arpscan') cmdText = 'sudo arp-scan -I eth0 --localnet';
        else if (cmdKey === 'forward') cmdText = 'sudo sysctl -w net.ipv4.ip_forward=1';
        else if (cmdKey === 'arpspoof') cmdText = 'sudo arpspoof -i eth0 -t 192.168.1.10 192.168.1.1';
        else cmdText = 'tshark -i eth0 -Y "http.request.method == \'POST\'"';

        logToTerminal(10, `Ejecutando comando: ${cmdText}`, "info");

        // Typing effect simulation
        shell.innerHTML = `${prompt} ${cmdText}<br><span class="text-slate-400">Procesando...</span>`;
        
        setTimeout(() => {
            const pre = document.createElement('pre');
            pre.className = 'text-slate-300 font-mono text-[11px] whitespace-pre-wrap mt-1 leading-relaxed';
            pre.innerHTML = kaliLogs[cmdKey];
            shell.innerHTML = `${prompt} ${cmdText}`;
            shell.appendChild(pre);
            shell.innerHTML += `<br>${prompt} <span class="animate-pulse">_</span>`;
            shell.scrollTop = shell.scrollHeight;
            logToTerminal(10, `Comando completado exitosamente en terminal de Kali.`, "success");
        }, 1000);
    }

    document.getElementById('btn-cmd-arpscan').addEventListener('click', () => runKaliTerminal('arpscan'));
    document.getElementById('btn-cmd-forward').addEventListener('click', () => runKaliTerminal('forward'));
    document.getElementById('btn-cmd-arpspoof').addEventListener('click', () => runKaliTerminal('arpspoof'));
    document.getElementById('btn-cmd-tshark').addEventListener('click', () => runKaliTerminal('tshark'));


    // ==========================================
    // SIMULACIÓN 11: Switch Cisco IOSCLI
    // ==========================================
    document.getElementById('btn-mit-portsec').addEventListener('click', () => {
        mitPortSecured = true;
        const shell = document.getElementById('cisco-console-output');
        shell.innerHTML = `
            <span class="cli-prompt cisco">Switch(config)#</span> interface FastEthernet 0/1<br>
            <span class="cli-prompt cisco">Switch(config-if)#</span> switchport mode access<br>
            <span class="cli-prompt cisco">Switch(config-if)#</span> switchport port-security<br>
            <span class="cli-prompt cisco">Switch(config-if)#</span> switchport port-security maximum 1<br>
            <span class="cli-prompt cisco">Switch(config-if)#</span> switchport port-security violation shutdown<br>
            <span class="cli-prompt cisco">Switch(config-if)#</span> end<br>
            Switch# <span class="animate-pulse">_</span>
        `;
        logToTerminal(11, "Port-Security configurado en Fa0/1. Máximo 1 MAC, acción: shutdown.", "success");
    });

    document.getElementById('btn-mit-dhcpdai').addEventListener('click', () => {
        mitDhcpDaiSecured = true;
        const shell = document.getElementById('cisco-console-output');
        shell.innerHTML = `
            <span class="cli-prompt cisco">Switch(config)#</span> ip dhcp snooping<br>
            <span class="cli-prompt cisco">Switch(config)#</span> ip dhcp snooping vlan 10<br>
            <span class="cli-prompt cisco">Switch(config)#</span> ip arp inspection vlan 10<br>
            <span class="cli-prompt cisco">Switch(config)#</span> interface FastEthernet 0/24<br>
            <span class="cli-prompt cisco">Switch(config-if)#</span> ip dhcp snooping trust<br>
            <span class="cli-prompt cisco">Switch(config-if)#</span> end<br>
            Switch# <span class="animate-pulse">_</span>
        `;
        logToTerminal(11, "DHCP Snooping y Dynamic ARP Inspection activos en la VLAN 10 corporativa.", "success");
    });

    document.getElementById('btn-mit-bpduguard').addEventListener('click', () => {
        mitBpduGuardSecured = true;
        const shell = document.getElementById('cisco-console-output');
        shell.innerHTML = `
            <span class="cli-prompt cisco">Switch(config)#</span> interface range FastEthernet 0/1 - 10<br>
            <span class="cli-prompt cisco">Switch(config-if-range)#</span> spanning-tree bpduguard enable<br>
            <span class="cli-prompt cisco">Switch(config-if-range)#</span> end<br>
            Switch# <span class="animate-pulse">_</span>
        `;
        logToTerminal(11, "BPDU Guard habilitado en interfaces de rango FastEthernet 0/1 a 0/10.", "success");
    });

    document.getElementById('btn-mit-test-defense').addEventListener('click', () => {
        const shell = document.getElementById('cisco-console-output');
        logToTerminal(11, "Simulando ataques de red L2/L3 para auditar la resistencia del conmutador...", "info");
        
        setTimeout(() => {
            if (mitPortSecured && mitDhcpDaiSecured && mitBpduGuardSecured) {
                shell.innerHTML = `
                    Switch#<br>
                    <span class="cisco-violation-warning block">*Jun 16 02:40:15.220: %PORT_SECURITY-2-PSECURE_VIOLATION: Security violation by MAC 00e0.ab12.cd34 on interface FastEthernet0/1. Port state: err-disabled.</span>
                    <span class="cisco-violation-warning block">*Jun 16 02:40:16.890: %SW_DAI-4-DHCP_SNOOPING_DYNDN_VIOLATION: Invalid ARP packet dropped on interface FastEthernet0/10. MAC: 000c.29ff.ffff, IP: 192.168.1.1</span>
                    <span class="cisco-violation-warning block">*Jun 16 02:40:18.005: %SPANTREE-2-RX_PORTFAST: Keepalive BPDU received on port FastEthernet0/5 with BPDU Guard enabled. Disabling port.</span>
                    Switch# <span class="animate-pulse">_</span>
                `;
                logToTerminal(11, "[AUDIT] Resistencia 100%. Todos los ataques bloqueados por IOS.", "success");
            } else {
                shell.innerHTML = `
                    Switch#<br>
                    <span class="text-yellow-500 font-mono block">[WARN] Tráfico inusual. Red vulnerable. Tabla CAM desbordada y cachés locales envenenados por falta de directivas de hardening.</span>
                    Switch# <span class="animate-pulse">_</span>
                `;
                logToTerminal(11, "[AUDIT] Vulnerabilidades detectadas. Configurar directivas de mitigación.", "error");
            }
        }, 1200);
    });


    // ==========================================
    // SIMULACIÓN 12: 802.1X RADIUS AUTH
    // ==========================================
    document.getElementById('btn-submit-8021x').addEventListener('click', () => {
        const user = document.getElementById('auth-username').value;
        const led = document.getElementById('auth-port-led');
        const desc = document.getElementById('auth-status-desc');

        logToTerminal(12, `Suplicante emite paquete EAPOL-Start/Response con usuario: ${user}`, "info");

        setTimeout(() => {
            logToTerminal(12, "Switch encapsula en RADIUS Access-Request y lo reenvía al servidor ISE.", "info");
        }, 500);

        setTimeout(() => {
            if (user === 'dev_sistemas') {
                led.className = 'w-16 h-16 rounded-full bg-purple-600 border-4 border-purple-500 flex items-center justify-center text-[10px] text-white font-bold animate-pulse';
                led.textContent = 'VLAN 40';
                desc.innerHTML = '<strong>Access-Accept</strong>: Autenticación exitosa. Asignación automática a VLAN 40 (Sistemas).';
                logToTerminal(12, "[ISE] Access-Accept: Usuario autenticado en AD. Asignando VLAN 40.", "success");
            } else if (user === 'user_finanzas') {
                led.className = 'w-16 h-16 rounded-full bg-yellow-600 border-4 border-yellow-500 flex items-center justify-center text-[10px] text-white font-bold animate-pulse';
                led.textContent = 'VLAN 30';
                desc.innerHTML = '<strong>Access-Accept</strong>: Autenticación exitosa. Asignación automática a VLAN 30 (Finanzas).';
                logToTerminal(12, "[ISE] Access-Accept: Usuario autenticado en AD. Asignando VLAN 30.", "success");
            } else {
                led.className = 'w-16 h-16 rounded-full bg-red-600 border-4 border-red-500 flex items-center justify-center text-[10px] text-white font-bold animate-ping';
                led.textContent = 'Blocked';
                desc.innerHTML = '<strong>Access-Reject</strong>: Credenciales incorrectas o intruso de red. Puerto lógicamente inhabilitado.';
                logToTerminal(12, "[ISE] Access-Reject: Fallo de autenticación. Puerto del Switch bloqueado.", "error");
            }
        }, 1500);
    });


    // ==========================================
    // SIMULACIÓN 13: TRIVIA INTERACTIVA
    // ==========================================
    function loadTriviaQuestion() {
        const question = triviaQuestions[currentTriviaIdx];
        document.getElementById('trivia-question-title').textContent = `${currentTriviaIdx + 1}. ${question.q}`;
        
        const container = document.getElementById('trivia-options-container');
        container.innerHTML = '';
        
        question.options.forEach((opt, idx) => {
            const btn = document.createElement('button');
            btn.className = 'btn-trivia-option';
            
            const charSpan = document.createElement('span');
            charSpan.className = 'w-6 h-6 rounded-full bg-slate-950 flex items-center justify-center text-[10px] font-bold text-slate-400';
            charSpan.textContent = String.fromCharCode(65 + idx); // A, B, C, D
            
            const textSpan = document.createElement('span');
            textSpan.textContent = opt.text;

            btn.appendChild(charSpan);
            btn.appendChild(textSpan);
            
            btn.addEventListener('click', () => {
                // Check answer
                const optionBtns = container.querySelectorAll('.btn-trivia-option');
                optionBtns.forEach((oBtn, oIdx) => {
                    oBtn.disabled = true;
                    if (question.options[oIdx].correct) {
                        oBtn.classList.add('correct');
                    } else {
                        if (oIdx === idx) {
                            oBtn.classList.add('incorrect');
                        }
                    }
                });

                const feedback = document.getElementById('trivia-feedback-text');
                feedback.textContent = question.feedback;

                if (opt.correct) {
                    triviaScore++;
                    document.getElementById('trivia-score-counter').textContent = `${triviaScore} / 4`;
                    logToTerminal(13, `Respuesta Correcta en la pregunta ${currentTriviaIdx + 1}!`, "success");
                } else {
                    logToTerminal(13, `Respuesta Incorrecta en la pregunta ${currentTriviaIdx + 1}.`, "error");
                }

                // Next question delay
                setTimeout(() => {
                    if (currentTriviaIdx < triviaQuestions.length - 1) {
                        currentTriviaIdx++;
                        loadTriviaQuestion();
                        feedback.textContent = 'En espera de selección de opción...';
                    } else {
                        feedback.innerHTML = `<strong>¡Cuestionario Completado!</strong> Puntuación Final: ${triviaScore} de 4.`;
                        logToTerminal(13, `Juego terminado. Puntuación final: ${triviaScore}/4.`, "success");
                    }
                }, 3000);
            });

            container.appendChild(btn);
        });
    }

    document.getElementById('btn-restart-trivia-game').addEventListener('click', () => {
        currentTriviaIdx = 0;
        triviaScore = 0;
        document.getElementById('trivia-score-counter').textContent = '0 / 4';
        document.getElementById('trivia-feedback-text').textContent = 'En espera de selección de opción...';
        loadTriviaQuestion();
        logToTerminal(13, "Trivia reiniciada por el usuario.", "info");
    });


    // ==========================================
    // SIMULACIÓN 14: CONCLUSIONES Y ESCUDO FINAL
    // ==========================================
    document.getElementById('btn-apply-final-shield').addEventListener('click', () => {
        if (isFinalShieldActive) return;
        isFinalShieldActive = true;

        const overlay = document.getElementById('final-shield-overlay');
        const icon = document.getElementById('final-shield-icon');
        const ping = document.getElementById('shield-ping');
        const title = document.getElementById('final-shield-title');
        const desc = document.getElementById('final-shield-desc');

        overlay.classList.remove('opacity-0');
        overlay.classList.add('opacity-100');
        
        icon.textContent = '🛡️';
        icon.className = 'relative flex items-center justify-center w-16 h-16 rounded-full bg-emerald-600/20 border border-emerald-500/40 text-emerald-400 text-2xl font-bold transition duration-300';
        ping.className = 'absolute inset-0 bg-emerald-500/20 rounded-full animate-ping';
        
        title.textContent = 'Red Resiliente Securizada';
        desc.textContent = 'HARDENING COMPLETO: DHCP Snooping, DAI, Port-Security, BPDU Guard y autenticación IEEE 802.1X activos. La red local es invulnerable frente a los vectores atacantes.';
        
        logToTerminal(14, "[SHIELD] Escudo de red activado de forma global en todos los conmutadores corporativos.", "success");
        logToTerminal(14, "[Mitigación] Intentos de MAC Flooding o envenenamiento ARP se neutralizan a nivel de puerto.", "success");
    });

    document.getElementById('btn-restart-presentation-loop').addEventListener('click', () => {
        // We trigger nextBtn to loop or slide indicator clicks
        // Let's just navigate to slide 0 directly
        const ticks = document.getElementById('progressTicks').children;
        if (ticks && ticks[0]) {
            ticks[0].click();
        }
    });

});
