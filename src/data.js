// Tutti i dati provengono dai repository pubblici di github.com/MrSkelee (README, topic, release).
export const GITHUB = 'https://github.com/MrSkelee';
export const TELEGRAM = 'https://t.me/MrSkele11';

export const caretaker = {
  repo: 'https://github.com/MrSkelee/NotTheLastCaretaker',
  site: 'https://mrskelee.github.io/NotTheLastCaretaker/',
  video: 'https://mrskelee.github.io/NotTheLastCaretaker/#video',
  releases: 'https://github.com/MrSkelee/NotTheLastCaretaker/releases/latest',
  version: 'v0.3.1-beta',
  gameVersion: '0.8.5.651027',
  stars: 4,
  langs: ['Lua', 'C#', 'PowerShell', 'Python'],
  shared: [
    'Giocatori, nomi, oggetti in mano, torcia, attacchi',
    'Porte, scale, pulsanti, leve, luci, ascensori',
    'Oggetti, cilindri motore, batterie e taniche',
    'Container, cavi, energia, riparazioni, shredder',
    'La barca (uno al timone) e la sua vernice',
    'Mostri: sacche di uova, squali e gli altri nel mondo',
    'Ora del giorno, meteo e onde'
  ],
  notYet: ['Zaini', 'Quest e costruzione', 'Animazione del Fabricator'],
  steps: [
    {
      t: 'UE4SS',
      d: 'Entrambi i giocatori installano UE4SS per The Last Caretaker.'
    },
    {
      t: 'ESTRAI LA MOD',
      d: 'Scarica NotTheLastCaretaker.zip ed estrailo in <game>/Voyage/Binaries/Win64.'
    },
    {
      t: 'LAUNCHER',
      d: "Apri Launcher\\NotTheLastCaretaker.exe. L'host sceglie il salvataggio e preme Host; l'amico preme Join o riceve un Invite."
    },
    {
      t: 'IN GIOCO',
      d: "Connessi, il gioco parte e carica il salvataggio da solo. L'amico ne riceve una copia in uno slot tutto suo."
    }
  ],
  clips: [
    { k: 'helm', label: 'LA BARCA' },
    { k: 'monsters', label: 'MOSTRI' },
    { k: 'doors', label: 'PORTE' },
    { k: 'lights', label: 'LUCI' }
  ]
};

export const jabberjaw = {
  repo: 'https://github.com/MrSkelee/JabberJaw',
  stars: 6,
  license: 'GPL-3.0',
  // Livelli dello stack 3D: dall'alto verso il basso
  layers: [
    {
      id: 'ui',
      name: 'WEB DASHBOARD',
      meta: 'uhttpd :8080 · vanilla HTML/CSS/JS',
      d: "Un singolo index.html servito da uhttpd. Tab Loot, Console, Live Traffic e Payloads. Niente build step, niente bundler, niente npm."
    },
    {
      id: 'cgi',
      name: 'CGI BACKEND',
      meta: 'loot.sh · shell.sh · traffic.sh',
      d: 'POSIX shell compatibile con BusyBox ash: gestione loot ed esecuzione payload in whitelist, console web, statistiche RX/TX da /proc/net/dev.'
    },
    {
      id: 'payload',
      name: 'PAYLOADS',
      meta: '/root/payload/*.sh',
      d: 'Script modulari: basta aggiungere un .sh e registrarlo nella whitelist per vederlo comparire nella dashboard. Nessuna ricompilazione.'
    },
    {
      id: 'hw',
      name: 'OPENWRT · GL-AR300M',
      meta: 'hotplug WAN · slide switch · LED',
      d: "Collegando un cavo alla porta WAN il payload parte da solo. Lo switch fisico seleziona la modalità Active / Cleanup, i LED mostrano lo stato."
    }
  ],
  payloads: [
    ['payload.sh', 'Default Scan', 'Host discovery e port scan Nmap della subnet rilevata (gateway via DHCP, fallback ARP).'],
    ['payload_recon.sh', 'Network Recon', 'ifconfig, tabella ARP, routing, DNS ed enumerazione degli host attivi.'],
    ['payload_tcpdump.sh', 'TCPDump Capture', 'Cattura pacchetti sulla WAN per una durata configurabile, output .pcap per Wireshark.'],
    ['payload_stealth.sh', 'Ultra-Stealth Recon', 'Ascolto passivo in modalità promiscua: ARP, hostname DHCP e domini senza trasmettere pacchetti.'],
    ['payload_rogue.sh', 'Rogue DHCP & DNS Logger', 'Istanza dnsmasq secondaria che registra le query DNS dei client collegati.']
  ],
  // Cosa succede quando colleghi il cavo (dal README: hotplug, payload, LED, loot)
  flow: [
    { k: 'PLUG', t: 'Cavo nella porta WAN', d: "L'interfaccia WAN va su: nessuna interazione richiesta." },
    { k: 'TRIGGER', t: 'hotplug 99-sharkjack', d: 'Il gestore hotplug di OpenWrt lancia il payload predefinito.' },
    { k: 'SCAN', t: 'payload.sh', d: 'Rileva il gateway (DHCP, fallback ARP) e fa host discovery + port scan con Nmap.' },
    { k: 'LED', t: 'Stato sul dispositivo', d: 'Il LED lampeggia verde durante la scansione e resta fisso a successo.' },
    { k: 'LOOT', t: '/root/loot/nmap/', d: 'Il report viene salvato ed è subito consultabile dalla dashboard via Wi-Fi.' }
  ],
  specs: [
    ['Hardware', 'GL-AR300M (consigliata la versione NAND)'],
    ['Firmware', 'OpenWrt 25.12.5 (versione testata)'],
    ['Storage', 'Chiavetta USB 2–8 GB ext4 come extroot'],
    ['Consumo', '~2 W da qualsiasi power bank USB'],
    ['Gestione', 'Wi-Fi / LAN su 172.16.24.1:8080'],
    ['WAN', 'Riservata alla rete da analizzare'],
    ['Switch', 'Slide fisico: Active / Cleanup']
  ],
  leds: ['SETUP', 'ATTACK', 'SUCCESS', 'FAIL', 'OFF']
};

