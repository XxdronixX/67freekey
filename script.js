const DB_BASE_URL = "https://on-and-off-de806-default-rtdb.firebaseio.com";
const KEY_PREFIX = "XxdronixX";
const DURACAO_STR = "03:30:01";
const DURACAO_MS = ((3 * 3600) + (30 * 60) + 1) * 1000;
const REQUIRED_AWAY_SECONDS = 9;
const TOTAL_CHALLENGES = 6;

const CHALLENGE_SITES = [
  "https://pipefitter.in/studyinsurances/best-cancer-treatment-hospitals-in-india-2026-with-cost/",
  "https://www.wikipedia.org/",
  "https://www.britannica.com/",
  "https://www.bbc.com/news",
  "https://www.nationalgeographic.com/",
  "https://www.theguardian.com/international"
];

// Textos por idioma automático
const userLang = (navigator.language || "pt").toLowerCase();
const lang = userLang.startsWith("es") ? "es" : userLang.startsWith("en") ? "en" : "pt";

const I18N = {
  pt: {
    verifyTitle: "Acessar o Conteúdo",
    verifySub: "Complete a verificação de segurança para continuar",
    redirectLabel: "Você será redirecionado para:",
    captchaPrompt: "Clique na forma igual a esta:",
    btnConfirm: "Confirmar Verificação",
    securityNote: "🛡 Verificação de segurança obrigatória",
    stepOf: (c, t) => `Desafio ${c} de ${t}`,
    chTitle: "Abrir Site e Aguardar 9s",
    chDesc: "Clique no botão abaixo para abrir o site. Permaneça fora desta aba por pelo menos <b>9 segundos</b> e depois volte aqui.",
    waitingOpen: "Aguardando você abrir o site...",
    wentOut: "Contagem iniciada ao sair do site! Fique 9s fora e volte.",
    tooFast: (s) => `Você voltou em apenas ${s}s! Fique pelo menos 9s fora e tente novamente.`,
    doneStep: "Concluído! Você ficou tempo suficiente fora do site.",
    btnOpen: "Abrir Site do Desafio",
    btnNext: "Continuar",
    keyReady: "Todos os 6 desafios concluídos!",
    generating: "Gerando sua key...",
    copy: "Copiar Key",
    copied: "Copiada!",
    expires: "EXPIRA EM:"
  },
  en: {
    verifyTitle: "Access Content",
    verifySub: "Complete the security verification to continue",
    redirectLabel: "You will be redirected to:",
    captchaPrompt: "Click the matching shape:",
    btnConfirm: "Confirm Verification",
    securityNote: "🛡 Mandatory security verification",
    stepOf: (c, t) => `Challenge ${c} of ${t}`,
    chTitle: "Open Website & Wait 9s",
    chDesc: "Click the button below to open the website. Stay away from this tab for at least <b>9 seconds</b> and come back.",
    waitingOpen: "Waiting for you to open the website...",
    wentOut: "Timer started when you left! Stay away 9s and come back.",
    tooFast: (s) => `You returned in only ${s}s! Stay away at least 9s and try again.`,
    doneStep: "Completed! You stayed away long enough.",
    btnOpen: "Open Challenge Website",
    btnNext: "Continue",
    keyReady: "All 6 challenges completed!",
    generating: "Generating your key...",
    copy: "Copy Key",
    copied: "Copied!",
    expires: "EXPIRES IN:"
  },
  es: {
    verifyTitle: "Acceder al Contenido",
    verifySub: "Completa la verificación de seguridad para continuar",
    redirectLabel: "Serás redirigido a:",
    captchaPrompt: "Haz clic en la forma igual a esta:",
    btnConfirm: "Confirmar Verificación",
    securityNote: "🛡 Verificación de seguridad obligatoria",
    stepOf: (c, t) => `Desafío ${c} de ${t}`,
    chTitle: "Abrir Sitio y Esperar 9s",
    chDesc: "Haz clic abajo para abrir el sitio. Quédate fuera de esta pestaña al menos <b>9 segundos</b> y luego vuelve.",
    waitingOpen: "Esperando a que abras el sitio...",
    wentOut: "¡Conteo iniciado al salir! Quédate 9s fuera y regresa.",
    tooFast: (s) => `Volviste en solo ${s}s. Quédate al menos 9s fuera e inténtalo de nuevo.`,
    doneStep: "¡Completado! Estuviste fuera el tiempo suficiente.",
    btnOpen: "Abrir Sitio del Desafío",
    btnNext: "Continuar",
    keyReady: "¡Los 6 desafíos completados!",
    generating: "Generando tu key...",
    copy: "Copiar Key",
    copied: "¡Copiada!",
    expires: "EXPIRA EN:"
  }
}[lang];

