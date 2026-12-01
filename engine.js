async function updateGlobalVisitCounter() {
  const counterEl = document.getElementById("visit-counter");
  try {
    const res = await fetch("https://counterapi.dev");
    const data = await res.json();
    counterEl.textContent = "👁 OPERATIVES: " + data.count.toLocaleString();
  } catch (e) {
    let local = parseInt(localStorage.getItem("tet_visits") || "1", 10) + 1;
    localStorage.setItem("tet_visits", local);
    counterEl.textContent = "👁 LOCAL RUNS: " + local;
  }
}

let idx = 0;
let timer = null;

function loadMission(i) {
  const m = missions[i];
  document.body.classList.toggle("rogue-mode", m.rogue);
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
    
    const check = () => inp.value.trim().toUpperCase().replace(/\s+/g, " ") === m.answer.toUpperCase()
      ? winStep("ACCESS GRANTED: Exploit successful. Advancing...")
      : failStep("ACCESS DENIED: Invalid payload. Check the guide and try again.");
      
    btn.onclick = check;
    inp.addEventListener("keypress", e => { if (e.key === "Enter") check(); });
    area.appendChild(inp);
    area.appendChild(btn);
  }
}

function winStep(msg) {
  SoundFX.success();
  const fb = document.getElementById("feedback-msg");
  fb.textContent = msg;
  fb.className = "feedback-msg feedback-success";
  setTimeout(() => {
    if (++idx < missions.length) {
      if (missions[idx].rogue && !missions[idx - 1].rogue) SoundFX.alarm();
      loadMission(idx);
    } else {
      SoundFX.success();
      document.getElementById("victory-modal").classList.remove("hidden");
    }
  }, 1600);
}

function failStep(msg) {
  SoundFX.error();
  const fb = document.getElementById("feedback-msg");
  fb.textContent = msg;
  fb.className = "feedback-msg feedback-error";
}

document.getElementById("sound-toggle").onclick = function() {
  SoundFX.enabled = !SoundFX.enabled;
  this.textContent = SoundFX.enabled ? "🔊 AUDIO: ON" : "🔇 AUDIO: OFF";
  if (SoundFX.enabled) SoundFX.click();
};

document.getElementById("hint-btn").onclick = () => {
  SoundFX.click();
  document.getElementById("hint-box").classList.toggle("hidden");
};

document.getElementById("restart-btn").onclick = () => {
  SoundFX.click();
  document.getElementById("victory-modal").classList.add("hidden");
  idx = 0;
  loadMission(0);
};

document.getElementById("share-btn").onclick = function() {
  SoundFX.click();
  navigator.clipboard.writeText("I defeated SALLY CORE in TET-PROTOCOL! " + window.location.href);
  this.textContent = "✅ COPIED TO CLIPBOARD!";
};

loadMission(0);
updateGlobalVisitCounter();
