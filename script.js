const DB_BASE_URL = "https://on-and-off-de806-default-rtdb.firebaseio.com";
const KEY_PREFIX = "XxdronixX";
const DURACAO_STR = "03:30:01";
const DURACAO_MS = ((3 * 3600) + (30 * 60) + 1) * 1000;
const REF_URL = "https://pipefitter.in/studyinsurances/best-cancer-treatment-hospitals-in-india-2026-with-cost/";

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
    progressLabel: "Desafios",
    openChallengeLink: "Abrir site do desafio",
    verifyStep: "Continuar",
    keyUnlocked: "KEY LIBERADA",
    copyKey: "Copiar Key",
    copied: "COPIADA!",
    copyFailed: "FALHA AO COPIAR",
    noResetNote: "Sem botão de repetir: ao expirar o tempo ou sair da tela, o site reinicia automaticamente.",
    joinChannel: "Join meu canal • Follow the",
    supportLabel: "Suporte:",
    stepPrefix: (n, t) => `DESAFIO ${n} DE ${t}`,
    wrongAnswer: "Resposta incorreta. Tente novamente.",
    generating: "GERANDO KEY...",
    expired: "EXPIRADA — REINICIANDO...",
    restartedAway: "Você saiu da tela. A verificação foi reiniciada."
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
    progressLabel: "Challenges",
    openChallengeLink: "Open challenge site",
    verifyStep: "Continue",
    keyUnlocked: "KEY UNLOCKED",
    copyKey: "Copy Key",
    copied: "COPIED!",
    copyFailed: "COPY FAILED",
    noResetNote: "No replay button: when the timer ends or you leave the screen, the site auto-restarts.",
    joinChannel: "Join meu canal • Follow the",
    supportLabel: "Support:",
    stepPrefix: (n, t) => `CHALLENGE ${n} OF ${t}`,
    wrongAnswer: "Incorrect answer. Try again.",
    generating: "GENERATING KEY...",
    expired: "EXPIRED — RESTARTING...",
    restartedAway: "You left the screen. Verification restarted."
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
    progressLabel: "Retos",
    openChallengeLink: "Abrir sitio del reto",
    verifyStep: "Continuar",
    keyUnlocked: "KEY DESBLOQUEADA",
    copyKey: "Copiar Key",
    copied: "¡COPIADA!",
    copyFailed: "ERROR AL COPIAR",
    noResetNote: "Sin botón de repetir: al vencer el tiempo o salir de la pantalla, se reinicia solo.",
    joinChannel: "Join meu canal • Follow the",
    supportLabel: "Soporte:",
    stepPrefix: (n, t) => `RETO ${n} DE ${t}`,
    wrongAnswer: "Respuesta incorrecta. Inténtalo de nuevo.",
    generating: "GENERANDO KEY...",
    expired: "EXPIRADA — REINICIANDO...",
    restartedAway: "Saliste de la pantalla. La verificación se reinició."
  }
};

