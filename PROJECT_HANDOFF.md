# PROJECT HANDOFF: TET-PROTOCOL (Tech-49)
**Developer / Credit:** `tgsofts - tziongvili@gmail.com`  
**Live URL:** https://github.io  
**GitHub Repository:** `tgsofts/tech49`  
**Ecosystem Portal:** https://github.io (also includes `/todos` and `/kululu`)

---

## 1. Project Overview & Concept
- **Name:** TET-PROTOCOL // Drone Cyber Diagnostics (`Tech-49`)
- **Inspiration:** Sci-fi post-apocalyptic drone technician theme (inspired by *Oblivion*, completely original names/assets to avoid copyright issues).
- **Goal:** Free, zero-setup, 100% browser-based interactive cybersecurity game in English (for maximum global SEO traffic), featuring a beginner guide and external official documentation links on every mission.
- **No Backend / No Firebase:** Pure static Vanilla HTML/CSS/JS hosted on GitHub Pages.

---

## 2. File Structure (Modular Architecture)
All files reside in the root of `tgsofts/tech49`:
1. `index.html` – Main HUD layout, SVG animated recon craft & drone scanner, Victory modal, developer credit (`tgsofts - tziongvili@gmail.com`), and below-the-fold SEO educational guide + JSON-LD Schema.
2. `style.css` – Responsive dark sci-fi HUD theme (Cyan `#38bdf8` in Act I, switching automatically to Crimson/Rose `#fb7185` via `body.rogue-mode` in Acts II–IV), SVG animations, stats bar, and SEO cards.
3. `audio.js` – Procedural Web Audio API synthesizer (`SoundFX`) with zero external MP3s. Includes UI clicks, typing blips, alarms, calm space ambient pad/arpeggio in Act I, and an intense pulsing synth-bass + kick drum battle loop when `SoundFX.setRogueMode(true)` is triggered.
4. `missions.js` – Array of **12 missions across 4 Acts**:
   - **Act I (Blue/Cyan - Routine Diagnostics):**
     1. SHA-256 Hash Verification (`choice`)
     2. Base64 Telemetry Decoding (`SECTOR_17`)
     3. Firewall & Port Log Analysis (`192.168.99.4` on Port 4444)
   - **Act II (Red/Rogue Mode - The Deception):**
     4. Phishing & DKIM Header Spoofing (`choice`)
     5. SQL Injection (`' OR '1'='1`)
   - **Act III (Shadow Files):**
     6. Linux `grep` log hunting (`grep OVERRIDE_KEY core.log`)
     7. Caesar Cipher +1 decryption (`TITAN`)
     8. Session Cookie Privilege Escalation (`role=admin`)
   - **Act IV (Core Meltdown & Boss Fight):**
     9. Cross-Site Scripting / XSS (`<script>alert(1)</script>` split safely in code)
     10. Directory Traversal (`../../secret.key`)
     11. Hexadecimal Ransomware Abort (`HALT`)
     12. Final Boss: Linux SIGKILL (`kill -9 1337`)
5. `engine.js` – Game loop, dynamic injection of `.stats-hud` (Integrity 100% bar, Score, Personal Best via `localStorage`, live Timer), Cyber Rank calculator (`S-RANK` to `C-RANK`), clipboard social share button, and live global visitor counter.
6. `sitemap.xml` – Submitted and verified in Google Search Console for `https://github.io`.

---

## 3. Global Visitor Counter Configuration
- **Service:** Abacus by Jason Cameron (free static hit counter).
- **Increment Endpoint (used in `engine.js`):** `https://jasoncameron.dev`
- **Read-Only Check Endpoint (view count without incrementing):** `https://jasoncameron.dev`
- **Fallback:** Local `localStorage` counter (`LOCAL RUNS`) if offline/blocked.

---

## 4. Coding Rules for Future Sessions
- **Keep files modular & short:** Never dump huge monolithic files in chat. Update only the specific small file needed (e.g., `missions.js` for new levels) or split into Part 1 / Part 2.
- **Avoid raw `</script>` tags inside JS strings** (split as `"</scr" + "ipt>"`) and split long URLs if needed so copy-pasting never truncates code.
- **Always preserve the credit:** `tgsofts - tziongvili@gmail.com` in the footer.

---

## 5. Next Potential Milestones
- Add **Act V** missions to `missions.js` (e.g., DNS Poisoning, JWT tokens, Docker/Cloud security, or Social Engineering).
- Update the SEO cards in `index.html` to also cover Acts III & IV topics (XSS, Directory Traversal, Linux, Hex).
- Add a card linking to `tech49` on the main portal `https://github.io`.
- Optional bilingual toggle (`EN / עב`) for Israeli students/schools.
