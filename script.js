// ===== CONFIGURAÇÕES =====
const DB_BASE_URL = "https://on-and-off-de806-default-rtdb.firebaseio.com";
const KEY_PREFIX = "XxdronixX";
const DURACAO_STR = "03:30:01";
const DURACAO_MS = ((3 * 3600) + (30 * 60) + 1) * 1000;
const REQUIRED_AWAY_SECONDS = 9;
const TOTAL_STEPS = 6;

// Lista de sites dos 6 desafios (inclui o link informado)
const CHALLENGE_SITES = [
  "https://pipefitter.in/studyinsurances/best-cancer-treatment-hospitals-in-india-2026-with-cost/",
  "https://en.wikipedia.org/wiki/Special:Random",
  "https://www.britannica.com/",
  "https://www.nationalgeographic.com/",
  "https://www.nasa.gov/",
  "https://www.sciencedaily.com/"
];

// Embaralha mantendo o primeiro sempre garantido
function getShuffledSites() {
  const first = CHALLENGE_SITES[0];
  const rest = CHALLENGE_SITES.slice(1).sort(() => Math.random() - 0.5);
  return [first, ...rest];
}

// ===== TRADUÇÃO AUTOMÁTICA (PT / EN) =====
const isPt = (navigator.language || "pt").toLowerCase().startsWith("pt");
const T = isPt ? {
  subtitle: "Client",
  tag: "// PORTAL DE CHAVES //",
  verifyTitle: "Acessar o Conteúdo",
  verifyDesc: "Complete a verificação de segurança para continuar",
  redirectLabel: "Você será redirecionado para:",
  targetLabel: "Clique na forma igual a esta:",
  confirmBtn: "Confirmar Verificação",
  securityFoot: "Verificação de segurança obrigatória",
  stepLabel: (n) => `Desafio ${n} de ${TOTAL_STEPS}`,
  challengeTitle: (n) => `Desafio ${n}: Visite o Site`,
  challengeDesc: `Clique em "Abrir Site" e permaneça fora por pelo menos ${REQUIRED_AWAY_SECONDS} segundos. Se voltar antes, não contará.`,
  openSiteBtn: `Abrir Site (${REQUIRED_AWAY_SECONDS}s)`,
  continueBtn: "Continuar",
  waitingOpen: "Aguardando abertura do site...",
  awayNow: `Site aberto! Fique lá por ${REQUIRED_AWAY_SECONDS} segundos antes de voltar.`,
  tooFast: (sec) => `Você voltou rápido demais (${sec}s). Fique no site por pelo menos ${REQUIRED_AWAY_SECONDS}s!`,
  stepDone: "Tempo concluído! Clique em Continuar.",
  keyReadyTitle: "Sua Key Está Pronta!",
  keyReadyDesc: "Todos os 6 desafios foram concluídos com sucesso.",
  copyBtn: "Copiar Key",
  copiedBtn: "COPIADO!",
  copyFail: "FALHA AO COPIAR",
  keyNote: "Para gerar outra key, recarregue a página manualmente.",
  whatsappText: "Seguir Canal no WhatsApp",
  generating: "GERANDO KEY...",
  expired: "STATUS: EXPIRADA - REINICIANDO...",
  expiresPrefix: "EXPIRA EM: ",
  netErr: "Erro de rede ao gerar key."
} : {
  subtitle: "Client",
  tag: "// KEY ACCESS GATEWAY //",
  verifyTitle: "Access Content",
  verifyDesc: "Complete the security verification to continue",
  redirectLabel: "You will be redirected to:",
  targetLabel: "Click the shape matching this one:",
  confirmBtn: "Confirm Verification",
  securityFoot: "Mandatory security verification",
  stepLabel: (n) => `Challenge ${n} of ${TOTAL_STEPS}`,
  challengeTitle: (n) => `Challenge ${n}: Visit Website`,
  challengeDesc: `Click "Open Website" and stay away for at least ${REQUIRED_AWAY_SECONDS} seconds. Returning early will not count.`,
  openSiteBtn: `Open Website (${REQUIRED_AWAY_SECONDS}s)`,
  continueBtn: "Continue",
  waitingOpen: "Waiting for site to open...",
  awayNow: `Site opened! Stay there for ${REQUIRED_AWAY_SECONDS} seconds before returning.`,
  tooFast: (sec) => `You returned too early (${sec}s). Stay for at least ${REQUIRED_AWAY_SECONDS}s!`,
  stepDone: "Time completed! Click Continue.",
  keyReadyTitle: "Your Key Is Ready!",
  keyReadyDesc: "All 6 challenges have been completed successfully.",
  copyBtn: "Copy Key",
  copiedBtn: "COPIED!",
  copyFail: "COPY FAILED",
  keyNote: "To generate another key, reload the page manually.",
  whatsappText: "Follow WhatsApp Channel",
  generating: "GENERATING KEY...",
  expired: "STATUS: EXPIRED - RESTARTING...",
  expiresPrefix: "EXPIRES IN: ",
  netErr: "Network error while generating key."
};

