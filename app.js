// ===============================
// Banco de preguntas (10)
// ===============================
const quizBank = [
  { q:"¿Es un derecho recibir salario a tiempo?", options:["Sí","No","Solo si el empleador quiere"], correct:0, explain:"El salario debe pagarse según lo acordado; guarda recibos." },
  { q:"¿Las horas extras deben pagarse con recargo?", options:["Sí","No","Depende"], correct:0, explain:"La ley exige recargo por horas extras." },
  { q:"¿Las vacaciones suelen adquirirse tras un año de trabajo?", options:["Sí","No","Depende"], correct:0, explain:"Tras un año se adquiere derecho a vacaciones pagadas." },
  { q:"¿La seguridad social incluye atención médica?", options:["Sí","No","Solo en algunos trabajos"], correct:0, explain:"La seguridad social cubre salud y pensiones." },
  { q:"¿Está permitido discriminar por género?", options:["No","Sí","Solo en algunos casos"], correct:0, explain:"La discriminación está prohibida." },
  { q:"¿Es deber respetar normas de la empresa?", options:["Sí","No","Solo si están por escrito"], correct:0, explain:"Las normas mantienen orden y seguridad." },
  { q:"¿Debes reportar un accidente laboral?", options:["Sí","No","Solo si hay lesión grave"], correct:0, explain:"Reportar activa protección y atención." },
  { q:"¿Es buena práctica conservar recibos de pago?", options:["Sí","No","Solo si son montos grandes"], correct:0, explain:"Los recibos prueban el pago." },
  { q:"¿El empleador debe garantizar condiciones seguras?", options:["Sí","No","Solo en trabajos peligrosos"], correct:0, explain:"La empresa debe proteger la salud del trabajador." },
  { q:"¿Ante discriminación, documentar y denunciar?", options:["Sí","No","Responder con agresión"], correct:0, explain:"Documentar ayuda a presentar pruebas." }
];

// ===============================
// Estado
// ===============================
let currentView = 'home';
let currentIndex = 0;
let userAnswers = new Array(quizBank.length).fill(null);
let liveGood = 0, liveBad = 0;

// ===============================
// Navegación SPA
// ===============================
const views = document.querySelectorAll('.view');
const navBtns = document.querySelectorAll('.nav-btn');
const viewButtons = document.querySelectorAll('[data-view-target]');
const goQuizButtons = document.querySelectorAll('[data-view-target="quiz"]');

function showView(name) {
  views.forEach(v => v.classList.remove('active'));
  const el = document.getElementById('view-' + name);
  if (el) el.classList.add('active');
  currentView = name;

  navBtns.forEach(n =>
    n.dataset.view === name
      ? n.setAttribute('aria-current', 'page')
      : n.removeAttribute('aria-current')
  );
}

navBtns.forEach(b => b.addEventListener('click', () => showView(b.dataset.view)));
viewButtons.forEach(b => b.addEventListener('click', () => showView(b.dataset.viewTarget)));
goQuizButtons.forEach(b => b.addEventListener('click', () => startQuiz()));

// ===============================
// QUIZ — Referencias
// ===============================
const qIndexEl = document.getElementById('qIndex');
const qTotalEl = document.getElementById('qTotal');
const qTextEl = document.getElementById('qText');
const optionsEl = document.getElementById('options');
const prevBtn = document.getElementById('prevQ');
const nextBtn = document.getElementById('nextQ');
const finishBtn = document.getElementById('finishQ');
const feedbackEl = document.getElementById('feedback');
const progressInner = document.getElementById('progressInner');
const liveGoodEl = document.getElementById('live-good');
const liveBadEl = document.getElementById('live-bad');
const resultPanel = document.getElementById('resultPanel');
const resultText = document.getElementById('resultText');
const resultPhrase = document.getElementById('resultPhrase');
const retryBtn = document.getElementById('retryBtn');
const backToRightsBtn = document.getElementById('backToRights');

