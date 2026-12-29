const DB_BASE_URL = "https://on-and-off-de806-default-rtdb.firebaseio.com";
const KEY_PREFIX = "XxdronixX";
const DURACAO_STR = "03:30:01";
const DURACAO_MS = ((3 * 3600) + (30 * 60) + 1) * 1000;
const REF_URL = "https://pipefitter.in/studyinsurances/best-cancer-treatment-hospitals-in-india-2026-with-cost/";

const I18N = {
  pt: {
    badge: "PT",
    subtitle: "TERMINAL DE DESAFIOS",
    progressLabel: "Desafios",
    openChallengeLink: "Abrir página do desafio",
    verifyStep: "Validar desafio",
    keyUnlocked: "KEY LIBERADA",
    copyKey: "Copiar Key",
    copied: "COPIADA!",
    copyFailed: "FALHA AO COPIAR",
    noResetNote: "Sem botão de repetir: ao expirar o tempo ou sair da tela, o site reinicia automaticamente.",
    joinChannel: "Join meu canal • Follow the",
    supportLabel: "Suporte:",
    stepPrefix: (n, t) => `DESAFIO ${n} DE ${t}`,
    needWait: (s) => `Aguarde ${s}s na etapa antes de validar.`,
    needOpenRef: "Abra a página do desafio antes de validar esta etapa.",
    wrongAnswer: "Resposta incorreta. Tente novamente.",
    generating: "GERANDO KEY...",
    expired: "EXPIRADA — REINICIANDO...",
    restartedAway: "Você saiu da tela. A sessão foi reiniciada automaticamente."
  },
  en: {
    badge: "EN",
    subtitle: "CHALLENGE KEY TERMINAL",
    progressLabel: "Challenges",
    openChallengeLink: "Open challenge page",
    verifyStep: "Verify challenge",
    keyUnlocked: "KEY UNLOCKED",
    copyKey: "Copy Key",
    copied: "COPIED!",
    copyFailed: "COPY FAILED",
    noResetNote: "No replay button: when the timer ends or you leave the screen, the site auto-restarts.",
    joinChannel: "Join meu canal • Follow the",
    supportLabel: "Support:",
    stepPrefix: (n, t) => `CHALLENGE ${n} OF ${t}`,
    needWait: (s) => `Wait ${s}s on this step before verifying.`,
    needOpenRef: "Open the challenge page before verifying this step.",
    wrongAnswer: "Incorrect answer. Try again.",
    generating: "GENERATING KEY...",
    expired: "EXPIRED — RESTARTING...",
    restartedAway: "You left the screen. The session auto-restarted."
  },
  es: {
    badge: "ES",
    subtitle: "TERMINAL DE RETOS",
    progressLabel: "Retos",
    openChallengeLink: "Abrir página del reto",
    verifyStep: "Validar reto",
    keyUnlocked: "KEY DESBLOQUEADA",
    copyKey: "Copiar Key",
    copied: "¡COPIADA!",
    copyFailed: "ERROR AL COPIAR",
    noResetNote: "Sin botón de repetir: al vencer el tiempo o salir de la pantalla, se reinicia solo.",
    joinChannel: "Join meu canal • Follow the",
    supportLabel: "Soporte:",
    stepPrefix: (n, t) => `RETO ${n} DE ${t}`,
    needWait: (s) => `Espera ${s}s en este paso antes de validar.`,
    needOpenRef: "Abre la página del reto antes de validar este paso.",
    wrongAnswer: "Respuesta incorrecta. Inténtalo de nuevo.",
    generating: "GENERANDO KEY...",
    expired: "EXPIRADA — REINICIANDO...",
    restartedAway: "Saliste de la pantalla. La sesión se reinició automáticamente."
  }
};

