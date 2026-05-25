/* ── Exercise Engine ── */
let currentLesson = null;
let currentLearnSlide = 0;
let completedLessons = new Set();
let lastOutput = '';

/* ── Term Slides (pre-challenge) ── */
let tsIndex = 0;
let tsTerms = [];

/* ── Navigation ── */
function startExercise() {
  document.getElementById('slides-section').style.display = 'none';
  document.getElementById('exercise-section').style.display = 'flex';
  buildSidebar();
  loadLesson(0);
}

function backToSlides() {
  document.getElementById('exercise-section').style.display = 'none';
  document.getElementById('slides-section').style.display = '';
}

function backToLearn() {
  document.getElementById('challengePhase').style.display = 'none';
  document.getElementById('learnPhase').style.display = '';
  document.getElementById('exPhase').textContent = '解説';
  document.getElementById('scoreResult').style.display = 'none';
}

/* ── Sidebar ── */
function buildSidebar() {
  const sidebar = document.getElementById('exSidebar');
  sidebar.innerHTML = '';
  let lastChapter = '';
  LESSONS.forEach((lesson, idx) => {
    if (lesson.chapterName !== lastChapter) {
      lastChapter = lesson.chapterName;
      const ch = document.createElement('div');
      ch.className = 'sidebar-chapter';
      ch.textContent = lesson.chapterName;
      sidebar.appendChild(ch);
    }
    const item = document.createElement('div');
    item.className = 'sidebar-item' + (completedLessons.has(idx) ? ' completed' : '');
    item.id = `sidebar-item-${idx}`;
    item.innerHTML = `<span class="sidebar-icon">${lesson.icon}</span>${lesson.label}`;
    item.onclick = () => loadLesson(idx);
    sidebar.appendChild(item);
  });
}

function updateSidebarActive(idx) {
  document.querySelectorAll('.sidebar-item').forEach(el => el.classList.remove('active'));
  const el = document.getElementById(`sidebar-item-${idx}`);
  if (el) el.classList.add('active');
}

/* ── Load lesson ── */
function loadLesson(idx) {
  currentLesson = LESSONS[idx];
  currentLearnSlide = 0;
  updateSidebarActive(idx);
  buildProgress(idx);
  showLearnPhase();
  renderLearnSlide(0);
  buildHintPanel(currentLesson);
}

function buildProgress(idx) {
  const pct = Math.round((completedLessons.size / LESSONS.length) * 100);
  document.getElementById('exProgress').innerHTML = `
    <div class="ex-progress-text">${completedLessons.size} / ${LESSONS.length} 完了</div>
    <div class="ex-progress-bar"><div class="ex-progress-fill" style="width:${pct}%"></div></div>`;
}

function showLearnPhase() {
  document.getElementById('learnPhase').style.display = '';
  document.getElementById('challengePhase').style.display = 'none';
  document.getElementById('exPhase').textContent = '解説';
}

/* ── Learn slides ── */
function renderLearnSlide(idx) {
  const slides = currentLesson.slides;
  const slide = slides[idx];
  document.getElementById('learnSlideTitle').textContent = slide.title;
  document.getElementById('learnSlideBody').innerHTML = slide.html;
  document.getElementById('lsCounter').textContent = `${idx + 1} / ${slides.length}`;
  document.getElementById('lsPrev').disabled = idx === 0;
  document.getElementById('lsNext').disabled = idx === slides.length - 1;
}

function changeLearnSlide(dir) {
  const slides = currentLesson.slides;
  const next = currentLearnSlide + dir;
  if (next >= 0 && next < slides.length) {
    currentLearnSlide = next;
    renderLearnSlide(next);
  }
}

/* ── Term Slides before Challenge ── */
function startChallenge() {
  tsTerms = (currentLesson.terms || []).filter(t => DICTIONARY[t]);
  if (tsTerms.length === 0) {
    _launchChallenge();
    return;
  }
  tsIndex = 0;
  _buildTsDots();
  _renderTermSlide(0);
  document.getElementById('tsOverlay').classList.add('show');
}

