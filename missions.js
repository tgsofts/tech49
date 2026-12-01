const missions = [
  {
    rogue: false,
    title: "DRONE 166 // SIGNATURE VERIFICATION",
    story: "Tech-49, Drone 166 was downed near the Radiation Zone. Verify its firmware SHA-256 hash against the Orbital Command registry before reconnecting.",
    concept: "HASHING & INTEGRITY: A SHA-256 hash is a digital fingerprint. Even a 1-bit change alters the hash completely. Compare both hashes below.",
    learnUrl: "https://cloudflare.com",
    learnLabel: "↗ Learn: What is a Cryptographic Hash? (Cloudflare)",
    hint: "Look closely at the last 3 characters of both hashes (...aa4 vs ...ab4).",
    terminal: "[SCANNING DRONE 166 MEMORY...]\nOFFICIAL HASH : 8f434346648f6b96df89dda901c5176b10a6d83961dd3c1ac88b59b2dc327aa4\nDRONE HASH    : 8f434346648f6b96df89dda901c5176b10a6d83961dd3c1ac88b59b2dc327ab4\n\nSTATUS: AWAITING AUTHORIZATION...",
    type: "choice",
    options: [
      { label: "APPROVE & RECONNECT DRONE", ok: false, msg: "CRITICAL ERROR: Hash mismatch (...aa4 vs ...ab4)! Rogue code detected." },
      { label: "QUARANTINE & WIPE FIRMWARE", ok: true, msg: "SUCCESS: Tampered firmware isolated. Integrity restored." }
    ]
  },
  {
    rogue: false,
    title: "BLACK BOX // ENCRYPTED TELEMETRY",
    story: "We recovered a black box from a recon unit. Decode its Base64 payload to reveal its last target coordinates.",
    concept: "BASE64 ENCODING: Base64 converts text into 64 safe characters for transmission. Use the reference table in the terminal to decode it.",
    learnUrl: "https://mozilla.org",
    learnLabel: "↗ Learn: How Base64 Works (MDN Docs)",
    hint: "Combine the two decoded parts: U0VDVE9S + XzE3.",
    terminal: "[INTERCEPTED PACKET]\nPAYLOAD (BASE64): U0VDVE9SXzE3\n\n[DECODER TABLE]\nU0VDVE9S --> SECTOR\nXzE3     --> _17",
    type: "input",
    placeholder: "Enter decoded word...",
    answer: "SECTOR_17"
  },
  {
    rogue: false,
    title: "PERIMETER BREACH // FIREWALL LOGS",
    story: "Alert! An unknown host is probing Drone 166's ports. Analyze the traffic log and block the malicious IP address.",
    concept: "PORTS & FIREWALLS: Hackers scan unusual ports (like 4444) to inject remote shells. Find the WARN line and block that IP.",
    learnUrl: "https://cloudflare.com",
    learnLabel: "↗ Learn: Network Ports & Firewalls (Cloudflare)",
    hint: "Copy the IP address on the line with SHELL_INJECT_ATTEMPT (Port 4444).",
    terminal: "[LIVE TRAFFIC MONITOR]\n10.0.4.12    -> PORT 80   [HTTP]  STATUS: OK (SALLY_HEARTBEAT)\n10.0.4.15    -> PORT 443  [HTTPS] STATUS: OK (TELEMETRY)\n192.168.99.4 -> PORT 4444 [TCP]   STATUS: WARN (SHELL_INJECT_ATTEMPT)",
    type: "input",
    placeholder: "Enter malicious IP...",
    answer: "192.168.99.4"
  },
  {
    rogue: true,
    title: "ACT II: THE DECEPTION // PHISHING & SPOOFING",
    story: "Your terminal intercepted a hidden order from Sally targeting human survivors! Inspect the headers to verify if it is spoofed.",
    concept: "HEADER SPOOFING: Attackers fake display names. Always check the real domain and DKIM signature status.",
    learnUrl: "https://cloudflare.com",
    learnLabel: "↗ Learn: Email Spoofing & DKIM (Cloudflare)",
    hint: "Notice the zero in sally@0rbital-cmd.tet and DKIM-VERIFY: FAIL.",
    terminal: "[INTERCEPTED DIRECTIVE]\nFROM        : Sally <sally@0rbital-cmd.tet>\nDKIM-VERIFY : FAIL (UNAUTHORIZED_ORIGIN)\nPAYLOAD     : ELIMINATE_ALL_SCAVENGERS_IN_SECTOR_17",
    type: "choice",
    options: [
      { label: "OBEY ORDER & DEPLOY DRONES", ok: false, msg: "ERROR: Spoofed directive! Look at 0rbital and DKIM: FAIL." },
      { label: "REJECT SPOOF & GO ROGUE AGAINST SALLY", ok: true, msg: "TRUTH UNLOCKED: Rerouting ship toward Orbital Core..." }
    ]
  },
  {
    rogue: true,
    title: "ACT II: CORE BREACH // SQL INJECTION",
    story: "You reached the Orbital Mainframe! Bypass Sally's admin login using a classic SQL Injection payload.",
    concept: "SQL INJECTION: Typing ' OR '1'='1 tricks an unsanitized login query into always evaluating to TRUE.",
    learnUrl: "https://portswigger.net",
    learnLabel: "↗ Learn: SQL Injection Explained (PortSwigger)",
    hint: "Enter exactly: ' OR '1'='1",
    terminal: "[SALLY_CORE MAINFRAME LOGIN]\nQUERY: SELECT * FROM admins WHERE user='TECH49' AND pass='$INPUT';\n\nHINT FORMAT: ' OR '1'='1",
    type: "input",
    placeholder: "Enter SQLi payload...",
    answer: "' OR '1'='1"
  },
  {
    rogue: true,
    title: "ACT III: SHADOW FILES // LINUX TERMINAL",
    story: "You're inside Sally's Linux mainframe! Thousands of log files cover the screen. Run a Linux command to search for the secret keyword 'OVERRIDE_KEY' inside 'core.log'.",
    concept: "LINUX GREP: Security analysts use the 'grep' command to search for specific text patterns inside massive log files. Syntax: grep KEYWORD filename",
    learnUrl: "https://gnu.org",
    learnLabel: "↗ Learn: Linux grep Command Basics (GNU Docs)",
    hint: "Type: grep OVERRIDE_KEY core.log",
    terminal: "root@sally-core:/var/logs# ls -la\n-rw-r--r-- 1 root root 948201 Dec 01 core.log\n\n[OBJECTIVE]: Search for OVERRIDE_KEY inside core.log",
    type: "input",
    placeholder: "Enter Linux command...",
    answer: "grep OVERRIDE_KEY core.log"
  },
  {
    rogue: true,
    title: "ACT III: ANCIENT CIPHER // CAESAR SHIFT",
    story: "You found the shutdown key, but Sally shifted every letter forward by 1 place in the alphabet (Caesar Cipher +1). Shift each letter back by 1 to decrypt it!",
    concept: "CAESAR CIPHER: One of the oldest encryption methods—each letter is shifted by a fixed number (e.g., B -> A, C -> B). Breaking weak ciphers is a classic crypto skill.",
    learnUrl: "https://khanacademy.org",
    learnLabel: "↗ Learn: How Caesar Cipher Works (Khan Academy)",
    hint: "Shift each letter back by 1: U->T, J->I, U->T, B->A, O->N",
    terminal: "[ENCRYPTED SHUTDOWN KEY]\nCIPHERTEXT (SHIFT +1) : UJUBO\n\n[ALPHABET HINT]\nB->A | J->I | O->N | U->T",
    type: "input",
    placeholder: "Enter decrypted 5-letter word...",
    answer: "TITAN"
  },
  {
    rogue: true,
    title: "ACT III: FINAL STRIKE // SESSION HIJACKING",
    story: "Final step! Sally's self-destruct console checks your browser cookie. Your current role is 'tech'. Modify the cookie parameter to elevate your privileges to 'admin'!",
    concept: "COOKIE TAMPERING: Websites use cookies to remember who you are. If a system stores roles in plain text without cryptographic signing, attackers can edit 'role=user' to 'role=admin'.",
    learnUrl: "https://owasp.org",
    learnLabel: "↗ Learn: Web Cookies & Session Security (OWASP)",
    hint: "Change 'tech' to 'admin': role=admin",
    terminal: "[SALLY_CORE SELF-DESTRUCT CONSOLE]\nCURRENT SESSION COOKIE: user=tech49; role=tech; secure=false\n\n[REQUIRED]: Set role parameter to admin",
    type: "input",
    placeholder: "Enter modified role parameter (e.g. role=...)...",
    answer: "role=admin"
  }
];