// Aplicar traduções
document.getElementById("txt-verify-title").textContent = I18N.verifyTitle;
document.getElementById("txt-verify-sub").textContent = I18N.verifySub;
document.getElementById("txt-redirect-label").textContent = I18N.redirectLabel;
document.getElementById("txt-captcha-prompt").textContent = I18N.captchaPrompt;
document.getElementById("txt-btn-confirm").textContent = I18N.btnConfirm;
document.getElementById("txt-security-note").textContent = I18N.securityNote;
document.getElementById("txt-ch-title").textContent = I18N.chTitle;
document.getElementById("txt-ch-desc").innerHTML = I18N.chDesc;
document.getElementById("txt-btn-open").textContent = I18N.btnOpen;
document.getElementById("txt-btn-next").textContent = I18N.btnNext;
document.getElementById("txt-key-ready").textContent = I18N.keyReady;
document.getElementById("key-loading").textContent = I18N.generating;
document.getElementById("txt-btn-copy").textContent = I18N.copy;

// ---- VERIFICAÇÃO INICIAL (TRIÂNGULO, CÍRCULO, QUADRADO) ----
const SHAPES = ["triangle", "circle", "square"];
const targetShape = SHAPES[Math.floor(Math.random() * SHAPES.length)];
let selectedShape = null;

function renderTargetShape(shape) {
  const box = document.getElementById("target-shape-display");
  if (shape === "triangle") {
    box.innerHTML = `<svg viewBox="0 0 64 64" width="54" height="54"><polygon points="32,8 56,54 8,54" fill="#ff2e93"/></svg>`;
  } else if (shape === "circle") {
    box.innerHTML = `<svg viewBox="0 0 64 64" width="54" height="54"><circle cx="32" cy="32" r="22" fill="#ff2e93"/></svg>`;
  } else {
    box.innerHTML = `<svg viewBox="0 0 64 64" width="54" height="54"><rect x="12" y="12" width="40" height="40" rx="5" fill="#ff2e93"/></svg>`;
  }
}

renderTargetShape(targetShape);

const btnConfirm = document.getElementById("btn-confirm-verify");
const shapeButtons = document.querySelectorAll(".shape-btn");

shapeButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    shapeButtons.forEach((b) => b.classList.remove("selected"));
    btn.classList.add("selected");
    selectedShape = btn.dataset.shape;

    if (selectedShape === targetShape) {
      btnConfirm.disabled = false;
      btnConfirm.classList.remove("btn-locked");
    } else {
      btnConfirm.disabled = true;
      btnConfirm.classList.add("btn-locked");
    }
  });
});

btnConfirm.addEventListener("click", () => {
  if (selectedShape !== targetShape) return;
  showScreen("screen-challenges");
  setupChallenge(0);
});