const CHALLENGES = [
  {
    type: "ref_wait",
    waitSec: 7,
    title: { pt: "Abrir o site do desafio", en: "Open the challenge site", es: "Abrir el sitio del reto" },
    desc: {
      pt: "Clique em 'Abrir site do desafio'. Só depois de abrir é que o tempo começa e o botão Continuar aparece.",
      en: "Click 'Open challenge site'. The timer only starts after opening, then Continue appears.",
      es: "Haz clic en 'Abrir sitio del reto'. El tiempo empieza al abrir y luego aparece Continuar."
    }
  },
  {
    type: "answer",
    placeholder: { pt: "Digite: PIPEFITTER", en: "Type: PIPEFITTER", es: "Escribe: PIPEFITTER" },
    answers: ["pipefitter"],
    title: { pt: "Código do domínio", en: "Domain code", es: "Código del dominio" },
    desc: {
      pt: "Confirme o nome principal da URL do desafio.",
      en: "Confirm the main name in the challenge URL.",
      es: "Confirma el nombre principal de la URL del reto."
    }
  },
  {
    type: "ref_wait",
    waitSec: 9,
    title: { pt: "Segunda leitura (2026)", en: "Second check (2026)", es: "Segunda lectura (2026)" },
    desc: {
      pt: "Abra novamente o site para iniciar a contagem desta etapa.",
      en: "Open the site again to start this step's countdown.",
      es: "Abre el sitio de nuevo para iniciar la cuenta de este paso."
    }
  },
  {
    type: "answer",
    placeholder: { pt: "Digite: 2026", en: "Type: 2026", es: "Escribe: 2026" },
    answers: ["2026"],
    title: { pt: "Ano do guia", en: "Guide year", es: "Año de la guía" },
    desc: {
      pt: "Informe o ano exibido no link de referência.",
      en: "Enter the year shown in the reference link.",
      es: "Ingresa el año que aparece en el enlace."
    }
  },
  {
    type: "answer",
    placeholder: { pt: "Digite: INDIA", en: "Type: INDIA", es: "Escribe: INDIA" },
    answers: ["india", "índia"],
    title: { pt: "Região do desafio", en: "Challenge region", es: "Región del reto" },
    desc: {
      pt: "Qual país aparece no título do desafio?",
      en: "Which country appears in the challenge title?",
      es: "¿Qué país aparece en el título del reto?"
    }
  },
  {
    type: "ref_wait",
    waitSec: 10,
    title: { pt: "Validação final", en: "Final validation", es: "Validación final" },
    desc: {
      pt: "Abra o site uma última vez e aguarde o contador zerar para liberar a key.",
      en: "Open the site one last time and wait for the timer to unlock the key.",
      es: "Abre el sitio por última vez y espera la cuenta para liberar la key."
    }
  }
];

function detectLang() {
  const nav = (navigator.language || "pt").toLowerCase();
  if (nav.startsWith("es")) return "es";
  if (nav.startsWith("en")) return "en";
  return "pt";
}

const lang = detectLang();
const T = I18N[lang];

let gatePassed = false;
let targetShape = "circle";
let pickedShape = "";
let stepIndex = 0;
let refOpened = false;
let countdownEndsAt = 0;
let stepInterval = null;
let expireInterval = null;
let currentKey = "";
let keyIssued = false;
let leftForExternal = false;

function applyI18n() {
  document.documentElement.lang = lang === "pt" ? "pt-BR" : lang;
  document.getElementById("langBadge").textContent = T.badge;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (T[key]) el.textContent = T[key];
  });
}

function setupShapeGate(notice = "") {
  const keys = Object.keys(SHAPES);
  targetShape = keys[Math.floor(Math.random() * keys.length)];
  pickedShape = "";
  document.getElementById("targetShapeBox").textContent = SHAPES[targetShape];
  document.getElementById("gateErr").textContent = notice;
  document.querySelectorAll(".shape-btn").forEach((btn) => btn.classList.remove("active"));
}

function bloco3() {
  const c = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let r = "";
  for (let i = 0; i < 3; i++) r += c[Math.floor(Math.random() * c.length)];
  return r;
}

function renderStep(notice = "") {
  clearInterval(stepInterval);
  const ch = CHALLENGES[stepIndex];
  const total = CHALLENGES.length;

  document.getElementById("progressText").textContent = `${stepIndex} / ${total}`;
  document.getElementById("progressFill").style.width = `${(stepIndex / total) * 100}%`;
  document.getElementById("stepTag").textContent = T.stepPrefix(stepIndex + 1, total);
  document.getElementById("stepTitle").textContent = ch.title[lang];
  document.getElementById("stepDesc").textContent = ch.desc[lang];
  document.getElementById("errMsg").textContent = notice;

  const extBox = document.getElementById("externalBox");
  const timerEl = document.getElementById("stepTimer");
  const inputWrap = document.getElementById("inputWrap");
  const inputEl = document.getElementById("challengeAnswer");
  const btnVerify = document.getElementById("btnVerify");

  refOpened = false;
  countdownEndsAt = 0;

  if (ch.type === "ref_wait") {
    extBox.style.display = "flex";
    inputWrap.style.display = "none";
    timerEl.hidden = true;
    btnVerify.hidden = true; // Só aparece depois que abrir o site e o tempo terminar
  } else {
    extBox.style.display = "none";
    timerEl.hidden = true;
    inputWrap.style.display = "block";
    inputEl.value = "";
    inputEl.placeholder = ch.placeholder[lang];
    btnVerify.hidden = false;
    btnVerify.disabled = false;
    btnVerify.textContent = T.verifyStep;
    inputEl.focus();
  }
}

