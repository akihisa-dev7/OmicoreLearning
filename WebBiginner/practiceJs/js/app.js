/* ── app.js  ナビゲーション・UI 制御 ── */

let currentChapter = 0;
let hintIndex = 0;

/* ── プロローグから学習へ ── */
function startLearning() {
  document.getElementById('prologue').style.display = 'none';
  document.getElementById('learning').style.display = 'flex';
  loadChapter(0);
}

/* ── 章の読み込み ── */
function loadChapter(idx) {
  currentChapter = idx;
  hintIndex = 0;
  document.getElementById('hintBar').style.display = 'none';

  const ch = CHAPTERS[idx];

  // ヘッダー更新
  document.getElementById('hdrChapter').textContent = ch.title;
  const pct = Math.round(((idx + 1) / CHAPTERS.length) * 100);
  document.getElementById('hdrFill').style.width = pct + '%';

  // 前へ・次へボタン
  document.getElementById('prevBtn').disabled = idx === 0;
  document.getElementById('nextBtn').disabled = idx === CHAPTERS.length - 1;
  document.getElementById('nextBtn').textContent = idx === CHAPTERS.length - 1 ? '完成！' : '次の章 →';

  // ファイルバッジ
  document.getElementById('fileBadge').textContent = ch.type === 'html' ? 'index.html' : 'game.js';

  // 解説パネル
  document.getElementById('expTitle').textContent = ch.title;
  document.getElementById('expGoal').innerHTML = ch.goal;

  const stepsEl = document.getElementById('expSteps');
  stepsEl.innerHTML = '';
  ch.steps.forEach(s => {
    const div = document.createElement('div');
    div.className = 'exp-step';
    div.innerHTML = `
      <div class="exp-step-num">STEP ${s.num}</div>
      <div class="exp-step-title">${s.title}</div>
      <div class="exp-step-body">${s.body}</div>
    `;
    stepsEl.appendChild(div);
  });

  // エディタにスターターコードを設定
  document.getElementById('codeEditor').value = ch.starterCode;

  // プレビューをクリア
  document.getElementById('previewFrame').srcdoc = '';
  document.getElementById('previewNote').textContent = '「▶ 実行」ボタンを押してプレビューを確認しよう';
}

/* ── ナビゲーション ── */
function prevChapter() {
  if (currentChapter > 0) loadChapter(currentChapter - 1);
}

function nextChapter() {
  if (currentChapter < CHAPTERS.length - 1) loadChapter(currentChapter + 1);
}

/* ── ヒント表示 ── */
function showHint() {
  const ch = CHAPTERS[currentChapter];
  const bar = document.getElementById('hintBar');
  if (!ch.hints || ch.hints.length === 0) {
    bar.textContent = 'このチャプターにヒントはありません。';
    bar.style.display = 'block';
    return;
  }
  const hint = ch.hints[hintIndex % ch.hints.length];
  bar.textContent = `💡 ヒント ${hintIndex + 1}/${ch.hints.length}：${hint}`;
  bar.style.display = 'block';
  hintIndex = (hintIndex + 1) % ch.hints.length;
}

/* ── 答えモーダル ── */
function showAnswer() {
  const ch = CHAPTERS[currentChapter];
  document.getElementById('answerCode').textContent = ch.solution;
  document.getElementById('answerModal').classList.add('show');
}

function closeAnswer(e) {
  if (!e) {
    document.getElementById('answerModal').classList.remove('show');
    return;
  }
  if (e.target === document.getElementById('answerModal')) {
    document.getElementById('answerModal').classList.remove('show');
  }
}

/* ── キーボードショートカット ── */
document.addEventListener('keydown', e => {
  // Escape でモーダルを閉じる
  if (e.key === 'Escape') {
    document.getElementById('answerModal').classList.remove('show');
  }
  // Ctrl+Enter で実行
  if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
    const learningVisible = document.getElementById('learning').style.display !== 'none';
    if (learningVisible) runCode();
  }
});

/* ── Tab キーでインデントを挿入 ── */
document.addEventListener('DOMContentLoaded', () => {
  const editor = document.getElementById('codeEditor');
  if (!editor) return;
  editor.addEventListener('keydown', e => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const start = editor.selectionStart;
      const end   = editor.selectionEnd;
      editor.value = editor.value.substring(0, start) + '  ' + editor.value.substring(end);
      editor.selectionStart = editor.selectionEnd = start + 2;
    }
  });
});