// ---- GERENCIAMENTO DE TELAS ----
function showScreen(id) {
  document.querySelectorAll(".card").forEach((c) => c.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

// ---- 6 DESAFIOS DE SITES COM 9 SEGUNDOS FORA ----
const shuffledSites = [...CHALLENGE_SITES].sort(() => Math.random() - 0.5);
// Garantir que o link da pipefitter esteja sempre presente nos 6
if (!shuffledSites.includes(CHALLENGE_SITES[0])) {
  shuffledSites[0] = CHALLENGE_SITES[0];
}

let currentStep = 0;
let awaitingReturn = false;
let leftTimestamp = null;
let stepCompleted = false;

const elStepIndicator = document.getElementById("txt-step-indicator");
const elProgressFill = document.getElementById("progress-fill");
const elStatusBox = document.getElementById("status-box");
const elStatusMsg = document.getElementById("txt-status-msg");
const btnOpenSite = document.getElementById("btn-open-site");
const btnNextStep = document.getElementById("btn-next-step");

function setupChallenge(index) {
  currentStep = index;
  awaitingReturn = false;
  leftTimestamp = null;
  stepCompleted = false;

  elStepIndicator.textContent = I18N.stepOf(index + 1, TOTAL_CHALLENGES);
  elProgressFill.style.width = `${((index + 1) / TOTAL_CHALLENGES) * 100}%`;

  elStatusBox.className = "status-box";
  elStatusMsg.textContent = I18N.waitingOpen;

  btnOpenSite.style.display = "flex";
  btnNextStep.style.display = "none";
}

btnOpenSite.addEventListener("click", () => {
  if (stepCompleted) return;
  const siteUrl = shuffledSites[currentStep] || CHALLENGE_SITES[0];
  awaitingReturn = true;
  leftTimestamp = null;
  elStatusBox.className = "status-box";
  elStatusMsg.textContent = I18N.wentOut;

  // Abre o site em nova aba sem reiniciar esta página
  window.open(siteUrl, "_blank", "noopener,noreferrer");
});

document.addEventListener("visibilitychange", () => {
  if (!awaitingReturn || stepCompleted) return;

  if (document.hidden) {
    // Usuário saiu do site para o desafio
    leftTimestamp = Date.now();
  } else if (leftTimestamp !== null) {
    // Usuário voltou para o site
    const elapsedSec = Math.floor((Date.now() - leftTimestamp) / 1000);
    leftTimestamp = null;

    if (elapsedSec >= REQUIRED_AWAY_SECONDS) {
      stepCompleted = true;
      awaitingReturn = false;
      elStatusBox.className = "status-box ok";
      elStatusMsg.textContent = I18N.doneStep;
      btnNextStep.style.display = "flex";
    } else {
      awaitingReturn = false;
      elStatusBox.className = "status-box warn";
      elStatusMsg.textContent = I18N.tooFast(elapsedSec);
      btnNextStep.style.display = "none";
    }
  }
});

btnNextStep.addEventListener("click", () => {
  if (!stepCompleted) return;
  if (currentStep + 1 < TOTAL_CHALLENGES) {
    setupChallenge(currentStep + 1);
  } else {
    showScreen("screen-key");
    gerarKey();
  }
});

// ---- GERAÇÃO DA KEY NO FIREBASE (SEM BOTÃO DE GERAR OUTRA) ----
let keyAtual = "";
let timerInterval = null;
let keyExpiraEm = 0;

function bloco3() {
  const c = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let r = "";
  for (let i = 0; i < 3; i++) r += c[Math.floor(Math.random() * c.length)];
  return r;
}

function iniciarTimer(expiraEm) {
  keyExpiraEm = expiraEm;
  clearInterval(timerInterval);
  const el = document.getElementById("key-timer");

  function tick() {
    const diff = keyExpiraEm - Date.now();
    if (diff <= 0) {
      clearInterval(timerInterval);
      // Quando o timer da key terminar, reinicia o site automaticamente
      window.location.reload();
      return;
    }
    const s = Math.floor(diff / 1000);
    const hh = String(Math.floor(s / 3600)).padStart(2, "0");
    const mm = String(Math.floor((s % 3600) / 60)).padStart(2, "0");
    const ss = String(s % 60).padStart(2, "0");
    el.textContent = `${I18N.expires} ${hh}:${mm}:${ss}`;
  }

  tick();
  timerInterval = setInterval(tick, 1000);
}

async function gerarKey() {
  const loading = document.getElementById("key-loading");
  const resultArea = document.getElementById("key-result-area");
  const errEl = document.getElementById("key-error");

  errEl.textContent = "";
  loading.style.display = "block";
  resultArea.style.display = "none";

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
      loading.style.display = "none";
      errEl.textContent = "Error: HTTP " + res.status;
      return;
    }

    keyAtual = k;
    document.getElementById("key-value").textContent = k;
    loading.style.display = "none";
    resultArea.style.display = "block";
    iniciarTimer(exp);
  } catch (e) {
    loading.style.display = "none";
    errEl.textContent = "Error: no network";
  }
}

document.getElementById("btn-copy-key").addEventListener("click", async () => {
  const texto = (keyAtual || document.getElementById("key-value").textContent || "").trim();
  if (!texto) return;
  const label = document.getElementById("txt-btn-copy");

  let ok = false;
  if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
    try {
      await navigator.clipboard.writeText(texto);
      ok = true;
    } catch (e) {
      ok = false;
    }
  }

  if (!ok) {
    const t = document.createElement("textarea");
    t.value = texto;
    t.setAttribute("readonly", "");
    t.style.position = "fixed";
    t.style.opacity = "0";
    document.body.appendChild(t);
    t.select();
    try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
    document.body.removeChild(t);
  }

  label.textContent = ok ? I18N.copied : "Erro";
  setTimeout(() => { label.textContent = I18N.copy; }, 1800);
});
