/* ── Lesson 00: console.log ── */
const LESSON_00 = {
  id: 'consolelog', label: 'console.log', icon: '💬',
  chapter: 1, chapterName: '第1章 基本出力',
  terms: ['コンソール', 'console.log', 'プログラム', '文字列 (String)', '数値 (Number)'],
  slides: [
    {
      title: 'console.log とは？',
      html: `
          <p><strong>console.log()</strong> は値をコンソール（画面）に出力する命令です。</p>
          <div class="ls-code"><span style="color:#c792ea;">console</span>.log(<span style="color:#c3e88d;">"Hello, World!"</span>);
<span style="color:#c792ea;">console</span>.log(<span style="color:#f78c6c;">42</span>);
<span style="color:#c792ea;">console</span>.log(<span style="color:#c792ea;">true</span>);</div>
          <div class="ls-output">Hello, World!
42
true</div>
          <div class="ls-note">💡 プログラミングの最初の一歩！値を確認したいときに使う。</div>`
    },
    {
      title: '文字列と数値',
      html: `
          <p>console.log に渡すデータには種類がある。</p>
          <div class="ls-two-col">
            <div class="ls-col" style="background:rgba(195,232,141,0.1);border:1px solid rgba(195,232,141,0.2);">
              <strong style="color:#c3e88d;">文字列 (String)</strong><br>
              <small style="color:#94a3b8;">クォートで囲む</small><br><br>
              <code style="background:#0f172a;color:#c3e88d;">"Hello"</code><br>
              <code style="background:#0f172a;color:#c3e88d;">'World'</code>
            </div>
            <div class="ls-col" style="background:rgba(247,140,108,0.1);border:1px solid rgba(247,140,108,0.2);">
              <strong style="color:#f78c6c;">数値 (Number)</strong><br>
              <small style="color:#94a3b8;">クォートなし</small><br><br>
              <code style="background:#0f172a;color:#f78c6c;">42</code><br>
              <code style="background:#0f172a;color:#f78c6c;">3.14</code>
            </div>
          </div>
          <div class="ls-note">✅ 文字列は <code>"ダブル"</code> または <code>'シングル'</code> クォートで囲む。</div>`
    },
    {
      title: '複数の値を出力する',
      html: `
          <p>console.log を複数回呼ぶと、1行ずつ出力される。</p>
          <div class="ls-code"><span style="color:#c792ea;">console</span>.log(<span style="color:#c3e88d;">"1行目"</span>);
<span style="color:#c792ea;">console</span>.log(<span style="color:#c3e88d;">"2行目"</span>);
<span style="color:#c792ea;">console</span>.log(<span style="color:#f78c6c;">100</span>);</div>
          <div class="ls-output">1行目
2行目
100</div>
          <div class="ls-note">💡 計算結果も出力できる：<code>console.log(3 + 4);</code> → <code>7</code></div>`
    }
  ],
  challenge: {
    type: 'console',
    taskTitle: '🎯 3つの値を出力しよう',
    taskDesc: 'console.log を3回使って「JavaScript」「2024」「true」を順番に出力しよう！',
    useConcepts: ['console.log'],
    expected: 'JavaScript\n2024\ntrue',
    requirements: [
      { desc: '1行目が "JavaScript"', line: 0, value: 'JavaScript', pts: 35 },
      { desc: '2行目が "2024"',        line: 1, value: '2024',        pts: 30 },
      { desc: '3行目が "true"',        line: 2, value: 'true',        pts: 35 },
    ],
    hint: 'console.log("JavaScript");\nconsole.log(2024);\nconsole.log(true);',
    answer: 'console.log("JavaScript");\nconsole.log(2024);\nconsole.log(true);',
    starter: '// console.log を3回使って出力しよう\n'
  }
};
