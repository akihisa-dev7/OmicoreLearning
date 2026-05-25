/* ================================================================
   EXERCISE FLOW  — 学習フェーズ & チャレンジフェーズの管理
================================================================ */
let currentLesson    = 0;
let currentLearnSlide = 0;
let hintVisible      = false;

/* ---- Section switching ---- */
function startExercise() {
  document.getElementById('slide-section').classList.add('hidden');
  document.getElementById('exercise-section').classList.remove('hidden');
  loadLesson(0);
}

function backToSlides() {
  document.getElementById('exercise-section').classList.add('hidden');
  document.getElementById('slide-section').classList.remove('hidden');
}

/* ---- Progress bar ---- */
function buildProgress() {
  const container = document.getElementById('ex-progress');
  container.innerHTML = '';
  LESSONS.forEach((lesson, i) => {
    if (i > 0) {
      const sep = document.createElement('span');
      sep.className   = 'progress-sep';
      sep.textContent = '›';
      container.appendChild(sep);
    }
    const step  = document.createElement('div');
    const state = i === currentLesson ? ' active' : i < currentLesson ? ' done' : '';
    step.className   = 'progress-step' + state;
    step.textContent = (i < currentLesson ? '✓ ' : '') + lesson.icon + ' ' + lesson.label;
    step.onclick     = () => loadLesson(i);
    container.appendChild(step);
  });
}

/* ---- Lesson loader ---- */
function loadLesson(idx) {
  currentLesson    = idx;
  currentLearnSlide = 0;
  buildProgress();
  showLearnPhase();
  renderLearnSlide();
}

/* ---- Phase switching ---- */
function showLearnPhase() {
  document.getElementById('learn-phase').classList.remove('hidden');
  document.getElementById('challenge-phase').classList.add('hidden');
  document.getElementById('pi-learn').classList.add('active');
  document.getElementById('pi-ex').classList.remove('active');
}

function showChallengePhase() {
  document.getElementById('learn-phase').classList.add('hidden');
  document.getElementById('challenge-phase').classList.remove('hidden');
  document.getElementById('pi-learn').classList.remove('active');
  document.getElementById('pi-ex').classList.add('active');
}

/* ---- Mini-slide rendering ---- */
function renderLearnSlide() {
  const lesson = LESSONS[currentLesson];
  const slide  = lesson.slides[currentLearnSlide];
  const total  = lesson.slides.length;

  document.getElementById('learn-card').innerHTML =
    `<h3>${slide.title}</h3>${slide.html}`;

  const dotsEl = document.getElementById('ln-dots');
  dotsEl.innerHTML = '';
  for (let i = 0; i < total; i++) {
    const d = document.createElement('div');
    d.className = 'ln-dot' + (i === currentLearnSlide ? ' active' : '');
    d.onclick = () => { currentLearnSlide = i; renderLearnSlide(); };
    dotsEl.appendChild(d);
  }

  document.getElementById('ln-prev').disabled = currentLearnSlide === 0;
  const last = currentLearnSlide === total - 1;
  document.getElementById('ln-next').classList.toggle('hidden', last);
  document.getElementById('ln-go').classList.toggle('hidden', !last);
}

function changeLearnSlide(dir) {
  const n = currentLearnSlide + dir;
  if (n >= 0 && n < LESSONS[currentLesson].slides.length) {
    currentLearnSlide = n;
    renderLearnSlide();
  }
}

/* ---- Challenge ---- */
function startChallenge() {
  const ch = LESSONS[currentLesson].challenge;

  const tagsHtml = ch.useTags.map(t => `<span class="ch-tag">${t}</span>`).join('');
  const reqsHtml = ch.requirements.map((req, i) => buildReqRowHTML(req, i)).join('');

  document.getElementById('ch-task').innerHTML = `
    <div class="ch-task-title">${ch.taskTitle}</div>
    <div class="ch-task-desc">${ch.taskDesc}</div>
    <div class="ch-tags-row">
      <span class="ch-tags-label">使うプロパティ：</span>${tagsHtml}
    </div>
    <div class="ch-req-list">${reqsHtml}</div>`;

  document.getElementById('hint-box').textContent = ch.hint;
  hintVisible = false;
  document.getElementById('hint-box').classList.add('hidden');
  document.getElementById('btn-hint').classList.remove('active');

  document.getElementById('code-editor').value = ch.starter;
  document.getElementById('btn-next-lesson').textContent =
    currentLesson === LESSONS.length - 1 ? '🎉 全部完了！' : '次のレッスンへ →';

  showChallengePhase();
  runCode();
}

/* ---- Requirement HTML row ---- */
function buildReqRowHTML(req, i) {
  return `
    <div class="req-item" id="req-item-${i}">
      <span class="req-status">⬜</span>
      <span class="req-label">${buildReqText(req)}</span>
      <span class="req-pts">+${req.pts}点</span>
    </div>`;
}

function backToLearn() {
  showLearnPhase();
}

function nextLesson() {
  if (currentLesson < LESSONS.length - 1) {
    loadLesson(currentLesson + 1);
  } else {
    document.getElementById('exercise-section').classList.add('hidden');
    document.getElementById('slide-section').classList.remove('hidden');
    goToSlide(0);
    alert('🎉 全レッスンお疲れさま！\nCSSの基本はバッチリだよ！次は JavaScript に挑戦しよう！');
  }
}

/* ---- Live requirement check (called from editor.js debounce) ---- */
function liveCheckRequirements() {
  const reqs = LESSONS[currentLesson].challenge.requirements;
  const html = document.getElementById('code-editor').value;
  const doc  = new DOMParser().parseFromString(html, 'text/html');

  reqs.forEach((req, i) => {
    const item = document.getElementById('req-item-' + i);
    if (!item) return;
    let passed = false;
    try { passed = checkRequirement(req, doc); } catch (_) {}
    item.querySelector('.req-status').textContent = passed ? '✅' : '⬜';
    item.classList.toggle('req-passed', passed);
  });
}

/* ---- Hint ---- */
function toggleHint() {
  hintVisible = !hintVisible;
  document.getElementById('hint-box').classList.toggle('hidden', !hintVisible);
  document.getElementById('btn-hint').classList.toggle('active', hintVisible);
}
