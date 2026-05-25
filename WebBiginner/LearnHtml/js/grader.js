/* ================================================================
   GRADING SYSTEM
================================================================ */

/* 1件の requirement を doc に対してチェックする */
function checkRequirement(req, doc) {
  const selector = req.parent ? `${req.parent} ${req.tag}` : req.tag;
  const els      = [...doc.querySelectorAll(selector)];
  if (els.length === 0) return false;

  // nth 指定があれば特定の要素、なければ全要素を候補にする
  const targets = req.nth ? [els[req.nth - 1]].filter(Boolean) : els;
  if (targets.length === 0) return false;

  // 属性チェック
  if (req.attr !== undefined) {
    return targets.some(el => {
      const val = el.getAttribute(req.attr);
      if (val === null) return false;
      if (req.attrValue !== undefined) return val === req.attrValue;
      return val.trim().length > 0;
    });
  }

  // テキスト完全一致
  if (req.text !== undefined && req.text !== null) {
    return targets.some(el => el.textContent.trim() === req.text);
  }

  // テキスト部分一致
  if (req.contains !== undefined) {
    return targets.some(el => el.textContent.trim().includes(req.contains));
  }

  // 存在チェック（内容が空でなければOK）
  return targets.some(el => el.textContent.trim().length > 0 ||
                            el.tagName.toLowerCase() === req.tag);
}

/* 採点ボタン押下時 */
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

/* スコアパネル表示 */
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
  const color = score >= 80 ? '#43e97b' : score >= 60 ? '#f9e2af' : score >= 40 ? '#f97316' : '#ef4444';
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
    currentLesson === LESSONS.length - 1 ? '🎉 全部完了！' : '次のタグへ →';

  document.getElementById('score-overlay').classList.remove('hidden');
}

function closeScorePanel() {
  document.getElementById('score-overlay').classList.add('hidden');
}
