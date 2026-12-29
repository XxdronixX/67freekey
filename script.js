const DB_BASE_URL = "https://on-and-off-de806-default-rtdb.firebaseio.com";
const KEY_PREFIX = "XxdronixX";
const DURACAO_STR = "03:30:01";
const DURACAO_MS = ((3 * 3600) + (30 * 60) + 1) * 1000;

const TOTAL_STEPS = 9;
const REQUIRED_AWAY_MS = 15000; // 15 segundos reais fora do site

// Pool secreto de sites (nunca exibido na interface)
const SECRET_POOL = [
  "https://pipefitter.in/studyinsurances/best-cancer-treatment-hospitals-in-india-2026-with-cost/",
  "https://en.wikipedia.org/wiki/Special:Random",
  "https://www.britannica.com/",
  "https://www.nationalgeographic.com/",
  "https://www.nasa.gov/",
  "https://www.sciencedaily.com/",
  "https://www.bbc.com/news",
  "https://www.smithsonianmag.com/",
  "https://www.wired.com/"
];

function shuffleQueue() {
  const arr = [...SECRET_POOL];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

const isPt = (navigator.language || "en").toLowerCase().startsWith("pt");
const TXT = isPt ? {
  client: "Client",
  sub: "// 09 NÓS DE RELÉ //",
  verifyTag: "PORTA-00 // TRAVA DE FORMA",
  targetMini: "ALVO",
  confirm: "CONFIRMAR",
  stepLabel: (n) => `NÓ ${n} / ${TOTAL_STEPS}`,
  launch: "ABRIR NÓ",
  next: "AVANÇAR",
  doneTag: "09/09 // ACESSO LIBERADO",
  copy: "COPIAR KEY",
  copied: "COPIADO",
  copyErr: "FALHA",
  note: "Recarregue a página manualmente apenas para gerar outra key.",
  wa: "XxdronixX Client Comunidade",
  idle: ":: AGUARDANDO DISPARO ::",
  away: ":: RASTREANDO SESSÃO EXTERNA ::",
  ok: ":: SINCRONIZADO // PROSSIGA ::",
  glitchErr: "V0c̣€ r3t0rn0u c3d0 // R3-4BR4 0 NÓ",
  gen: "GERANDO...",
  exp: "EXPIRA EM: ",
  expOut: "EXPIRADO // REINICIANDO...",
  net: "ERRO DE REDE"
} : {
  client: "Client",
  sub: "// 09 RELAY NODES //",
  verifyTag: "GATE-00 // SHAPE LOCK",
  targetMini: "MATCH",
  confirm: "CONFIRM",
  stepLabel: (n) => `NODE ${n} / ${TOTAL_STEPS}`,
  launch: "LAUNCH NODE",
  next: "PROCEED",
  doneTag: "09/09 // ACCESS GRANTED",
  copy: "COPY KEY",
  copied: "COPIED",
  copyErr: "FAILED",
  note: "Manual page reload required for another key.",
  wa: "XxdronixX Client Comunidade",
  idle: ":: AWAITING LAUNCH ::",
  away: ":: TRACKING EXTERNAL SESSION ::",
  ok: ":: SYNCED // PROCEED ::",
  glitchErr: "Y0u r3tUrn3d t00 s00n // R3-L4UNCH",
  gen: "GENERATING...",
  exp: "EXPIRES IN: ",
  expOut: "EXPIRED // RESETTING...",
  net: "NETWORK ERROR"
};

function applyLang() {
  document.documentElement.lang = isPt ? "pt-BR" : "en";
  document.getElementById("tClient").textContent = TXT.client;
  document.getElementById("tSub").textContent = TXT.sub;
  document.getElementById("tVerifyTag").textContent = TXT.verifyTag;
  document.getElementById("tTargetMini").textContent = TXT.targetMini;
  document.getElementById("tConfirm").textContent = TXT.confirm;
  document.getElementById("tLaunch").textContent = TXT.launch;
  document.getElementById("tNext").textContent = TXT.next;
  document.getElementById("tDoneTag").textContent = TXT.doneTag;
  document.getElementById("tCopy").textContent = TXT.copy;
  document.getElementById("tNote").textContent = TXT.note;
  document.getElementById("tWa").textContent = TXT.wa;
}

const SHAPES = ["triangle", "circle", "square"];
let targetShape = "";
let queue = shuffleQueue();
let step = 0;
let leftAt = null;
let unlocked = false;
let currentKey = "";
let timerInterval = null;

// Carrega tot.png para gerar foto espelhada no canvas
const logoSource = new Image();
logoSource.src = "tot.png";

function renderMirroredPhoto(idx) {
  const canvas = document.getElementById("mirrorCanvas");
  const ctx = canvas.getContext("2d");
  const w = canvas.width;
  const h = canvas.height;

  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = "#050408";
  ctx.fillRect(0, 0, w, h);

  const drawMirror = () => {
    const mode = idx % 3;
    ctx.save();
    if (mode === 0) {
      // Espelho horizontal duplo (caleidoscópio)
      ctx.drawImage(logoSource, 0, 0, w / 2, h);
      ctx.translate(w, 0);
      ctx.scale(-1, 1);
      ctx.drawImage(logoSource, 0, 0, w / 2, h);
    } else if (mode === 1) {
      // Espelho vertical
      ctx.translate(0, h);
      ctx.scale(1, -1);
      ctx.drawImage(logoSource, 0, 0, w, h);
    } else {
      // Grade espelhada 2x2
      const hw = w / 2;
      const hh = h / 2;
      ctx.drawImage(logoSource, 0, 0, hw, hh);
      ctx.save();
      ctx.translate(w, 0);
      ctx.scale(-1, 1);
      ctx.drawImage(logoSource, 0, 0, hw, hh);
      ctx.restore();
      ctx.save();
      ctx.translate(0, h);
      ctx.scale(1, -1);
      ctx.drawImage(logoSource, 0, 0, hw, hh);
      ctx.restore();
      ctx.save();
      ctx.translate(w, h);
      ctx.scale(-1, -1);
      ctx.drawImage(logoSource, 0, 0, hw, hh);
      ctx.restore();
    }
    ctx.restore();

    // Fatias glitch rosa
    for (let i = 0; i < 6; i++) {
      const sy = Math.floor(Math.random() * h);
      const sh = 4 + Math.floor(Math.random() * 10);
      const dx = (Math.random() - 0.5) * 28;
      ctx.drawImage(canvas, 0, sy, w, sh, dx, sy, w, sh);
    }

    ctx.fillStyle = "rgba(255, 30, 122, 0.16)";
    ctx.fillRect(0, 0, w, h);
  };

  if (logoSource.complete && logoSource.naturalWidth > 0) {
    drawMirror();
  } else {
    logoSource.onload = drawMirror;
  }
}

function shapeSvg(s) {
  if (s === "triangle") return `<svg viewBox="0 0 40 40" width="38" height="38"><polygon points="20,5 36,35 4,35" fill="currentColor"></polygon></svg>`;
  if (s === "circle") return `<svg viewBox="0 0 40 40" width="38" height="38"><circle cx="20" cy="20" r="14" fill="currentColor"></circle></svg>`;
  return `<svg viewBox="0 0 40 40" width="38" height="38"><rect x="7" y="7" width="26" height="26" fill="currentColor"></rect></svg>`;
}

function showView(id) {
  document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

function initVerify() {
  targetShape = SHAPES[Math.floor(Math.random() * SHAPES.length)];
  document.getElementById("targetShape").innerHTML = shapeSvg(targetShape);
  const btn = document.getElementById("btnVerify");
  btn.disabled = true;

  document.querySelectorAll(".tile").forEach(tile => {
    tile.classList.remove("selected", "wrong");
    tile.onclick = () => {
      document.querySelectorAll(".tile").forEach(t => t.classList.remove("selected", "wrong"));
      if (tile.dataset.shape === targetShape) {
        tile.classList.add("selected");
        btn.disabled = false;
      } else {
        tile.classList.add("wrong");
        btn.disabled = true;
      }
    };
  });

  btn.onclick = () => {
    if (btn.disabled) return;
    step = 0;
    loadStep(step);
    showView("viewStep");
  };
}

function loadStep(idx) {
  leftAt = null;
  unlocked = false;

  const pct = Math.round((idx / TOTAL_STEPS) * 100);
  document.getElementById("tStepLabel").textContent = TXT.stepLabel(idx + 1);
  document.getElementById("stepPct").textContent = pct + "%";
  document.getElementById("stepBar").style.width = pct + "%";

  const code = "MR-" + Math.random().toString(36).slice(2, 6).toUpperCase();
  document.getElementById("mirrorCode").textContent = code;
  renderMirroredPhoto(idx);

  const log = document.getElementById("glitchLog");
  log.className = "glitch-log";
  log.textContent = TXT.idle;

  document.getElementById("btnLaunch").classList.remove("hidden");
  document.getElementById("btnNext").classList.add("hidden");
}

document.getElementById("btnLaunch").addEventListener("click", () => {
  const secretUrl = queue[step];
  leftAt = Date.now();
  unlocked = false;

  const log = document.getElementById("glitchLog");
  log.className = "glitch-log";
  log.textContent = TXT.away;

  window.open(secretUrl, "_blank", "noopener,noreferrer");
});

function checkReturn() {
  if (!leftAt || unlocked) return;
  const elapsed = Date.now() - leftAt;
  leftAt = null;

  const log = document.getElementById("glitchLog");
  if (elapsed >= REQUIRED_AWAY_MS) {
    unlocked = true;
    log.className = "glitch-log ok";
    log.textContent = TXT.ok;
    document.getElementById("btnLaunch").classList.add("hidden");
    document.getElementById("btnNext").classList.remove("hidden");
  } else {
    log.className = "glitch-log err";
    log.textContent = TXT.glitchErr;
    document.getElementById("btnNext").classList.add("hidden");
  }
}

document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible") checkReturn();
});
window.addEventListener("focus", checkReturn);