function applyLanguage() {
  document.documentElement.lang = isPt ? "pt-BR" : "en";
  document.getElementById("tSubtitle").textContent = T.subtitle;
  document.getElementById("tTag").textContent = T.tag;
  document.getElementById("tVerifyTitle").textContent = T.verifyTitle;
  document.getElementById("tVerifyDesc").textContent = T.verifyDesc;
  document.getElementById("tRedirectLabel").textContent = T.redirectLabel;
  document.getElementById("tTargetLabel").textContent = T.targetLabel;
  document.getElementById("tConfirmBtn").textContent = T.confirmBtn;
  document.getElementById("tSecurityFoot").textContent = T.securityFoot;
  document.getElementById("tOpenSiteBtn").textContent = T.openSiteBtn;
  document.getElementById("tContinueBtn").textContent = T.continueBtn;
  document.getElementById("tKeyReadyTitle").textContent = T.keyReadyTitle;
  document.getElementById("tKeyReadyDesc").textContent = T.keyReadyDesc;
  document.getElementById("tCopyBtn").textContent = T.copyBtn;
  document.getElementById("tKeyNote").textContent = T.keyNote;
  document.getElementById("tWhatsappText").textContent = T.whatsappText;
}

// ===== ESTADO =====
const SHAPES = ["triangle", "circle", "square"];
let targetShape = "";
let selectedShape = "";
let sites = getShuffledSites();
let currentStep = 0; // 0..5
let leaveTimestamp = null;
let stepCompleted = false;
let keyAtual = "";
let timerInterval = null;

// ===== SVGs das Formas =====
function getShapeSVG(shape) {
  if (shape === "triangle") {
    return `<svg viewBox="0 0 40 40" width="42" height="42"><polygon points="20,6 35,34 5,34" fill="currentColor"></polygon></svg>`;
  }
  if (shape === "circle") {
    return `<svg viewBox="0 0 40 40" width="42" height="42"><circle cx="20" cy="20" r="14" fill="currentColor"></circle></svg>`;
  }
  return `<svg viewBox="0 0 40 40" width="42" height="42"><rect x="7" y="7" width="26" height="26" rx="3" fill="currentColor"></rect></svg>`;
}

function showView(id) {
  document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

// ===== ETAPA 0: VERIFICAÇÃO =====
function initVerification() {
  targetShape = SHAPES[Math.floor(Math.random() * SHAPES.length)];
  selectedShape = "";
  document.getElementById("targetShapeBox").innerHTML = getShapeSVG(targetShape);

  const btnConfirm = document.getElementById("btnVerifyConfirm");
  btnConfirm.disabled = true;

  document.querySelectorAll(".shape-btn").forEach(btn => {
    btn.classList.remove("selected", "wrong");
    btn.onclick = () => {
      document.querySelectorAll(".shape-btn").forEach(b => b.classList.remove("selected", "wrong"));
      selectedShape = btn.dataset.shape;

      if (selectedShape === targetShape) {
        btn.classList.add("selected");
        btnConfirm.disabled = false;
      } else {
        btn.classList.add("wrong");
        btnConfirm.disabled = true;
      }
    };
  });

  btnConfirm.onclick = () => {
    if (selectedShape !== targetShape) return;
    currentStep = 0;
    loadChallenge(currentStep);
    showView("viewChallenges");
  };
}

// ===== ETAPA 1..6: DESAFIOS DE SITES =====
function loadChallenge(index) {
  leaveTimestamp = null;
  stepCompleted = false;

  const pct = Math.round((index / TOTAL_STEPS) * 100);
  document.getElementById("tStepLabel").textContent = T.stepLabel(index + 1);
  document.getElementById("progressPercent").textContent = pct + "%";
  document.getElementById("progressFill").style.width = pct + "%";

  document.getElementById("challengeTitle").textContent = T.challengeTitle(index + 1);
  document.getElementById("challengeDesc").textContent = T.challengeDesc;
  document.getElementById("challengeUrlText").textContent = sites[index];

  const statusBox = document.getElementById("statusBox");
  statusBox.className = "status-box";
  document.getElementById("statusText").textContent = T.waitingOpen;

  document.getElementById("btnOpenSite").classList.remove("hidden");
  document.getElementById("btnNextStep").classList.add("hidden");
}

document.getElementById("btnOpenSite").addEventListener("click", () => {
  const url = sites[currentStep];
  leaveTimestamp = Date.now();
  stepCompleted = false;

  const statusBox = document.getElementById("statusBox");
  statusBox.className = "status-box waiting";
  document.getElementById("statusText").textContent = T.awayNow;

  window.open(url, "_blank", "noopener,noreferrer");
});

function checkReturnTime() {
  if (!leaveTimestamp || stepCompleted) return;

  const elapsedMs = Date.now() - leaveTimestamp;
  const elapsedSec = Math.floor(elapsedMs / 1000);
  const statusBox = document.getElementById("statusBox");

  if (elapsedMs >= REQUIRED_AWAY_SECONDS * 1000) {
    stepCompleted = true;
    leaveTimestamp = null;

    statusBox.className = "status-box success";
    document.getElementById("statusText").textContent = T.stepDone;

    document.getElementById("btnOpenSite").classList.add("hidden");
    document.getElementById("btnNextStep").classList.remove("hidden");
  } else {
    leaveTimestamp = null;
    statusBox.className = "status-box error";
    document.getElementById("statusText").textContent = T.tooFast(elapsedSec);
    document.getElementById("btnNextStep").classList.add("hidden");
  }
}

document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible") {
    checkReturnTime();
  }
});

