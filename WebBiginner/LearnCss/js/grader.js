/* ================================================================
   CSS GRADING SYSTEM
================================================================ */

/* <style> タグから CSS テキストを取り出す */
function extractCSS(doc) {
  const styles = [...doc.querySelectorAll('style')];
  return styles.map(s => s.textContent).join('\n');
}

/* 1件の requirement を doc に対してチェックする
   req: { selector, property?, value?, pts }
*/
function checkRequirement(req, doc) {
  if (!req.selector) return false;

  const rawCSS = extractCSS(doc);

  // コメント除去 & 空白正規化 & 小文字化
  const css = rawCSS
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\s+/g, ' ')
    .toLowerCase()
    .trim();

  // セレクターを正規表現用にエスケープ
  const selEsc = req.selector.toLowerCase()
    .replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

  // セレクター { ... } ブロックを全部探す
  const selectorRe = new RegExp(selEsc + '\\s*\\{([^}]*)\\}', 'g');
  let match;

  while ((match = selectorRe.exec(css)) !== null) {
    const block = match[1];

    // プロパティ指定なし → セレクター存在チェックのみ
    if (!req.property) return true;

    const propEsc = req.property.toLowerCase()
      .replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const propRe = new RegExp(propEsc + '\\s*:\\s*([^;]+)', 'i');
    const pm = propRe.exec(block);

    if (!pm) continue;

    // 値指定なし → プロパティ存在チェックのみ
    if (!req.value) return true;

    const actual   = pm[1].trim().replace(/\s+/g, ' ');
    const expected = req.value.toLowerCase().trim();

    if (actual === expected || actual.startsWith(expected) || actual.includes(expected)) {
      return true;
    }
  }

  return false;
}

/* ---- req テキスト用ヘルパー ---- */
function _sel(name)  { return `<code class="req-tag">${name}</code>`; }
function _prop(name) { return `<code class="req-attr">${name}</code>`; }
function _val(v)     { return `<strong class="req-val">${v}</strong>`; }

function buildReqText(req) {
  if (req.label) return req.label;

  const sel = _sel(req.selector);

  if (req.property && req.value) {
    return `${sel} に ${_prop(req.property)}: ${_val(req.value)} を設定する`;
  }
  if (req.property) {
    return `${sel} に ${_prop(req.property)} プロパティを設定する`;
  }
  return `${sel} セレクターにスタイルを書く`;
}

/* ---- 採点ボタン押下時 ---- */
function gradeCode() {
  const html  = document.getElementById('code-editor').value;
  const doc   = new DOMParser().parseFromString(html, 'text/html');
  const reqs  = LESSONS[currentLesson].challenge.requirements;
  const total = reqs.reduce((s, r) => s + r.pts, 0);

  let earned = 0;
  const results = reqs.map(req => {
    let passed = false;
    try { passed = checkRequirement(req, doc); } catch (_) {}
    if (passed) earned += req.pts;
    return { desc: buildReqText(req), points: req.pts, passed };
  });

  showScorePanel(Math.round((earned / total) * 100), results);
}

/* ---- スコアパネル表示 ---- */
function showScorePanel(score, results) {
  const msgs = [
    [100, '🎉 パーフェクト！完璧だよ！'],
    [80,  '🌟 すごい！ほぼ完璧！'],
    [60,  '👍 惜しい！もう一息！'],
    [40,  '🤔 もう一度挑戦してみよう！'],
    [0,   '💪 解説を見直してもう一度！'],
  ];

  document.getElementById('score-message').textContent =
    msgs.find(([min]) => score >= min)[1];
  document.getElementById('score-num').textContent = score;

  const circ  = 326.73;
  const ring  = document.getElementById('score-ring-fill');
  const color = score >= 80 ? '#f093fb' : score >= 60 ? '#f9e2af' : score >= 40 ? '#f97316' : '#ef4444';
  ring.style.stroke           = color;
  ring.style.strokeDashoffset = circ;
  requestAnimationFrame(() => requestAnimationFrame(() => {
    ring.style.strokeDashoffset = circ * (1 - score / 100);
  }));

  document.getElementById('score-checks').innerHTML = results.map(r => `
    <div class="score-check-item ${r.passed ? 'passed' : 'failed'}">
      <span class="score-check-icon">${r.passed ? '✅' : '❌'}</span>
      <span class="score-check-desc">${r.desc}</span>
      <span class="score-check-pts">+${r.points}点</span>
    </div>`).join('');

  document.getElementById('btn-next-score').textContent =
    currentLesson === LESSONS.length - 1 ? '🎉 全部完了！' : '次のレッスンへ →';

  document.getElementById('score-overlay').classList.remove('hidden');
}

function closeScorePanel() {
  document.getElementById('score-overlay').classList.add('hidden');
}
