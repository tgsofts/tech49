async function updateGlobalVisitCounter() {
  const counterEl = document.getElementById("visit-counter");
  try {
    // Fast, reliable global counter for GitHub Pages
    const res = await fetch("https://" + "abacus.jasoncameron.dev/hit/tgsofts-github-io/tech49");

    if (!res.ok) throw new Error("Counter unavailable");
    const data = await res.json();
    counterEl.textContent = "👁 OPERATIVES: " + data.value.toLocaleString();
  } catch (e) {
    let local = parseInt(localStorage.getItem("tet_visits") || "1", 10) + 1;
    localStorage.setItem("tet_visits", local);
    counterEl.textContent = "👁 LOCAL RUNS: " + local;
  }
}

// Game State
let idx = 0;
let timer = null;
let integrity = 100;
let score = 0;
let secondsElapsed = 0;
let clockInterval = null;
let hintUsedInMission = false;

// Inject Stats HUD Bar dynamically below header
const statsHud = document.createElement("div");
statsHud.className = "stats-hud";
statsHud.innerHTML = `
  <div class="integrity-wrap">
    <span>INTEGRITY:</span>
    <div class="integrity-bar-bg"><div id="integrity-fill" class="integrity-bar-fill"></div></div>
    <span id="integrity-text">100%</span>
  </div>
  <div>SCORE: <strong id="score-val">0</strong> | BEST: <strong id="best-val">0</strong></div>
  <div>TIME: <strong id="timer-val">00:00</strong></div>
`;
const hudHeader = document.querySelector(".hud-header");
hudHeader.insertAdjacentElement("afterend", statsHud);

function updateStatsUI() {
  const fill = document.getElementById("integrity-fill");
  const text = document.getElementById("integrity-text");
  fill.style.width = integrity + "%";
  text.textContent = integrity + "%";
  fill.style.background = integrity > 50 ? "var(--success)" : integrity > 20 ? "#f59e0b" : "var(--danger)";

  document.getElementById("score-val").textContent = score;
  const best = Math.max(score, parseInt(localStorage.getItem("tet_best_score") || "0", 10));
  localStorage.setItem("tet_best_score", best);
  document.getElementById("best-val").textContent = best;
}

function startClock() {
  clearInterval(clockInterval);
  clockInterval = setInterval(() => {
    secondsElapsed++;
    const mins = String(Math.floor(secondsElapsed / 60)).padStart(2, "0");
    const secs = String(secondsElapsed % 60).padStart(2, "0");
    document.getElementById("timer-val").textContent = `${mins}:${secs}`;
  }, 1000);
}

function loadMission(i) {
  const m = missions[i];
  hintUsedInMission = false;

  document.body.classList.toggle("rogue-mode", m.rogue);
    if (typeof SoundFX.setRogueMode === "function") SoundFX.setRogueMode(m.rogue);


  document.getElementById("header-title").textContent = m.rogue ? "ROGUE PROTOCOL // TECH-49 [OFFLINE]" : "ORBITAL COMMAND // TECH-49";
  document.getElementById("comms-label").textContent = m.rogue ? "COMMS // ENCRYPTED_RESISTANCE" : "COMMS // SALLY_CORE";
  document.getElementById("footer-status").textContent = m.rogue ? "SYSTEM STATUS: ROGUE OVERRIDE" : "SYSTEM STATUS: NOMINAL";
  document.getElementById("mission-counter").textContent = "MISSION: " + (i + 1) + " / " + missions.length;
  document.getElementById("mission-title").textContent = m.title;
  document.getElementById("mission-story").textContent = m.story;
  document.getElementById("mission-concept").textContent = m.concept;
  
  const link = document.getElementById("mission-link");
  link.href = m.learnUrl;
  link.textContent = m.learnLabel;
  
  document.getElementById("mission-hint").textContent = m.hint;
  document.getElementById("hint-box").classList.add("hidden");
  
  const fb = document.getElementById("feedback-msg");
  fb.textContent = "";
  fb.className = "feedback-msg";

  const term = document.getElementById("terminal-screen");
  clearInterval(timer);
  term.textContent = "";
  let c = 0;
  timer = setInterval(() => {
    term.textContent += m.terminal.charAt(c);
    if (c % 4 === 0) SoundFX.blip();
    if (++c >= m.terminal.length) clearInterval(timer);
  }, 8);

  const area = document.getElementById("interaction-area");
  area.innerHTML = "";

  if (m.type === "choice") {
    const grid = document.createElement("div");
    grid.className = "option-grid";
    m.options.forEach(o => {
      const b = document.createElement("button");
      b.className = "option-btn";
      b.textContent = "> " + o.label;
      b.onclick = () => o.ok ? winStep(o.msg) : failStep(o.msg);
      grid.appendChild(b);
    });
    area.appendChild(grid);
  } else {
    const inp = document.createElement("input");
    inp.type = "text";
    inp.placeholder = m.placeholder;
    const btn = document.createElement("button");
    btn.className = "btn-primary";
    btn.textContent = "EXECUTE COMMAND";
    
    const check = () => {
      const u = inp.value.trim().replace(/\s+/g, " ");
      const a = m.answer.trim().replace(/\s+/g, " ");
      const isMatch = m.answer.startsWith("grep") || m.answer.startsWith("kill")
        ? u === a
        : u.toUpperCase() === a.toUpperCase();
      isMatch
        ? winStep("ACCESS GRANTED: Exploit successful. Advancing...")
        : failStep("ACCESS DENIED: Invalid payload. Check the guide and try again.");
    };
      
    btn.onclick = check;
    inp.addEventListener("keypress", e => { if (e.key === "Enter") check(); });
    area.appendChild(inp);
    area.appendChild(btn);
  }
}

