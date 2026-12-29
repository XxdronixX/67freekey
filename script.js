const DB_BASE_URL = "https://on-and-off-de806-default-rtdb.firebaseio.com";
const KEY_PREFIX = "XxdronixX";
const DURACAO_STR = "03:30:01";
const DURACAO_MS = ((3 * 3600) + (30 * 60) + 1) * 1000;
const TOTAL_SITES = 6;
const AWAY_REQUIRED_MS = 9000;

const SITE_POOL = [
  "https://pipefitter.in/studyinsurances/best-cancer-treatment-hospitals-in-india-2026-with-cost/",
  "https://pipefitter.in/studyinsurances/",
  "https://pipefitter.in/",
  "https://developer.mozilla.org/en-US/docs/Web/API/Page_Visibility_API",
  "https://web.dev/articles/bfcache",
  "https://firebase.google.com/docs/database",
  "https://pages.github.com/",
  "https://www.w3.org/TR/page-visibility/"
];

const SHAPES = {
  triangle: "▲",
  circle: "●",
  square: "■"
};

const I18N = {
  pt: {
    badge: "PT",
    subtitle: "TERMINAL DE DESAFIOS",
    gateTitle: "Acessar o Conteúdo",
    gateSub: "Complete a verificação de segurança para continuar",
    gateTargetLabel: "Destino da sessão:",
    pickShape: "Clique na forma igual a esta:",
    confirmGate: "Confirmar Verificação",
    gateFoot: "Verificação de segurança obrigatória",
    wrongShape: "Forma incorreta. Selecione a forma igual à exibida.",
    progressLabel: "Sites",
    openChallengeLink: "Abrir site aleatório",
    verifyStep: "Continuar",
    keyUnlocked: "KEY LIBERADA",
    copyKey: "Copiar Key",
    copied: "COPIADA!",
    copyFailed: "FALHA AO COPIAR",
    noResetNote: "Sem botão de repetir: só reinicia automaticamente quando o timer de 03:30:01 expirar.",
    joinChannel: "Join meu canal • Follow the",
    supportLabel: "Suporte:",
    stepPrefix: (n, t) => `SITE ${n} DE ${t}`,
    stepTitle: "Visite o site por pelo menos 9s",
    stepDesc: "Abra o site sorteado e fique fora por no mínimo 9 segundos antes de voltar. Se voltar antes, não conta.",
    tooFast: (sec) => `Voltou rápido demais (${sec}s de 9s). Não contou! Abra o site de novo e fique 9s fora.`,
    generating: "GERANDO KEY...",
    expired: "EXPIRADA — REINICIANDO..."
  },
  en: {
    badge: "EN",
    subtitle: "CHALLENGE KEY TERMINAL",
    gateTitle: "Access Content",
    gateSub: "Complete the security check to continue",
    gateTargetLabel: "Session target:",
    pickShape: "Click the shape matching this one:",
    confirmGate: "Confirm Verification",
    gateFoot: "Mandatory security verification",
    wrongShape: "Wrong shape. Pick the matching one.",
    progressLabel: "Sites",
    openChallengeLink: "Open random site",
    verifyStep: "Continue",
    keyUnlocked: "KEY UNLOCKED",
    copyKey: "Copy Key",
    copied: "COPIED!",
    copyFailed: "COPY FAILED",
    noResetNote: "No replay button: only auto-restarts when the 03:30:01 timer expires.",
    joinChannel: "Join meu canal • Follow the",
    supportLabel: "Support:",
    stepPrefix: (n, t) => `SITE ${n} OF ${t}`,
    stepTitle: "Stay on the site for at least 9s",
    stepDesc: "Open the random site and stay away for at least 9 seconds before coming back. Returning early does not count.",
    tooFast: (sec) => `Returned too soon (${sec}s / 9s). Did not count! Open the site again for 9s.`,
    generating: "GENERATING KEY...",
    expired: "EXPIRED — RESTARTING..."
  },
  es: {
    badge: "ES",
    subtitle: "TERMINAL DE RETOS",
    gateTitle: "Acceder al Contenido",
    gateSub: "Completa la verificación de seguridad para continuar",
    gateTargetLabel: "Destino de la sesión:",
    pickShape: "Haz clic en la forma igual a esta:",
    confirmGate: "Confirmar Verificación",
    gateFoot: "Verificación de seguridad obligatoria",
    wrongShape: "Forma incorrecta. Elige la que coincide.",
    progressLabel: "Sitios",
    openChallengeLink: "Abrir sitio aleatorio",
    verifyStep: "Continuar",
    keyUnlocked: "KEY DESBLOQUEADA",
    copyKey: "Copiar Key",
    copied: "¡COPIADA!",
    copyFailed: "ERROR AL COPIAR",
    noResetNote: "Sin botón de repetir: solo se reinicia cuando expire el timer de 03:30:01.",
    joinChannel: "Join meu canal • Follow the",
    supportLabel: "Soporte:",
    stepPrefix: (n, t) => `SITIO ${n} DE ${t}`,
    stepTitle: "Quédate en el sitio al menos 9s",
    stepDesc: "Abre el sitio aleatorio y mantente fuera al menos 9 segundos antes de volver. Si vuelves antes, no cuenta.",
    tooFast: (sec) => `Volviste muy rápido (${sec}s / 9s). ¡No contó! Abre el sitio de nuevo por 9s.`,
    generating: "GENERANDO KEY...",
    expired: "EXPIRADA — REINICIANDO..."
  }
};