function _buildTsDots() {
  const wrap = document.getElementById('tsDots');
  wrap.innerHTML = '';
  tsTerms.forEach((_, i) => {
    const d = document.createElement('span');
    d.className = 'ts-dot' + (i === 0 ? ' active' : '');
    d.id = `ts-dot-${i}`;
    d.onclick = () => { tsIndex = i; _renderTermSlide(i); };
    wrap.appendChild(d);
  });
}

function _renderTermSlide(idx) {
  const term = tsTerms[idx];
  const data = DICTIONARY[term];
  if (!data) return;

  document.getElementById('tsTitle').textContent = data.title;
  document.getElementById('tsBody').innerHTML = data.body;
  document.getElementById('tsBody').scrollTop = 0;

  const total = tsTerms.length;
  document.getElementById('tsCounter').textContent = `${idx + 1} / ${total}`;
  document.getElementById('tsProgressFill').style.width = `${((idx + 1) / total) * 100}%`;

  document.getElementById('tsPrevBtn').disabled = idx === 0;

  const nextBtn = document.getElementById('tsNextBtn');
  const isLast = idx === total - 1;
  nextBtn.textContent = isLast ? 'チャレンジ開始！ ▶' : '次へ →';
  nextBtn.classList.toggle('is-last', isLast);

  tsTerms.forEach((_, i) => {
    const d = document.getElementById(`ts-dot-${i}`);
    if (!d) return;
    d.className = 'ts-dot' + (i === idx ? ' active' : i < idx ? ' visited' : '');
  });
}

function changeTermSlide(dir) {
  const next = tsIndex + dir;
  if (next < 0) return;
  if (next >= tsTerms.length) {
    skipTermSlides();
    return;
  }
  tsIndex = next;
  _renderTermSlide(tsIndex);
}

function skipTermSlides() {
  document.getElementById('tsOverlay').classList.remove('show');
  _launchChallenge();
}

/* ── Challenge (actual) ── */
function _launchChallenge() {
  const ch = currentLesson.challenge;
  document.getElementById('learnPhase').style.display = 'none';
  document.getElementById('challengePhase').style.display = '';
  document.getElementById('exPhase').textContent = 'チャレンジ';
  document.getElementById('scoreResult').style.display = 'none';

  document.getElementById('challengeTitle').textContent = ch.taskTitle;
  document.getElementById('challengeDesc').textContent = ch.taskDesc;

  const uc = document.getElementById('useConcepts');
  uc.innerHTML = '';
  (ch.useConcepts || []).forEach(c => {
    const span = document.createElement('span');
    span.className = 'concept-tag';
    span.textContent = c;
    uc.appendChild(span);
  });

  if (ch.type === 'dom') {
    document.getElementById('consoleModeArea').style.display = 'none';
    document.getElementById('domModeArea').style.display = '';
    document.getElementById('domEditor').value = ch.starter || '';
    document.getElementById('domPreview').srcdoc = '';
    buildDomReqPanel();
  } else {
    document.getElementById('consoleModeArea').style.display = '';
    document.getElementById('domModeArea').style.display = 'none';
    document.getElementById('jsEditor').value = ch.starter || '';
    document.getElementById('jsOutput').textContent = '';
    document.getElementById('expectedOutput').textContent = ch.expected || '';
    buildReqPanel();
  }

  const hintSec = document.getElementById('hintSection');
  const hintContent = document.getElementById('hintContent');
  if (ch.hint) {
    hintSec.style.display = '';
    hintContent.textContent = ch.hint;
  } else {
    hintSec.style.display = 'none';
  }
}

/* ── Run JS ── */
function runJS() {
  const code = document.getElementById('jsEditor').value;
  const result = executeCode(code);
  const out = document.getElementById('jsOutput');
  if (result.error) {
    out.textContent = 'シンタックスエラー: ' + result.error;
    out.className = 'js-output error';
  } else {
    out.textContent = result.output;
    out.className = 'js-output';
  }
  lastOutput = result.output || '';
}

