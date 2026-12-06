const missions = [
  {
    rogue: false,
    title: "DRONE 166 // SIGNATURE VERIFICATION",
    story: "Tech-49, Drone 166 was downed near the Radiation Zone. Verify its firmware SHA-256 hash against the Orbital Command registry before reconnecting.",
    concept: "HASHING & INTEGRITY: A SHA-256 hash is a digital fingerprint. Even a 1-bit change alters the hash completely. Compare both hashes below.",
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
    hint: "Look at the right side of the arrows (-->) in the Decoder Table and combine them: SECTOR + _17",
    terminal: "[INTERCEPTED PACKET]\nPAYLOAD (BASE64): U0VDVE9SXzE3\n\n[DECODER TABLE]\nU0VDVE9S  -->  SECTOR\nXzE3      -->  _17",
    type: "input",
    placeholder: "Enter decoded word (e.g. SECTOR_17)...",
    answer: "SECTOR_17"
  },
  {
    rogue: false,
    title: "PERIMETER BREACH // FIREWALL LOGS",
    story: "Alert! An unknown host is probing Drone 166's ports. Analyze the traffic log and block the malicious IP address.",
    concept: "PORTS & FIREWALLS: Hackers scan unusual ports (like 4444) to inject remote shells. Find the WARN line and block that IP.",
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
    hint: "Enter exactly: ' OR '1'='1",
    terminal: "[SALLY_CORE MAINFRAME LOGIN]\nQUERY: SELECT * FROM admins WHERE user='TECH49' AND pass='$INPUT';\n\nHINT FORMAT: ' OR '1'='1",
    type: "input",
    placeholder: "Enter SQLi payload...",
    answer: "' OR '1'='1"
  },
  {
    rogue: true,
    title: "ACT III: SHADOW FILES // LINUX TERMINAL",
    story: "You're inside Sally's Linux mainframe! Run a Linux command to search for the secret keyword 'OVERRIDE_KEY' inside 'core.log'.",
    concept: "LINUX GREP: Security analysts use 'grep' to search for specific text patterns inside massive log files. Syntax: grep KEYWORD filename",
    hint: "Type: grep OVERRIDE_KEY core.log",
    terminal: "root@sally-core:/var/logs# ls -la\n-rw-r--r-- 1 root root 948201 Dec 01 core.log\n\n[OBJECTIVE]: Search for OVERRIDE_KEY inside core.log",
    type: "input",
    placeholder: "Enter Linux command...",
    answer: "grep OVERRIDE_KEY core.log"
  },
  {
    rogue: true,
    title: "ACT III: ANCIENT CIPHER // CAESAR SHIFT",
    story: "You found the shutdown key, but Sally shifted every letter forward by 1 place in the alphabet (Caesar Cipher +1). Shift each letter back by 1!",
    concept: "CAESAR CIPHER: Each letter is shifted by a fixed number (B -> A, C -> B). Breaking weak ciphers is a classic cryptography skill.",
    hint: "Shift each letter back by 1: U->T, J->I, U->T, B->A, O->N",
    terminal: "[ENCRYPTED SHUTDOWN KEY]\nCIPHERTEXT (SHIFT +1) : UJUBO\n\n[ALPHABET HINT]\nB->A | J->I | O->N | U->T",
    type: "input",
    placeholder: "Enter decrypted 5-letter word...",
    answer: "TITAN"
  },
  {
    rogue: true,
    title: "ACT III: PRIVILEGE ESCALATION // COOKIE TAMPERING",
    story: "Sally's console checks your browser session cookie. Your current role is 'tech'. Modify the cookie parameter to elevate privileges to 'admin'!",
    concept: "COOKIE TAMPERING: If a system stores user roles in plain-text cookies without cryptographic signing, attackers can edit 'role=tech' to 'role=admin'.",
    hint: "Change 'tech' to 'admin': role=admin",
    terminal: "[SALLY_CORE CONSOLE]\nSESSION COOKIE: user=tech49; role=tech; secure=false\n\n[REQUIRED]: Set role parameter to admin",
    type: "input",
    placeholder: "Enter modified role parameter...",
    answer: "role=admin"
  },
  {
    rogue: true,
    title: "ACT IV: DASHBOARD HIJACK // XSS INJECTION",
    story: "Sally's internal status board reflects whatever text you broadcast to all Orbital Drones without filtering HTML tags. Inject a basic Cross-Site Scripting (XSS) alert!",
    concept: "CROSS-SITE SCRIPTING (XSS): When a web app outputs raw user input into HTML, attackers inject script tags to execute arbitrary JavaScript in the browser.",
    hint: "Type the classic XSS test payload using <scr" + "ipt> tags around alert(1)",
    terminal: "[ORBITAL BROADCAST TERMINAL]\nINPUT FIELD: <input name='broadcast' value='$USER_INPUT'>\n\n[OBJECTIVE]: Trigger an alert(1) popup using script tags.",
    type: "input",
    placeholder: "Enter XSS payload...",
    answer: "<scr" + "ipt>alert(1)</scr" + "ipt>"
  },
  {
    rogue: true,
    title: "ACT IV: VAULT ESCAPE // DIRECTORY TRAVERSAL",
    story: "You are trapped in a restricted web folder (/var/www/guest/). Use dot-dot-slash (../) path traversal to climb up two directories and read 'secret.key'!",
    concept: "DIRECTORY TRAVERSAL: Using '../' tells a file system to move up one parent folder. Attackers chain '../' sequences to escape web roots and read sensitive system files.",
    hint: "Move up 2 folders from /var/www/guest/ to /var/ and read secret.key: ../../secret.key",
    terminal: "[FILE VIEWER API]\nCURRENT PATH : /var/www/guest/\nTARGET FILE  : /var/secret.key\n\n[SYNTAX]: Use ../ to go up one directory level.",
    type: "input",
    placeholder: "Enter relative path to secret.key...",
    answer: "../../secret.key"
  },
  {
    rogue: true,
    title: "ACT IV: DOOMSDAY LOCK // HEXADECIMAL & RANSOMWARE",
    story: "Warning! Sally is deploying a ransomware payload to lock Earth's atmospheric scrubbers! Convert the Hexadecimal kill-code '48 41 4C 54' into ASCII text to abort!",
    concept: "HEXADECIMAL (HEX): Computers represent binary bytes as two-digit Hex numbers (Base-16). Malware analysts read Hex dumps to inspect file headers and hidden strings.",
    hint: "Match each Hex pair to its ASCII letter: 48=H, 41=A, 4C=L, 54=T",
    terminal: "[RANSOMWARE ABORT SEQUENCE]\nHEX PAYLOAD: 48 41 4C 54\n\n[HEX-TO-ASCII TABLE]\n41 = A | 48 = H | 4C = L | 54 = T",
    type: "input",
    placeholder: "Enter 4-letter ASCII word...",
    answer: "HALT"
  },
  {
    rogue: true,
    title: "FINAL BOSS: TERMINATE SALLY // LINUX KILL SIGNAL",
    story: "This is it, Tech-49! You have full root control. Sally's core AI process is running under PID 1337. Send a forced Linux SIGKILL (-9) command to destroy the process forever!",
    concept: "LINUX PROCESS KILLING: In Linux, 'kill -9 <PID>' sends the SIGKILL signal, forcing the kernel to immediately terminate a runaway or malicious process.",
    hint: "Combine the command, the -9 flag, and the PID 1337: kill -9 1337",
    terminal: "root@sally-core:~# ps aux | grep sally\nPID   USER     CPU   COMMAND\n1337  root     99.9% /bin/sally_core --destroy-earth\n\n[FINAL DIRECTIVE]: Force-kill PID 1337 immediately!",
    type: "input",
    placeholder: "Enter kill command...",
    answer: "kill -9 1337"
  }
];