// ===============================
// Iniciar Quiz
// ===============================
function startQuiz() {
  currentIndex = 0;
  userAnswers = new Array(quizBank.length).fill(null);
  liveGood = 0;
  liveBad = 0;
  updateLiveStats();
  renderQuestion();
  showView('quiz');

  feedbackEl.textContent = '¡Buena suerte!';
  feedbackEl.style.color = 'gray';

  nextBtn.disabled = true;
  finishBtn.style.display = 'none';
  progressInner.style.width = '0%';
}

// ===============================
// Renderizar Pregunta
// ===============================
function renderQuestion() {
  const q = quizBank[currentIndex];
  qIndexEl.textContent = currentIndex + 1;
  qTotalEl.textContent = quizBank.length;
  qTextEl.textContent = q.q;
  optionsEl.innerHTML = '';

  q.options.forEach((opt, idx) => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.type = 'button';
    btn.textContent = opt;

    btn.onclick = () => {
      userAnswers[currentIndex] = idx;

      if (idx === q.correct) {
        liveGood++;
        feedbackEl.textContent = '✅ Correcto. ' + q.explain;
        feedbackEl.style.color = 'green';
      } else {
        liveBad++;
        feedbackEl.textContent = '❌ Incorrecto. ' + q.explain;
        feedbackEl.style.color = 'red';
      }

      updateLiveStats();

      optionsEl.querySelectorAll('.option-btn').forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');

      nextBtn.disabled = false;

      if (currentIndex === quizBank.length - 1) {
        finishBtn.style.display = 'inline-block';
      }
    };

    optionsEl.appendChild(btn);
  });

  prevBtn.style.display = currentIndex === 0 ? 'none' : 'inline-block';
  nextBtn.style.display = currentIndex === quizBank.length - 1 ? 'none' : 'inline-block';

  nextBtn.disabled = userAnswers[currentIndex] === null;
  finishBtn.style.display = currentIndex === quizBank.length - 1 && userAnswers[currentIndex] !== null ? 'inline-block' : 'none';

  progressInner.style.width = `${Math.round((currentIndex / quizBank.length) * 100)}%`;
}

// ===============================
// Actualizar estadísticas
// ===============================
function updateLiveStats() {
  liveGoodEl.textContent = liveGood;
  liveBadEl.textContent = liveBad;
}

// Botones prev/next
prevBtn.addEventListener('click', () => {
  if (currentIndex > 0) {
    currentIndex--;
    renderQuestion();
    feedbackEl.textContent = '';
  }
});

nextBtn.addEventListener('click', () => {
  if (userAnswers[currentIndex] === null) {
    feedbackEl.textContent = 'Selecciona una opción antes de continuar.';
    feedbackEl.style.color = 'red';
    return;
  }
  if (currentIndex < quizBank.length - 1) {
    currentIndex++;
    renderQuestion();
    feedbackEl.textContent = '';
  }
});

// Finalizar quiz
finishBtn.addEventListener('click', () => {
  if (userAnswers.includes(null)) {
    feedbackEl.textContent = 'Responde todas las preguntas.';
    feedbackEl.style.color = 'red';
    return;
  }

  let correct = 0;
  quizBank.forEach((q, i) => {
    if (q.correct === userAnswers[i]) correct++;
  });

  const percent = Math.round((correct / quizBank.length) * 100);

  resultText.innerHTML =
    `Obtuviste <strong>${correct}</strong> de <strong>${quizBank.length}</strong> — <strong>${percent}%</strong>.`;

  let phrase =
    percent >= 90 ? "¡Excelente!" :
    percent >= 70 ? "¡Muy bien!" :
    percent >= 50 ? "Buen intento." :
    "Sigue practicando.";

  resultPhrase.textContent = phrase;

  resultPanel.style.display = 'block';
  progressInner.style.width = '100%';
});

// Reintentar
retryBtn.addEventListener('click', () => startQuiz());

// Ir a Derechos
backToRightsBtn.addEventListener('click', () => showView('derechos'));

// Inicializar
(function init() {
  showView('home');
  qTotalEl.textContent = quizBank.length;
})();
