/* ── Lesson 02: データ型と演算子 ── */
const LESSON_02 = {
  id: 'types', label: 'データ型', icon: '🔢',
  chapter: 1, chapterName: '第1章 基本出力',
  terms: ['文字列 (String)', '数値 (Number)', '真偽値 (Boolean)', 'null と undefined', 'NaN', '比較演算子', '論理演算子', 'typeof'],
  slides: [
    {
      title: '3つの基本データ型',
      html: `
          <p>JavaScript の基本的なデータ型を覚えよう。</p>
          <div class="ls-list">
            <div class="ls-list-item" style="border-left:3px solid #f78c6c;">
              <strong style="color:#f78c6c;">Number（数値）</strong>：整数・小数どちらも。例：<code>42</code>, <code>3.14</code>
            </div>
            <div class="ls-list-item" style="border-left:3px solid #c3e88d;">
              <strong style="color:#c3e88d;">String（文字列）</strong>：クォートで囲む。例：<code>"Hello"</code>
            </div>
            <div class="ls-list-item" style="border-left:3px solid #82aaff;">
              <strong style="color:#82aaff;">Boolean（真偽値）</strong>：<code>true</code> または <code>false</code> だけ
            </div>
          </div>
          <div class="ls-note">💡 <code>typeof 値</code> でデータ型を確認できる。</div>`
    },
    {
      title: '算術演算子',
      html: `
          <p>数値の計算に使う演算子。</p>
          <div class="ls-code"><span style="color:#c792ea;">console</span>.log(<span style="color:#f78c6c;">10</span> + <span style="color:#f78c6c;">3</span>);  <span style="color:#546e7a;">// 13（加算）</span>
<span style="color:#c792ea;">console</span>.log(<span style="color:#f78c6c;">10</span> - <span style="color:#f78c6c;">3</span>);  <span style="color:#546e7a;">// 7（減算）</span>
<span style="color:#c792ea;">console</span>.log(<span style="color:#f78c6c;">10</span> * <span style="color:#f78c6c;">3</span>);  <span style="color:#546e7a;">// 30（乗算）</span>
<span style="color:#c792ea;">console</span>.log(<span style="color:#f78c6c;">10</span> / <span style="color:#f78c6c;">3</span>);  <span style="color:#546e7a;">// 3.333...（除算）</span>
<span style="color:#c792ea;">console</span>.log(<span style="color:#f78c6c;">10</span> % <span style="color:#f78c6c;">3</span>);  <span style="color:#546e7a;">// 1（余り）</span></div>`
    },
    {
      title: '比較演算子と論理演算子',
      html: `
          <p>比較すると Boolean（true/false）が返る。</p>
          <div class="ls-code"><span style="color:#c792ea;">console</span>.log(<span style="color:#f78c6c;">5</span> > <span style="color:#f78c6c;">3</span>);    <span style="color:#546e7a;">// true</span>
<span style="color:#c792ea;">console</span>.log(<span style="color:#f78c6c;">5</span> === <span style="color:#f78c6c;">5</span>);  <span style="color:#546e7a;">// true（厳密等価）</span>
<span style="color:#c792ea;">console</span>.log(<span style="color:#f78c6c;">5</span> !== <span style="color:#f78c6c;">3</span>);  <span style="color:#546e7a;">// true（厳密不等価）</span>
<span style="color:#c792ea;">console</span>.log(<span style="color:#c792ea;">true</span> && <span style="color:#c792ea;">false</span>); <span style="color:#546e7a;">// false（AND）</span>
<span style="color:#c792ea;">console</span>.log(<span style="color:#c792ea;">true</span> || <span style="color:#c792ea;">false</span>); <span style="color:#546e7a;">// true（OR）</span></div>
          <div class="ls-note">✅ <code>==</code> より <code>===</code> を使おう。型まで一致するか確認してくれる！</div>`
    }
  ],
  challenge: {
    type: 'console',
    taskTitle: '🎯 計算結果を出力しよう',
    taskDesc: '変数 a=12, b=4 を使って、足し算・引き算・掛け算・割り算の結果を出力しよう！',
    useConcepts: ['const', '+', '-', '*', '/'],
    expected: '16\n8\n48\n3',
    requirements: [
      { desc: '1行目が "16"（a+b）', line: 0, value: '16', pts: 25 },
      { desc: '2行目が "8"（a-b）',  line: 1, value: '8',  pts: 25 },
      { desc: '3行目が "48"（a*b）', line: 2, value: '48', pts: 25 },
      { desc: '4行目が "3"（a/b）',  line: 3, value: '3',  pts: 25 },
    ],
    hint: 'const a = 12;\nconst b = 4;\nconsole.log(a + b);\nconsole.log(a - b);\nconsole.log(a * b);\nconsole.log(a / b);',
    answer: 'const a = 12;\nconst b = 4;\nconsole.log(a + b);\nconsole.log(a - b);\nconsole.log(a * b);\nconsole.log(a / b);',
    starter: 'const a = 12;\nconst b = 4;\n// 4つの計算結果を出力しよう\n'
  }
};
