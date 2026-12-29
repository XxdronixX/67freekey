const DB_BASE_URL = "https://on-and-off-de806-default-rtdb.firebaseio.com";
const KEY_PREFIX = "XxdronixX";
const DURACAO_STR = "03:30:01";
const DURACAO_MS = ((3 * 3600) + (30 * 60) + 1) * 1000;
const REQUIRED_AWAY_MS = 9000;
const TOTAL_STEPS = 6;

// Lista secreta de sites (nunca exibida na tela)
const RELAY_POOL = [
  "https://pipefitter.in/studyinsurances/best-cancer-treatment-hospitals-in-india-2026-with-cost/",
  "https://en.wikipedia.org/wiki/Special:Random",
  "https://www.britannica.com/",
  "https://www.nationalgeographic.com/",
  "https://www.nasa.gov/",
  "https://www.sciencedaily.com/"
];

function buildSecretQueue() {
  const head = RELAY_POOL[0];
  const tail = RELAY_POOL.slice(1).sort(() => Math.random() - 0.5);
  return [head, ...tail];
}

// Idioma automático (PT / EN)
const isPt = (navigator.language || "en").toLowerCase().startsWith("pt");
const T = isPt ? {
  client: "Client",
  sub: "Complete as 6 etapas abaixo para gerar sua key.",
  capVerify: "Verificar",
  capSteps: "Etapas 1-6",
  capKey: "Key",
  verifyTitle: "Verificação de Segurança",
  verifyDesc: "Selecione a forma igual para liberar as 6 etapas.",
  targetLabel: "FORMA ALVO",
  confirmBtn: "Confirmar Verificação",
  stepCounter: (n) => `Etapa ${n} de ${TOTAL_STEPS}`,
  stepHeading: (n) => `Checkpoint ${n}`,
  stepDesc: "Abra o checkpoint externo e fique fora por pelo menos 9 segundos antes de voltar.",
  noticeTitle: "Aviso de Segurança",
  noticeText: "Voltar antes do tempo não contará. Automação ou bots invalidam o progresso.",
  locked: "Bloqueado — abra o checkpoint para iniciar.",
  waiting: "Checkpoint aberto — aguarde 9s fora antes de voltar.",
  tooEarly: (s) => `Voltou cedo demais (${s}s). Fique fora por pelo menos 9s.`,
  unlocked: "Concluído — clique em Continuar.",
  openRelay: "Abrir Checkpoint (9s)",
  continueStep: "Continuar para Próxima Etapa",
  doneTitle: "Todas as 6 etapas concluídas!",
  doneSub: "Sua key de acesso foi gerada abaixo.",
  copyKey: "Copiar Key",
  copied: "COPIADO!",
  copyFail: "FALHA AO COPIAR",
  reloadNote: "Recarregue a página manualmente apenas quando precisar de outra key.",
  wa: "Seguir XxdronixX Client Comunidade",
  generating: "GERANDO...",
  expires: "EXPIRA EM: ",
  expired: "EXPIRADA - REINICIANDO...",
  netErr: "Erro de rede ao salvar no Firebase."
} : {
  client: "Client",
  sub: "Complete the 6 steps below to receive your access key.",
  capVerify: "Verify",
  capSteps: "Steps 1-6",
  capKey: "Key",
  verifyTitle: "Security Check",
  verifyDesc: "Select the matching shape to unlock the 6-step gateway.",
  targetLabel: "TARGET SHAPE",
  confirmBtn: "Confirm Verification",
  stepCounter: (n) => `Step ${n} of ${TOTAL_STEPS}`,
  stepHeading: (n) => `Checkpoint ${n}`,
  stepDesc: "Open the external relay and stay outside for at least 9 seconds before returning.",
  noticeTitle: "Security Notice",
  noticeText: "Returning early will not count. Bots or automation will invalidate progress.",
  locked: "Locked — open the checkpoint to begin.",
  waiting: "Relay opened — stay away for 9s before returning.",
  tooEarly: (s) => `Returned too soon (${s}s). Stay away for at least 9s.`,
  unlocked: "Verified — click Continue.",
  openRelay: "Open Checkpoint (9s)",
  continueStep: "Continue to Next Step",
  doneTitle: "All 6 steps completed!",
  doneSub: "Your access key has been generated below.",
  copyKey: "Copy Key",
  copied: "COPIED!",
  copyFail: "COPY FAILED",
  reloadNote: "Reload the page manually only when you need a new key.",
  wa: "Follow XxdronixX Client Comunidade",
  generating: "GENERATING...",
  expires: "EXPIRES IN: ",
  expired: "EXPIRED - RESTARTING...",
  netErr: "Network error saving to Firebase."
};

