/* ── Lesson 03: 条件分岐 ── */
const LESSON_03 = {
  id: 'conditions', label: '条件分岐', icon: '🔀',
  chapter: 2, chapterName: '第2章 制御フロー',
  terms: ['if / else', '比較演算子', '論理演算子', '三項演算子', '真偽値 (Boolean)'],
  slides: [
    {
      title: 'if 文の基本',
      html: `
          <p>条件が <strong>true</strong> のときだけ実行されるブロック。</p>
          <div class="ls-code"><span style="color:#c792ea;">const</span> age = <span style="color:#f78c6c;">18</span>;

<span style="color:#c792ea;">if</span> (age >= <span style="color:#f78c6c;">18</span>) {
  <span style="color:#c792ea;">console</span>.log(<span style="color:#c3e88d;">"大人"</span>);
} <span style="color:#c792ea;">else</span> {
  <span style="color:#c792ea;">console</span>.log(<span style="color:#c3e88d;">"未成年"</span>);
}</div>
          <div class="ls-output">大人</div>`
    },
    {
      title: 'else if で複数の条件',
      html: `
          <p>複数の条件を順番にチェックできる。</p>
          <div class="ls-code"><span style="color:#c792ea;">const</span> score = <span style="color:#f78c6c;">75</span>;

<span style="color:#c792ea;">if</span> (score >= <span style="color:#f78c6c;">90</span>) {
  <span style="color:#c792ea;">console</span>.log(<span style="color:#c3e88d;">"優秀"</span>);
} <span style="color:#c792ea;">else if</span> (score >= <span style="color:#f78c6c;">70</span>) {
  <span style="color:#c792ea;">console</span>.log(<span style="color:#c3e88d;">"合格"</span>);
} <span style="color:#c792ea;">else</span> {
  <span style="color:#c792ea;">console</span>.log(<span style="color:#c3e88d;">"不合格"</span>);
}</div>
          <div class="ls-output">合格</div>
          <div class="ls-note">💡 上から順にチェック。最初に true になった条件のブロックだけ実行される。</div>`
    },
    {
      title: '比較演算子のまとめ',
      html: `
          <p>if 文の条件でよく使う演算子。</p>
          <div class="ls-list">
            <div class="ls-list-item" style="font-family:monospace;font-size:0.82rem;">
              <code>a === b</code>：a と b が等しい（厳密）
            </div>
            <div class="ls-list-item" style="font-family:monospace;font-size:0.82rem;">
              <code>a !== b</code>：a と b が等しくない
            </div>
            <div class="ls-list-item" style="font-family:monospace;font-size:0.82rem;">
              <code>a > b</code> / <code>a < b</code>：大なり / 小なり
            </div>
            <div class="ls-list-item" style="font-family:monospace;font-size:0.82rem;">
              <code>a >= b</code> / <code>a <= b</code>：以上 / 以下
            </div>
          </div>
          <div class="ls-note">✅ 文字列の比較も <code>===</code> で OK！</div>`
    }
  ],
  challenge: {
    type: 'console',
    taskTitle: '🎯 点数で評価を出力しよう',
    taskDesc: 'score = 82 のとき、90以上→"優秀"、70以上→"合格"、それ以外→"不合格" を出力しよう！',
    useConcepts: ['const', 'if', 'else if', 'else'],
    expected: '合格',
    requirements: [
      { desc: '"合格" と出力される', line: 0, value: '合格', pts: 100 },
    ],
    hint: 'const score = 82;\nif (score >= 90) {\n  console.log("優秀");\n} else if (score >= 70) {\n  console.log("合格");\n} else {\n  console.log("不合格");\n}',
    answer: 'const score = 82;\nif (score >= 90) {\n  console.log("優秀");\n} else if (score >= 70) {\n  console.log("合格");\n} else {\n  console.log("不合格");\n}',
    starter: 'const score = 82;\n// if / else if / else で評価を出力しよう\n'
  }
};