function startStepCountdownAfterOpen(waitSec) {
  clearInterval(stepInterval);
  const timerEl = document.getElementById("stepTimer");
  const btnVerify = document.getElementById("btnVerify");

  countdownEndsAt = Date.now() + waitSec * 1000;
  timerEl.hidden = false;
  btnVerify.hidden = true;

  function tick() {
    const rem = Math.max(0, Math.ceil((countdownEndsAt - Date.now()) / 1000));
    timerEl.textContent = `${rem}s`;
    if (rem <= 0) {
      clearInterval(stepInterval);
      btnVerify.hidden = false;
      btnVerify.disabled = false;
      btnVerify.textContent = T.verifyStep;
    }
  }

  tick();
  stepInterval = setInterval(tick, 250);
}

function resetAll(notice = "") {
  clearInterval(stepInterval);
  clearInterval(expireInterval);
  gatePassed = false;
  stepIndex = 0;
  refOpened = false;
  currentKey = "";
  keyIssued = false;
  leftForExternal = false;

  document.getElementById("resultCard").hidden = true;
  document.getElementById("challengeCard").hidden = true;
  document.getElementById("progressWrap").hidden = true;
  document.getElementById("verifyGateCard").hidden = false;
  setupShapeGate(notice);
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
      btn.textContent = T.verifyStep;
      return;
    }

    currentKey = key;
    keyIssued = true;
    document.getElementById("progressText").textContent = `${CHALLENGES.length} / ${CHALLENGES.length}`;
    document.getElementById("progressFill").style.width = "100%";
    document.getElementById("challengeCard").hidden = true;
    document.getElementById("resultCard").hidden = false;
    document.getElementById("keyText").textContent = key;
    startKeyTimer(exp);
  } catch (_) {
    errEl.textContent = "Network error";
    btn.disabled = false;
    btn.textContent = T.verifyStep;
  }
}

async function verifyStep() {
  const ch = CHALLENGES[stepIndex];
  const errEl = document.getElementById("errMsg");
  errEl.textContent = "";

  if (ch.type === "ref_wait") {
    if (!refOpened || Date.now() < countdownEndsAt) return;
  } else {
    const val = (document.getElementById("challengeAnswer").value || "").trim().toLowerCase();
    if (!ch.answers.includes(val)) {
      errEl.textContent = T.wrongAnswer;
      return;
    }
  }

  if (stepIndex + 1 < CHALLENGES.length) {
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

document.querySelectorAll(".shape-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".shape-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    pickedShape = btn.dataset.shape;
    document.getElementById("gateErr").textContent = "";
  });
});

document.getElementById("btnConfirmGate").addEventListener("click", () => {
  if (pickedShape !== targetShape) {
    document.getElementById("gateErr").textContent = T.wrongShape;
    setupShapeGate(T.wrongShape);
    return;
  }
  gatePassed = true;
  document.getElementById("verifyGateCard").hidden = true;
  document.getElementById("progressWrap").hidden = false;
  document.getElementById("challengeCard").hidden = false;
  renderStep("");
});

const refLink = document.getElementById("refLink");
refLink.href = REF_URL;
refLink.addEventListener("click", () => {
  const ch = CHALLENGES[stepIndex];
  if (!ch || ch.type !== "ref_wait") return;
  leftForExternal = true;
  if (!refOpened) {
    refOpened = true;
    startStepCountdownAfterOpen(ch.waitSec);
  }
});

document.getElementById("btnVerify").addEventListener("click", verifyStep);
document.getElementById("btnCopy").addEventListener("click", copyKey);

document.addEventListener("visibilitychange", () => {
  if (!document.hidden && leftForExternal && keyIssued) {
    resetAll(T.restartedAway);
  }
});

applyI18n();
resetAll("");
