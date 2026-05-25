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

/* ---- Requirement label builder ---- */
// タグ名が見えない bug を修正: &lt;&gt; でエスケープしてスタイル付き <code> で表示する
const REQ_TAG_HINTS = {
  header:  'サイト上部のエリアを作る',
  nav:     'ナビゲーションメニューを作る',
  main:    'メインコンテンツのエリアを囲む',
  footer:  'サイト下部のエリアを作る',
  section: 'コンテンツのかたまりを作る',
  article: '記事エリアを作る',
  aside:   '補足情報を書く',
  div:     'コンテンツをグループ化する箱を作る',
  span:    'テキストの一部を色や強調でくくる',
};

function _tag(name)  { return `<code class="req-tag">&lt;${name}&gt;</code>`; }
function _attr(name) { return `<code class="req-attr">${name}</code>`; }
function _val(v)     { return `<strong class="req-val">${v}</strong>`; }

function buildReqText(req) {
  if (req.label) return req.label; // 任意の上書き

  const tag = _tag(req.tag);
  const par = req.parent ? _tag(req.parent) : '';
  const num = req.nth ? `${req.nth}つ目の ` : '';

  // parent + text
  if (req.parent && req.text)
    return `${par} の中の ${num}${tag} に ${_val(`「${req.text}」`)} と書く`;

  // parent + contains
  if (req.parent && req.contains)
    return `${par} の中の ${num}${tag} に ${_val(`「${req.contains}」`)} を含む文を書く`;

  // parent only (existence)
  if (req.parent)
    return `${par} の中に ${num}${tag} を入れる`;

  // text 完全一致
  if (req.text)
    return `${num}${tag} の中に ${_val(`「${req.text}」`)} と書く`;

  // contains 部分一致
  if (req.contains)
    return `${num}${tag} の中に ${_val(`「${req.contains}」`)} を含む文を書く`;

  // 属性チェック
  if (req.attr && req.attrValue)
    return `${num}${tag} の ${_attr(req.attr)} 属性を ${_val(`"${req.attrValue}"`)} にする`;
  if (req.attr)
    return `${num}${tag} に ${_attr(req.attr)} 属性を付ける`;

  // 存在チェック — タグ別の補足を付ける
  const hint = REQ_TAG_HINTS[req.tag];
  return hint
    ? `${num}${tag} を使う <span class="req-hint">— ${hint}</span>`
    : `${num}${tag} タグを書く`;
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

/* ---- Challenge ---- */
function startChallenge() {
  const ch = LESSONS[currentLesson].challenge;

  const tagsHtml = ch.useTags.map(t => `<span class="ch-tag">&lt;${t}&gt;</span>`).join('');
  const reqsHtml = ch.requirements.map((req, i) => buildReqRowHTML(req, i)).join('');

  document.getElementById('ch-task').innerHTML = `
    <div class="ch-task-title">${ch.taskTitle}</div>
    <div class="ch-task-desc">${ch.taskDesc}</div>
    <div class="ch-tags-row">
      <span class="ch-tags-label">使えるタグ：</span>${tagsHtml}
    </div>
    <div class="ch-req-list">${reqsHtml}</div>`;

  document.getElementById('hint-box').textContent = ch.hint;
  hintVisible = false;
  document.getElementById('hint-box').classList.add('hidden');
  document.getElementById('btn-hint').classList.remove('active');

  document.getElementById('code-editor').value = ch.starter;
  document.getElementById('btn-next-lesson').textContent =
    currentLesson === LESSONS.length - 1 ? '🎉 全部完了！' : '次のタグへ →';

  showChallengePhase();
  runCode();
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
    alert('🎉 全タグの演習お疲れさま！\nHTMLの基本はバッチリだよ！次は CSS に挑戦しよう！');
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