/* ── Grade JS ── */
function gradeJS() {
  runJS();
  const ch = currentLesson.challenge;
  const reqs = ch.requirements || [];
  let total = 0, earned = 0;
  reqs.forEach(req => { total += req.pts; });

  const panel = document.getElementById('reqPanel');
  panel.innerHTML = '';
  reqs.forEach(req => {
    const passed = checkConsoleRequirement(req, lastOutput);
    if (passed) earned += req.pts;
    panel.appendChild(buildReqItem(req, passed));
  });

  showScore(earned, total);
  if (earned === total) markComplete();
}

/* ── Run DOM preview ── */
function runDOM() {
  const code = document.getElementById('domEditor').value;
  document.getElementById('domPreview').srcdoc = code;
}

/* ── Grade DOM ── */
function gradeDom() {
  runDOM();
  const ch = currentLesson.challenge;
  const reqs = ch.requirements || [];
  let total = 0, earned = 0;
  reqs.forEach(req => { total += req.pts; });

  setTimeout(() => {
    const doc = document.getElementById('domPreview').contentDocument;
    const panel = document.getElementById('domReqPanel');
    panel.innerHTML = '';
    reqs.forEach(req => {
      const passed = checkDomRequirement(req, doc);
      if (passed) earned += req.pts;
      panel.appendChild(buildReqItem(req, passed));
    });
    showScore(earned, total);
    if (earned === total) markComplete();
  }, 400);
}

/* ── Req panels ── */
function buildReqPanel() {
  const ch = currentLesson.challenge;
  const panel = document.getElementById('reqPanel');
  panel.innerHTML = '';
  (ch.requirements || []).forEach(req => panel.appendChild(buildReqItem(req, false)));
}

function buildDomReqPanel() {
  const ch = currentLesson.challenge;
  const panel = document.getElementById('domReqPanel');
  panel.innerHTML = '';
  (ch.requirements || []).forEach(req => panel.appendChild(buildReqItem(req, false)));
}

/* ── Score ── */
function showScore(earned, total) {
  const el = document.getElementById('scoreResult');
  el.style.display = '';
  const pct = total > 0 ? Math.round((earned / total) * 100) : 0;
  const cls = pct === 100 ? 'score-perfect' : pct >= 60 ? 'score-pass' : 'score-fail';
  const msg = pct === 100 ? '🎉 パーフェクト！' : pct >= 60 ? '👍 クリア！もう少し完璧にできるかも。' : '💪 もう一度チャレンジしよう！';
  el.className = cls;
  el.innerHTML = `<div class="score-num">${earned} / ${total} pt</div><div class="score-msg">${msg}</div>` +
    (pct >= 60 ? `<button class="btn-next-lesson" onclick="nextLesson()">次のレッスンへ ▶</button>` : '');
}

function markComplete() {
  const idx = LESSONS.indexOf(currentLesson);
  completedLessons.add(idx);
  const item = document.getElementById(`sidebar-item-${idx}`);
  if (item) item.classList.add('completed');
  buildProgress(idx);
}

function nextLesson() {
  const idx = LESSONS.indexOf(currentLesson);
  if (idx < LESSONS.length - 1) loadLesson(idx + 1);
}

/* ── Answer ── */
function showAnswer() {
  const ch = currentLesson.challenge;
  document.getElementById('answerBody').innerHTML = `<pre>${escHtml(ch.answer || '')}</pre>`;
  document.getElementById('answerModal').classList.add('show');
}

function escHtml(s) {
  return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

/* ── Hint panel ── */
function buildHintPanel(lesson) {
  const terms = document.getElementById('hintTerms');
  terms.innerHTML = '';
  (lesson.terms || []).forEach(term => {
    const div = document.createElement('div');
    div.className = 'hint-term';
    div.textContent = term;
    div.onclick = () => openTermModal(term);
    terms.appendChild(div);
  });
  document.getElementById('hintSection').style.display = 'none';
}