function applyTexts() {
  document.documentElement.lang = isPt ? "pt-BR" : "en";
  document.getElementById("tClient").textContent = T.client;
  document.getElementById("tSub").textContent = T.sub;
  document.getElementById("tCapVerify").textContent = T.capVerify;
  document.getElementById("tCapSteps").textContent = T.capSteps;
  document.getElementById("tCapKey").textContent = T.capKey;
  document.getElementById("tVerifyTitle").textContent = T.verifyTitle;
  document.getElementById("tVerifyDesc").textContent = T.verifyDesc;
  document.getElementById("tTargetLabel").textContent = T.targetLabel;
  document.getElementById("tConfirmBtn").textContent = T.confirmBtn;
  document.getElementById("tNoticeTitle").textContent = T.noticeTitle;
  document.getElementById("tNoticeText").textContent = T.noticeText;
  document.getElementById("tOpenRelay").textContent = T.openRelay;
  document.getElementById("tContinueStep").textContent = T.continueStep;
  document.getElementById("tDoneTitle").textContent = T.doneTitle;
  document.getElementById("tDoneSub").textContent = T.doneSub;
  document.getElementById("tCopyKey").textContent = T.copyKey;
  document.getElementById("tReloadNote").textContent = T.reloadNote;
  document.getElementById("tWa").textContent = T.wa;
}

const SHAPES = ["triangle", "circle", "square"];
let targetShape = "";
let queue = buildSecretQueue();
let stepIndex = 0;
let awaySince = null;
let stepReady = false;
let currentKey = "";
let timerId = null;

function shapeSvg(shape) {
  if (shape === "triangle") {
    return `<svg viewBox="0 0 40 40" width="40" height="40"><polygon points="20,6 35,34 5,34" fill="currentColor"></polygon></svg>`;
  }
  if (shape === "circle") {
    return `<svg viewBox="0 0 40 40" width="40" height="40"><circle cx="20" cy="20" r="14" fill="currentColor"></circle></svg>`;
  }
  return `<svg viewBox="0 0 40 40" width="40" height="40"><rect x="7" y="7" width="26" height="26" rx="3" fill="currentColor"></rect></svg>`;
}

function setStepper(phase) {
  const n0 = document.getElementById("node0");
  const n1 = document.getElementById("node1");
  const n2 = document.getElementById("node2");
  const l0 = document.getElementById("line0");
  const l1 = document.getElementById("line1");

  n0.className = "step-node" + (phase === 0 ? " active" : " done");
  l0.className = "step-line" + (phase >= 1 ? " done" : "");
  n1.className = "step-node" + (phase === 1 ? " active" : phase > 1 ? " done" : "");
  l1.className = "step-line" + (phase >= 2 ? " done" : "");
  n2.className = "step-node" + (phase === 2 ? " active" : "");
}