function getCyberRank() {
  if (score >= 950 && integrity === 100) return "S-RANK // ELITE CYBER PHANTOM";
  if (score >= 750) return "A-RANK // SENIOR SECURITY OPERATIVE";
  if (score >= 500) return "B-RANK // FIELD CYBER TECHNICIAN";
  return "C-RANK // ROOKIE REBEL";
}

function winStep(msg) {
  SoundFX.success();
  score += hintUsedInMission ? 100 : 150;
  updateStatsUI();

  const fb = document.getElementById("feedback-msg");
  fb.textContent = msg;
  fb.className = "feedback-msg feedback-success";
  
  setTimeout(() => {
    if (++idx < missions.length) {
      if (missions[idx].rogue && !missions[idx - 1].rogue) SoundFX.alarm();
      loadMission(idx);
    } else {
      clearInterval(clockInterval);
      SoundFX.success();
      showVictoryScreen();
    }
  }, 1500);
}

function failStep(msg) {
  SoundFX.error();
  integrity = Math.max(0, integrity - 20);
  score = Math.max(0, score - 25);
  updateStatsUI();

  const fb = document.getElementById("feedback-msg");
  if (integrity === 0) {
    fb.textContent = "SYSTEM LOCKOUT (0% INTEGRITY)! Rebooting current sector...";
    fb.className = "feedback-msg feedback-error";
    setTimeout(() => {
      integrity = 100;
      updateStatsUI();
      loadMission(idx);
    }, 1800);
  } else {
    fb.textContent = msg + " (-20% Integrity)";
    fb.className = "feedback-msg feedback-error";
  }
}

function showVictoryScreen() {
  const modal = document.getElementById("victory-modal");
  const content = modal.querySelector(".modal-content");
  let rankBox = document.getElementById("final-rank-box");
  if (!rankBox) {
    rankBox = document.createElement("div");
    rankBox.id = "final-rank-box";
    rankBox.className = "rank-badge";
    content.insertBefore(rankBox, content.querySelector(".gate-actions"));
  }
  const timeStr = document.getElementById("timer-val").textContent;
  rankBox.textContent = `${getCyberRank()} | SCORE: ${score} | TIME: ${timeStr}`;
  modal.classList.remove("hidden");
}

document.getElementById("sound-toggle").onclick = function() {
  SoundFX.enabled = !SoundFX.enabled;
  this.textContent = SoundFX.enabled ? "🔊 AUDIO: ON" : "🔇 AUDIO: OFF";
  if (SoundFX.enabled) SoundFX.click();
};

document.getElementById("hint-btn").onclick = () => {
  SoundFX.click();
  hintUsedInMission = true;
  document.getElementById("hint-box").classList.toggle("hidden");
};

document.getElementById("restart-btn").onclick = () => {
  SoundFX.click();
  document.getElementById("victory-modal").classList.add("hidden");
  idx = 0;
  integrity = 100;
  score = 0;
  secondsElapsed = 0;
  updateStatsUI();
  startClock();
  loadMission(0);
};

document.getElementById("share-btn").onclick = function() {
  SoundFX.click();
  const rank = getCyberRank();
  const timeStr = document.getElementById("timer-val").textContent;
  const text = `I beat SALLY CORE in TET-PROTOCOL! Rank: ${rank} | Score: ${score} | Time: ${timeStr} 🚀🛡️ Play free: ${window.location.href}`;
  navigator.clipboard.writeText(text);
  this.textContent = "✅ SCORE & RANK COPIED!";
  setTimeout(() => { this.textContent = "📢 SHARE SCORE & CHALLENGE FRIENDS"; }, 2500);
};

// Initialize
updateStatsUI();
startClock();
loadMission(0);
updateGlobalVisitCounter();
