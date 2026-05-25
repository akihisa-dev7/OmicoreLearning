/* ── Lesson 01: 変数 ── */
const LESSON_01 = {
  id: 'variables', label: '変数', icon: '📦',
  chapter: 1, chapterName: '第1章 基本出力',
  terms: ['変数', 'let', 'const', 'テンプレートリテラル', 'スコープ'],
  slides: [
    {
      title: 'let と const',
      html: `
          <p>変数はデータに名前をつけて保存する「箱」。</p>
          <div class="ls-code"><span style="color:#c792ea;">let</span> score = <span style="color:#f78c6c;">100</span>;     <span style="color:#546e7a;">// 変更できる</span>
score = <span style="color:#f78c6c;">200</span>;           <span style="color:#546e7a;">// OK</span>

<span style="color:#c792ea;">const</span> name = <span style="color:#c3e88d;">"Alice"</span>; <span style="color:#546e7a;">// 変更不可</span>
<span style="color:#546e7a;">// name = "Bob"; ← エラー！</span></div>
          <div class="ls-note">✅ 基本は <strong>const</strong>。後で変更が必要なら <strong>let</strong> を使おう。</div>`
    },
    {
      title: '変数の使い方',
      html: `
          <p>変数に値を入れてから <code>console.log</code> で確認しよう。</p>
          <div class="ls-code"><span style="color:#c792ea;">const</span> city = <span style="color:#c3e88d;">"Tokyo"</span>;
<span style="color:#c792ea;">const</span> year = <span style="color:#f78c6c;">2024</span>;

<span style="color:#c792ea;">console</span>.log(city); <span style="color:#546e7a;">// Tokyo</span>
<span style="color:#c792ea;">console</span>.log(year); <span style="color:#546e7a;">// 2024</span></div>
          <div class="ls-output">Tokyo
2024</div>`
    },
    {
      title: '文字列の結合',
      html: `
          <p><code>+</code> で文字列と変数を結合できる。</p>
          <div class="ls-code"><span style="color:#c792ea;">const</span> name = <span style="color:#c3e88d;">"Bob"</span>;
<span style="color:#c792ea;">console</span>.log(<span style="color:#c3e88d;">"Hello, "</span> + name + <span style="color:#c3e88d;">"!"</span>);</div>
          <div class="ls-output">Hello, Bob!</div>
          <div class="ls-note">💡 テンプレートリテラル：<code>\`Hello, \${name}!\`</code> でも同じ結果。</div>`
    }
  ],
  challenge: {
    type: 'console',
    taskTitle: '🎯 変数を使って自己紹介しよう',
    taskDesc: 'name と age を変数に入れて、"名前: Alice" と "年齢: 20" の形式で出力しよう！',
    useConcepts: ['const', 'console.log'],
    expected: '名前: Alice\n年齢: 20',
    requirements: [
      { desc: '1行目が "名前: Alice"', line: 0, value: '名前: Alice', pts: 50 },
      { desc: '2行目が "年齢: 20"',    line: 1, value: '年齢: 20',    pts: 50 },
    ],
    hint: 'const name = "Alice";\nconst age = 20;\nconsole.log("名前: " + name);\nconsole.log("年齢: " + age);',
    answer: 'const name = "Alice";\nconst age = 20;\nconsole.log("名前: " + name);\nconsole.log("年齢: " + age);',
    starter: '// name と age を変数に入れよう\n\n// console.log で出力しよう\n'
  }
};