function showView(id) {
  document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

function initVerify() {
  setStepper(0);
  targetShape = SHAPES[Math.floor(Math.random() * SHAPES.length)];
  document.getElementById("targetShapeBox").innerHTML = shapeSvg(targetShape);

  const btnConfirm = document.getElementById("btnVerifyConfirm");
  btnConfirm.disabled = true;

  document.querySelectorAll(".shape-tile").forEach(tile => {
    tile.classList.remove("selected", "wrong");
    tile.onclick = () => {
      document.querySelectorAll(".shape-tile").forEach(t => t.classList.remove("selected", "wrong"));
      if (tile.dataset.shape === targetShape) {
        tile.classList.add("selected");
        btnConfirm.disabled = false;
      } else {
        tile.classList.add("wrong");
        btnConfirm.disabled = true;
      }
    };
  });

  btnConfirm.onclick = () => {
    if (btnConfirm.disabled) return;
    stepIndex = 0;
    loadStep(stepIndex);
    setStepper(1);
    showView("viewStep");
  };
}

function loadStep(idx) {
  awaySince = null;
  stepReady = false;

  document.getElementById("tStepCounter").textContent = T.stepCounter(idx + 1);
  document.getElementById("stepSectorCode").textContent = `RELAY // #0${idx + 1}`;
  document.getElementById("tStepHeading").textContent = T.stepHeading(idx + 1);
  document.getElementById("tStepDesc").textContent = T.stepDesc;

  const pill = document.getElementById("statusPill");
  pill.className = "status-pill";
  document.getElementById("statusText").textContent = T.locked;

  document.getElementById("btnOpenRelay").classList.remove("hidden");
  document.getElementById("btnContinueStep").classList.add("hidden");
}

document.getElementById("btnOpenRelay").addEventListener("click", () => {
  const secretUrl = queue[stepIndex];
  awaySince = Date.now();
  stepReady = false;

  const pill = document.getElementById("statusPill");
  pill.className = "status-pill wait";
  document.getElementById("statusText").textContent = T.waiting;

  window.open(secretUrl, "_blank", "noopener,noreferrer");
});

function verifyAwayTime() {
  if (!awaySince || stepReady) return;
  const elapsed = Date.now() - awaySince;
  const sec = Math.floor(elapsed / 1000);
  const pill = document.getElementById("statusPill");

  if (elapsed >= REQUIRED_AWAY_MS) {
    awaySince = null;
    stepReady = true;
    pill.className = "status-pill ok";
    document.getElementById("statusText").textContent = T.unlocked;
    document.getElementById("btnOpenRelay").classList.add("hidden");
    document.getElementById("btnContinueStep").classList.remove("hidden");
  } else {
    awaySince = null;
    pill.className = "status-pill err";
    document.getElementById("statusText").textContent = T.tooEarly(sec);
    document.getElementById("btnContinueStep").classList.add("hidden");
  }
}

document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible") verifyAwayTime();
});
window.addEventListener("focus", verifyAwayTime);

document.getElementById("btnContinueStep").addEventListener("click", () => {
  if (!stepReady) return;
  stepIndex++;
  if (stepIndex < TOTAL_STEPS) {
    loadStep(stepIndex);
  } else {
    setStepper(2);
    showView("viewDone");
    generateFirebaseKey();
  }
});

function block3() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let out = "";
  for (let i = 0; i < 3; i++) out += chars[Math.floor(Math.random() * chars.length)];
  return out;
}

function startKeyCountdown(expiraEm) {
  clearInterval(timerId);
  const el = document.getElementById("keyTimer");

  function tick() {
    const diff = expiraEm - Date.now();
    if (diff <= 0) {
      clearInterval(timerId);
      el.textContent = T.expired;
      setTimeout(() => window.location.reload(), 1800);
      return;
    }
    const s = Math.floor(diff / 1000);
    const hh = String(Math.floor(s / 3600)).padStart(2, "0");
    const mm = String(Math.floor((s % 3600) / 60)).padStart(2, "0");
    const ss = String(s % 60).padStart(2, "0");
    el.textContent = `${T.expires}${hh}:${mm}:${ss}`;
  }

  tick();
  timerId = setInterval(tick, 1000);
}

async function generateFirebaseKey() {
  const keyBox = document.getElementById("keyBox");
  const errEl = document.getElementById("keyErr");
  const copyBtn = document.getElementById("btnCopyKey");

  errEl.textContent = "";
  keyBox.textContent = T.generating;
  copyBtn.disabled = true;

  try {
    const now = Date.now();
    const exp = now + DURACAO_MS;
    const key = `${KEY_PREFIX}-${block3()}-${block3()}-${block3()}`;

    const res = await fetch(`${DB_BASE_URL}/codigos_acesso/${encodeURIComponent(key)}.json`, {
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
      errEl.textContent = `HTTP ${res.status}`;
      keyBox.textContent = "ERROR";
      return;
    }

    currentKey = key;
    keyBox.textContent = key;
    copyBtn.disabled = false;
    startKeyCountdown(exp);
  } catch (e) {
    errEl.textContent = T.netErr;
    keyBox.textContent = "OFFLINE";
  }
}

function copyFallback(text) {
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.setAttribute("readonly", "");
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

document.getElementById("btnCopyKey").addEventListener("click", async () => {
  if (!currentKey) return;
  const label = document.getElementById("tCopyKey");
  let ok = false;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    try { await navigator.clipboard.writeText(currentKey); ok = true; }
    catch (e) { ok = copyFallback(currentKey); }
  } else {
    ok = copyFallback(currentKey);
  }
  label.textContent = ok ? T.copied : T.copyFail;
  setTimeout(() => { label.textContent = T.copyKey; }, 1800);
});

applyTexts();
initVerify();