function detectLang() {
  const nav = (navigator.language || "pt").toLowerCase();
  if (nav.startsWith("es")) return "es";
  if (nav.startsWith("en")) return "en";
  return "pt";
}

const lang = detectLang();
const T = I18N[lang];

let targetShape = "circle";
let pickedShape = "";
let stepIndex = 0;
let roundSites = [];
let leftAtMs = 0;
let waitingReturn = false;
let stepCompleted = false;
let expireInterval = null;
let currentKey = "";
let keyIssued = false;

function applyI18n() {
  document.documentElement.lang = lang === "pt" ? "pt-BR" : lang;
  document.getElementById("langBadge").textContent = T.badge;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (T[key]) el.textContent = T[key];
  });
}

function setGateButtonEnabled(enabled) {
  const btn = document.getElementById("btnConfirmGate");
  btn.disabled = !enabled;
  btn.setAttribute("aria-disabled", String(!enabled));
}

function buildRandomSites() {
  const pool = [...SITE_POOL];
  const picked = [];
  while (picked.length < TOTAL_SITES) {
    if (pool.length === 0) pool.push(...SITE_POOL);
    const idx = Math.floor(Math.random() * pool.length);
    const base = pool.splice(idx, 1)[0];
    const sep = base.includes("?") ? "&" : "?";
    const token = Math.random().toString(36).slice(2, 7);
    picked.push(`${base}${sep}xx_step=${picked.length + 1}&r=${token}`);
  }
  return picked;
}

function setupShapeGate(notice = "") {
  const keys = Object.keys(SHAPES);
  targetShape = keys[Math.floor(Math.random() * keys.length)];
  pickedShape = "";
  document.getElementById("targetShapeBox").textContent = SHAPES[targetShape];
  document.getElementById("gateErr").textContent = notice;
  setGateButtonEnabled(false);
  document.querySelectorAll("#shapeChoices .shape-btn").forEach((btn) => {
    btn.classList.remove("active");
    btn.setAttribute("aria-pressed", "false");
  });
}

function bloco3() {
  const c = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let r = "";
  for (let i = 0; i < 3; i++) r += c[Math.floor(Math.random() * c.length)];
  return r;
}

function renderStep(notice = "") {
  leftAtMs = 0;
  waitingReturn = false;
  stepCompleted = false;

  document.getElementById("progressText").textContent = `${stepIndex} / ${TOTAL_SITES}`;
  document.getElementById("progressFill").style.width = `${(stepIndex / TOTAL_SITES) * 100}%`;
  document.getElementById("stepTag").textContent = T.stepPrefix(stepIndex + 1, TOTAL_SITES);
  document.getElementById("stepTitle").textContent = T.stepTitle;
  document.getElementById("stepDesc").textContent = T.stepDesc;
  document.getElementById("refLink").href = roundSites[stepIndex];
  document.getElementById("awayStatus").textContent = "0/9s";

  const btnVerify = document.getElementById("btnVerify");
  btnVerify.hidden = true;
  btnVerify.disabled = true;
  btnVerify.setAttribute("aria-disabled", "true");
  document.getElementById("errMsg").textContent = notice;
}

function resetAll() {
  clearInterval(expireInterval);
  stepIndex = 0;
  roundSites = buildRandomSites();
  leftAtMs = 0;
  waitingReturn = false;
  stepCompleted = false;
  currentKey = "";
  keyIssued = false;

  document.getElementById("resultCard").hidden = true;
  document.getElementById("challengeCard").hidden = true;
  document.getElementById("progressWrap").hidden = true;
  document.getElementById("verifyGateCard").hidden = false;
  setupShapeGate("");
}

function startKeyTimer(expiraEm) {
  clearInterval(expireInterval);
  const el = document.getElementById("timerText");

  function tick() {
    const diff = expiraEm - Date.now();
    if (diff <= 0) {
      clearInterval(expireInterval);
      el.textContent = T.expired;
      setTimeout(() => resetAll(), 1200);
      return;
    }
    const s = Math.floor(diff / 1000);
    const hh = String(Math.floor(s / 3600)).padStart(2, "0");
    const mm = String(Math.floor((s % 3600) / 60)).padStart(2, "0");
    const ss = String(s % 60).padStart(2, "0");
    el.textContent = `${hh}:${mm}:${ss}`;
  }

  tick();
  expireInterval = setInterval(tick, 1000);
}