document.getElementById("btnNext").addEventListener("click", () => {
  if (!unlocked) return;
  step++;
  if (step < TOTAL_STEPS) {
    loadStep(step);
  } else {
    document.getElementById("stepBar").style.width = "100%";
    document.getElementById("stepPct").textContent = "100%";
    showView("viewKey");
    generateKey();
  }
});

function block3() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let r = "";
  for (let i = 0; i < 3; i++) r += chars[Math.floor(Math.random() * chars.length)];
  return r;
}

function startTimer(expiraEm) {
  clearInterval(timerInterval);
  const el = document.getElementById("keyTimer");
  const tick = () => {
    const diff = expiraEm - Date.now();
    if (diff <= 0) {
      clearInterval(timerInterval);
      el.textContent = TXT.expOut;
      setTimeout(() => window.location.reload(), 1800);
      return;
    }
    const s = Math.floor(diff / 1000);
    const hh = String(Math.floor(s / 3600)).padStart(2, "0");
    const mm = String(Math.floor((s % 3600) / 60)).padStart(2, "0");
    const ss = String(s % 60).padStart(2, "0");
    el.textContent = TXT.exp + hh + ":" + mm + ":" + ss;
  };
  tick();
  timerInterval = setInterval(tick, 1000);
}

async function generateKey() {
  const out = document.getElementById("keyOut");
  const err = document.getElementById("keyErr");
  const btn = document.getElementById("btnCopy");
  err.textContent = "";
  out.textContent = TXT.gen;
  btn.disabled = true;

  try {
    const now = Date.now();
    const exp = now + DURACAO_MS;
    const k = `${KEY_PREFIX}-${block3()}-${block3()}-${block3()}`;
    const res = await fetch(`${DB_BASE_URL}/codigos_acesso/${encodeURIComponent(k)}.json`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ativa: true,
        usada: false,
        criada_em: now,
        expira_em: exp,
        duracao_configurada: DURACAO_STR
      })
    });
    if (!res.ok) {
      err.textContent = "HTTP " + res.status;
      out.textContent = "ERROR";
      return;
    }
    currentKey = k;
    out.textContent = k;
    btn.disabled = false;
    startTimer(exp);
  } catch (e) {
    err.textContent = TXT.net;
    out.textContent = "OFFLINE";
  }
}

function copyFallback(text) {
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.focus();
  ta.select();
  let ok = false;
  try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
  document.body.removeChild(ta);
  return ok;
}

document.getElementById("btnCopy").addEventListener("click", async () => {
  if (!currentKey) return;
  const span = document.getElementById("tCopy");
  let ok = false;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    try { await navigator.clipboard.writeText(currentKey); ok = true; }
    catch (e) { ok = copyFallback(currentKey); }
  } else {
    ok = copyFallback(currentKey);
  }
  span.textContent = ok ? TXT.copied : TXT.copyErr;
  setTimeout(() => { span.textContent = TXT.copy; }, 1600);
});

applyLang();
initVerify();