export const projects = [
  {
    name: 'VIctory-MrSkele-AMD',
    cat: 'gaming',
    lang: 'Rust',
    stars: 9,
    desc: 'Fork per GPU AMD Radeon di VIctory (GPL-3.0): copia di memoria in-process, upload delle texture in parallelo, FidelityFX Upscaler + Frame Generation e overlay FPS/CPU/GPU/VRAM.',
    tags: ['rust', 'amd', 'fidelityfx']
  },
  {
    name: 'StealthShell-Win11-AV-Bypass-Digispark',
    cat: 'security',
    lang: 'C++',
    stars: 8,
    desc: 'Progetto educativo: un microcontrollore DigiSpark usato per dimostrare i limiti degli antivirus su Windows 11 e l’importanza di pratiche di sicurezza solide.',
    tags: ['digispark', 'hid', 'research']
  },
  {
    name: 'PassMana',
    cat: 'security',
    lang: 'TypeScript',
    stars: 4,
    desc: 'Password manager desktop zero-knowledge e local-first: nessun cloud, nessun server, crittografia interamente lato client (Argon2, libsodium).',
    tags: ['electron', 'react', 'zero-knowledge'],
    site: 'https://mrskelee.github.io/PassMana/'
  },
  {
    name: 'mcp-safe-db',
    cat: 'ai',
    lang: 'TypeScript',
    stars: 3,
    desc: 'Ispettore SQL rigorosamente read-only per agenti AI (Claude, Antigravity, Cursor): difesa a tre livelli contro DROP, UPDATE e DELETE accidentali.',
    tags: ['mcp', 'sqlite', 'ai-agent']
  },
  {
    name: 'segfault-lens',
    cat: 'dev',
    lang: 'C',
    stars: 3,
    desc: 'Diagnostica dei crash in stile Rust per C e C++: panic screen, registri CPU e stack trace con numero di riga al posto di "Segmentation fault".',
    tags: ['c', 'cpp', 'debugging']
  },
  {
    name: 'git-trash',
    cat: 'dev',
    lang: 'TypeScript',
    stars: 3,
    desc: 'Il cestino del sistema operativo per Git: i file rimossi da clean e restore finiscono nel Cestino, con undo istantaneo da terminale.',
    tags: ['git', 'cli', 'recycle-bin']
  },
  {
    name: 'QuantumPlay',
    cat: 'gaming',
    lang: 'TypeScript',
    stars: 3,
    desc: 'Launcher universale per giochi in Electron + React: rileva i titoli di Steam, Epic, Rockstar, GOG e Ubisoft in un’unica libreria con temi personalizzabili.',
    tags: ['electron', 'react', 'launcher'],
    site: 'https://mrskelee.github.io/QuantumPlay/'
  },
  {
    name: 'prompt-cache-lens',
    cat: 'ai',
    lang: 'JavaScript',
    stars: 2,
    desc: 'Rileva dove si rompe la prompt cache degli LLM (timestamp dinamici, tool riordinati, drift CRLF) e calcola quanto stai spendendo in più.',
    tags: ['llm', 'prompt-caching', 'cli']
  },
  {
    name: 'oblivion',
    cat: 'security',
    lang: 'Python',
    stars: 1,
    desc: 'Demone AI self-hosted 24/7 che invia richieste di cancellazione GDPR Art. 17 a oltre 770 data broker, controllabile da un bot Telegram.',
    tags: ['gdpr', 'privacy', 'telegram-bot']
  },
  {
    name: 'vscode-ai-undo',
    cat: 'ai',
    lang: 'TypeScript',
    stars: 1,
    desc: 'Ctrl+Z per gli agenti AI: snapshot e rollback del workspace con un clic per Claude Code, Cursor, Copilot e Antigravity IDE.',
    tags: ['vscode-extension', 'rollback', 'ai-coding']
  },
  {
    name: 'InstaOSINT',
    cat: 'security',
    lang: 'Python',
    stars: 1,
    desc: 'Strumento OSINT basato su Instaloader per raccogliere e analizzare i dati pubblici di un profilo Instagram: post, immagini e statistiche.',
    tags: ['osint', 'instaloader', 'python']
  }
];

export const categories = [
  { id: 'all', label: 'TUTTI' },
  { id: 'ai', label: 'AI TOOLING' },
  { id: 'dev', label: 'DEV TOOLS' },
  { id: 'security', label: 'SECURITY & PRIVACY' },
  { id: 'gaming', label: 'GAMING' }
];

export const languages = ['Lua', 'C#', 'PowerShell', 'Shell', 'Rust', 'C', 'C++', 'TypeScript', 'JavaScript', 'Python'];

const all = [caretaker.stars, jabberjaw.stars, ...projects.map(p => p.stars)];
export const stats = {
  repos: projects.length + 2,
  stars: all.reduce((a, b) => a + b, 0),
  langs: languages.length
};