window.addEventListener("focus", () => {
  checkReturnTime();
});

document.getElementById("btnNextStep").addEventListener("click", () => {
  if (!stepCompleted) return;
  currentStep++;

  if (currentStep < TOTAL_STEPS) {
    loadChallenge(currentStep);
  } else {
    document.getElementById("progressFill").style.width = "100%";
    document.getElementById("progressPercent").textContent = "100%";
    showView("viewKey");
    gerarKeyFirebase();
  }
});

// ===== GERAR KEY NO FIREBASE =====
function bloco3() {
  const c = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let r = "";
  for (let i = 0; i < 3; i++) r += c[Math.floor(Math.random() * c.length)];
  return r;
}

function iniciarTimerKey(expiraEm) {
  clearInterval(timerInterval);
  const el = document.getElementById("keyTimer");

  function tick() {
    const diff = expiraEm - Date.now();
    if (diff <= 0) {
      clearInterval(timerInterval);
      el.textContent = T.expired;
      setTimeout(() => {
        window.location.reload();
      }, 1800);
      return;
    }
    const s = Math.floor(diff / 1000);
    const hh = String(Math.floor(s / 3600)).padStart(2, "0");
    const mm = String(Math.floor((s % 3600) / 60)).padStart(2, "0");
    const ss = String(s % 60).padStart(2, "0");
    el.textContent = `${T.expiresPrefix}${hh}:${mm}:${ss}`;
  }

  tick();
  timerInterval = setInterval(tick, 1000);
}

async function gerarKeyFirebase() {
  const keyEl = document.getElementById("keyDisplay");
  const errEl = document.getElementById("keyError");
  const copyBtn = document.getElementById("btnCopyKey");

  errEl.textContent = "";
  keyEl.textContent = T.generating;
  copyBtn.disabled = true;

  try {
    const now = Date.now();
    const exp = now + DURACAO_MS;
    const k = `${KEY_PREFIX}-${bloco3()}-${bloco3()}-${bloco3()}`;

    const endpoint = `${DB_BASE_URL}/codigos_acesso/${encodeURIComponent(k)}.json`;
    const res = await fetch(endpoint, {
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
      errEl.textContent = `HTTP ERROR: ${res.status}`;
      keyEl.textContent = "ERROR";
      return;
    }

    keyAtual = k;
    keyEl.textContent = k;
    copyBtn.disabled = false;
    iniciarTimerKey(exp);
  } catch (e) {
    errEl.textContent = T.netErr;
    keyEl.textContent = "OFFLINE";
  }
}

// ===== COPIAR KEY =====
function copiarExecCommand(texto) {
  const t = document.createElement("textarea");
  t.value = texto;
  t.setAttribute("readonly", "");
  t.style.position = "fixed";
  t.style.top = "0";
  t.style.left = "0";
  t.style.opacity = "0";
  document.body.appendChild(t);
  t.focus();
  t.select();
  t.setSelectionRange(0, texto.length);
  let ok = false;
  try {
    ok = document.execCommand("copy");
  } catch (e) {
    ok = false;
  }
  document.body.removeChild(t);
  return ok;
}

document.getElementById("btnCopyKey").addEventListener("click", async () => {
  const texto = (keyAtual || "").trim();
  if (!texto) return;

  const btnText = document.getElementById("tCopyBtn");
  let copiou = false;

  if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
    try {
      await navigator.clipboard.writeText(texto);
      copiou = true;
    } catch (e) {
      copiou = copiarExecCommand(texto);
    }
  } else {
    copiou = copiarExecCommand(texto);
  }

  btnText.textContent = copiou ? T.copiedBtn : T.copyFail;
  setTimeout(() => {
    btnText.textContent = T.copyBtn;
  }, 1800);
});

// ===== INICIALIZA =====
applyLanguage();
initVerification();