const CHALLENGES = [
  {
    type: "ref_wait",
    waitSec: 6,
    title: { pt: "Acesso inicial ao artigo", en: "Initial article access", es: "Acceso inicial al artículo" },
    desc: {
      pt: "Abra o link do desafio e aguarde a contagem para liberar o Desafio 1.",
      en: "Open the challenge link and wait for the countdown to unlock Challenge 1.",
      es: "Abre el enlace del reto y espera la cuenta atrás para liberar el Reto 1."
    }
  },
  {
    type: "answer",
    placeholder: { pt: "Digite: PIPEFITTER", en: "Type: PIPEFITTER", es: "Escribe: PIPEFITTER" },
    answers: ["pipefitter"],
    title: { pt: "Código do domínio", en: "Domain code", es: "Código del dominio" },
    desc: {
      pt: "Confirme o nome principal presente na URL do desafio.",
      en: "Confirm the main brand name found in the challenge URL.",
      es: "Confirma el nombre principal presente en la URL del reto."
    }
  },
  {
    type: "ref_wait",
    waitSec: 8,
    title: { pt: "Leitura de referência (2026)", en: "Reference check (2026)", es: "Lectura de referencia (2026)" },
    desc: {
      pt: "Mantenha a sessão ativa e aguarde o cronômetro da etapa.",
      en: "Keep the session active and wait for the step timer.",
      es: "Mantén la sesión activa y espera el temporizador del paso."
    }
  },
  {
    type: "answer",
    placeholder: { pt: "Digite: 2026", en: "Type: 2026", es: "Escribe: 2026" },
    answers: ["2026"],
    title: { pt: "Ano do guia", en: "Guide year", es: "Año de la guía" },
    desc: {
      pt: "Informe o ano exibido no slug do artigo de referência.",
      en: "Enter the year shown in the reference article slug.",
      es: "Ingresa el año mostrado en el slug del artículo de referencia."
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
    title: { pt: "Etapa final de validação", en: "Final validation stage", es: "Etapa final de validación" },
    desc: {
      pt: "Conclua os últimos segundos para gerar sua key XxdronixX no Firebase.",
      en: "Finish the final seconds to generate your XxdronixX key in Firebase.",
      es: "Completa los últimos segundos para generar tu key XxdronixX en Firebase."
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

let stepIndex = 0;
let stepStartMs = Date.now();
let openedRefForStep = false;
let stepInterval = null;
let expireInterval = null;
let currentKey = "";
let keyIssued = false;
let leftOnce = false;

function applyI18n() {
  document.documentElement.lang = lang === "pt" ? "pt-BR" : lang;
  document.getElementById("langBadge").textContent = T.badge;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (T[key]) el.textContent = T[key];
  });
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
  const inputWrap = document.getElementById("inputWrap");
  const inputEl = document.getElementById("challengeAnswer");
  const timerEl = document.getElementById("stepTimer");

  openedRefForStep = ch.type !== "ref_wait";
  stepStartMs = Date.now();

  if (ch.type === "ref_wait") {
    extBox.style.display = "flex";
    inputWrap.style.display = "none";
    inputEl.value = "";
    timerEl.textContent = `${ch.waitSec}s`;
    stepInterval = setInterval(() => {
      const elapsed = Math.floor((Date.now() - stepStartMs) / 1000);
      const rem = Math.max(0, ch.waitSec - elapsed);
      timerEl.textContent = `${rem}s`;
    }, 250);
  } else {
    extBox.style.display = "none";
    inputWrap.style.display = "block";
    inputEl.value = "";
    inputEl.placeholder = ch.placeholder[lang];
    inputEl.focus();
  }
}

function resetSite(reasonNotice = "") {
  clearInterval(stepInterval);
  clearInterval(expireInterval);
  stepIndex = 0;
  currentKey = "";
  keyIssued = false;
  leftOnce = false;
  sessionStorage.removeItem("xx_active_key");

  document.getElementById("resultCard").hidden = true;
  document.getElementById("challengeCard").hidden = false;
  document.getElementById("btnVerify").disabled = false;
  document.getElementById("btnVerify").textContent = T.verifyStep;
  renderStep(reasonNotice);
}

function startKeyTimer(expiraEm) {
  clearInterval(expireInterval);
  const el = document.getElementById("timerText");

  function tick() {
    const diff = expiraEm - Date.now();
    if (diff <= 0) {
      clearInterval(expireInterval);
      el.textContent = T.expired;
      setTimeout(() => resetSite(), 1200);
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
    sessionStorage.setItem("xx_active_key", JSON.stringify({ key, exp }));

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
    if (!openedRefForStep) {
      errEl.textContent = T.needOpenRef;
      return;
    }
    const elapsed = Math.floor((Date.now() - stepStartMs) / 1000);
    if (elapsed < ch.waitSec) {
      errEl.textContent = T.needWait(ch.waitSec - elapsed);
      return;
    }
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
  setTimeout(() => {
    btn.textContent = T.copyKey;
  }, 1800);
}

document.getElementById("refLink").href = REF_URL;
document.getElementById("refLink").addEventListener("click", () => {
  openedRefForStep = true;
  stepStartMs = Date.now();
});
document.getElementById("btnVerify").addEventListener("click", verifyStep);
document.getElementById("btnCopy").addEventListener("click", copyKey);

document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    leftOnce = true;
  } else if (leftOnce && (stepIndex > 0 || keyIssued)) {
    resetSite(T.restartedAway);
  }
});

window.addEventListener("pagehide", () => {
  sessionStorage.removeItem("xx_active_key");
});

applyI18n();
resetSite("");