async function generateKeyInFirebase() {
  const btn = document.getElementById("btnVerify");
  const errEl = document.getElementById("errMsg");
  btn.disabled = true;
  btn.setAttribute("aria-disabled", "true");
  btn.textContent = T.generating;
  errEl.textContent = "";

  try {
    const now = Date.now();
    const exp = now + DURACAO_MS;
    const key = `${KEY_PREFIX}-${bloco3()}-${bloco3()}-${bloco3()}`;

    const endpoint = `${DB_BASE_URL}/codigos_acesso/${encodeURIComponent(key)}.json`;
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
      errEl.textContent = `HTTP ${res.status}`;
      btn.disabled = false;
      btn.setAttribute("aria-disabled", "false");
      btn.textContent = T.verifyStep;
      return;
    }

    currentKey = key;
    keyIssued = true;
    document.getElementById("progressText").textContent = `${TOTAL_SITES} / ${TOTAL_SITES}`;
    document.getElementById("progressFill").style.width = "100%";
    document.getElementById("challengeCard").hidden = true;
    document.getElementById("resultCard").hidden = false;
    document.getElementById("keyText").textContent = key;
    startKeyTimer(exp);
  } catch (_) {
    errEl.textContent = "Network error";
    btn.disabled = false;
    btn.setAttribute("aria-disabled", "false");
    btn.textContent = T.verifyStep;
  }
}

async function verifyStep() {
  if (!stepCompleted) return;
  if (stepIndex + 1 < TOTAL_SITES) {
    stepIndex += 1;
    renderStep("");
  } else {
    await generateKeyInFirebase();
  }
}

async function copyKey() {
  const text = currentKey || document.getElementById("keyText").textContent.trim();
  if (!text) return;
  const btn = document.getElementById("btnCopy");
  let ok = false;

  if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
    try {
      await navigator.clipboard.writeText(text);
      ok = true;
    } catch (_) {
      ok = false;
    }
  }

  if (!ok) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    ok = document.execCommand("copy");
    document.body.removeChild(ta);
  }

  btn.textContent = ok ? T.copied : T.copyFailed;
  setTimeout(() => { btn.textContent = T.copyKey; }, 1800);
}

document.querySelectorAll("#shapeChoices .shape-btn").forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    document.querySelectorAll("#shapeChoices .shape-btn").forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-pressed", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-pressed", "true");
    pickedShape = btn.dataset.shape;
    setGateButtonEnabled(true);
    document.getElementById("gateErr").textContent = "";
  });
});

document.getElementById("btnConfirmGate").addEventListener("click", () => {
  if (!pickedShape) return;
  if (pickedShape !== targetShape) {
    setupShapeGate(T.wrongShape);
    return;
  }
  document.getElementById("verifyGateCard").hidden = true;
  document.getElementById("progressWrap").hidden = false;
  document.getElementById("challengeCard").hidden = false;
  renderStep("");
});

document.getElementById("refLink").addEventListener("click", () => {
  waitingReturn = true;
  leftAtMs = Date.now();
  stepCompleted = false;
  const btn = document.getElementById("btnVerify");
  btn.hidden = true;
  btn.disabled = true;
  btn.setAttribute("aria-disabled", "true");
  document.getElementById("errMsg").textContent = "";
});

document.getElementById("btnVerify").addEventListener("click", verifyStep);
document.getElementById("btnCopy").addEventListener("click", copyKey);

document.addEventListener("visibilitychange", () => {
  if (keyIssued) return;
  if (document.hidden) {
    if (waitingReturn && !leftAtMs) {
      leftAtMs = Date.now();
    }
    return;
  }

  if (waitingReturn && leftAtMs > 0) {
    const awayMs = Date.now() - leftAtMs;
    const awaySec = Math.floor(awayMs / 1000);
    waitingReturn = false;
    leftAtMs = 0;

    const btn = document.getElementById("btnVerify");
    if (awayMs >= AWAY_REQUIRED_MS) {
      stepCompleted = true;
      document.getElementById("awayStatus").textContent = "9/9s ✓";
      document.getElementById("errMsg").textContent = "";
      btn.hidden = false;
      btn.disabled = false;
      btn.setAttribute("aria-disabled", "false");
      btn.textContent = T.verifyStep;
    } else {
      stepCompleted = false;
      document.getElementById("awayStatus").textContent = `${awaySec}/9s`;
      btn.hidden = true;
      btn.disabled = true;
      btn.setAttribute("aria-disabled", "true");
      document.getElementById("errMsg").textContent = T.tooFast(awaySec);
    }
  }
});

applyI18n();
resetAll();
